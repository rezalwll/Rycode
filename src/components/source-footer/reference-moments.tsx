import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { Link } from "./link";
import { LogoMark } from "./logo";
import { referenceCopy } from "./reference-copy";
import { LogoWordmark } from "./wordmark";

const phoneShowcase = [
  {
    title: "Web design",
    image: "/brand/source-footer/phone-showcase-web.webp",
    href: "/services/build",
  },
  {
    title: "Automation",
    image: "/brand/source-footer/phone-automation.webp",
    href: "/services/connect",
  },
  {
    title: "Online stores",
    image: "/brand/source-footer/phone-showcase-store.webp",
    href: "/services/build#build-work",
    faHref: "/services/build#website-types",
  },
  {
    title: "Apps",
    image: "/brand/source-footer/phone-showcase-app.webp",
    href: "/services/software",
    faHref: "/services/software#software-android",
  },
];

export default function Moments({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const text = (value: string) =>
    fa ? (referenceCopy[value] ?? value) : value;

  return (
    <section
      id="moments"
      className="moments-section"
      aria-labelledby="moments-title"
    >
      <div className="moments-layout">
        <div className="moments-copy">
          <h2 id="moments-title">{text("Designed for the real world")}</h2>
          <p>{text("Design, engineering and growth for your business")}</p>
        </div>

        <div className="moments-stage">
          <div className="moments-orbit" aria-hidden="true" />
          <div
            className="moments-phone"
            role="group"
            aria-label={text(
              "Mobile preview of RYCODE with web design, automation, stores and apps.",
            )}
          >
            <div className="moments-phone-screen">
              <span className="moments-island" aria-hidden="true" />
              <div className="moments-app">
                <div className="moments-app-brand" dir="ltr" aria-hidden="true">
                  <LogoMark alt="" />
                  <LogoWordmark />
                </div>
                <p className="moments-app-title" aria-hidden="true">
                  <span>{text("From idea,")}</span>
                  <br />
                  {text("to product")}
                </p>
                <div className="moments-app-hero">
                  <Image
                    src="/brand/channel-services/hero-workspace.webp"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 174px, 208px"
                  />
                </div>
                <div className="moments-app-gallery">
                  {phoneShowcase.map(({ title, image, href, faHref }) => (
                    <Link
                      className="moments-app-tile"
                      href={fa && faHref ? faHref : href}
                      locale={locale}
                      key={title}
                    >
                      <span className="moments-app-tile-art">
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 78px, 94px"
                        />
                      </span>
                      <span className="moments-app-tile-label">
                        {text(title)}
                      </span>
                    </Link>
                  ))}
                </div>
                <span className="moments-home-indicator" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
