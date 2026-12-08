import type { ReactNode } from 'react';
import { QUESTIONS } from '../content/faq';
import type { QA } from '../content/serviceFaq';

interface FaqProps {
  items?: QA[];
  title?: ReactNode;
  sub?: ReactNode;
}

/** FAQ list. The home page uses the default questions; service pages pass their own. */
export function Faq({
  items = QUESTIONS,
  title = <>Lo importante, <em>sin letra chica.</em></>,
  sub = 'Si tu pregunta no aparece acá, la respondemos en el brief de 30 minutos.',
}: FaqProps) {
  return (
    <section className="section faq" id="faq">
      <div className="section-inner faq-layout">
        <header className="section-head faq-head">
          <span className="pill">
            <span className="pill-dot" />
            FAQ
          </span>
          <h2 className="section-title">{title}</h2>
          <p className="section-sub">{sub}</p>
        </header>

        <div className="faq-list">
          {items.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>
                <span>{question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
