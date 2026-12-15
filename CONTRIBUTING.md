# Contributing to FloraMesh JS

[README](README.md) · [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md)

## Pick a reproducible starting point

Use Node.js 24 with npm and the checked-in dependency lockfile. Keep the
reported scene URL or query string, a seed, and the same browser backend while
comparing behavior. For visual changes choose one close view and one wide view:
a new detail can look correct at the crown but disappear abruptly in the field.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run dev
```

Vite prints the development URL. Use the root page for moving field comparisons,
`plants.html` for a specimen or habitat, and `example.html` for an independent
host scene. Do not edit generated files in `dist/`.

## Match tests to the change

| Change | Verification |
| --- | --- |
| Plant model or season | Unit test shape and stage, inspect `plants.html` in near and stand views, and run `npm run check:plants` |
| Scatter, paths or terrain | Fix the seed, test on flat and sloped ground, confirm no visible roots in the mask, and run `npm test` |
| Shader, wind or renderer integration | Build and run `npm run check` in a machine with Chrome and a working WebGPU adapter; also test `?gl` |
| Build, page routes or hosting | Run `npm run build`; load all three files in `dist/` with relative navigation, then use the release guide |
| Public exports | Check `npm pack --dry-run`, install the tarball in a clean project, import the documented entry points, and verify the exported example |

Browser scripts use the Playwright Chrome channel rather than a generic
headless renderer. Install Google Chrome/its matching Playwright channel on a
compatible test host. Seeing a canvas does not establish WebGPU support: check
its reported backend and include meaningful interaction. Some headless/VM
configurations only support the forced WebGL 2 checks. Report that limitation
instead of calling the WebGPU check passed.

Use raw buffer tests for geometry contracts, browser tests for TSL and
host-scene integration, and targeted visual checks for silhouette, transitions
and lighting. Browser screenshots stay as local evidence unless the docs use
them deliberately as updated examples.

## Change a species or field

1. Pick an identifier that is consistent with the catalog and compatible with
   existing code. Trace the identifier from the exported catalog to its profile
   and geometry before adding anything.
2. Reuse an appropriate coordinate frame and units; record a measurable range
   and a seed in the test. Add a case for the closest silhouette and the geometry
   used in distant stands if both are supported.
3. For changes to placement, compare masks with an unmasked baseline and verify
   the same visual origin is used for the ground mesh and the roots.
4. Check behavior at the beginning and end of growth, and at the LOD transition
   that will be seen in normal play. Keep the browser's backend and view stable
   while comparing.
5. Document the actual import, option, supported renderer and example link.
   Browser-only examples and CPU-only examples should be labeled correctly.

## Make a reviewable change

Keep existing URLs, public entry points and attribution intact unless the
change intentionally affects them. Use separate commits for independent files.
A useful pull request contains the problem, affected entry points, exact test
commands, tested backends and any failures or environment limitations. Where
visuals changed, include screen size, preset, seed and a before/after image or
short clip. Do not include secrets, accounts, private scene files or asset
licenses you cannot redistribute.

Use the [bug-report form](https://github.com/brajesh31-dev/floramesh-js/issues/new?template=bug.yml)
for a public reproduction. Report security-sensitive findings through the
[security guidance](SECURITY.md) instead of filing a public issue.
