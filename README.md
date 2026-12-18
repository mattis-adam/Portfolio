# Portfolio — Mattis

Portfolio personnel : Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP, Lenis, Motion, React Three Fiber, MDX + Zod.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` / `npm start` | build et serveur de production |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm test` | tests unitaires (Vitest) : valide les fiches projets |
| `npm run test:e2e` | tests de parcours (Playwright ; `npx playwright install` la première fois) |

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Nom, accroche, e-mail, liens, domaine | `lib/site.ts` |
| Couleurs, durées d'animation (thèmes clair/sombre) | `styles/tokens.css` |
| Parcours et compétences | `lib/parcours.ts` |
| Un projet / une étude de cas | `content/projets/*.mdx` (un fichier = une page) |
| Le CV | `public/cv.pdf` (à ajouter) |

Tout ce qui est **entre crochets** `[…]` est à remplacer.

## Arborescence

```
app/                  routes : 1 dossier = 1 URL
  layout.tsx          squelette commun (polices, thème, header, footer, défilement fluide)
  template.tsx        transition d'entrée rejouée à chaque navigation
  page.tsx            accueil
  projets/            liste + [slug] (étude de cas générée depuis le MDX)
  a-propos/  contact/ (formulaire en Server Action : contact/actions.ts)
components/
  ui/                 briques : Container, Grid, Button, Link, Tag, SectionLabel
  layout/             Header (pilule en verre liquide), Footer, ThemeToggle, ThemeProvider
  sections/           Hero, Interlude, FeaturedProjects, ProjectCard, ArchitectureDiagram, Timeline, SkillsGrid, ContactForm
  motion/             SmoothScroll (Lenis), Reveal, SplitHeading, PageTransition
  three/              PointCloud (nuage de points, chargé à la demande)
content/projets/      études de cas en MDX, validées par Zod (lib/content.ts)
lib/  hooks/  styles/ tests/
```

## Règles du design system

- Jamais de couleur en dur : utiliser les rôles (`bg-bg`, `text-text-secondary`, `border-border`, `text-accent`…).
- L'accent Champagne ne dépasse pas ~5 % d'un écran.
- Espacements en multiples de 8 px, coins 0 ou 2 px (sauf la pilule), filets 1 px plutôt que des ombres.
- Deux effets « wow » seulement : l'interlude nuage de points et les projets épinglés. Tout se coupe sous `prefers-reduced-motion`.

## Reste à faire

- [ ] Remplacer les contenus entre crochets, ajouter `public/cv.pdf`
- [ ] Brancher l'envoi d'e-mail dans `app/contact/actions.ts` (clés dans `.env.local`, voir `.env.example`)
- [ ] Filtre par techno sur `/projets` (stocké dans l'URL)
- [ ] Image Open Graph (`app/opengraph-image.tsx`) et données structurées `Person`
- [ ] Ajuster la pilule en thème clair (le verre est réglé pour le sombre)
- [ ] Déployer sur Vercel et brancher le nom de domaine

Documents de conception : architecture https://claude.ai/artifact/TK7Kkf64CvJ6NuaXxsWhVz · design system https://claude.ai/artifact/X1QZS5NXDpXYSffLqWWWd7 · maquette https://claude.ai/artifact/HHfCq94jRjTL8oaAt1P9ne
