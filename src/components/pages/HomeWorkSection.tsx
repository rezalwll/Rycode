import type { CSSProperties } from "react";
import { getTranslations } from "@/lib/i18n-server";
import { ProgressLink as Link } from "@/components/ProgressLink";
import { Reveal, SplitText } from "@/components/Motion";
import { referenceStyles } from "@/styles/reference-styles";
import { listPublishedContent, siteSettings } from "@/server/content";
import { ProjectCardArtwork } from "@/components/content/ProjectCardArtwork";
import cardStyles from "@/components/content/ProjectCardArtwork.module.css";
import { HomeProjectStack } from "./HomeProjectStack";

const homeExamples = [
  {
    slug: "finance-saas-website",
    image: "/assets/5c389cc347701526.png",
    title: "Finance SaaS Website",
    summary:
      "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
  },
  {
    slug: "ai-automation-platform",
    image: "/assets/c055dfbc646842dc.png",
    title: "AI Automation Platform",
    summary:
      "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
  },
  {
    slug: "fashion-ecommerce",
    image: "/assets/139099262b4af3c7.png",
    title: "Fashion Ecommerce",
    summary:
      "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
  },
  {
    slug: "logistics-company",
    image: "/assets/9e6a623a95964bcc.png",
    title: "Logistics Company",
    summary:
      "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
  },
  {
    slug: "creative-agency",
    image: "/assets/975c8c2047116118.png",
    title: "Creative Agency",
    summary:
      "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
  },
];

