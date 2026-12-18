/** Informations globales du site. Remplace les valeurs entre crochets. */
export const site = {
  name: "Mattis [Nom]",
  role: "Développeur full-stack",
  tagline:
    "Développeur full-stack, spécialisé dans les applications métier. Je conçois des outils internes fiables, rapides et agréables à utiliser.",
  city: "[Ville]",
  email: "[ton.email@exemple.fr]",
  url: "https://ton-domaine.fr", // TODO : ton vrai domaine
  year: 2026,
  links: {
    github: "https://github.com/[pseudo]",
    linkedin: "https://www.linkedin.com/in/[pseudo]",
    cv: "/cv.pdf",
  },
  nav: [
    { href: "/projets", label: "Projets" },
    { href: "/a-propos", label: "À propos" },
  ],
} as const;
