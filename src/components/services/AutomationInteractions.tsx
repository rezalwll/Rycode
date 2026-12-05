"use client";

import { useState } from "react";
import { ArrowLeft, Play, Zap } from "lucide-react";
import { DisclosureIcon } from "@/components/content/DisclosureIcon";
import { automationFaqGroups, automationScenarios } from "./automation-copy";
import styles from "./AutomationServicePage.module.css";

export function AutomationDemo() {
  const [selected, setSelected] = useState(0);
  const [run, setRun] = useState(0);
  const scenario = automationScenarios[selected];

  return (
    <div className={styles.demo}>
      <div
        className={styles.demoControls}
        role="group"
        aria-label="مسیرهای خودکارسازی"
      >
        {automationScenarios.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={index === selected}
            onClick={() => {
              setSelected(index);
              setRun((value) => value + 1);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className={styles.demoBody} key={run}>
          <div className={styles.demoNode}>
            <span>رویداد شروع</span>
            <strong>{scenario.input}</strong>
          </div>
          <ArrowLeft size={17} aria-hidden="true" />
          <div className={`${styles.demoNode} ${styles.demoAction}`}>
            <span>
              <Zap size={14} aria-hidden="true" /> پردازش
            </span>
            <strong>{scenario.action}</strong>
          </div>
          <ArrowLeft size={17} aria-hidden="true" />
          <ul className={styles.demoResults} aria-label="خروجی‌ها" role="list">
            {scenario.outputs.map((output) => (
              <li key={output}>{output}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.demoFooter}>
        <p>
          این مسیر بر اساس سیستم‌ها و دسترسی‌های موردنیاز پروژه تنظیم می‌شه.
        </p>
        <button type="button" onClick={() => setRun((value) => value + 1)}>
          <Play size={15} aria-hidden="true" /> اجرای دوباره
        </button>
      </div>
    </div>
  );
}

export function AutomationQuestions() {
  const [active, setActive] = useState(0);
  const group = automationFaqGroups[active];

  return (
    <>
      <div
        className={styles.faqChoices}
        role="group"
        aria-label="موضوع پرسش‌ها"
      >
        {automationFaqGroups.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-controls="automation-faq-list"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div
        className={styles.faq}
        id="automation-faq-list"
        key={active}
        data-public-faq
      >
        {group.questions.map(([question, answer]) => (
          <details key={question} name="automation-faq">
            <summary>
              {question}
              <DisclosureIcon />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
