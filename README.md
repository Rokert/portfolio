# Julian Muñoz — Portfolio

Personal portfolio of Julian Muñoz, Senior Interactive Developer (games, XR, full-stack web). Bilingual (EN/ES, English by default).

**Sections:** hero with a particle hologram avatar, about, experience, featured web projects with live demos, VR simulators (click-to-play videos), games & tools (EchoCave, RokertCore, Bat Experience VR), other projects, capabilities, clients and contact with a downloadable CV.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Three.js with React Three Fiber (WebGPU where available).

> This Next.js version has breaking changes from older releases. Read `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things are

| Path | What |
|---|---|
| `app/` | Layout, metadata and the single page |
| `components/layout/` | Page sections |
| `components/cards/`, `components/demos/` | Project cards and the interactive demos |
| `lib/projects.ts` | Data for projects, VR simulators, games & tools |
| `lib/i18n.ts`, `context/LanguageContext.tsx` | Texts and language switch |
| `public/` | Static assets, the CV PDFs and project images |

To add a game or tool, add an entry to `personalProjects` in `lib/projects.ts`. For a VR simulator, add one to `simulators` with its YouTube id.

## CV

The PDFs in `public/` (`Julian-Munoz-CV-EN.pdf`, `Julian-Munoz-CV-ES.pdf`) are generated, not edited by hand. Change the content in `scripts/build-cv.mjs` (the `EN` and `ES` objects) and run:

```bash
npm run cv
```

Keep both languages in sync and check the result still fits on one page.

## Deploy

`main` is the production branch and is protected against deletion and force pushes.

## Related projects

- [EchoCave](https://github.com/Rokert/EchoCave): grid puzzle game for WebGL and Android (Unity).
- [RokertCore](https://github.com/Rokert/RokertCore): reusable game patterns as a Unity package (MIT).
