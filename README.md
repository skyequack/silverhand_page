# Silverhand website

Research and engineering site for Silverhand, an EMG-controlled hand exoskeleton prototype built as a final-year project at Manipal Institute of Technology (final report, July 2026). Silverhand is the prototype behind NUADA.

The site documents the v2 prototype: how it works, each subsystem, the measured results, and the finger-classification work that did not succeed. Every number on the site comes from the final report or the current firmware. Unmeasured quantities (grip force, latency, weight, battery life) are marked as not yet measured.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run lint
npm run build
```

The site is a static export (`output: 'export'` in `next.config.ts`). The build writes to `out/`.

## Stack

- Next.js 16 (App Router), React 19
- Tailwind CSS 4
- lucide-react icons
- TypeScript

## Structure

```
app/                  pages (home, motivation, how-it-works, deep-dive/*, results,
                      future, build-instructions, downloads, publications, license,
                      changelog, contact)
components/           Header, Footer, TechnicalPage (shared deep-dive layout)
public/img/           images used by the site
PLACEHOLDERS.md       media that is still missing
```

## Content rules

- Do not add a number unless there is a log or report behind it.
- Do not describe per-finger EMG control as working. It was not achieved.
- Only link files that exist in `public/` or at a real external URL.

## Licence

Licensing is under review. Earlier public versions of the Silverhand repository were released under CERN-OHL-S v2. Licensing for new material, including this site's content, has not been decided. Contact the author before reuse.

## Contact

Omer Mohammed, omer.mohammd.m@gmail.com
