import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalSignal = {
  value: string;
  label: string;
};

type LegalDocumentProps = {
  documentNumber: string;
  title: string;
  intro: string;
  updated: string;
  signals: LegalSignal[];
  sections: LegalSection[];
  contactTitle: string;
  contactCopy: string;
};

export function LegalDocument({
  documentNumber,
  title,
  intro,
  updated,
  signals,
  sections,
  contactTitle,
  contactCopy,
}: LegalDocumentProps) {
  return (
    <section className="legal-page">
      <div className="shell">
        <header className="legal-hero">
          <div className="legal-hero-top">
            <span className="eyebrow eyebrow--light">Legal / {documentNumber}</span>
            <span className="legal-current">Current · {updated}</span>
          </div>
          <div className="legal-hero-copy">
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
          <div className="legal-signals" aria-label="Policy summary">
            {signals.map((signal) => (
              <div key={signal.label}>
                <strong>{signal.value}</strong>
                <span>{signal.label}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="legal-layout">
          <aside className="legal-nav">
            <p>On this page</p>
            <nav aria-label={`${title} sections`}>
              {sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="legal-nav-contact">
              <Mail />
              <span>Legal & privacy questions</span>
              <a href="mailto:info@finoveda.com">info@finoveda.com</a>
            </div>
          </aside>

          <article className="legal-copy">
            {sections.map((section, index) => (
              <section id={section.id} className="legal-section" key={section.id}>
                <div className="legal-section-heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{section.title}</h2>
                </div>
                <div className="legal-section-body">{section.content}</div>
              </section>
            ))}

            <div className="legal-contact">
              <span>Need clarity?</span>
              <h2>{contactTitle}</h2>
              <p>{contactCopy}</p>
              <Link href="mailto:info@finoveda.com" className="button button--light">
                Email Finoveda <ArrowUpRight />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
