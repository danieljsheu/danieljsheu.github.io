// Single source of truth for site content. Pages/components read from here.

export const site = {
  name: "Daniel Sheu",
  tagline: "ECE @ University of Toronto · Toronto",
  blurb:
    "I build hardware projects (FPGA boards, robots, keyboards). Site in progress.",
  description:
    "Daniel Sheu — ECE student at the University of Toronto building FPGA boards, robots and keyboards.",
  url: "https://danieljsheu.github.io",
} as const;

export const links = [
  { label: "GitHub", href: "https://github.com/danieljsheu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-sheu/" },
  { label: "Email", href: "mailto:daniel.jsheu@gmail.com" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

// Evaluated at build time, so it refreshes on every deploy.
export const lastUpdated = new Date().toISOString().slice(0, 10);
