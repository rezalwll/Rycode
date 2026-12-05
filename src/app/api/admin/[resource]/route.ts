import { z } from "zod";
import { database } from "@/server/db";
import { requireStaff } from "@/server/auth";
import { contentPath } from "@/server/content";
import { listingPage } from "@/lib/listing-params";
import {
  contentSchema,
  documentText,
  portfolioCardSchema,
  locales,
  portfolioExampleKeys,
  normalizeDigits,
  type RichNode,
} from "@/lib/content-rules";
import {
  assertSameOrigin,
  boundedJson,
  HttpError,
  safeInternalPath,
  consumeLimit,
} from "@/server/security";
import { Prisma, type LeadStatus } from "@/generated/prisma/client";
import { insightsZone } from "@/lib/insights";
import { commentStatusSchema } from "@/lib/comments";
import { moderateComment } from "@/server/comments";
import legacyContent from "@/content/legacy-content.json";

type Context = { params: Promise<{ resource: string }> };
const contentKinds = { content: "ARTICLE", projects: "PROJECT" } as const;
const reservedProjectSlugs = new Set(legacyContent.filter((entry) => entry.kind === "PROJECT").map((entry) => entry.slug));
const adminOnly = new Set([
  "comments",
  "leads",
  "settings",
  "portfolio-display",
  "redirects",
  "analytics",
  "audit",
  "users",
]);
async function failure(error: unknown) {
  if (error instanceof z.ZodError)
    return Response.json(
      { error: error.issues.map((i) => i.message).join("؛ ") },
      { status: 422 },
    );
  if (error instanceof HttpError)
    return Response.json({ error: error.message }, { status: error.status });
  if (
    typeof error === "object" &&
    error &&
    "code" in error &&
    error.code === "P2002"
  )
    return Response.json(
      { error: "این نشانی یا رکورد قبلاً وجود دارد / Duplicate record" },
      { status: 409 },
    );
  console.error(
    "Admin operation failed",
    error instanceof Error ? error.name : "UnknownError",
  );
  return Response.json(
    { error: "عملیات انجام نشد؛ دوباره تلاش کنید / Operation failed" },
    { status: 503 },
  );
}
export async function GET(request: Request, context: Context) {
  try {
    const { resource } = await context.params;
    await requireStaff(adminOnly.has(resource));
    const url = new URL(request.url);
    const search = (url.searchParams.get("q") || "").slice(0, 100);
    const page = listingPage(url.searchParams.get("page"));
    const take = 30,
      skip = (page - 1) * take;
    if (resource === "comments") {
      const status = url.searchParams.get("status");
      const where: Prisma.CommentWhereInput = {
        ...(status ? { status: commentStatusSchema.parse(status) } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { body: { contains: search, mode: "insensitive" } },
                {
                  article: {
                    translations: {
                      some: {
                        title: { contains: search, mode: "insensitive" },
                      },
                    },
                  },
                },
              ],
            }
          : {}),
      };
      const [items, total, pending] = await database().$transaction([
        database().comment.findMany({
          where,
          take,
          skip,
          orderBy: [{ createdAt: "desc" }, { id: "desc" }],
          select: {
            id: true,
            name: true,
            email: true,
            body: true,
            locale: true,
            status: true,
            reply: true,
            createdAt: true,
            updatedAt: true,
            article: {
              select: {
                slug: true,
                translations: { select: { locale: true, title: true } },
              },
            },
          },
        }),
        database().comment.count({ where }),
        database().comment.count({ where: { status: "PENDING" } }),
      ]);
      return Response.json(
        { items, total, pending },
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    if (resource === "content" || resource === "projects") {
      const kind = contentKinds[resource];
      if (url.searchParams.get("choices") === "1")
        return Response.json(
          await database().content.findMany({
            take: 250,
            orderBy: { updatedAt: "desc" },
            select: {
              id: true,
              kind: true,
              slug: true,
              sourceKey: true,
              serviceId: true,
              translations: { select: { locale: true, title: true } },
            },
          }),
        );
      const id = url.searchParams.get("id");
      if (id) {
        const record = await database().content.findUnique({
          where: { id: z.string().uuid().parse(id), kind },
          include: {
            translations: true,
            revisions: { orderBy: { createdAt: "desc" }, take: 15 },
          },
        });
        if (!record)
          throw new HttpError(404, kind === "PROJECT" ? "پروژه پیدا نشد" : "نوشته پیدا نشد");
        return Response.json(record);
      }
      const status = url.searchParams.get("status");
      const where: Prisma.ContentWhereInput = {
        kind,
        ...(status
          ? {
              status: z
                .enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"])
                .parse(status),
            }
          : {}),
        ...(search
          ? {
              translations: {
                some: { title: { contains: search, mode: "insensitive" } },
              },
            }
          : {}),
      };
      const [items, total] = await Promise.all([
        database().content.findMany({
          where,
          include: { translations: true },
          take,
          skip,
          orderBy: { updatedAt: "desc" },
        }),
        database().content.count({ where }),
      ]);
      return Response.json({ items, total });
    }
    if (resource === "leads") {
      const id = url.searchParams.get("id");
      if (id) {
        const leadId = z.string().uuid().parse(id);
        const db = database();
        const [lead, history] = await Promise.all([
          db.lead.findUnique({
            where: { id: leadId },
            include: { notes: { orderBy: { createdAt: "desc" } } },
          }),
          db.auditLog.findMany({
            where: { entityId: leadId, action: "lead.updated", metadata: { not: Prisma.DbNull } },
            orderBy: { createdAt: "desc" },
            take: 100,
          }),
        ]);
        if (!lead) throw new HttpError(404, "درخواست پیدا نشد.");
        const actors = await db.user.findMany({
          where: { id: { in: [...new Set(history.map((row) => row.actorId))] } },
          select: { id: true, name: true },
        });
        const names = new Map(actors.map((row) => [row.id, row.name]));
        return Response.json({ ...lead, history: history.map((row) => ({
          id: row.id, createdAt: row.createdAt, change: row.metadata, actor: names.get(row.actorId),
        })) });
      }
      const status = url.searchParams.get("status");
      const phoneSearch = normalizeDigits(search).replace(/[\s()-]/g, "");
      const where: Prisma.LeadWhereInput = {
        ...(status
          ? {
              status: z
                .enum([
                  "NEW",
                  "CONTACTED",
                  "QUALIFIED",
                  "WON",
                  "LOST",
                  "SPAM",
                  "ARCHIVED",
                ])
                .parse(status),
            }
          : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
                { receipt: { contains: search, mode: "insensitive" } },
                ...(/^\+?[0-9]+$/.test(phoneSearch)
                  ? [{ phone: { contains: phoneSearch.replace(/^\+/, "") } }]
                  : []),
              ],
            }
          : {}),
      };
      const [items, total] = await Promise.all([
        database().lead.findMany({
          where,
          take,
          skip,
          orderBy: { createdAt: "desc" },
        }),
        database().lead.count({ where }),
      ]);
      return Response.json({ items, total });
    }
    if (resource === "settings")
      return Response.json(await database().siteSetting.findMany());
    if (resource === "redirects")
      return Response.json(
        await database().redirect.findMany({
          take,
          skip,
          orderBy: { createdAt: "desc" },
        }),
      );
    if (resource === "media")
      return Response.json(
        await database().media.findMany({
          take,
          skip,
          orderBy: { createdAt: "desc" },
        }),
      );
    if (resource === "faqs")
      return Response.json(
        await database().faq.findMany({
          take: 100,
          orderBy: { position: "asc" },
        }),
      );
    if (resource === "audit")
      return Response.json(
        await database().auditLog.findMany({
          take,
          skip,
          orderBy: { createdAt: "desc" },
        }),
      );
    if (resource === "users")
      return Response.json(
        await database().user.findMany({
          select: { id: true, name: true, email: true, role: true },
        }),
      );
    if (resource === "analytics") {
      const since = new Date(Date.now() - 30 * 86400000);
      const [totals, leads] = await Promise.all([
        database().$queryRaw<{ name: string | null; path: string | null; count: number }[]>`
          SELECT name, path, sum(count)::float8 AS count FROM (
            SELECT name, path, count FROM "AnalyticsDaily"
            WHERE "day" >= ${since} AND name IN ('page_view', 'contact_click')
            UNION ALL
            SELECT name, path, count FROM "AnalyticsHourly"
            WHERE bucket >= (${since}::timestamp AT TIME ZONE 'UTC') AT TIME ZONE ${insightsZone}
              AND name IN ('page_view', 'contact_click')
          ) events
          GROUP BY GROUPING SETS ((name), (path))
        `,
        database().lead.groupBy({
          by: ["status"],
          where: { createdAt: { gte: since } },
          _count: true,
        }),
      ]);
      const events = totals.filter((row) => row.name !== null).map((row) => ({ name: row.name, _count: row.count }));
      const paths = totals.filter((row) => row.path !== null).sort((a, b) => b.count - a.count).slice(0, 20);
      return Response.json({
        events: [...events, { name: "lead_saved", _count: leads.reduce((count, row) => count + row._count, 0) }],
        paths: paths.map(({ path, count }) => ({ path, _count: count })),
        leads,
      });
    }
    throw new HttpError(404, "Unknown section");
  } catch (error) {
    return failure(error);
  }
}
export async function POST(request: Request, context: Context) {
  try {
    await assertSameOrigin(request);
    const { resource } = await context.params;
    const actor = await requireStaff(adminOnly.has(resource));
    await consumeLimit("admin:" + actor.id, 300, 300);
    const raw = await boundedJson(request, 800000);
    if (resource === "comments")
      return Response.json(await moderateComment(actor, raw));
    if (resource === "home-projects" || resource === "website-projects") {
      const isWebsite = resource === "website-projects";
      const input = portfolioCardSchema.parse(raw);
      await database().$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "Content" WHERE id = ${input.id} FOR UPDATE`;
        const project = await tx.content.findUnique({
          where: { id: input.id, kind: "PROJECT", legacy: false },
          include: { translations: { select: { locale: true } } },
        });
        if (!project) throw new HttpError(404, "پروژه پیدا نشد");
        if (actor.role !== "ADMIN" && project.status !== "DRAFT")
          throw new HttpError(
            403,
            "ویرایش کارت پروژه منتشرشده به دسترسی مدیر نیاز دارد",
          );
        await tx.content.update({
          where: { id: project.id },
          data: isWebsite
            ? {
                websiteFeatured: input.featured,
                websiteCardPosition: input.position,
                websiteCardImage: input.image || null,
              }
            : {
                featured: input.featured,
                homeCardPosition: input.position,
                homeCardImage: input.image || null,
              },
        });
        for (const locale of locales) {
          const copy = input.copy[locale];
          if (!copy) continue;
          if (!project.translations.some((translation) => translation.locale === locale))
            throw new HttpError(
              409,
              "زبان‌های پروژه تغییر کرده‌اند. صفحه را تازه کنید و دوباره ذخیره کنید.",
            );
          await tx.contentTranslation.update({
            where: { contentId_locale: { contentId: project.id, locale } },
            data: isWebsite
              ? { websiteCardTitle: copy.title, websiteCardSummary: copy.summary }
              : { homeCardTitle: copy.title, homeCardSummary: copy.summary },
          });
        }
        await tx.auditLog.create({
          data: {
            actorId: actor.id,
            action: isWebsite ? "project.website-card.saved" : "project.home-card.saved",
            entityId: project.id,
          },
        });
      });
      return Response.json({ id: input.id });
    }
    let entityId = "";
    if (resource === "content" || resource === "projects") {
      const kind = contentKinds[resource];
      const notFoundMessage = kind === "PROJECT" ? "پروژه پیدا نشد" : "نوشته پیدا نشد";
      const input = contentSchema.parse(raw);
      if (input.kind !== kind)
        throw new HttpError(
          422,
          kind === "PROJECT" ? "این بخش برای مدیریت پروژه‌هاست" : "این بخش برای مدیریت نوشته‌های بلاگ است",
        );
      if (actor.role !== "ADMIN" && input.status !== "DRAFT")
        throw new HttpError(403, "Publishing requires an administrator");
      let existing = input.id
        ? await database().content.findUnique({
            where: { id: input.id, kind },
            include: { translations: true },
          })
        : null;
      if (input.id && !existing) throw new HttpError(404, notFoundMessage);
      if (actor.role !== "ADMIN" && existing && existing.status !== "DRAFT")
        throw new HttpError(403, "Published content requires an administrator");
      const result = await database().$transaction(async (tx) => {
        if (existing) {
          await tx.$queryRaw`SELECT id FROM "Content" WHERE id = ${existing.id} FOR UPDATE`;
          const current = await tx.content.findUnique({
            where: { id: existing.id, kind },
            include: { translations: true },
          });
          if (!current) throw new HttpError(404, notFoundMessage);
          if (actor.role !== "ADMIN" && current.status !== "DRAFT")
            throw new HttpError(
              403,
              "Published content requires an administrator",
            );
          existing = current;
        }
        if (kind === "PROJECT" && input.slug !== existing?.slug && reservedProjectSlugs.has(input.slug))
          throw new HttpError(409, "این نشانی در صفحه پروژه‌ها استفاده می‌شه. نشانی دیگری انتخاب کنید.");
        if (existing && existing.slug !== input.slug) {
          await tx.faq.updateMany({
            where: { scope: contentPath(existing).slice(1) },
            data: { scope: contentPath(input).slice(1) },
          });
          for (const prefix of ["", "/en"]) {
            const source = safeInternalPath(prefix + contentPath(existing));
            const destination = safeInternalPath(prefix + contentPath(input));
            await tx.redirect.deleteMany({
              where: {
                source: destination,
              },
            });
            await tx.redirect.upsert({
              where: {
                source,
              },
              create: {
                source,
                destination,
              },
              update: {
                destination,
              },
            });
          }
        }
        const fields = {
          legacy: false,
          kind,
          slug: input.slug,
          status: input.status,
          featuredImage: input.featuredImage || null,
          ...(kind === "PROJECT" && input.homeCardImage !== undefined && {
            homeCardImage: input.homeCardImage || null,
          }),
          author: input.author,
          category: input.category,
          tags: input.tags,
          relatedIds: input.relatedIds,
          serviceId: input.serviceId || null,
          noIndex: input.noIndex || input.sample,
          featured: input.featured ?? (kind === "PROJECT" && Boolean(existing?.featured)),
          ...(kind === "PROJECT" && {
            ...(input.featured && existing?.homeCardPosition == null && { homeCardPosition: existing?.position ?? input.position }),
            projectYear: input.projectYear,
            projectClient: input.projectClient,
            projectGallery: input.projectGallery,
          }),
          sample: input.sample,
          position: input.position,
          scheduledAt:
            input.status === "SCHEDULED" ? new Date(input.scheduledAt!) : null,
          publishedAt:
            input.status === "PUBLISHED"
              ? existing?.publishedAt || new Date()
              : existing?.publishedAt || null,
        };
        const record = existing
          ? await tx.content.update({
              where: { id: existing.id },
              data: fields,
            })
          : await tx.content.create({ data: fields });
        for (const text of input.translations)
          await tx.contentTranslation.upsert({
            where: {
              contentId_locale: { contentId: record.id, locale: text.locale },
            },
            create: {
              contentId: record.id,
              ...text,
              body: text.body as Prisma.InputJsonValue,
              bodyText: documentText(text.body as RichNode),
            },
            update: {
              ...text,
              body: text.body as Prisma.InputJsonValue,
              bodyText: documentText(text.body as RichNode),
            },
          });
        await tx.contentTranslation.deleteMany({
          where: {
            contentId: record.id,
            locale: { notIn: input.translations.map((t) => t.locale) },
          },
        });
        await tx.contentRevision.create({
          data: {
            contentId: record.id,
            actorId: actor.id,
            snapshot: input as unknown as Prisma.InputJsonValue,
          },
        });
        await tx.auditLog.create({
          data: {
            actorId: actor.id,
            action: "content.saved",
            entityId: record.id,
            metadata: { kind, status: input.status },
          },
        });
        return record;
      });
      return Response.json({ id: result.id });
    }
    if (resource === "leads") {
      const input = z
        .object({
          id: z.string().uuid(),
          status: z
            .enum([
              "NEW",
              "CONTACTED",
              "QUALIFIED",
              "WON",
              "LOST",
              "SPAM",
              "ARCHIVED",
            ])
            .optional(),
          note: z.string().trim().min(1).max(5000).optional(),
        })
        .parse(raw);
      await database().$transaction(async (tx) => {
        const [previous] = await tx.$queryRaw<{ status: LeadStatus }[]>`
          SELECT status FROM "Lead" WHERE id = ${input.id} FOR UPDATE
        `;
        if (!previous) throw new HttpError(404, "درخواست پیدا نشد.");
        const changed = input.status && previous.status !== input.status;
        if (changed)
          await tx.lead.update({
            where: { id: input.id },
            data: { status: input.status },
          });
        if (input.note)
          await tx.leadNote.create({
            data: { leadId: input.id, actorId: actor.id, body: input.note },
          });
        await tx.auditLog.create({
          data: {
            actorId: actor.id,
            action: "lead.updated",
            entityId: input.id,
            ...(changed ? { metadata: { from: previous.status, to: input.status } } : {}),
          },
        });
      });
      return Response.json({ id: input.id });
    }
    if (resource === "portfolio-display") {
      const input = z.object({ key: z.enum(portfolioExampleKeys), value: z.boolean() }).parse(raw);
      await database().$transaction([
        database().siteSetting.upsert({
          where: { key: input.key }, create: input, update: { value: input.value },
        }),
        database().auditLog.create({
          data: { actorId: actor.id, action: "portfolio.display.saved", entityId: input.key },
        }),
      ]);
      return Response.json(input);
    }
    if (resource === "settings") {
      const input = z
        .object({
          key: z.enum([
            "contact.phone",
            "contact.email",
            "contact.address.fa",
            "contact.address.en",
            "social.instagram",
            "social.telegram",
            "social.bale",
          ]),
          value: z.string().trim().max(500),
        })
        .parse(raw);
      if (input.key.startsWith("social.") && input.value) {
        const domains: Record<string, string[]> = {
          "social.instagram": ["instagram.com", "www.instagram.com"],
          "social.telegram": ["t.me"],
          "social.bale": ["ble.ir"],
        };
        const url = z.url().parse(input.value);
        const parsed = new URL(url);
        if (
          parsed.protocol !== "https:" ||
          !domains[input.key]?.includes(parsed.hostname) ||
          parsed.username ||
          parsed.password ||
          parsed.port ||
          !/^\/[a-zA-Z0-9_.@/-]+$/.test(parsed.pathname) ||
          parsed.search ||
          parsed.hash
        )
          throw new HttpError(422, "Enter this network's official profile URL");
      }
      if (input.key === "contact.phone" && input.value) {
        input.value = normalizeDigits(input.value).replace(/[\s()-]/g, "");
        z.string()
          .regex(/^\+?[0-9]{7,15}$/)
          .parse(input.value);
      }
      if (input.key === "contact.email" && input.value)
        z.email().parse(input.value);
      await database().siteSetting.upsert({
        where: { key: input.key },
        create: input,
        update: { value: input.value },
      });
      entityId = input.key;
    } else if (resource === "redirects") {
      if (
        typeof raw === "object" &&
        raw &&
        "action" in raw &&
        raw.action === "remove"
      ) {
        const input = z.object({ id: z.string().uuid() }).parse(raw);
        await database().$transaction([
          database().redirect.delete({ where: { id: input.id } }),
          database().auditLog.create({
            data: {
              actorId: actor.id,
              action: "redirect.removed",
              entityId: input.id,
            },
          }),
        ]);
        return Response.json({ ok: true });
      }
      const input = z
        .object({
          source: z.string().max(300),
          destination: z.string().max(300),
          permanent: z.boolean().default(true),
        })
        .parse(raw);
      const source = safeInternalPath(input.source),
        destination = safeInternalPath(input.destination);
      if (
        source === destination ||
        /[?#]/.test(source) ||
        /^\/(?:en\/|fa\/)?(api|admin|media|_next)(\/|$)/.test(source)
      )
        throw new HttpError(422, "Invalid redirect source");
      let target = destination;
      const visited = new Set([source]);
      for (let depth = 0; depth < 8; depth++) {
        const pathname = target.split(/[?#]/, 1)[0];
        if (visited.has(pathname)) throw new HttpError(422, "Redirect cycle");
        visited.add(pathname);
        const next = await database().redirect.findUnique({
          where: { source: pathname },
        });
        if (!next) break;
        target = safeInternalPath(next.destination);
        if (depth === 7) throw new HttpError(422, "Redirect chain too long");
      }
      const record = await database().redirect.upsert({
        where: { source },
        create: { source, destination, permanent: input.permanent },
        update: { destination, permanent: input.permanent },
      });
      entityId = record.id;
    } else if (resource === "faqs") {
      const input = z
        .object({
          id: z.string().uuid().optional(),
          scope: z
            .string()
            .regex(/^[\p{L}\p{N}/-]+$/u)
            .max(160),
          locale: z.enum(["fa", "en"]),
          question: z.string().trim().min(3).max(300),
          answer: z.string().trim().min(5).max(5000),
          published: z.boolean(),
          position: z.number().int().min(0).max(1000),
        })
        .parse(raw);
      if (actor.role !== "ADMIN" && input.published)
        throw new HttpError(403, "Publishing requires an administrator");
      if (
        actor.role !== "ADMIN" &&
        input.id &&
        (await database().faq.findUnique({ where: { id: input.id } }))
          ?.published
      )
        throw new HttpError(403, "Published content requires an administrator");
      const record = await database().$transaction(async (tx) => {
        if (input.id) {
          await tx.$queryRaw`SELECT id FROM "Faq" WHERE id = ${input.id} FOR UPDATE`;
          const current = await tx.faq.findUnique({ where: { id: input.id } });
          if (!current) throw new HttpError(404, "FAQ not found");
          if (actor.role !== "ADMIN" && current.published)
            throw new HttpError(
              403,
              "Published content requires an administrator",
            );
          return tx.faq.update({ where: { id: input.id }, data: input });
        }
        return tx.faq.create({ data: input });
      });
      entityId = record.id;
    } else if (resource === "users") {
      const input = z
        .object({ id: z.string(), role: z.enum(["ADMIN", "EDITOR"]) })
        .parse(raw);
      if (input.id === actor.id && input.role !== "ADMIN")
        throw new HttpError(
          422,
          "You cannot remove your own administrator access",
        );
      await database().$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "User" WHERE role = 'ADMIN' ORDER BY id FOR UPDATE`;
        const liveActor = await tx.user.findUnique({ where: { id: actor.id } });
        if (liveActor?.role !== "ADMIN")
          throw new HttpError(403, "Administrator access required");
        const target = await tx.user.findUnique({ where: { id: input.id } });
        if (
          target?.role === "ADMIN" &&
          input.role !== "ADMIN" &&
          (await tx.user.count({ where: { role: "ADMIN" } })) <= 1
        )
          throw new HttpError(422, "At least one administrator must remain");
        await tx.user.update({
          where: { id: input.id },
          data: { role: input.role },
        });
      });
      entityId = input.id;
    } else throw new HttpError(404, "Unknown section");
    await database().auditLog.create({
      data: { actorId: actor.id, action: resource + ".saved", entityId },
    });
    return Response.json({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
