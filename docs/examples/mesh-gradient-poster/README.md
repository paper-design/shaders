# Bake a MeshGradient frame into a static PNG

Render a frame of your React `<MeshGradient>` during the build, then serve the PNG instead of mounting a shader on the visitor's device.

You need Bun to install and build this workspace, Node.js 20 or later to run the generator, and Chromium with WebGL2 on the build machine. From the repository root:

```sh
bun install --frozen-lockfile
bun run build
cd docs
bun x playwright-core install chromium --only-shell
```

From `docs/`, run:

```sh
bun run bake:mesh-gradient
```

The command writes `docs/poster.png` at 160 × 100 physical pixels and 1234 ms. Pass a different timestamp in milliseconds with `bun run bake:mesh-gradient 2499`. If capturing the frame fails, the existing PNG is left alone. The generator does not start a development server or run during the docs build.

[render.tsx](./render.tsx) uses the same default preset as the [interactive MeshGradient example](<../../src/app/(shaders)/mesh-gradient/page.tsx>). Replace that preset with your own gradient props and set the output dimensions in [bake.mjs](./bake.mjs). Different browsers and graphics backends can produce different pixels.

Copy the PNG to your site's assets and use it like any other image:

```html
<img src="./poster.png" width="160" height="100" alt="" />
```

To verify the example, run `node examples/mesh-gradient-poster/verify.mjs` from `docs/`. It checks the CLI output, physical pixel sizing, frame selection, preservation of an existing image on capture failure, and decoding the PNG with JavaScript disabled.
