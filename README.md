# Sumit Vani Portfolio

Next.js + TypeScript + Tailwind. Content lives in two data files, so adding a project never touches components.

- `src/data/site.ts`: name, role, about, links, skills, principles
- `src/data/projects.ts`: one object per project (highlights, problem, stack, decisions, limits, screenshot)
- `src/lib/staircase.ts`: level rules for the demo on the project page, copied from the English test engine. If the rules change there, change them here.

```bash
bun install --no-save
bun --bun run dev      # http://localhost:3000
bun --bun run build
```

With Node instead: `npm install`, then `npm run dev`. `.npmrc` holds the install flag.

## Adding a project

Copy an entry in `projects.ts` and change it. `featured: true` shows it large with its screenshot, `false` lists it below. A featured project needs an `image` and a page. Projects with status `Planned` get no page of their own.

## Motion

Animations follow the visitor's device setting, and the "Turn motion on/off" button overrides it. The switch is `data-motion` on `<html>` (see `src/lib/motion.ts`).

Screenshots go in `public/work/`. Set their real width and height in `projects.ts`.

Deploy: push to GitHub, import the repo on Vercel.
