# Fitness & Sports

A four-page club website built with React (Vite), Tailwind CSS v4, GSAP and Lenis smooth scrolling.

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

## Pages

| Route         | Highlights                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------- |
| `/`           | Pinned expanding image, pinned horizontal gallery, stacking cards, body calculator          |
| `/programs`   | Program finder quiz, filterable grid with detail drawer, interval timer, weekly timetable   |
| `/coaches`    | Coach cards with bios, expanding value panels, scroll timeline, parallax gallery            |
| `/membership` | Monthly / yearly pricing, plan comparison, free-week form, FAQ                              |

## Editing

- Text, prices, schedule and coaches: `src/data/content.js`
- Colours and fonts: the `@theme` block in `src/index.css`
- Photos: `public/images/`
- Import `gsap`, its plugins and `useGSAP` from `src/lib/gsap.js`

## Before going live

- **Replace the sample content.** Names, quotes, prices, statistics, history and contact details are invented placeholders.
- **Replace the stock photos** (from [Unsplash](https://unsplash.com/license)) with your own, especially the ones shown as coaches.
- **Connect the free-week form.** It only validates input; see the `TODO` in `src/components/membership/TrialForm.jsx`.
- **Configure your host** to serve `index.html` for every route, so refreshing `/programs` works.
