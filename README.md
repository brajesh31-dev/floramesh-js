<h1 align="center">FloraMesh JS</h1>
<p align="center">Procedural grass, crops, vines, gardens and woodland for <strong>Three.js</strong> · WebGPU &amp; WebGL 2</p>

<p align="center"><img src="docs/media/field-notes.svg" alt="FloraMesh field notes: from seed to canopy" width="1152"></p>

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/"><img src="docs/media/open-lab.svg" width="328" alt="Launch live demo"></a>
</p>

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/"><img src="https://raw.githubusercontent.com/brajesh31-dev/floramesh-js/main/docs/media/field-loop.gif" width="100%" alt="Sunflowers and barley in the wind, ripening grapes, autumn leaves, a window box, climbing roses, meadow flowers, a dandelion setting seed, giant ferns on a root crossing, a water lily opening and a ball rolling through grass"></a>
</p>

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html">Plant library</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="docs/API.md">📚 API guide</a> ·
  <a href="docs/COMPATIBILITY.md#isolate-a-blank-dark-or-slow-field">🧪 Renderer troubleshooting</a> ·
  <a href="https://brajesh31-dev.github.io/floramesh-js/example.html">Light study</a> ·
  <a href="LICENSE">MIT license</a>
</p>

FloraMesh JS grows plants from a seed and a few functions that describe your terrain. It generates plant geometry and material maps in JavaScript. The geometry API works in a browser, a worker or Node.js. Your scene supplies the light, shadows, fog and wind. Nearby plants show individual kernels, petals and berries. Distant fields use simpler shapes and reuse instance buffers as you move.

