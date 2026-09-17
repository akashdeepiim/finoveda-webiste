import { Plus } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { faqJsonLd, startupFinanceFaq } from "@/lib/seo";

export function StartupFinanceFaq() {
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd} />
      <div className="shell faq-grid">
        <Reveal className="faq-intro">
          <span className="eyebrow">Questions founders ask</span>
          <h2 id="faq-title">Clear answers.<br /><em>Before the first call.</em></h2>
          <p>How a connected finance function fits into an Indian startup—and where professional boundaries matter.</p>
        </Reveal>
        <Reveal className="faq-list" delay={0.08}>
          {startupFinanceFaq.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary><span>0{index + 1}</span><strong>{item.question}</strong><Plus aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
