import { Github } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile, projects } from "@/lib/portfolio-data";

export function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <SectionHeading
        eyebrow="Selected Projects"
        title="Systems that connect intelligence, motion, and interfaces."
      />
      <div className="project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <Reveal
              className={`project-card${project.featured ? " feature" : ""}`}
              delay={index * 0.08}
              key={project.title}
            >
              <div className="project-topline">
                <span>{project.type}</span>
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {!project.featured && (
                <a
                  className="project-link"
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} aria-hidden="true" />
                  View GitHub
                </a>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
