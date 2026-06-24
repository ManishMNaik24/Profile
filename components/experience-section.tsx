import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/portfolio-data";

export function ExperienceSection() {
  return (
    <section className="section" id="work">
      <SectionHeading
        eyebrow="Experience"
        title="Practical engineering experience."
      />
      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal className="timeline-item" delay={index * 0.08} key={item.company}>
            <div className="timeline-dot" />
            <article className="timeline-card">
              <div className="timeline-meta">
                <span>{item.role}</span>
                <span>{item.company}</span>
              </div>
              <p>{item.summary}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
