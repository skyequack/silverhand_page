# Missing media and open items

Last updated: 2026-12-07.

The site no longer references any placeholder file. Everything below is missing and is simply not shown until it exists.

## Images in use

| File | Source | Used on |
|---|---|---|
| `public/img/silverhand-v2-assembly.jpg` | `11_Photos_and_Renders/v2assembly_2026-Jun-30_...png`, cropped and compressed | Home, How it works, Mechanical |
| `public/img/silverhand-v2-fea.jpg` | `09_Website/portfolio_image/silverhand.jpeg` | Mechanical |
| `public/img/og-image.jpg` | v2 assembly render, cropped to 1200x630 | Social preview |
| `public/img/linkage-concept-2025.png` | previous `hero-render-1.png` (earlier single-servo linkage CAD) | Build log |
| `public/img/parts/*.jpg` (16 files) | Rendered on 2026-12-07 from the STLs in `04_CAD_Mechanical/silverhandv2stl` (frame, case, six finger cuffs, links L1 to L7 plus the L7 middle-finger variant) | Mechanical, parts gallery |
| `public/img/notebook-finger-linkage-redesign.jpg` | `11_Photos_and_Renders/WhatsApp Imag2026-04-15 at 1.27.46 PM.jpeg`, cropped | Build log |

## Still missing

| Item | Where it would go | Notes |
|---|---|---|
| Photo of the assembled v2 prototype (hand and device only) | Home, Mechanical | `11_Photos_and_Renders` holds notebook pages, not prototype photos. The final report has prototype photos (Figures 1, 2, 5); use only with the founder's approval. |
| Photo of the PCB / electronics | Electronics, Power | Report Figure 5 shows the assembled board. Same approval question. |
| Demo film (EMG to grip, real time) | Home, Results | |
| Grip test video, assisted vs unassisted | Results | Needs the grip-force measurement first. |
| Calibration walkthrough (screen recording) | Software | |
| v2 signal-chain and power diagrams | How it works, Power | The old control diagram showed v1 specs (AD8226, ~1 kHz, 0 to 120°) and was removed. |

## Measurements still missing

Shown on the site as "not yet measured": grip force, end-to-end latency, v2 mass, battery life, any user other than the author. Add each only with its test log.

## Open items for the founder

- [ ] TODO: Final report PDF. The report is "available on request" on the site. It has no recorded approval for public release, so it is not in `public/`. If approved, copy it to `public/files/` and link it from `/publications` and `/downloads`.
- [ ] Companion app code and data: approved for public release on 2026-08-02 per the founder's notes, but not yet in a public repository. Link it from `/downloads` once published.
- [ ] Production domain: unknown. `sitemap.xml` was removed and `robots.txt` has no sitemap line. Add both, and `metadataBase` in `app/layout.tsx`, once the domain is fixed. (On Vercel, Next.js falls back to the project's production URL for metadata images.)
- [ ] Licence for new material: under review.
