# Paper Shaders

## Version 0.0.84

- **Spiral**
  - `Droplet` preset adjusted to look like it did before 0.0.83

## Version 0.0.83

- **General**
  - Image textures are uploaded with premultiplied alpha for better quality on the edges of semi-transparent images
  - JSDocs and docs prop definitions updated
  - Minor ShaderMount updates
- **Spiral**
  - Better antialiasing
  - `strokeCap` draws a round cap and only adds to the stroke
  - `strokeTaper` no longer conflicts with `strokeWidth` and `softness`; its range is extended to −1..1, with positive values thinning the stroke instead of thickening it
- **Fluted Glass**
  - The mask inverts when opposite margins cross (instead of disappearing)
  - `marginTop` and `marginBottom` are swapped back
- **Color Panels**, **Swirl**
  - Better antialiasing
- **Static Mesh Gradient**, **Simplex Noise**
  - `mixing` (Static Mesh Gradient) and `softness` (Simplex Noise) cover a much wider range
- **Props uncapped or extended**
  - No upper limit (any positive value): Dot Orbit: `size`, `sizeRange`, Perlin Noise: `softness`, Swirl: `twist`, Paper Texture: `roughnessSize`, `fiberSize`, `foldSizeX`, `foldSizeY`, `wrinkleSize`, Fluted Glass: `size`, Gem Smoke: `size`, Halftone Dots: `size`, `grainSize`, `grainMixer`, Halftone CMYK: `size`, `grainSize`, Static Radial Gradient: `mixing`, God Rays: `intensity`, and `grainOverlay` in Fluted Glass, Halftone Dots, Halftone CMYK, Lens Distortion, Mesh Gradient, Static Mesh Gradient, Static Radial Gradient
  - No limit either way (any positive or negative value): Warp: `proportion`, Lens Distortion: `spread`, `dispersionShift`, Halftone CMYK: `floodC`, `floodM`, `floodY`, `floodK`
  - New limits: Swirl: `proportion` to −1..2, Pulsing Border: `spotSize` down to −1, Dot Orbit: `spreading` to −2..2
  - Numeric props in shader definitions now have optional `min` / `max` (hard limits) and a `recommendedRange` (values that give most useful results)

## Version 0.0.82

- **General**
  - Performance optimizations in `ShaderMount`:
    - Cleaned up WebGL context attributes
    - The WebGL context is now released when a shader is disposed
    - Animated shaders no longer render twice per frame

## Version 0.0.81

