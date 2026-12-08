# Fitness Sports

React (Vite), Tailwind CSS v4 and GSAP.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command           | What it does                      |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Build for production into `dist/` |
| `npm run preview` | Serve the production build        |
| `npm run lint`    | Lint with Oxlint                  |

## Notes

- Tailwind v4 is configured in CSS (`src/index.css`); there is no `tailwind.config.js`.
- Import `gsap`, `ScrollTrigger` and `useGSAP` from `src/lib/gsap.js`, which registers the plugins.
