import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { recognitions } from "@/lib/portfolio-data";

export function RecognitionSection() {
  return (
    <section className="section recognition-section">
      <SectionHeading eyebrow="Recognition" title="Proof points beyond the code." />
      <div className="recognition-grid">
        {recognitions.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal
              className="recognition-item"
              delay={index * 0.08}
              key={item.title}
            >
              <Icon size={25} aria-hidden="true" />
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
