import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { bake } from './bake.mjs';

const dir = await mkdtemp(join(tmpdir(), 'mesh-gradient-'));
const output = join(dir, 'poster.png');
const cli = fileURLToPath(new URL('./bake.mjs', import.meta.url));
const run = (...args) => execFileSync(process.execPath, [cli, ...args], { cwd: dir, stdio: 'pipe' });
let browser;
try {
  run();
  const reference = await readFile(output);
  for (const raw of ['', '   ', 'not-a-time']) assert.throws(() => run(raw), /Expected a frame time/);
  for (const scale of [1, 2]) {
    browser = await chromium.launch({ args: [`--force-device-scale-factor=${scale}`] });
    const viewport = { width: 160, height: 100 };
    const context = await browser.newContext({ viewport, deviceScaleFactor: scale, acceptDownloads: false });
    const reader = await context.newPage();
    await reader.setContent('<body style="margin:0"><div style="width:160px;height:100px"></div>');
    const physicalSize = await reader.locator('div').evaluate(
      (el) =>
        new Promise((resolve) => {
          const ro = new ResizeObserver(([entry]) => {
            ro.disconnect();
            const { inlineSize, blockSize } = entry.devicePixelContentBoxSize[0];
            resolve([inlineSize, blockSize]);
          });
          ro.observe(el);
        })
    );
    assert.deepEqual(physicalSize, [160 * scale, 100 * scale]);

    async function centerPixel() {
      const png = await readFile(output);
      assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
      return reader.evaluate(
        async (url) => {
          const image = await createImageBitmap(await (await fetch(url)).blob());
          const ctx = new OffscreenCanvas(1, 1).getContext('2d');
          ctx.drawImage(image, -Math.floor(image.width / 2), -Math.floor(image.height / 2));
          return [image.width, image.height, ...ctx.getImageData(0, 0, 1, 1).data];
        },
        `data:image/png;base64,${png.toString('base64')}`
      );
    }
    await bake(context, output, 1234);
    assert.deepEqual(await readFile(output), reference);
    const first = await centerPixel();
    assert.deepEqual(first.slice(0, 2), [160, 100]);
    assert.equal(first.at(-1), 255);
    await bake(context, output, 2499);
    assert.notDeepEqual(await centerPixel(), first);
    const resized = await browser.newContext({ viewport: { width: 300, height: 150 } });
    await bake(resized, output, 1234);
    const pixel = await centerPixel();
    assert.deepEqual(pixel.slice(0, 2), [300, 150]);
    assert.equal(pixel.at(-1), 255);
    await browser.close();
  }

  browser = await chromium.launch({ args: ['--disable-webgl'] });
  const broken = await browser.newContext();
  const previous = await readFile(output);
  await assert.rejects(bake(broken, output, 1234), /WebGL/);
  assert.deepEqual(broken.pages(), []);
  assert.deepEqual(await readFile(output), previous);

  run();
  const page = await browser.newPage({ javaScriptEnabled: false });
  const html = join(dir, 'index.html');
  await writeFile(html, '<img src="./poster.png" width="160" height="100" alt="">');
  await page.goto(pathToFileURL(html).href);
  assert.deepEqual(await page.locator('img').evaluate((i) => [i.naturalWidth, i.naturalHeight]), [160, 100]);
  console.log('CLI, physical pixel sizing, frame selection, failed capture and static PNG decoding passed');
} finally {
  await browser?.close();
  await rm(dir, { recursive: true, force: true });
}
