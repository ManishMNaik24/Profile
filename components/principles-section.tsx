import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { principles } from "@/lib/portfolio-data";

export function PrinciplesSection() {
  return (
    <section className="section intro-section">
      <SectionHeading eyebrow="Profile" title="Engineer with a builder's bias." />
      <div className="intro-grid">
        {principles.map((principle, index) => {
          const Icon = principle.icon;

          return (
            <Reveal className="intro-panel" delay={index * 0.08} key={principle.title}>
              <span className="panel-index">0{index + 1}</span>
              <Icon size={28} aria-hidden="true" />
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
