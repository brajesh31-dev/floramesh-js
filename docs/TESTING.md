# Testing and verification

## Run the applicable checks

| Gate | Command or evidence | What it does not establish |
| --- | --- | --- |
| Node contracts | `npm test` | Browser shaders or GPU support |
| Package shape | `npm pack --dry-run`, then install the tarball in a clean project | Registry publication or availability |
| Graphics startup | Build, install Chromium with `npx playwright install chromium`, then run `node scripts/verify-graphics-startup.mjs` (unavailable mode) and optionally `node scripts/verify-graphics-startup.mjs --software` (software WebGL 2) | Physical GPU or device certification |
| Runtime fields | Build, then `npm run check` | All operating systems or devices |
| Specimens and habitats | Build, then `npm run check:plants` | That a given consumer host owns inputs and resources correctly |
| Motion comparison | Build, then `npm run motion` | A human preference or a universal performance threshold |
| Docs links | `node --test test/repository.test.mjs` | Reachability of every external website |
| Release | [Release runbook](RELEASING.md) | Native GitHub alert counts unless checked separately |

For browser evidence, record the browser version and observed WebGPU or WebGL 2 backend; note headless software rendering when applicable. Inspect a desktop and narrow viewport. Add at least one scenario that manipulates a control instead of assuming a successful page load demonstrates a working field. For a visual issue write down the seed, site, season, view, viewport and any relevant host lighting change.

Use source unit tests to pin semantics: stable seeds, terrain alignment, plant boundaries and LOD behavior. Separate a reproducible result from what remains unknown. For accessibility verification use [the manual checks](ACCESSIBILITY.md); for timing or memory use a [fixed measurement scenario](PERFORMANCE.md). Keep actual evidence with the tested commit and avoid changing old release evidence.
