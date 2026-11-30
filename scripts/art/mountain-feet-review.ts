/**
 * The offline review of the mountain feet (bead pulp_wars-ng3a,
 * docs/art/COMPOSED_TERRAIN.md): mountains on the default grass, Undead,
 * the Dinosaur jungle and Snow, drawn by the real board renderer with the
 * feet off and on, at 1:1 and x2, with side-by-side comparisons. No browser.
 *
 *   npm run art:mountain-feet-review -- <out-dir>
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

async function main(): Promise<void> {
  const out = path.resolve(process.argv[2] ?? "mountain-feet-review");
  await mkdir(out, { recursive: true });
  const server = await createServer({
    configFile: false,
    root: process.cwd(),
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
    logLevel: "error",
  });
  try {
    const module = (await server.ssrLoadModule(
      "/scripts/art/mountain-feet/review-scene.ts",
    )) as { renderMountainFeetReview(out: string): Promise<string[]> };
    for (const file of await module.renderMountainFeetReview(out))
      process.stdout.write(`${file}\n`);
  } finally {
    await server.close();
  }
}

main().catch((error: unknown) => {
  process.stderr.write(
    `${String(error instanceof Error ? error.stack : error)}\n`,
  );
  process.exitCode = 1;
});
