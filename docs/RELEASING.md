# FloraMesh release and deployment guide

[README](../README.md) · [Architecture](ARCHITECTURE.md) · [Contributing](../CONTRIBUTING.md)

## Different artifacts serve different users

| Artifact | Source of truth | What it does not imply |
| --- | --- | --- |
| Hosted lab | The Pages deployment of the `dist/` artifact | Does not prove that a tagged source release or registry package exists |
| Installable library | Package name, version and exports in `package.json` | Does not include the working tree's Vite source labs as a deployment |
| Git revision | Git commit or tag on GitHub | Does not automatically create release assets or a registry entry |

Pages automation runs on pushes to `main` or on manual dispatch. It installs
locked dependencies, runs tests, builds the lab, and uploads and deploys the
site. It does not publish to the public npm registry.

## Preflight a candidate

Run on the exact candidate revision:

```sh
git rev-parse HEAD
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
npm pack --dry-run
npm audit
```

1. Review the packed file list. Ensure `src/field.js`, `src/grass.js`,
   `src/crops.js`, and `src/geometry.js` are present and verify the root and
   subpath imports from a clean consumer. Inspect dependency and license
   changes before distribution.
2. On a graphics-capable host run `npm run check` and `npm run check:plants`
   after building. Verify WebGPU and WebGL 2 independently. Note the browser
   channel, actual backend, and any tests a host cannot execute.
3. Verify `dist/index.html`, `dist/plants.html` and `dist/example.html`
   including relative navigation. The bundler embeds runtime scripts and both
   licenses in the standalone pages. Keep the three files side by side.
4. Check repo issues, pull requests and security alerts on GitHub before
   publishing a version. A green unit workflow is not evidence that dependency
   or secret alerts were checked. Keep private details out of public notes.

## After deployment

Open [the field lab](https://brajesh31-dev.github.io/floramesh-js/), the
[specimen library](https://brajesh31-dev.github.io/floramesh-js/plants.html), and
[the light study](https://brajesh31-dev.github.io/floramesh-js/example.html).
Confirm each canvas starts, its renderer is shown, and a simple view/plant
change works. Run the equivalent URLs with `?gl` and test a representative deep
link such as `plants.html?site=primeval&view=ridge`. Verify the deployed commit
in GitHub Actions, rather than relying on the fact that Pages responded.

For an installable release, verify the exact package version and clean install
from every authorized registry or artifact link. Do not equate a Pages deploy
with a registry release. If a Pages deployment is bad, restore the intended
behavior with a reviewed revert or corrective commit and reverify the URLs.
Do not move an existing release tag or replace a published version to hide a
broken candidate.
