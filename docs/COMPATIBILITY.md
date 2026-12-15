# Compatibility and requirements

| Path | What the project uses | How to verify |
| --- | --- | --- |
| Repository development | Node.js 24, npm, and the checked-in lockfile | `npm ci`, then the commands in [Testing](TESTING.md) |
| Animated rendering | Three.js peer dependency from [the manifest](../package.json), using `WebGPURenderer` and TSL | Open the same scene with normal backend selection and with `?gl`; check the reported backend |
| CPU geometry | JavaScript modules and Three.js geometry types; no graphics adapter needed to create buffers | Import the [geometry entry point](API.md#individual-plant-geometry) in the target application and inspect shape attributes |
| Packaged lab | Three adjacent standalone HTML files; their scripts are embedded at build time | Test all three from the output directory and follow a relative link between them |
| Published Pages | Browser support, device GPU, and OS/driver configuration still matter | Test the actual deployment URL on the intended device; a passing Chromium CI run does not certify other browsers |

WebGL 2 here is the backend of Three.js's node renderer. The legacy renderer and no-GPU geometry path are not interchangeable fallbacks for animated materials. A consumer using another Three.js version, a different bundler or a custom node pipeline should retest before deployment. Do not infer Safari, Firefox or mobile real-device coverage from a Chromium viewport simulation. Hosted smoke and local evidence should record untested combinations explicitly.
