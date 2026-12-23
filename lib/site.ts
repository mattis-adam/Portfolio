/** Informations globales du site. Remplace les valeurs entre crochets. */
export const site = {
  name: "Mattis Lefranc-Adam",
  role: "Développeur full-stack",
  tagline:
    "Full-stack developer, specialized in business applications. I design reliable, fast and pleasant to use internal tools.",
  city: "Geneva",
  country: "Switzerland",
  availability: "Right Now",
  email: "mattis_dev@lefranc-adam.com",
  url: "https://ton-domaine.fr", // TODO : ton vrai domaine
  year: 2026,
  links: {
    github: "https://github.com/mattis-adam",
    linkedin: "https://www.linkedin.com/in/mattis-lefranc-adam",
    cv: "/cv.pdf",
  },
  nav: [
    { href: "/projets", label: "Projects" },
    { href: "/a-propos", label: "About" },
    { href: "/contact", label: "Contacts" },
  ],
} as const;
