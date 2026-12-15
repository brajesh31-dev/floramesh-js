# Compatibility and requirements

| Path | What the project uses | How to verify |
| --- | --- | --- |
| Repository development | Node.js 24, npm, and the checked-in lockfile | `npm ci`, then the commands in [Testing](TESTING.md) |
| Animated rendering | Three.js peer dependency from [the manifest](../package.json), using `WebGPURenderer` and TSL | Open the same scene with normal backend selection and with `?gl`; check the reported backend |
| CPU geometry | JavaScript modules and Three.js geometry types; no graphics adapter needed to create buffers | Import the [geometry entry point](API.md#individual-plant-geometry) in the target application and inspect shape attributes |
| Packaged lab | Three adjacent standalone HTML files; their scripts are embedded at build time | Test all three from the output directory and follow a relative link between them |
| Published Pages | Browser support, device GPU, and OS/driver configuration still matter | Test the actual deployment URL on the intended device; a passing Chromium CI run does not certify other browsers |

WebGL 2 here is the backend of Three.js's node renderer. The legacy renderer and no-GPU geometry path are not interchangeable fallbacks for animated materials. A consumer using another Three.js version, a different bundler or a custom node pipeline should retest before deployment. Do not infer Safari, Firefox or mobile real-device coverage from a Chromium viewport simulation. Hosted smoke and local evidence should record untested combinations explicitly.


## Isolate a blank, dark or slow field

Run a two-pass comparison before changing the shader, seed or plant parameters. Start with the [light study](https://brajesh31-dev.github.io/floramesh-js/example.html), then open the [field lab](https://brajesh31-dev.github.io/floramesh-js/) at the same size. On the same browser and device, repeat with [the field lab forced to WebGL 2](https://brajesh31-dev.github.io/floramesh-js/?gl). Record the backend actually reported on each run; normal selection can already be WebGL 2. Keep the same seed, camera, scene and viewport when comparing the two field runs.

| Observation | Check before changing code |
| --- | --- |
| Neither lab opens | Check the browser console and whether the intended build was served. A missing module or uninitialized renderer is not evidence of a shader bug. |
| The light study opens, but your host scene is dark | Check the host's lights, exposure, active camera, and that the field mesh is attached. The plant library does not add lighting or set exposure. |
| Normal and forced WebGL 2 are both reported as WebGL 2 | This is not a WebGPU comparison. Record the available adapter and browser configuration without assuming why WebGPU is unavailable. |
| One backend draws correctly, the other does not | Keep the same settings and report the actual backends, browser version, operating system and first console error. Don't replace the node renderer with the legacy renderer as a diagnostic shortcut. |
| The field looks correct until the camera moves | Check whether the host passes its current camera and elapsed time during updates, then compare coverage distance and LOD separately. |
| The scene works but is slow | Check frame caps and visibility first. Measure first draw separately from a warm moving scene; record software rendering if using CI or headless Chromium. |

If no suitable rendering backend is available, try the [CPU geometry entry point](API.md#individual-plant-geometry) only to inspect buffers or prepare a static specimen for another renderer. A successful CPU geometry call does not verify animated materials, and it does not make the same demo usable on an unsupported device.

When filing a [bug report](../.github/ISSUE_TEMPLATE/bug.yml), include the exact URL and query parameters, library or commit version, Three.js version, reported backend, seed, scene, viewport and a short redacted console message. For consumer integrations, note whether the library is installed from a built tarball or imported from a source checkout. See [testing](TESTING.md) and [performance](PERFORMANCE.md) for evidence you can capture without modifying the scene.
