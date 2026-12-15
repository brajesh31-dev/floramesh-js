# FloraMesh roadmap

This is an order of investigation, not a release promise.

1. **Keep the library and lab boundary clear.** Preserve stable import paths and offline delivery; improve evidence that the host never needs internal lab modules.
2. **Make scene regressions easier to diagnose.** Record which backend, input and camera changes a report tested; add narrowly scoped checks when bugs are reproduced.
3. **Improve stress-case observability.** Prioritize cold start, camera teleports, dense vegetation and repeated teardown rather than adding unmeasured quality tiers.
4. **Make the lab easier to explore with different input and motion preferences.** Use the manual checks in [Accessibility](docs/ACCESSIBILITY.md); changes should supplement rather than replace original scenes.

Proposals should describe a real integration or exploration workflow, what cannot be done today, and what a passing test would demonstrate.
