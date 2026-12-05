import assert from "node:assert/strict";
import { load } from "cheerio";
import { services } from "../src/content/services.ts";
import { specialtyServices } from "../src/content/specialty-services.ts";
import { localizedHref } from "../src/lib/service-routes.ts";

export async function verifySpecialtyServices(base) {
  async function document(path, status = 200) {
    const response = await fetch(base + path);
    assert.equal(response.status, status, path);
    return load(await response.text());
  }
  const sitemapResponse = await fetch(base + "/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const sitemap = load(await sitemapResponse.text(), { xml: true });
  const sitemapUrls = new Set(
    sitemap("loc")
      .toArray()
      .map((node) => sitemap(node).text()),
  );

  const catalog = await document("/services");
  const groups = new Set(
    catalog("main a[data-service-card]")
      .toArray()
      .map((node) => catalog(node).attr("href")),
  );
  assert.deepEqual(
    groups,
    new Set(services.map(({ id }) => localizedHref("/services/" + id, "fa"))),
  );
  assert.equal(groups.size, 7, "the seven parent groups remain in the catalog");

  const titles = new Set();
  const descriptions = new Set();
  for (const service of specialtyServices) {
    const sourcePath = "/services/" + service.slug;
    const path = localizedHref(sourcePath, "fa");
    const englishPath = localizedHref(sourcePath, "en");
    const isBilingual = service.slug === "windows-software-development";
    const $ = await document(path);

    assert.equal($("html").attr("lang"), "fa");
    assert.equal($("html").attr("dir"), "rtl");
    assert.equal($("main h1").length, 1);
    assert.ok($("main h1").text().trim());
    assert.equal($("link[rel='canonical']").attr("href"), base + path);
    const description = $("meta[name='description']").attr("content");
    assert.ok(description && description.length >= 50, path + " description");
    titles.add($("title").text());
    descriptions.add(description);

    const parentPath = localizedHref("/services/" + service.parent, "fa");
    assert.ok(
      $("main a")
        .toArray()
        .some((node) => $(node).attr("href") === parentPath),
      path + " links to its parent",
    );
    assert.ok(
      $("main form").length || $("main a[href^='/contact?service=']").length,
      path + " offers an inquiry",
    );
    assert.ok($("main details > summary").length >= 3, path + " offers FAQs");
    for (const node of $("main a[href^='#']").toArray()) {
      const href = $(node).attr("href");
      assert.ok(
        $("[id]")
          .toArray()
          .some((item) => $(item).attr("id") === href.slice(1)),
        path + " anchor " + href,
      );
    }

    assert.ok(sitemapUrls.has(base + path));
    assert.equal(sitemapUrls.has(base + englishPath), isBilingual);
    assert.equal(
      $("link[hreflang='en']").attr("href"),
      isBilingual ? base + englishPath : undefined,
    );
    const english = await document(englishPath, isBilingual ? 200 : 404);
    assert.equal(english("html").attr("lang"), "en");
    if (isBilingual) {
      assert.equal(
        english("link[rel='canonical']").attr("href"),
        base + englishPath,
      );
      for (const [locale, destination] of [
        ["fa", path],
        ["en", englishPath],
      ]) {
        const alias = await fetch(
          base + (locale === "en" ? "/en" : "") + sourcePath,
          { redirect: "manual" },
        );
        assert.equal(alias.status, 308);
        assert.equal(
          new URL(alias.headers.get("location"), base).pathname,
          destination,
        );
      }
    }
  }
  assert.equal(titles.size, specialtyServices.length);
  assert.equal(descriptions.size, specialtyServices.length);
  console.log(
    "PASS: seven service groups, four specialty pages, FAQ and inquiry links, bilingual Windows page, canonical redirects and sitemap.",
  );
}