- **Paper Texture**
  - Reworked from scratch
  - Switched from 2-color scheme (`colorFront` / `colorBack`) to 3-color scheme (`colorShadow` /  `colorPaper` / `colorBack`)
  - Renamed patterns: 
    - old `folds` / `foldCount` are now `crumples` / `crumpleCount`
    - old `crumples` / `crumpleSize` are now `wrinkles` / `wrinkleSize` (`wrinkleSize` has a new mapping)
  - New params:
    - `blending` - amount of image-to-paper blending
    - `distortion` - how much the image bends with the paper surface
    - `clip` - cuts the paper sheet to the image frame
    - `angle` - direction the surface is 'lit' from
    - `folds` - a new pattern of straight vertical and horizontal fold lines, controlled by `foldSizeX`, `foldSizeY`, `foldOffsetX` and `foldOffsetY`
    - `roughnessSize` - scale of the roughness grain
    - `roughnessRows` - lines the grain up into laid-paper stripes
  - Removed params:
    - `contrast`: a similar effect can be achieved with the new color scheme + `blending` for image-to-paper blending
    - `fade`: a similar effect can be achieved with `angle`
  - `roughness`, `fiber`, `drops` and `seed` are rebuilt to assure better performance
  - `fiberSize` has a new mapping
  - Updated presets
  - For more information: [docs page](https://shaders.paper.design/paper-texture) and [migration guide](https://shaders.paper.design/paper-texture-migration)
- **Water**
  - `colorHighlight` alpha is now applied to highlights
- **General**
  - Performance improvements for all the shaders with grain layer
  - Cleanup around JSDocs and documentation
  
## Version 0.0.80

- **Lens Distortion**
  - `noiseOffset` is now a normalized parameter accepting values from 0 to 1

## Version 0.0.79

New shader: **Lens Distortion**

## Version 0.0.78

- **General**
  - The animation loop is now paused while a shader is out of the viewport
  - Malformed hex color strings fall back to a default color instead of resolving to `NaN`; the default color changed from black to gray
  - `HTMLImageElement` uniforms now wait for the image to decode before being passed to the shader
  - React components re-render when a new prop is added
  - Docs: missing shaders added to the shadcn registry and the shader definitions list

## Version 0.0.77

- **General**
  - License changed to [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Every package now ships the `LICENSE` and `NOTICE` files.

## Version 0.0.76

- **Gem Smoke**
  - Presets adjusted

## Version 0.0.75

- **Gem Smoke**, **Liquid Metal**
  - Presets adjusted

## Version 0.0.74

- **Gem Smoke**
  - Added a set of generic shapes
- **Liquid Metal**
  - Fixed the "none" shape for narrow containers

## Version 0.0.73

New shader: **Gem Smoke**

## Version 0.0.72

- **General**
  - Added support for isolated documents (iframes, PiP windows) for both packages
  - Resolved a Firefox-specific issue where an empty image prop triggered an error during the initial page load

## Version 0.0.71

- **General**
  - Images smaller than 1024x1024 are now upscaled before final rasterization, improving the quality of small SVG image inputs
- **Halftone CMYK**
  - Flood parameters now affect the transparent areas
  - Full support of image transparency
- **Image Dithering**
  - Added `inverted` option

## Version 0.0.70

- **Halftone CMYK**
  - Tweaked presets

## Version 0.0.69

- **New shader**: **Halftone CMYK**
- **General**
  - Minor performance improvements (DotOrbit, GrainGradient, PerlinNoise, SmokeRing, FlutedGlass, HalftoneDots)
- **Fluted Glass**
  - Default `scale` parameter to 1
- **Static Mesh Gradient, Static Radial Gradient**
  - `mixing` parameter working via smoother curve

## Version 0.0.68

- **General**
  - JSDoc comments updated
  - Docs updated with refined props definitions, examples added to registry where missing
  - GLSL formatting updated and cleaned up; fragment shader sizing code moved from global utilities into individual shaders
- **Heatmap**
  - JS pre-pass updated for Safari support (manual blur used instead of `ctx.filter`)
- **GrainGradient**
  - Several performance improvements
- **Halftone Dots**
  - Restored default cell `size` after extension of allowed range

## Version 0.0.67

- **Mesh Gradient**
  - Fixed a GLSL error that caused shader rendering to fail
- **Halftone Dots**
  - Extended cell `size` range to allow smaller dots

## Version 0.0.66

- **Fluted Glass**
  - Improved support for transparent images
  - Adjusted blending of `grainOverlay` so that grain is now visible over transparent backgrounds
- **Halftone Dots**
  - Adjusted blending of `grainOverlay` so that grain is now visible over transparent backgrounds
- **Image Dithering**
  - Improved support for transparent images
  - Made sure that the origin point for dithering looks consistent regardless of `size`
- **Mesh Gradient**, **Static Mesh Gradient**, **Static Radial Gradient**
  - Changed `grainOverlay` noise to monochrome
  - Fixed edge case issues with `grainOverlay` positioning

## Version 0.0.65

**Halftone Dots**

- Renamed the boolean `straight` prop to `grid = 'hex' | 'square'`
- Adjusted `size` and `contrast` parameter curves
- Fixed an issue where the dot radius would unexpectedly change when resizing the shader canvas

## Version 0.0.64

New shader: **Halftone Dots**

## Version 0.0.63

- **General**
  - Removed an unnecessary SSR warning (“Can’t create a texture on the server”)
- **Fluted Glass**
  - Added a new `edges` parameter to control the distortion and blur around the image edges, while the `blur` parameter now affects only the "inside" of the image
  - Improved the contour and blending of shadows to make them more versatile with different colors
  - Improved color mixing with semi-transparent backgrounds
  - Refined the appearance of the glass edges when using `margin`
  - Changed `colorHighlight` transparency to multiply together with the `highlights` value

## Version 0.0.62

- **General**
  - Accept numeric strings for the `width` and `height` props, e.g. `width="600" height="400"`
- **Fluted Glass**
  - New parameters: `colorBack`, `colorShadow`, `colorHighlights`, `shadows`, `highlights`, `grainMixer`, `grainOverlay`
  - Changed `angle` to go clockwise instead of counterclockwise
  - Adjusted `distortion` so it’s not restricted just to the image boundaries anymore
  - Adjusted `blur` so it also naturally softens the edges of the image
  - Renamed `edges` to `stretch`
  - Improved anti-aliasing quality
- **Image Dithering**
  - Fixed rendering artifacts visible at large dither sizes

## Version 0.0.61

- **General**
  - Cross-GPU safety improvements
- **Static Radial Gradient**
  - Changed `angle` to go clockwise instead of counterclockwise
- **Heatmap**
  - Changed `angle` to go clockwise instead of counterclockwise
- **Image Dithering**
  - Made sure that the shader works as expected in Firefox

## Version 0.0.60

- **Liquid Metal**
  - Fixed rendering for Nvidia GPUs

## Version 0.0.59

Minor adjustments to the Liquid Metal edge contour

## Version 0.0.58

- **General**
  - Improve anti-aliasing for all image shaders when the images are downscaled
- **Liquid Metal**
  - New reworked version that supports custom images
  - New default look and presets
  - Added an `angle` parameter
  - Improved contour and edge distortion
  - Speed increased 3x, repetition increased 2x

## Version 0.0.57

- Reverts the initialization timing changes introduced in 0.0.56

## Version 0.0.56

- Shaders are now paused in the background when the browser tab becomes hidden
- Improved shader initialization timing and WebGL resources clean-up

## Version 0.0.55

- **Fluted Glass**
  - The `image` param is now required
  - The default placeholder image was removed
  - Added a shorthand `margin` param to specify all 4 margin sides at once
- **Image Dithering**
  - The `image` param is now required
  - The default placeholder image was removed
  - Renamed `pxSize` → `size` for consistency with Dot Grid’s `size`, which is also pixel-based
- **Heatmap**
  - The `image` param is now required
  - The default placeholder image was removed
  - Fixed an issue that may cause Heatmap initialization failure in Safari and Firefox
- **Paper Texture**
  - Removing the `image` prop no longer loads the default placeholder
  - The default placeholder image was removed
  - Renamed `blur` → `fade`, improved the effect design
  - Renamed `foldsNumber` → `foldCount`
  - Replaced `fiberScale` with a normalized `fiberSize` parameter
  - Replaced `crumplesScale` with a normalized `crumpleSize` parameter
- **Pulsing Border**
  - Reworked the effect parameter ranges for more creative range and control
  - Improved antialiasing quality and the corner rounding shape
  - The border is now drawn on the inside at low `softness` values
  - New `aspectRatio` parameter to make it easier to create “thinking orb” designs
  - New margin parameters to control the exact distance from the shader edges
- **Water**
  - Removing the `image` prop no longer loads the default placeholder
  - The default placeholder image was removed
- **Dithering**
  - Renamed `pxSize` → `size` for consistency with Dot Grid’s `size`, which is also pixel-based

Parameter renames are backwards-compatible.

## Version 0.0.54

### General

- Improve how the final render resolution is computed for all shaders. The new heuristc is now accurate down to physical device pixels and has more reliable behavior across browsers.

### Changes

- **Static Mesh Gradient**, **Static Radial Gradient**
  - Change the grain style from the fiber effect to pixel-based grain
- **Mesh Gradient**
  - Add `grainMixer` and `grainOverlay` params
- **Water**
  - Replace `effectScale` with the `size` param
- **Fluted Glass**
  - Replace `count` with a normalized `size` param
  - Rename `highlights` to `edges`

## Version 0.0.53

### New features

- Add width/height props to shader components
- Add center and proportion params to Swirl shader

### Fixes

- Update shader preset values
- Remove image from image shader presets
- Fix effectScale in Water shader
- Fix first frame not matching for some shaders

## Version 0.0.52

- Revert heatmap shader preset param change.

## Version 0.0.51

- Add `suspendWhenProcessingImage` prop to the heatmap shader component.
- Update heatmap shader presets.

## Version 0.0.50

- Only heatmap related changes

## Version 0.0.49

- Only heatmap related changes

## Version 0.0.48

### General

- The `ShaderMount` component no longer has a race condition when updating uniforms.

### Existing Shader Improvements

- **Paper Texture**
  - Image blending bugfix for semi-transparent `colorBack` (ver46 fix wasn't working properly)

### New Shaders

- Added **Heatmap** component (not available in the docs yet)

## Version 0.0.47

### General

- Licence changed to [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0)
- Shaders documentation added to **shaders.paper.design** 🎉
- Sizing behaviour changed so graphics don’t crop if `worldBox` size is larger than canvas

### Existing Shader Improvements

- **Water**, **FlutedGlass**, **PaperTexture**, **PaperTexture**

  - Fixed default image URL

- **FlutedGlass**, **PaperTexture**, **PaperTexture**

  - Default image sizing changed (`fit`)

- **Water**
  - `highlightColor` renamed to `colorHighlight`
  - Default preset changed (`scale`, `colorBack`)
- **PaperTexture**
  - Additional presets changed
  - Image blending bugfix for semi-transparent `colorBack`
- **FlutedGlass**

  - Additional presets changed

- **ColorPanels**
  - Default preset changed (`colorBack`, `scale`)
  - Additional presets changed
  - Panels angle now independent from side `blur`
- **SmokeRing**

  - Default preset changed (scale, `colorBack`)
  - Additional presets changed
  - Reversed order of colors

- **PulsingBorder**
  - Default preset changed (scale, colors, pulse)
  - Additional presets changed
  - Nvidia 3060 bugfix ([issue #146](https://github.com/paper-design/shaders/issues/146))
- **SimplexNoise**

  - Default preset changed (`stepsPerColor`)
  - Antialiasing bugfix

- **GrainGradient**

  - Default preset changed (`noise`)
  - Better randomizing on `dots` shape

- **Waves**

  - Default preset changed (`scale`, `spacing`)

- **Voronoi**

  - Default preset changed (`gap`)

- **LiquidMetal**

  - Default preset changed (`scale`)

- **StaticRadialGradient**, **Metaballs**, **GodRays**

  - Default preset changed (`colorBack`)

- **Dithering**

  - Default preset changed (`scale`)
  - Additional presets changed

- **DotOrbit**

  - Default preset changed (`speed`, `colors`)
  - Additional presets changed

- **Swirl**, **PerlinNoise**,
  - Additional presets changes

## Version 0.0.46

### General

- New default presets for all shaders, with adjusted previews for some shaders
- Replaced procedural randomizer with a more stable hash function
- Switched from `WebGLRenderingContext` to `WebGL2RenderingContext`
- Fixed WebGL texture indexing — now possible to use 2+ texture uniforms in one shader
- Vertex shader now provides `imageUV` for image filters
- Shader chunks (`shader-utils.ts`) now have clearer naming and unified usage across shaders

### Existing Shader Improvements

- **StaticRadialGradient**, **StaticMeshGradient**

  - Fixed fiber-shape noise to make it independent of canvas resolution

- **Dithering**

  - Fixed Sphere and Dots shapes on certain Android models
  - Improved stability of the `random` dithering type

- **DotOrbit**, **GodRays**, **Metaballs**

  - Now use `u_noiseTexture` for better performance and stability across devices

- **PerlinNoise**

  - Fixed randomizer-related issues on some Android models

- **Spiral**
  - Inverted `strokeWidth` behavior
- **GrainGradient**
  - Switched to low precision

### New Shaders

- Added **FlutedGlass** component
- Added **ImageDithering** component
- Added **PaperTexture** component
- Added **Water** component

All four new effects work as photo filters. **PaperTexture** and **Water** can also be used without an image.

## Version 0.0.45

### General

- Added `'use client'` to React bundle for better RSC "out of the box" experience.
- Improved RSC and SSR handling
- Reduced bundle size by removing unused texture

## Version 0.0.44

### General

- `v_patternUV` now comes from the vertex shader with a `×100` multiplier to avoid precision errors
- Renamed `totalFrameTime` to `currentFrame`
- Fixed precision errors on Android devices by checking actual device float precision. `highp` is now forced
  if `mediump` float has less than 23 bits
- Added hash-based caching for texture uniforms
- Updated repo and npm `README.md`

### Existing Shader Improvements

- **Antialiasing** improved across multiple shaders:

  - _Waves, Warp, Swirl, Spiral, SimplexNoise, PulsingBorder, LiquidMetal, GrainGradient_

- **Voronoi**

  - Fixed glow color behavior: glow is now fully hidden when `glow = 0`

- **Swirl**

  - Improved color distribution
  - Renamed `noisePower` to `noise`
  - Normalized `noiseFrequency`

- **Spiral**

  - Enhanced algorithm for `lineWidth`, `strokeTaper`, `strokeCap`, `noise`, and `distortion`
  - Swapped `colorBack` and `colorFront`
  - Renamed `noisePower` to `noise`
  - Normalized `noiseFrequency`

- **PulsingBorder**

  - Normalized `thickness`, `intensity`, `spotSize`, and `smokeSize`
  - Renamed `spotsPerColor` to `spots`
  - `intensity` now affects only the shape, not color mixing
  - Added new `bloom` parameter to control color mixing and blending
  - Reduced maximum number of spots, but individual spots stay visible longer
  - Improved inner corner masking
  - Performance optimizations
  - Pulsing signal is now slower and simpler, (a composition of two sine waves instead of a pre-computed
    speech-mimicking
    data)

- **MeshGradient**

  - Minor performance improvements

- **ColorPanels**

  - Added new `edges` parameter

- **Default Presets** updated for the following shaders:
  - _Spiral, SimplexNoise, PulsingBorder, NeuroNoise, GrainGradient, DotGrid, Dithering_

### New Shaders

- Added `StaticMeshGradient` component
- Added `StaticRadialGradient` component
