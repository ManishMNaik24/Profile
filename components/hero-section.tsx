import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { AnimatedShell } from "@/components/animated-shell";
import { Reveal } from "@/components/reveal";
import { heroStats, profile } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <AnimatedShell />
      <div className="hero-overlay" aria-hidden="true" />
      <Reveal className="hero-content">
        <p className="eyebrow">
          <Sparkles size={15} aria-hidden="true" />
          Software Developer
        </p>
        <h1>{profile.name}</h1>
        <p className="hero-copy">
          {profile.role} building clean interfaces, reliable APIs, and polished
          product experiences.
        </p>
        <div className="location-line">
          <MapPin size={18} aria-hidden="true" />
          {profile.location}
        </div>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore Projects
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="button secondary" href={`mailto:${profile.email}`}>
            Get In Touch
          </a>
        </div>
        <div className="hero-stats" aria-label="Career highlights">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
