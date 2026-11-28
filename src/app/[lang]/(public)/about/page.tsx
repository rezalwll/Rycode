import {
  ArrowRight,
  Building2,
  Code2,
  Gauge,
  Layers3,
  Lightbulb,
  Rocket,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectInvite } from "@/components/content/ProjectInvite";
import { Reveal } from "@/components/Motion";
import { ServiceArtwork } from "@/components/services/ServiceArtwork";
import { getTranslations } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";
import { aboutCopy, capabilityLinks } from "./copy";
import styles from "./about.module.css";

const principleIcons = [
  Lightbulb,
  Layers3,
  Code2,
  Gauge,
  UsersRound,
  ShieldCheck,
];
const audienceIcons = [Rocket, Building2, Workflow];

export async function generateMetadata() {
  const { locale } = await getTranslations();
  const { title, identity } = aboutCopy[locale];
  return pageMetadata({
    path: "/about",
    locale,
    title,
    description: identity.description[0],
  });
}

function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal
      className={styles.heading}
      as="header"
      duration={650}
      initialOpacity={0.55}
    >
      <h2 id={id}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </Reveal>
  );
}

export default async function AboutPage() {
  const { locale, href } = await getTranslations();
  const copy = aboutCopy[locale];
  const formatNumber = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en", {
    minimumIntegerDigits: 2,
  });

  return (
    <main className={styles.page} dir={locale === "fa" ? "rtl" : "ltr"}>
      <div className={styles.heroBand}>
        <header className={`${styles.shell} ${styles.hero}`}>
          <div className={styles.heroIntro}>
            <Reveal duration={700} initialOpacity={0.55}>
              <h1>
                {copy.headline[0]} <span>{copy.headline[1]}</span>
              </h1>
              <p className={styles.heroDescription}>{copy.intro}</p>
              <div className={styles.actions}>
                <Link className={styles.button} href={href("/contact")}>
                  {copy.contact}
                  <ArrowRight
                    size={16}
                    className={styles.arrow}
                    aria-hidden="true"
                  />
                </Link>
                <Link data-secondary-action="pill" href={href("/services")}>
                  {copy.services}
                </Link>
              </div>
            </Reveal>
          </div>

          <div className={styles.gallery}>
            <div className={`${styles.photo} ${styles.mainPhoto}`}>
              <Image
                src="/brand/software-service/web-workspace.webp"
                alt={copy.photoAlts[0]}
                fill
                fetchPriority="high"
                sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1200px) 44vw, 510px"
              />
            </div>
            <a className={styles.galleryNote} href="#approach">
              <span>{copy.photoNote}</span>
            </a>
          </div>
        </header>
      </div>

      <div className={styles.identityBand}>
        <section
          className={`${styles.shell} ${styles.section} ${styles.identity}`}
          aria-labelledby="about-identity"
        >
          <div>
            <SectionHeading id="about-identity" title={copy.identity.title} />
            <div className={styles.identityCopy}>
              {copy.identity.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className={styles.detailFrame}>
            <div className={`${styles.photo} ${styles.detailPhoto}`}>
              <Image
                src="/brand/project-rescue/code-workspace.webp"
                alt={copy.photoAlts[1]}
                fill
                sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1200px) 44vw, 510px"
              />
            </div>
          </div>
        </section>
      </div>

      <div className={styles.shell}>
        <section
          className={styles.section}
          id="approach"
          aria-labelledby="about-principles"
        >
          <SectionHeading
            id="about-principles"
            title={copy.principles.title}
            description={copy.principles.description}
          />
          <ul className={styles.featureGrid}>
            {copy.principles.items.map(([title, description], index) => {
              const Icon = principleIcons[index];
              return (
                <li className={styles.featureCard} key={title}>
                  <span className={styles.cardIcon}>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          className={styles.section}
          aria-labelledby="about-capabilities"
        >
          <SectionHeading
            id="about-capabilities"
            title={copy.capabilities.title}
            description={copy.capabilities.description}
          />
          <ul className={styles.capabilities}>
            {capabilityLinks.map(({ image, path }, index) => {
              const [title, description] = copy.capabilities.items[index];
              return (
                <li key={path}>
                  <Link href={href(path)} className={styles.capability}>
                    <ServiceArtwork
                      src={image}
                      className={styles.capabilityPhoto}
                      framing="card"
                      sizes="(max-width: 560px) 94vw, (max-width: 900px) 46vw, (max-width: 1200px) 23vw, 275px"
                    />
                    <div className={styles.capabilityCopy}>
                      <span className={styles.stepNumber} aria-hidden="true">
                        {formatNumber.format(index + 1)}
                      </span>
                      <h3>{title}</h3>
                      <p>{description}</p>
                      <span className={styles.linkIcon} aria-hidden="true">
                        <ArrowRight className={styles.arrow} size={16} />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          className={styles.section}
          id="process"
          aria-labelledby="about-process"
        >
          <SectionHeading
            id="about-process"
            title={copy.process.title}
            description={copy.process.description}
          />
          <div className={styles.steps}>
            {copy.process.items.map(([title, description], index) => (
              <details
                className={styles.step}
                name="about-process-steps"
                key={title}
                open={index === 0}
              >
                <summary>
                  {title}
                  <span className={styles.toggle} aria-hidden="true" />
                </summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-fit">
          <SectionHeading
            id="about-fit"
            title={copy.fit.title}
            description={copy.fit.description}
          />
          <ul className={styles.featureGrid}>
            {copy.fit.items.map(([title, description], index) => {
              const Icon = audienceIcons[index];
              return (
                <li className={styles.featureCard} key={title}>
                  <span className={styles.cardIcon}>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div id="next-step" className={styles.closing}>
          <ProjectInvite
            id="about-closing"
            title={copy.closing.title}
            description={copy.closing.description}
            primary={{ href: href("/contact"), label: copy.closing.action }}
            secondary={{ href: href("/services"), label: copy.services }}
          />
        </div>
      </div>
    </main>
  );
}
