# Design decision: package and lab stay separate

**Status:** describes the existing architecture.

**Context.** An integrator needs reusable geometry and animated fields in their own Three.js scene. Someone assessing the project needs a no-install lab with controls and ready-made habitats. Shipping both as one module would put demo scene code, HTML and the lab's camera assumptions into the consumer's dependency path.

**Decision.** Preserve `.`, `./grass`, `./crops` and `./geometry` [public exports](../package.json). The package contains reusable source and documentation; the [Pages workflow](https://github.com/brajesh31-dev/floramesh-js/blob/main/.github/workflows/pages.yml) separately builds and deploys the three labs. The CPU geometry path remains usable without initializing a renderer. The lab keeps its recorded examples and UI at their current routes.

**Trade-offs.** Working in Vite does not prove that the standalone lab works; test its bundled HTML. An attractive visual preview does not prove the package exports resolve; install a packed artifact. These distinct verification steps prevent changes to one deliverable from silently breaking the other.

**Revisit if:** a new consumer integration cannot reasonably use the public exports, or the build changes how offline labs load resources. Update this decision and the [release checks](RELEASING.md) before changing distribution.