| Explore the work | Start here | What you can test |
| --- | --- | --- |
| **Field comparison** | [Open the moving field](https://brajesh31-dev.github.io/floramesh-js/) | Switch plants and camera views; compare density, wind and mowing. |
| **Specimen library** | [Walk the woodland trail](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval) | See the same planting at eye level, from the ridge and at monumental scale. |
| **Host integration** | [Open the light study](https://brajesh31-dev.github.io/floramesh-js/example.html) | See which parts come from FloraMesh and which belong to the host scene. |
| **Build your own** | [Start with a working scene](#quick-start) | Add one field, then choose animation or the CPU geometry path. |

[![Verification status](https://github.com/brajesh31-dev/floramesh-js/actions/workflows/verify.yml/badge.svg)](https://github.com/brajesh31-dev/floramesh-js/actions/workflows/verify.yml)
[![Pages build status](https://github.com/brajesh31-dev/floramesh-js/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/floramesh-js/actions/workflows/pages.yml)

## Contents

- [Plant library](#plant-library): habitats, specimens and geometry examples
- [Explore the collection](#explore-the-collection): crops, vineyards and biomes
- [Grass in motion](#grass-in-motion): scatter, wind and mowing
- [Quick start](#quick-start): package installation and a complete Three.js scene
- [Choose a rendering path](#choose-a-rendering-path): WebGPU, WebGL 2 fallback and CPU geometry
- [Run the lab locally](#run-the-lab-locally): development, build and browser tests
- [Performance and troubleshooting](#performance-and-troubleshooting)
- [Project documentation](#project-documentation)
- [License](#license)

## Plant library

**82 catalog entries · 20 biomes · 17 interactive habitats**

### Primeval woodland

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval"><img src="docs/media/root-trail.webp" width="49%" alt="Natural scale. A path passes between ostrich ferns and butterbur below an arch of roots."></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval&amp;scale=monumental"><img src="docs/media/monumental.webp" width="49%" alt="Monumental scale. Taller crowns frame the same path from the same eye height."></a>
</p>

View the [forest trail](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval) at a 1.62 m eye height. Switch **Natural → Monumental** to enlarge the foreground plants while the camera and roots stay put. Look down from the [root ridge](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval&view=ridge) or look up through the [leaf canopy](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=primeval&view=canopy&scale=monumental).

Ostrich fern, royal fern and bracken form the tall layer. Butterbur catches the light on broad, folded leaves. Great horsetail grows in damp groups, and hart’s-tongue fern fills low ledges. [Plant a winding path or place individual crowns on a mesh](docs/API.md#primeval-woodland).

### Meadows and gardens

[![Great burnet, knapweed, red clover and oxeye daisies in the hay meadow](docs/media/hayfield.webp)](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=hayfield)

Mow the [hay meadow](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=hayfield) and follow a red clover crown through regrowth. Switch the [vineyard](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=vineFloor) from spring to summer to see the bulbs disappear. Pick the [redcurrants](https://brajesh31-dev.github.io/floramesh-js/plants.html?species=redCurrant&maturity=65), then switch to winter to inspect the bare canes.

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=vineFloor"><img src="docs/media/vine-floor.webp" width="32%" alt="Grape hyacinths in the grass between vine rows"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=windowBox"><img src="docs/media/window-box.webp" width="32%" alt="Pink and red pelargoniums spilling over a window box with orange nasturtiums"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=cottage"><img src="docs/media/cottage.webp" width="32%" alt="A bed of lavender, marigolds, dahlias and roses"></a>
  <br>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=springWood"><img src="docs/media/spring-wood.webp" width="32%" alt="Wild garlic, wood anemones and tightly rolled fern shoots"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=backwater"><img src="docs/media/backwater.webp" width="32%" alt="Meadowsweet and purple loosestrife above islands of duckweed"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=winterEdge&amp;light=sunset"><img src="docs/media/winter-edge.webp" width="32%" alt="Dry teasel and thistle heads above broken grass stems"></a>
</p>

Open a scene and choose **Wide view** to see how individual plants give way to distant stands.

### Formal gardens

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?species=boxHedge&amp;shape=ball"><img src="docs/media/topiary.webp" width="32%" alt="A round box topiary inside a clipped hedge with rounded corners"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=formal&amp;view=gate"><img src="docs/media/climbing-rose.webp" width="32%" alt="Pale pink climbing roses opening along the arch"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=formal"><img src="docs/media/formal-garden.webp" width="32%" alt="A rose arch in a yew hedge between two closed box borders"></a>
</p>

Explore the [rose arch](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=formal), then switch to [Overhead](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=formal&view=above) to see how the hedges meet at each corner. The garden reports triangles, plant draws and active buffer size for every detail level. Try [a red rose](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=formal&view=gate&bloom=red) or [a clipped yew cone](https://brajesh31-dev.github.io/floramesh-js/plants.html?species=yewHedge&shape=cone).

Build [a hedge from a path](docs/API.md#clipped-hedges-and-topiary) and keep [the arch clear](docs/API.md#climbing-roses) as the leaves move. Both work in the field renderer and the CPU geometry package.

### Ponds and shallow water

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=pond"><img src="docs/media/pond.webp" width="49%" alt="White water lilies, yellow pond-lilies and tiny white water crowfoot flowers"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=shallows"><img src="docs/media/shallows.webp" width="49%" alt="Pink flowering rush, white arrowhead flowers and golden marsh marigolds at the bank"></a>
</p>

Move **Maturity** from bud to bloom on the [pond](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=pond&maturity=12). Follow the same bank into the [shallows](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=shallows). Your [water level, depth and current](docs/API.md#ponds-and-shallow-water) determine where plants take root and which parts of the surface stay open.

### Pastures, walls and field margins

<p align="center">
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=pasture"><img src="docs/media/pasture.webp" width="32%" alt="Clover, daisies and dandelions in a short pasture"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=path"><img src="docs/media/edge.webp" width="32%" alt="Broadleaf plantain along a worn path"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=gateway"><img src="docs/media/gateway.webp" width="32%" alt="Climbers and joint plants around an arched gate"></a>
  <br>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=verge"><img src="docs/media/verge.webp" width="32%" alt="Yellow mullein and blue chicory above the verge"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=woodland"><img src="docs/media/woodland.webp" width="32%" alt="A stand of unfolding woodland ferns"></a>
  <a href="https://brajesh31-dev.github.io/floramesh-js/plants.html?site=wetland"><img src="docs/media/wetland.webp" width="32%" alt="Sedges, rushes, cattails and yellow flag iris along the water"></a>
</p>

Select a plant name in any habitat to inspect its geometry. At the [old gateway](https://brajesh31-dev.github.io/floramesh-js/plants.html?site=gateway), use **Edit vine** to train the grapevine over the arch.

### Individual plants and patches

In [**Specimens**](https://brajesh31-dev.github.io/floramesh-js/plants.html?species=dandelion&maturity=96), inspect all 82 catalog entries, switch detail levels, compare seeded variants or view the wireframe. **Copy JS** gives you the current geometry call. Static specimens stop rendering when idle.

```js
import { createPlantGeometry, getPlantData, createStandGeometry, plantCatalog } from 'floramesh-js/geometry'

const rosette = createPlantGeometry('dandelion', { growth: 0, cutHeight: 0.022 })
const seedHead = getPlantData('dandelion', { lod: 'near', maturity: 0.96 })
console.log(plantCatalog.dandelion.lods, seedHead.index.length / 3)

const lavender = createStandGeometry('lavender', {
  roots: Array.from({ length: 12 }, (_, i) => ({ x: i * 0.53, z: 0, yaw: i * 2.4 }))
})
```

For uneven ground, [sample height and normal together](docs/API.md#terrain-and-fixed-roots) with `surfaceAt`. Use a [single indexed stand](docs/API.md#distant-stands) per distant patch in a custom renderer, or set `standAt` on an animated wild plant field.

[Seasonal controls](docs/API.md#seasonal-collection) · [Geometry, materials and raw buffers](docs/API.md#individual-plant-geometry) · [Ground cover and mowing](docs/API.md#ground-cover-and-mowing) · [Wall plants](docs/API.md#wall-plants)

## Explore the collection

Open any scene below. Drag to look around, walk with **WASD** and use **Tune** to adjust ripeness, growth or row spacing.

<table>
  <tr>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?view=cob&amp;maturity=96&amp;light=noon"><img src="docs/media/maize.webp" alt="Golden kernels inside a ripening maize husk"><br><strong>Maize</strong></a></td>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?crop=flax&amp;view=near&amp;maturity=47&amp;light=noon"><img src="docs/media/flax.webp" alt="Blue flax flowers over a dense green field"><br><strong>Flax</strong></a></td>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?crop=vineyard&amp;training=lyre&amp;view=far&amp;light=noon&amp;wide"><img src="docs/media/vineyard.webp" alt="Two open curtains of vines above a tilled vineyard alley"><br><strong>Vineyard</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?margin&amp;light=noon&amp;view=near"><img src="docs/media/wildflowers.webp" alt="Red poppies and cornflowers at the edge of a field"><br><strong>Flower strip</strong></a></td>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?biome=thicket&amp;view=near&amp;maturity=88&amp;light=noon"><img src="docs/media/blackberries.webp" alt="Red and purple fruit on a bramble cane"><br><strong>Blackberries</strong></a></td>
    <td align="center" width="33%"><a href="https://brajesh31-dev.github.io/floramesh-js/?biome=reeds&amp;view=near&amp;light=sunset"><img src="docs/media/reeds.webp" alt="Reed plumes catching the evening light"><br><strong>Reed bed</strong></a></td>
  </tr>
</table>

- **11 crops** · Grow maize, wheat, barley, rapeseed, sunflower, potato, sugar beet, oats, rye, flax and buckwheat. In the [maize close-up](https://brajesh31-dev.github.io/floramesh-js/?view=cob&maturity=65&tune=surface), raise **Maturity** to open the husk.
- **3 vine forms** · Compare a [single arch](https://brajesh31-dev.github.io/floramesh-js/?crop=vineyard&view=training&training=arch&growth=24&light=noon), an [in-row double arch](https://brajesh31-dev.github.io/floramesh-js/?crop=vineyard&view=training&training=y&growth=24&light=noon) and a [transverse lyre](https://brajesh31-dev.github.io/floramesh-js/?crop=vineyard&view=training&training=lyre&growth=24&light=noon). Alternate tilled and grassy alleys between rows.
- **20 biomes and a flower strip** · Follow a moisture gradient from [meadow to reeds](https://brajesh31-dev.github.io/floramesh-js/?biome=floodplain&light=noon), cut [wheel tracks](https://brajesh31-dev.github.io/floramesh-js/?biome=tracks&wide) through grass or mix [hollyhocks and sage](https://brajesh31-dev.github.io/floramesh-js/?biome=garden&layout=edge&view=far) along a garden edge.

## Grass in motion

[![Wild meadow, painterly grass and clipped lawn in the same daylight](docs/media/grass.webp)](https://brajesh31-dev.github.io/floramesh-js/?grass&light=noon)

Compare [Wild Meadow, Painterly and Lawn](https://brajesh31-dev.github.io/floramesh-js/?grass&light=noon) in the same wind. Switch clumping off to see how patches form. [Mow a strip](https://brajesh31-dev.github.io/floramesh-js/?strip&look=0&view=far&tune=growth) and press **Regrow** to watch the cut recover. In a game, pass a moving contact point to bend the grass underfoot.

## Quick start

### Install into an existing project

Use ESM with a bundler that can resolve the package and the matching Three.js subpaths. This installs from the GitHub source archive; it does not require a package named `floramesh-js` to exist on the public npm registry.

```sh
npm install three@0.187.0 https://github.com/brajesh31-dev/floramesh-js/archive/main.tar.gz
```

The manifest declares Three.js `^0.187.0`; the lab pins `0.187.0`. Use that exact revision to reproduce the lab. Pin a FloraMesh commit SHA in place of `main` for a reproducible integration. Do not rely on an unversioned CDN import combined with a different local Three.js version.

### Add your first moving patch

In a browser module in a bundled application, start with a lit scene and create a field. The renderer belongs to your host code; FloraMesh never creates one for you.

```js
import * as THREE from 'three/webgpu'
import { createGrass } from 'floramesh-js'

const renderer = new THREE.WebGPURenderer({ antialias: true })
await renderer.init()
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.append(renderer.domElement)

const scene = new THREE.Scene()
scene.background = new THREE.Color(0xc7def1)

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 60)
camera.position.set(4, 2.1, 5)
camera.lookAt(0, 0.2, 0)

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0x68764d })
)
scene.add(ground, new THREE.HemisphereLight(0xdce9ff, 0xe5ccab, 1.3))
const sun = new THREE.DirectionalLight(0xfff0ce, 4)
sun.position.set(4, 6, 2)
scene.add(sun)

const meadow = createGrass({ style: 'meadow', extent: 6, seed: 144 })
scene.add(meadow.group)

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}
window.addEventListener('resize', resize)

const started = performance.now()
renderer.setAnimationLoop((now) => {
  meadow.update(camera, (now - started) / 1000, 0.6)
  renderer.render(scene, camera)
})

// Call when the owning page or view unmounts.
export function dispose() {
  renderer.setAnimationLoop(null)
  window.removeEventListener('resize', resize)
  meadow.dispose()
  ground.geometry.dispose()
  ground.material.dispose()
  renderer.dispose()
  renderer.domElement.remove()
}
```

Expect a 12 × 12 meter planted plot: `extent` is the half-width, not the diameter. `update` takes elapsed seconds, not frame delta, plus a wind strength. Run it before rendering each camera view. If your terrain is not flat, pass `heightAt(x, z)`, or use `surfaceAt(x, z)` when you can supply a surface normal. Use the [independent light study](https://github.com/brajesh31-dev/floramesh-js/blob/main/lab/example.js) for a full example with terrain, masked roots, and scene-owned lights and shadows.

## Choose a rendering path

| Use case | Entry point | Rendering contract |
| --- | --- | --- |
| Animated fields, mowing, wind, crop stages and biome layers | `floramesh-js`, `floramesh-js/grass`, `floramesh-js/crops` | Use `WebGPURenderer` from `three/webgpu`. It can use WebGPU or its WebGL 2 backend. |
| Exercise the fallback deliberately | Same animated package and renderer | Set `forceWebGL: true` when constructing the renderer, or append `?gl` to a lab URL. This is not the classic `WebGLRenderer`. |
| Produce static geometry in Node, a worker, or a classic Three.js scene | `floramesh-js/geometry` | Get typed arrays with `getPlantData` / `getStandData` or CPU-built `BufferGeometry` with `createPlantGeometry` / `createStandGeometry`. The consumer supplies the material and any animation. |
| Feed another engine | `floramesh-js/geometry` | Transmit or convert the indexed buffers; the Three.js TSL material and its animation are not part of the exported geometry. |

WebGPU availability depends on the browser, OS, driver, device and page context. Use HTTPS or a trusted local development origin and check the backend label in the lab. WebGL 2 also depends on browser access to a graphics context. There is no WebGL 1 path in the lab. A downloadable build still needs a compatible renderer; packaging the HTML does not change the browser's graphics support.

```js
import { getPlantData } from 'floramesh-js/geometry'

const plant = getPlantData('dandelion', { seed: 144, lod: 'near', maturity: 0.96 })
console.log(plant.index.length / 3, 'indexed triangles')
```

The [API guide](docs/API.md) covers species identifiers, surface callbacks, terrain masks, growth and seasons, opt-in maps, buffer details, and costs.

## Run the lab locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/brajesh31-dev/floramesh-js.git
cd floramesh-js
npm ci
npm run dev
```

Open the URL Vite prints. The comparison lives at `/`, the plant library at `/plants.html` and the light study at `/example.html`. **High** caps rendering at 60 FPS and **Eco** at 30. Add `?gl` to try the WebGL 2 fallback.

| Command | Result |
| --- | --- |
| `npm test` | Tests placement, growth, weather, detail levels and buffer reuse. |
| `npm run build` | Writes three standalone pages to `dist/`. Keep them together for offline navigation. |
| `npm run check` | Exercises both backends in Chrome after building. Requires WebGPU. |
| `npm run check:plants` | Tests all 82 entries, 17 habitats, woodland scale, garden detail levels, seasons, harvest, wall editing, regrowth and mobile layout on both backends. |
| `npm run motion` | Samples brightness changes in moving grass after building. Requires Chrome with WebGPU. |

## Performance and troubleshooting

- **A field jitters or pauses after a jump:** the camera window resamples newly visible tiles. Compare a slow walk with a teleport; start with one layer and a shorter `distance` before tuning densities or shader inputs.
- **The canvas is blank or no WebGPU adapter is available:** first try the equivalent lab URL with `gl` in its query string. If WebGL 2 also fails, check browser graphics settings or test the CPU geometry route independently.
- **The grass is dark or merges into the ground:** add fill and directional light, keep antialiasing on, confirm the terrain and roots use matching units, and check that the renderer was initialized before the first draw.
- **The field looks static:** call `update` with increasing elapsed seconds and a nonzero wind value; the geometry-only entry point does not add the animated material.
- **Overhead grows after repeated navigation:** stop your animation loop, call the field's `dispose()`, and dispose host-owned materials and geometries. The lab's multiple side-by-side canvases are a comparison tool, not the recommended starting configuration for a game.
- **Plants hover or cross an obstacle:** verify the callbacks in the plot's local coordinate space. Make a mask return zero over the obstacle footprint, and use the same height samples for the floor and roots.
- **The expected detail disappears at a distance:** inspect distance, camera elevation and density. Distant stands preserve silhouette rather than individual petals or kernels. Start with the [large-field guidance](docs/API.md#large-fields).

## Project documentation

| Need | Guide |
| --- | --- |
| Find the right guide without reading the entire API | [Documentation hub](docs/README.md) |
| Integrate a moving field or static specimen | [API reference](docs/API.md) · [Integration recipes](docs/INTEGRATION.md) |
| Understand how the host, geometry and renderer fit together | [Architecture and data flow](docs/ARCHITECTURE.md) · [Design decision](docs/DECISIONS.md) |
| Diagnose performance, backend support or motion constraints | [Performance](docs/PERFORMANCE.md) · [Compatibility](docs/COMPATIBILITY.md) · [Accessibility](docs/ACCESSIBILITY.md) |
| Verify a change or deployable artifact | [Testing](docs/TESTING.md) · [Release and deployment](docs/RELEASING.md) · [Changelog](CHANGELOG.md) |
| Propose a change or get help | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Roadmap](ROADMAP.md) |
| Review safety, privacy and licensing | [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) |
| See which repository-standard files apply | [Checklist coverage](docs/PROJECT-CHECKLIST.md) |

## License

[MIT](LICENSE) · [Three.js](https://github.com/mrdoob/three.js) is a peer dependency.
