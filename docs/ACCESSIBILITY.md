# Accessibility and motion

The lab exposes ordinary HTML buttons, ranges and selects for scene presets and settings. The 3D landscape is a canvas; those controls do not provide a full text equivalent of everything happening on it. This project does not claim audited WCAG conformance.

- Browse the field toolbar with Tab and Shift+Tab. Activate buttons with Enter or Space. Native ranges support arrow-key increments. The free camera has its own drag and movement gestures; check focus and controls after entering or leaving that mode.
- The lab offers camera presets and a lower frame-rate mode, but lower frame rate is not motion-off. Test the actual interaction you need and prefer a still image with a useful description when movement is unsuitable.
- An integrating host should provide labeled controls outside the canvas, an alternate text description for essential scene content, a no-motion display or pause, visible focus, and instructions that do not depend on color alone.

For a release or UI change, review keyboard order and focus, readable labels at narrow width, a no-GPU failure state, and the effect of OS reduced-motion settings. Record which behavior belongs to the host. Give reports a URL, browser/OS, input method and the expected interaction; see [Support](../SUPPORT.md).
