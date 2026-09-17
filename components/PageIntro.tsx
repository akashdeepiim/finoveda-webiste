import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function PageIntro({ eyebrow, title, copy, aside }: { eyebrow: string; title: ReactNode; copy: string; aside?: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="shell page-intro-grid">
        <Reveal><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></Reveal>
        <Reveal className="page-intro-copy" delay={.08}><p>{copy}</p>{aside}</Reveal>
      </div>
    </section>
  );
}
