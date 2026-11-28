import { getTranslations } from "@/lib/i18n-server";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { ProcessSection } from "@/components/ProcessSection";
import { referenceStyles } from "@/styles/reference-styles";
import styles from "./HomeProcessSection.module.css";

export async function HomeProcessSection() {
  const { t, locale, href } = await getTranslations();
  return (
    <ProcessSection
      className="framer-nc16a8"
      data-framer-name="Process Section"
      aria-labelledby="home-process-title"
      id="Process Section"
    >
      <div className="ssr-variant">
        <div className="framer-u10ewl" aria-hidden="true">
          <div
            data-framer-background-image-wrapper="true"
            style={referenceStyles.s8a54025f8d}
          >
            <img
              decoding="async"
              width="1200"
              height="220"
              src="/brand/rycode-watermark.svg?v=3498db"
              alt=""
              className="w-full! h-full!"
              style={referenceStyles.s1100a320a2}
            />
          </div>
        </div>
      </div>
      <div className="framer-1k2skyl" data-framer-name="Container">
        <div className="framer-dm4dxe" data-framer-name="Content">
          <div className="framer-1jo4ukt" data-framer-name="Sticky">
            <Reveal
              className={styles.intro}
              as="header"
              duration={650}
              initialOpacity={0.55}
            >
              <div>
                <h2 id="home-process-title">
                  {locale === "fa"
                    ? "از ایده تا تجربهٔ دیجیتال"
                    : "From idea to digital experience"}{" "}
                  <span>
                    {locale === "fa"
                      ? "برای برندهایی که می‌خواهند رشد کنند"
                      : "For brands ready to grow"}
                  </span>
                </h2>
                <p>
                  {locale === "fa"
                    ? "تجربه‌هایی می‌سازیم که به برندها کمک می‌کند با مخاطبانشان ارتباط بگیرند و متمایز شوند"
                    : "We build experiences that help brands connect with their audiences and stand out."}
                </p>
              </div>
              <Link href={href("/contact")} data-fill-button>
                {t("Contact Us")}
              </Link>
            </Reveal>
            <Reveal
              className="framer-1j0zs3p"
              data-framer-name="Card Wrapper"
              style={referenceStyles.s5916c9ffdd}
              as="div"
              from="translateY(200px)"
            >
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <div
                  className="framer-1sadnpo-container"
                  style={referenceStyles.sdcc09c7e0d}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-10tnql"
                    data-framer-name="Variant 1"
                    style={referenceStyles.s4b1e815eaa}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/69872f1a957155d3.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("01 — Discover")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Understanding your goals, audience, and opportunities before every decision.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <div
                  className="framer-1sadnpo-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-koyefg w-full!"
                    data-framer-name="Variant 5"
                    style={referenceStyles.s1f865e87e1}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/69872f1a957155d3.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("01 — Discover")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Understanding your goals, audience, and opportunities before every decision.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <div
                  className="framer-1sadnpo-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-10tnql"
                    data-framer-name="Variant 1"
                    style={referenceStyles.s4b1e815eaa}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          width="192"
                          height="192"
                          src="/assets/69872f1a957155d3.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("01 — Discover")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Understanding your goals, audience, and opportunities before every decision.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <div
                  className="framer-12amyrw-container"
                  style={referenceStyles.s9432c0989a}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1tnxi83"
                    data-framer-name="Variant 2"
                    style={referenceStyles.s0088626c0b}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/84733fda4a52228a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("02 — Design")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Crafting intuitive experiences that balance beauty, usability, and performance.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <div
                  className="framer-12amyrw-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1qy738s w-full!"
                    data-framer-name="Variant 5"
                    style={referenceStyles.scacd1b083c}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/84733fda4a52228a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("02 — Design")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Crafting intuitive experiences that balance beauty, usability, and performance.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <div
                  className="framer-12amyrw-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1tnxi83"
                    data-framer-name="Variant 2"
                    style={referenceStyles.s0088626c0b}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          width="192"
                          height="192"
                          src="/assets/84733fda4a52228a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("02 — Design")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Crafting intuitive experiences that balance beauty, usability, and performance.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <div
                  className="framer-1itxpwx-container"
                  style={referenceStyles.s98af6ef072}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1y2daa1"
                    data-framer-name="Variant 3"
                    style={referenceStyles.s92892685fc}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/51387f2546e8ab17.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("03 — Develop")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Building scalable no-code websites with precision, speed, and flexibility.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <div
                  className="framer-1itxpwx-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-koyefg w-full!"
                    data-framer-name="Variant 6"
                    style={referenceStyles.s1f865e87e1}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/51387f2546e8ab17.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("03 — Develop")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Building scalable no-code websites with precision, speed, and flexibility.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <div
                  className="framer-1itxpwx-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1y2daa1"
                    data-framer-name="Variant 3"
                    style={referenceStyles.s92892685fc}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          width="192"
                          height="192"
                          src="/assets/51387f2546e8ab17.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sd1b612ddae}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.sbb6a8b195d}
                        >
                          {t("03 — Develop")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sefbf82470d}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s0c39c3123b}
                        >
                          {t(
                            "Building scalable no-code websites with precision, speed, and flexibility.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <div
                  className="framer-1refysd-container"
                  style={referenceStyles.s8156ecfdec}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1utqbr4"
                    data-framer-name="Variant 4"
                    style={referenceStyles.s0088626c0b}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/11e1d43b7ba9a78a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("04 — Launch")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Delivering a polished digital experience ready to grow your business.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <div
                  className="framer-1refysd-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1qy738s w-full!"
                    data-framer-name="Variant 5"
                    style={referenceStyles.scacd1b083c}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="192"
                          height="192"
                          src="/assets/11e1d43b7ba9a78a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("04 — Launch")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Delivering a polished digital experience ready to grow your business.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <div
                  className="framer-1refysd-container"
                  style={referenceStyles.s042daa9eb6}
                >
                  <div
                    className="framer-kyd25 framer-ge77Z framer-9qjuV framer-10tnql framer-v-1utqbr4"
                    data-framer-name="Variant 4"
                    style={referenceStyles.s0088626c0b}
                  >
                    <div className="framer-cmf096">
                      <div
                        data-framer-background-image-wrapper="true"
                        style={referenceStyles.s8a54025f8d}
                      >
                        <img
                          decoding="async"
                          width="192"
                          height="192"
                          src="/assets/11e1d43b7ba9a78a.png"
                          alt={t("Icon")}
                          className="w-full! h-full!"
                          style={referenceStyles.s1100a320a2}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-2kq18k"
                      data-framer-name="Title & Details"
                    >
                      <div
                        className="framer-spfz6a"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.sa04f18bfa2}
                      >
                        <h5
                          className="framer-text framer-styles-preset-uttc6m"
                          data-styles-preset="lllneI4EJ"
                          dir="auto"
                          style={referenceStyles.s0c86264d05}
                        >
                          {t("04 — Launch")}
                        </h5>
                      </div>
                      <div
                        className="framer-138i8i5"
                        data-framer-component-type="RichTextContainer"
                        style={referenceStyles.s3a05f9f9c1}
                      >
                        <p
                          className="framer-text framer-styles-preset-12928c1"
                          data-styles-preset="V0V25Na8R"
                          dir="auto"
                          style={referenceStyles.s833ee3534c}
                        >
                          {t(
                            "Delivering a polished digital experience ready to grow your business.",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <div
            className="framer-scmzq hidden-1fs2pis hidden-1bcn26v"
            data-framer-name="Feature - One"
            id="feature-one"
          ></div>
          <div
            className="framer-11nf8hc hidden-1fs2pis hidden-1bcn26v"
            data-framer-name="Feature - Two"
            id="feature-two"
          ></div>
          <div
            className="framer-1xgskgm hidden-1fs2pis hidden-1bcn26v"
            data-framer-name="Feature - Three"
            id="feature-three"
          ></div>
          <div
            className="framer-w8udll hidden-1fs2pis hidden-1bcn26v"
            data-framer-name="Feature - Four"
            id="feature-four"
          ></div>
        </div>
      </div>
    </ProcessSection>
  );
}
