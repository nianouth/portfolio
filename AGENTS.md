## Development

This is a **Nuxt 4** (Vue 3 + TypeScript + Tailwind CSS 4) static site, prerendered and deployed to GitHub Pages under the base path `/portfolio/`.

Commands:

```
npm run dev       # dev server at http://localhost:3000/portfolio/
npm run generate  # static output in .output/public/
npm run preview   # preview the generated site
```

## Structure

- `app/data/resume.ts` — all resume content lives here; edit this one file to update the site
- `app/pages/index.vue` — single page, SEO meta via `useSeoMeta`
- `app/components/` — section components (Hero/Skills/Projects/Experience/Contact), AppHeader (scrollspy nav), CommandPalette (⌘K), SpotlightCard, ScrollProgress
- `app/composables/` — `useScrollSpy`, `useCommandPalette`
- `app/plugins/reveal.client.ts` — `v-reveal` directive (IntersectionObserver, fires once)
- `app/assets/css/main.css` — Tailwind 4 theme tokens (`--ease-out-strong`), keyframe entrance, reveal, spotlight styles
- `app/utils/ui.ts` — shared button/chip class strings (auto-imported)

## Animation rules (follow the `animate` skill)

- No JS animation library on purpose: entrances use CSS keyframes (compositor under load), scroll reveals use IntersectionObserver + CSS transitions, hover/press use gated CSS transitions.
- The ⌘K command palette is a high-frequency keyboard surface: it appears and disappears **instantly, no open/close animation** (Raycast rule).
- Animate `transform`/`opacity` only; keep UI durations under 300ms; respect `prefers-reduced-motion`; gate `:hover` effects behind `(hover: hover) and (pointer: fine)`.

## Documentation

Full documentation: https://nuxt.com/docs

Consult these guides before working on related tasks:

- [Nuxt 4 upgrade & structure](https://nuxt.com/docs/4.x/getting-started/upgrade)
- [Pages and routing](https://nuxt.com/docs/4.x/getting-started/routing)
- [SEO and meta](https://nuxt.com/docs/4.x/getting-started/seo-meta)
- [Static hosting / prerendering](https://nuxt.com/docs/4.x/getting-started/prerendering)
