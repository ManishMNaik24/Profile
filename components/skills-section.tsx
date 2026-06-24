import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/portfolio-data";

export function SkillsSection() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading eyebrow="Stack" title="Software stack and tools I use." />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <Reveal className="skill-cluster" delay={index * 0.08} key={group.title}>
              <div className="skill-cluster-head">
                <span className="skill-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