export async function HomeWorkSection({
  placement = "home",
}: {
  placement?: "home" | "website";
}) {
  const { t, locale, href } = await getTranslations();
  const isWebsite = placement === "website";
  const exampleKey = isWebsite
    ? "portfolio.websiteExamples"
    : "portfolio.homeExamples";
  const [{ items }, settings] = await Promise.all([
    listPublishedContent("PROJECT", locale, { projectPlacement: placement }),
    siteSettings(),
  ]);
  if (!items.length && settings[exampleKey] === false) {
    return isWebsite ? (
      <div id="build-work" className={cardStyles.websiteSection} />
    ) : null;
  }
  const homeCards = items.length
    ? items.slice(0, 3).map((item) => ({
        slug: item.slug,
        image: item.homeCard?.image ?? item.image,
        imageAlt: item.homeCard?.image && item.homeCard.image !== item.image ? "" : item.imageAlt,
        title: item.homeCard?.title ?? item.title,
        summary: item.homeCard?.summary ?? item.summary,
      }))
    : homeExamples.map(({ slug, image, title, summary }) => ({
        slug,
        image,
        title: t(title),
        summary: t(summary),
        imageAlt: "",
      }));
  const numberFormat = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  const section = (
    <section
      className={isWebsite ? `framer-1udbsna ${cardStyles.websiteSection}` : "framer-1udbsna"}
      data-framer-name="Work Section"
      id={isWebsite ? "build-work" : "Work Section"}
    >
      <div className="framer-1kn21x8" data-framer-name="Container">
        <div className="framer-ol3tf0" data-framer-name="Content">
          <Reveal
            className="framer-rxknkg"
            data-framer-name="Tag & Title"
            style={referenceStyles.s5916c9ffdd}
            as="div"
            from="translateY(24px)"
            duration={1200}
            easing="cubic-bezier(.22,1,.36,1)"
          >
            <div
              className="framer-14zfqxv-container"
              data-code-component-plugin-id="84d4c1"
            >
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s74a84b5217}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s199340d136}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s78db03cecf}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
            </div>
          </Reveal>
          {!isWebsite ? (
            <HomeProjectStack>
              {homeCards.map((card, index) => (
                <li
                  key={card.slug}
                  style={{ "--project-card-index": index } as CSSProperties}
                >
                  <Link className={cardStyles.link} href={href("/work/" + card.slug)}>
                    <ProjectCardArtwork
                      image={card.image}
                      imageAlt={card.imageAlt}
                      title={card.title}
                      summary={card.summary}
                      locale={locale}
                      number={numberFormat.format(index + 1)}
                      stacked
                    />
                  </Link>
                </li>
              ))}
            </HomeProjectStack>
          ) : items.length > 0 ? (
            <div className={cardStyles.grid} data-project-cards>
              {items.slice(0, 3).map((item) => {
                const card = item.websiteCard;
                return (
                  <Link
                    key={item.id}
                    className={cardStyles.link}
                    href={href("/work/" + item.slug)}
                  >
                    <ProjectCardArtwork
                      image={card?.image ?? item.image}
                      imageAlt={card?.image === item.image ? item.imageAlt : ""}
                      title={card?.title ?? item.title}
                      summary={card?.summary ?? item.summary}
                      locale={locale}
                    />
                  </Link>
                );
              })}
            </div>
          ) : (
          <Reveal
            className="framer-1n0hkwf"
            data-framer-name="Card Wrapper"
            style={referenceStyles.s5916c9ffdd}
            as="div"
            from="translateY(200px)"
          >
            <div className="framer-6417t0" style={referenceStyles.s3bfbf70438}>
              <Link
                className="framer-1vpaxug framer-lux5qc"
                href={href("/work/finance-saas-website")}
              >
                <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                  <div className="framer-5nv4xy-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1vmciqn w-full!"
                      data-framer-name="Variant 2"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1130"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/c4ece3fc79887f38.png 512w, /assets/1264e45ed8314c48.png 1024w, /assets/5c389cc347701526.png 1500w"
                              src="/assets/5c389cc347701526.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("01")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Finance SaaS Website")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                  <div className="framer-5nv4xy-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-x5bm98 w-full!"
                      data-framer-name="Variant 4"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1130"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/c4ece3fc79887f38.png 512w, /assets/1264e45ed8314c48.png 1024w, /assets/5c389cc347701526.png 1500w"
                              src="/assets/5c389cc347701526.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("01")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Finance SaaS Website")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="1130"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/c4ece3fc79887f38.png 512w, /assets/1264e45ed8314c48.png 1024w, /assets/5c389cc347701526.png 1500w"
                                src="/assets/5c389cc347701526.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Finance SaaS Website")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                  <div className="framer-5nv4xy-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-11fuext w-full!"
                      data-framer-name="Variant 3"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1130"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/c4ece3fc79887f38.png 512w, /assets/1264e45ed8314c48.png 1024w, /assets/5c389cc347701526.png 1500w"
                              src="/assets/5c389cc347701526.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("01")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Finance SaaS Website")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="1130"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/c4ece3fc79887f38.png 512w, /assets/1264e45ed8314c48.png 1024w, /assets/5c389cc347701526.png 1500w"
                                src="/assets/5c389cc347701526.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Finance SaaS Website")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div
              className="framer-h5h9lj"
              id="01"
              style={referenceStyles.s3bfbf70438}
            >
              <Link
                className="framer-1buat3o framer-lux5qc"
                href={href("/work/ai-automation-platform")}
              >
                <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                  <div className="framer-1aj1k1s-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1vmciqn w-full!"
                      data-framer-name="Variant 2"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1200"
                              height="1200"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/6e3bd1574d35b3ad.png 512w, /assets/f12edc0fa176090e.png 1024w, /assets/c055dfbc646842dc.png 1200w"
                              src="/assets/c055dfbc646842dc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("02")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("AI Automation Platform")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                  <div className="framer-1aj1k1s-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-x5bm98 w-full!"
                      data-framer-name="Variant 4"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1200"
                              height="1200"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/6e3bd1574d35b3ad.png 512w, /assets/f12edc0fa176090e.png 1024w, /assets/c055dfbc646842dc.png 1200w"
                              src="/assets/c055dfbc646842dc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("02")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("AI Automation Platform")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1200"
                                height="1200"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/6e3bd1574d35b3ad.png 512w, /assets/f12edc0fa176090e.png 1024w, /assets/c055dfbc646842dc.png 1200w"
                                src="/assets/c055dfbc646842dc.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("AI Automation Platform")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                  <div className="framer-1aj1k1s-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-11fuext w-full!"
                      data-framer-name="Variant 3"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1200"
                              height="1200"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/6e3bd1574d35b3ad.png 512w, /assets/f12edc0fa176090e.png 1024w, /assets/c055dfbc646842dc.png 1200w"
                              src="/assets/c055dfbc646842dc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("02")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("AI Automation Platform")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1200"
                                height="1200"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/6e3bd1574d35b3ad.png 512w, /assets/f12edc0fa176090e.png 1024w, /assets/c055dfbc646842dc.png 1200w"
                                src="/assets/c055dfbc646842dc.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("AI Automation Platform")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div
              className="framer-8nep2b"
              id="02"
              style={referenceStyles.s3bfbf70438}
            >
              <Link
                className="framer-91j8dg framer-lux5qc"
                href={href("/work/fashion-ecommerce")}
              >
                <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                  <div className="framer-17gxk0h-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1vmciqn w-full!"
                      data-framer-name="Variant 2"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d2b0ff9756c92df5.png 512w, /assets/3b929f659b425fd5.png 1024w, /assets/139099262b4af3c7.png 1500w"
                              src="/assets/139099262b4af3c7.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("03")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Fashion Ecommerce")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                  <div className="framer-17gxk0h-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-x5bm98 w-full!"
                      data-framer-name="Variant 4"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d2b0ff9756c92df5.png 512w, /assets/3b929f659b425fd5.png 1024w, /assets/139099262b4af3c7.png 1500w"
                              src="/assets/139099262b4af3c7.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("03")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Fashion Ecommerce")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="841"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d2b0ff9756c92df5.png 512w, /assets/3b929f659b425fd5.png 1024w, /assets/139099262b4af3c7.png 1500w"
                                src="/assets/139099262b4af3c7.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Fashion Ecommerce")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                  <div className="framer-17gxk0h-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-11fuext w-full!"
                      data-framer-name="Variant 3"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d2b0ff9756c92df5.png 512w, /assets/3b929f659b425fd5.png 1024w, /assets/139099262b4af3c7.png 1500w"
                              src="/assets/139099262b4af3c7.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("03")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Fashion Ecommerce")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="841"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d2b0ff9756c92df5.png 512w, /assets/3b929f659b425fd5.png 1024w, /assets/139099262b4af3c7.png 1500w"
                                src="/assets/139099262b4af3c7.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Fashion Ecommerce")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div
              className="framer-1gsocj0"
              id="03"
              style={referenceStyles.s3bfbf70438}
            >
              <Link
                className="framer-ckje05 framer-lux5qc"
                href={href("/work/logistics-company")}
              >
                <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                  <div className="framer-10785oj-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1vmciqn w-full!"
                      data-framer-name="Variant 2"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d9d680eec294ef15.png 512w, /assets/b5e27e1796452b7d.png 1024w, /assets/9e6a623a95964bcc.png 1500w"
                              src="/assets/9e6a623a95964bcc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("04")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Logistics Company")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                  <div className="framer-10785oj-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-x5bm98 w-full!"
                      data-framer-name="Variant 4"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d9d680eec294ef15.png 512w, /assets/b5e27e1796452b7d.png 1024w, /assets/9e6a623a95964bcc.png 1500w"
                              src="/assets/9e6a623a95964bcc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("04")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Logistics Company")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="841"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d9d680eec294ef15.png 512w, /assets/b5e27e1796452b7d.png 1024w, /assets/9e6a623a95964bcc.png 1500w"
                                src="/assets/9e6a623a95964bcc.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Logistics Company")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                  <div className="framer-10785oj-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-11fuext w-full!"
                      data-framer-name="Variant 3"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="841"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d9d680eec294ef15.png 512w, /assets/b5e27e1796452b7d.png 1024w, /assets/9e6a623a95964bcc.png 1500w"
                              src="/assets/9e6a623a95964bcc.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("04")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Logistics Company")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="841"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d9d680eec294ef15.png 512w, /assets/b5e27e1796452b7d.png 1024w, /assets/9e6a623a95964bcc.png 1500w"
                                src="/assets/9e6a623a95964bcc.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Logistics Company")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div className="framer-dwgcs" id="04">
              <Link
                className="framer-eqcou6 framer-lux5qc"
                href={href("/work/creative-agency")}
              >
                <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                  <div className="framer-1r2t7rb-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1vmciqn w-full!"
                      data-framer-name="Variant 2"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1875"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d55e9eee9ea8cb44.png 819w, /assets/975c8c2047116118.png 1500w"
                              src="/assets/975c8c2047116118.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("05")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Creative Agency")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                  <div className="framer-1r2t7rb-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-x5bm98 w-full!"
                      data-framer-name="Variant 4"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1875"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d55e9eee9ea8cb44.png 819w, /assets/975c8c2047116118.png 1500w"
                              src="/assets/975c8c2047116118.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("05")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Creative Agency")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="1875"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d55e9eee9ea8cb44.png 819w, /assets/975c8c2047116118.png 1500w"
                                src="/assets/975c8c2047116118.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Creative Agency")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                  <div className="framer-1r2t7rb-container">
                    <div
                      className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-11fuext w-full!"
                      data-framer-name="Variant 3"
                      style={referenceStyles.sbc989dc343}
                    >
                      <div
                        className="framer-1crex6q"
                        data-framer-name="Image"
                        style={referenceStyles.sbc989dc343}
                      >
                        <div
                          className="framer-1qqezkx"
                          style={referenceStyles.s3d15f10c59}
                        >
                          <div
                            data-framer-background-image-wrapper="true"
                            style={referenceStyles.s8a54025f8d}
                          >
                            <img
                              decoding="async"
                              width="1500"
                              height="1875"
                              sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                              srcSet="/assets/d55e9eee9ea8cb44.png 819w, /assets/975c8c2047116118.png 1500w"
                              src="/assets/975c8c2047116118.png"
                              alt={t("Image")}
                              className="w-full! h-full!"
                              style={referenceStyles.s258149b79d}
                            />
                          </div>
                        </div>
                        <div
                          className="framer-10vim37"
                          data-framer-name="Layer"
                          style={referenceStyles.s472d7cdf86}
                        ></div>
                      </div>
                      <div
                        className="framer-1oq7wyn"
                        data-framer-name="Title Wrapper"
                        style={referenceStyles.sb9473ab68e}
                      >
                        <div
                          className="framer-18pgrnb"
                          data-framer-component-type="RichTextContainer"
                          style={referenceStyles.s17c99b3f1b}
                        >
                          <h2
                            className="framer-text framer-styles-preset-eiwrr4"
                            data-styles-preset="uizb2JBlh"
                            dir="auto"
                            style={referenceStyles.s0b5b49610b}
                          >
                            {t("05")}
                          </h2>
                        </div>
                        <div
                          className="framer-ahnkoi"
                          data-framer-name="Tittle & DEscription"
                        >
                          <div
                            className="framer-52e6s5"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.see41b2de46}
                          >
                            <h3
                              className="framer-text framer-styles-preset-1n8fd82"
                              data-styles-preset="rjlO_9pBI"
                              dir="auto"
                              style={referenceStyles.s014a368608}
                            >
                              {t("Creative Agency")}
                            </h3>
                          </div>
                          <div
                            className="framer-86or56"
                            data-framer-component-type="RichTextContainer"
                            style={referenceStyles.s3a05f9f9c1}
                          >
                            <p
                              className="framer-text framer-styles-preset-egbnuh"
                              data-styles-preset="X1PtepQgO"
                              dir="auto"
                              style={referenceStyles.s833ee3534c}
                            >
                              {t(
                                "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="framer-hrddsa"
                        data-framer-name="Hover"
                        style={referenceStyles.s888a330fb5}
                      >
                        <div className="framer-1qyebu1">
                          <div
                            className="framer-170e1mz"
                            style={referenceStyles.sbc989dc343}
                          >
                            <div
                              data-framer-background-image-wrapper="true"
                              style={referenceStyles.s8a54025f8d}
                            >
                              <img
                                decoding="async"
                                width="1500"
                                height="1875"
                                sizes="(min-width: 1200px) max(min(max(100vw - 60px, 1px), 1120px), 1px), (max-width: 767.98px) max(max(min(100vw - 40px, 1120px), 1px), max(max(min(100vw - 40px, 1120px), 1px) * 0.65, 1px)), (min-width: 768px) and (max-width: 1199.98px) max(max(min(max(100vw - 60px, 1px), 1120px), 1px), max(max(min(max(100vw - 60px, 1px), 1120px), 1px) * 0.65, 1px))"
                                srcSet="/assets/d55e9eee9ea8cb44.png 819w, /assets/975c8c2047116118.png 1500w"
                                src="/assets/975c8c2047116118.png"
                                alt={t("Image")}
                                className="w-full! h-full!"
                                style={referenceStyles.s258149b79d}
                              />
                            </div>
                          </div>
                          <div
                            className="framer-6aujbd"
                            data-framer-name="Layer"
                            style={referenceStyles.se1fb606277}
                          ></div>
                        </div>
                        <div
                          className="framer-jkza45"
                          data-framer-name="Title Wrapper"
                          style={referenceStyles.s2d22c5c87a}
                        >
                          <div
                            className="framer-16pyk2f"
                            data-framer-name="Tittle & DEscription"
                          >
                            <div
                              className="framer-1e59ee2"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.see41b2de46}
                            >
                              <h3
                                className="framer-text framer-styles-preset-1n8fd82"
                                data-styles-preset="rjlO_9pBI"
                                dir="auto"
                                style={referenceStyles.s014a368608}
                              >
                                {t("Creative Agency")}
                              </h3>
                            </div>
                            <div
                              className="framer-p3dpy"
                              data-framer-component-type="RichTextContainer"
                              style={referenceStyles.s3a05f9f9c1}
                            >
                              <p
                                className="framer-text framer-styles-preset-egbnuh"
                                data-styles-preset="X1PtepQgO"
                                dir="auto"
                                style={referenceStyles.s833ee3534c}
                              >
                                {t(
                                  "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </Reveal>
          )}
        </div>
      </div>
    </section>
  );
  return isWebsite ? (
    <div className="home-colorful framer-HujZo contents!">{section}</div>
  ) : section;
}
