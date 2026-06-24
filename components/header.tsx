"use client";

import { Download } from "lucide-react";
import { navItems, profile } from "@/lib/portfolio-data";

function scrollToSection(target: string) {
  if (window.portfolioLenis) {
    window.portfolioLenis.scrollTo(target, {
      duration: 2,
      easing: (t) => 1 - Math.pow(1 - t, 5),
      offset: -96,
    });
    return;
  }

  document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Header() {
  return (
    <header className="site-header">
      <button
        className="brand"
        type="button"
        aria-label="Manish M Naik home"
        onClick={() => scrollToSection("#home")}
      >
        MN
      </button>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.href}
            type="button"
            onClick={() => scrollToSection(item.href)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <a className="nav-cta" href={profile.links.resume} download>
        <Download size={16} aria-hidden="true" />
        Resume
      </a>
    </header>
  );
}
