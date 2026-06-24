import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { contactLinks, profile } from "@/lib/portfolio-data";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <Reveal className="contact-panel">
        <p className="eyebrow">Contact</p>
        <h2>Have a product or engineering idea?</h2>
        <p>
          Based in {profile.location}. Open to building clean, reliable, and
          thoughtful software experiences.
        </p>
        <div className="contact-links">
          {contactLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
                <Icon size={18} aria-hidden="true" />
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
