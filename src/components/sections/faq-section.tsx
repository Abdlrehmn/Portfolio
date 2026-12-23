"use client";

import { useState } from "react";
import { frequentlyAskedQuestions } from "@/data";
import { Reveal } from "@/components/animations/reveal";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="faq section" id="faq" aria-labelledby="faq-title">
      <div className="shell faq-shell">
        <Reveal className="section-heading faq-heading">
          <p className="eyebrow">08 — A FEW ANSWERS</p>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p className="faq-intro">
            Have questions about what I build, how I work or the technologies I use? Here are some answers.
          </p>
        </Reveal>

        <Reveal>
          <div className="faq-list">
            {frequentlyAskedQuestions.map(({ id, question, answer }, index) => {
              const isOpen = openId === id;
              const triggerId = `faq-question-${id}`;
              const answerId = `faq-answer-${id}`;

              return (
                <article className="faq-item" data-open={isOpen ? "true" : undefined} key={id}>
                  <h3 className="faq-item-heading">
                    <button
                      className="faq-trigger"
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenId((current) => (current === id ? null : id))}
                    >
                      <span className="faq-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      <span>{question}</span>
                      <span className="faq-indicator" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    className="faq-answer"
                    id={answerId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner"><p>{answer}</p></div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
