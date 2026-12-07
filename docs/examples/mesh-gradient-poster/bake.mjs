import { build } from 'esbuild';
import { chromium } from 'playwright-core';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

// A local build page, not code that ships with the PNG.
export async function bake(context, output, frame) {
  const bundle = await build({
    entryPoints: [fileURLToPath(new URL('./render.tsx', import.meta.url))],
    bundle: true,
    write: false,
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
  });

  const page = await context.newPage();
  async function capture() {
    await page.setContent('<!doctype html><body style="margin:0"><div id="root"></div>');
    await page.addScriptTag({ content: bundle.outputFiles[0].text });
    return page.locator('[data-paper-shader] canvas').evaluate(async (canvas, time) => {
      // A new canvas is already 300 × 150 before its first resize notification.
      await new Promise((resolve) => {
        const observer = new ResizeObserver(() => {
          observer.disconnect();
          resolve();
        });
        observer.observe(canvas);
      });
      if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
        throw new Error(`Expected ${innerWidth}×${innerHeight} pixels, got ${canvas.width}×${canvas.height}`);
      }
      canvas.parentElement.paperShaderMount.setFrame(time);
      return canvas.toDataURL('image/png'); // Read before the browser presents the frame.
    }, frame);
  }

  let png;
  try {
    png = await Promise.race([
      capture(),
      page.waitForEvent('pageerror', { timeout: 30_000 }).then((error) => {
        throw error;
      }),
    ]);
  } finally {
    await page.close();
  }
  const prefix = 'data:image/png;base64,';
  if (!png.startsWith(prefix)) throw new Error('Canvas PNG encoding failed');
  await writeFile(output, Buffer.from(png.slice(prefix.length), 'base64'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const raw = process.argv[2] ?? '1234';
  const frame = Number(raw);
  if (!raw.trim() || !Number.isFinite(frame)) throw new Error('Expected a frame time in milliseconds');
  const browser = await chromium.launch();
  try {
    const viewport = { width: 160, height: 100 };
    const context = await browser.newContext({ viewport });
    await bake(context, 'poster.png', frame);
    console.log(`Wrote poster.png (${viewport.width}×${viewport.height}, ${frame} ms)`);
  } finally {
    await browser.close();
  }
}
