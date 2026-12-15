# FloraMesh architecture

[README](../README.md) · [API reference](API.md) · [Contributing](../CONTRIBUTING.md)

FloraMesh has two complementary paths: animated vegetation fields for the
Three.js node renderer, and CPU helpers that create individual plant templates,
indexed stands and material-map buffers. The live lab consumes these paths; it
is not required to host the package.

## Runtime and build boundaries

| Layer | Relevant source | Responsibilities |
| --- | --- | --- |
| Public modules | [field](../src/field.js), [grass](../src/grass.js), [crops](../src/crops.js), [geometry](../src/geometry.js) | Root exports, specialized field factories, reusable CPU geometry and catalog |
| Animated vegetation | [grass](../src/grass.js), [crops](../src/crops.js), [biome](../src/biome.js), [vineyard](../src/vineyard.js) | Sample roots, allocate instance buffers, choose detail bands, update the TSL material and vegetation conditions |
| CPU geometry and layout | [geometry](../src/geometry.js), [community](../src/community.js), [hedge plan](../src/hedge-plan.js), [climbing](../src/climbing.js) | Build explicit specimen/stand buffers and share reusable planting, shaping and path logic |
| Host scene | [light study](https://github.com/brajesh31-dev/floramesh-js/blob/main/lab/example.js), [field comparison](https://github.com/brajesh31-dev/floramesh-js/blob/main/lab/main.js), [plant library](https://github.com/brajesh31-dev/floramesh-js/blob/main/lab/plants.js) | Provide camera, terrain, lighting, user controls and render cadence |
| Distribution | [manifest](../package.json), [Pages workflow](https://github.com/brajesh31-dev/floramesh-js/blob/main/.github/workflows/pages.yml), [build script](https://github.com/brajesh31-dev/floramesh-js/blob/main/scripts/build.mjs) | Keep library exports separate from the bundled, standalone lab pages |

## Animated field lifecycle

```mermaid
flowchart LR
    Host["Host scene, seed and placement callbacks"] --> Factory["Grass, crop, vineyard or biome factory"]
    Factory --> Group["Attach group to scene"]
    Camera["Camera, elapsed seconds, wind"] --> Update["Update before each camera render"]
    Group --> Update
    Update --> Placement["If coverage changes: sample and cull tile roots"]
    Update --> Uniforms["Update time and conditions"]
    Placement --> Buffers["Reuse instance buffers by detail band"]
    Buffers --> Material["Three.js node material draws vegetation"]
    Uniforms --> Material
    Material --> Backend["WebGPURenderer: WebGPU or WebGL 2"]
    Group --> Dispose["Dispose when retiring the field"]
```

Coordinates are in meters in the vegetation group's local space. The host can
supply terrain heights or normals and a footprint mask; this lets authored
paths stay clear without editing the plant templates. The host remains
responsible for lighting and shadows. Updating a scene-wide light changes
shading but does not change the root distribution.

A fixed seed and callbacks give stable placements at matching sampling
conditions. A change to growth, maturity or weather need not change the root
positions. A camera jump, wider radius or an altered placement profile can
require more CPU work. For interactive hosts, treat the first update and a
teleport as separate profiling cases rather than timing only steady motion.

## Geometry lifecycle

```mermaid
flowchart LR
    Options["Species ID, seed, stage, LOD or stand roots"] --> Template["Build a CPU template"]
    Template --> Data["getPlantData / getStandData: indexed buffers"]
    Template --> Mesh["createPlantGeometry / createStandGeometry: BufferGeometry"]
    Data --> Other["Worker, Node or another engine"]
    Mesh --> Consumer["Host assigns material and disposes geometry"]
```

The geometry path does not initialize a renderer, a canvas, a light or a
scene. Materials and texture data are separate decisions. Use this path to
test shape and placement without a graphics device. Do not treat it as a
renderer backend switch for the animated node materials.

## Debug and measure at a boundary

- **Plants missing on hills:** compare the visible mesh's sampled heights to the
  final `heightAt` or `surfaceAt` values before investigating the shader.
- **Different colors from the lab:** reproduce the light study's scene first.
  Exposure, environment, wetness and shadows belong to the host configuration.
- **Slow first frame:** measure candidate root placement separately from steady
  rendering. Reduce one variable at a time: layers, radius, density, or device
  pixel ratio.
- **High draw count:** compare single and mixed views, then compare near and
  stand silhouettes. A lower triangle count alone does not imply fewer draws.
- **Packaged demo failing but Vite works:** use the output artifact. Pages embeds
  scripts in three relative-link HTML files; it does not ship the Vite source
  routes directly.

## Who owns an animated field?

```mermaid
sequenceDiagram
    participant Page as Host view
    participant Field as FloraMesh field
    participant Camera as Three.js camera
    participant Renderer as Three.js node renderer
    Page->>Field: Configure seed, placement and bounds
    Page->>Renderer: Initialize and size renderer
    Page->>Page: Attach field.group to scene
    loop On visible animation frames
        Page->>Camera: Apply input and aspect changes
        Page->>Field: update(camera, elapsed seconds, wind)
        Page->>Renderer: Draw the host scene
    end
    Page->>Page: Stop its callback and detach the group
    Page->>Field: Dispose field resources
    Page->>Renderer: Dispose only if no host view still owns it
```

Treat the diagram as an ownership boundary, not a claim that the field sets up the camera. A standalone preview can own everything. An embedded view in a larger app might share a renderer and must not dispose it on every route change. The same project can use the animated path for a wide field and a CPU-created specimen beside it.

## Failure and change boundaries

| Area | What to preserve | How to distinguish failure |
| --- | --- | --- |
| Public library | Entrypoints and named imports in the manifest | A package import test should run without the demo HTML or Vite source. |
| CPU geometry | Indexed shape, compatible units and options | Verify shape attributes against a seed without opening a browser. |
| Animated fields | Root masks, tile ring/detail behavior and host-owned cadence | Record backend and camera path; compare stationary and moving work separately. |
| Pages labs | Relative navigation, visible presets and independent examples | Open the generated files, not only development routes. |
| Documentation | Accurate examples for both artifacts | Test local links, runnable imports and actual scene names. |

See [integration](INTEGRATION.md) for how to test sloped paths and teardown, [performance](PERFORMANCE.md) for the measurement protocol, and [Testing](TESTING.md) to choose repeatable verification.
