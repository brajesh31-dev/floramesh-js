# Integration recipes

## Prefer the smallest path that fits

The README's [moving patch](../README.md#add-your-first-moving-patch) is the starting point for an animated host. Preserve the field object, not only its mesh: the host needs that object to update and dispose the field. Always initialize the renderer before drawing; force the WebGL 2 backend through the same `WebGPURenderer` when you need to diagnose a backend issue.

For a static scene or non-browser use, begin with [individual plant geometry](API.md#individual-plant-geometry). A CPU mesh can be assigned a host material, but it does not inherit field wind, streaming or mowing. For a different engine, use the [indexed buffers](API.md#buffers-for-another-renderer) and apply the destination coordinate and index conventions explicitly.

## Keep a trail clear on an uneven plot

1. Define the trail footprint in the same local coordinate space as the field. Use [the placement callbacks](API.md#terrain-and-fixed-roots) to exclude roots inside that footprint and sample the same elevation used by the visible terrain.
2. Try an unmasked, flat plot with a fixed seed before enabling slope and a path at the same time. Add slope first and check that stems meet the terrain. Add the mask second and inspect the trail edge in a low-angle camera view.
3. Check border conditions from both directions. A plant's origin can sit outside the path while its crown still extends into it. Leave extra clearance where the visual crown, rather than root occupancy, matters.
4. Record the same camera and seed when comparing two masks. Changing a seed and mask together makes it difficult to determine whether a disappearance was intentional.

## Replace a scene without leaking an animation loop

When the host owns multiple views, define which view owns the animation callback, the field and the renderer. On scene teardown, stop its loop first, detach and dispose the FloraMesh field, then dispose the scene's own materials, geometries and textures. Dispose the renderer only if it belongs to that view and no other scene needs it. Test several mount/unmount cycles as well as the first draw. Clearing DOM or hiding a canvas alone is not a cleanup strategy.

This separation is also useful for a motion-off alternative: render a representative still, pause simulation and use ordinary labeled controls to pick the scene. See [accessibility](ACCESSIBILITY.md) and [performance](PERFORMANCE.md) for the boundaries between host behavior and the library.
