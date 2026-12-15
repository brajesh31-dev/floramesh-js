# Measuring FloraMesh scenes

A reliable number needs a scene, device, and observation window. Log the seed, viewport, device pixel ratio, renderer backend, lighting/shadow settings, plot size, camera motion and whether the browser tab was visible. Report distributions or ranges instead of treating the first number in developer tools as a budget.

| Scenario | Hold steady | Change or observe |
| --- | --- | --- |
| First draw | Site, backend and browser | Initialization time, shader work and first visible field |
| Camera at rest | Camera pose and all placements | Frame cadence while wind changes but the visible tile set does not |
| Walk into new tiles | Speed, path, seed and view | Sampling and buffer work as the camera footprint advances |
| Teleport or switch habitats | Starting and ending presets | Bounds, project-owned work and time to recover |
| Unmount and reopen | Number of repetitions | Whether callbacks, renderers and allocations accumulate |

The reference lab compares options on the same page. It is not a neutral FPS benchmark for a single-scene application. The field lab offers a 30 FPS Eco cap and 60 FPS High cap; capped frames do not demonstrate a graphics bottleneck. Background tabs intentionally stop rendering in the lab. For profiling the library, use a single renderer first and measure CPU updates separately from drawing. Try less coverage distance first, then isolate density, detail bands, shadows and device pixel ratio. Reduce one variable per experiment.

Avoid adding a global numeric FPS or memory claim without a repeatable scenario. Compare browser GPU and WebGL runs separately and note when the test uses software rasterization. Use the [large-field API guidance](API.md#large-fields) for configuration and [the architecture diagram](ARCHITECTURE.md#animated-field-lifecycle) to locate the expensive stage.
