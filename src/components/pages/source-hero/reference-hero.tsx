"use client";
import { BrandText } from "@/components/pages/rycode-services/brand-text";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReferenceLocale } from "../rycode-services/reference-locale";

const motionPreference = "(prefers-reduced-motion: reduce)";
const videoSource = "/brand/source-hero/rycode-hero.mp4";

export default function ReferenceHero() {
  const { text, href } = useReferenceLocale();
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion || matchMedia(motionPreference).matches) {
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      return;
    }
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden) {
        if (!video.hasAttribute("src")) video.src = videoSource;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      syncPlayback();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [reduceMotion]);

  const appear = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
      delay: reduceMotion ? 0 : delay,
    },
  });

  return (
    <BrandText>
      <section
        id="top"
        aria-label={text("معرفی رایکد", "RYCODE introduction")}
        className="hero"
      >
        <div className="hero-frame">
          <div className="hero-scene" aria-hidden="true">
            <video
              ref={videoRef}
              className="hero-video"
              poster="/brand/source-hero/rycode-hero-poster.jpg"
              muted
              loop
              playsInline
              preload="none"
              tabIndex={-1}
            />
          </div>
          <div className="hero-content">
            <motion.h1
              {...appear(0.1)}
              className="hero-title rycode-hero-title"
              aria-label={text(
                "ایده‌ها، از دل سکوت به واقعیت می‌رسند",
                "Ideas born in silence become reality",
              )}
            >
              <span className="hero-title-desktop">
                <span className="hero-title-line">
                  <span>{text("ایده‌ها، ", "Ideas ")}</span>
                  <span className="hero-title-soft">
                    {text("از دل سکوت", "born in silence")}
                  </span>
                </span>
                <span className="hero-title-line">
                  {text("به واقعیت می‌رسند", "become reality")}
                </span>
              </span>
            </motion.h1>
            <motion.p
              {...appear(0.22)}
              className="hero-subtitle rycode-hero-subtitle"
            >
              {text(
                "برای کسب‌وکارهایی که بزرگ فکر می‌کنند، فضای دیجیتال می‌سازیم؛ از سایت و فروشگاه تا نرم‌افزار اختصاصی با تمرکز، دقت و مهندسی",
                "We build digital experiences for businesses that think big, from websites and stores to custom software with focus, care and engineering.",
              )}
            </motion.p>
            <motion.a
              {...appear(0.34)}
              href={href("/contact")}
              className="hero-cta"
            >
              <span className="hero-cta-label">
                {text("شروع یک گفت‌وگو", "Start a conversation")}
              </span>
            </motion.a>
          </div>
        </div>
      </section>
    </BrandText>
  );
}
