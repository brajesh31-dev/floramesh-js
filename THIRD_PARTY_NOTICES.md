# Third-party notices

FloraMesh JS is provided under the [MIT license](LICENSE). This document
describes dependency attribution and does not replace any shipped notice.

- [Three.js](https://github.com/mrdoob/three.js) is a peer dependency of the
  library package and a pinned dependency of the lab build. Its
  [license](https://github.com/mrdoob/three.js/blob/r187/LICENSE) applies to
  Three.js code. The [lab build](https://github.com/brajesh31-dev/floramesh-js/blob/main/scripts/build.mjs) embeds the installed
  Three.js license and FloraMesh license in each generated HTML file.
- Vite and Playwright are development/build/test dependencies. See the
  [manifest](package.json) and [lockfile](https://github.com/brajesh31-dev/floramesh-js/blob/main/package-lock.json) for the exact
  resolved dependency tree. When redistributing tools themselves, use the
  notices shipped with those tools.

Preserve applicable notices when redistributing bundled pages or library
sources. For a dependency or media change, verify the actual origin and license
before asserting ownership or bundling it into a release.
