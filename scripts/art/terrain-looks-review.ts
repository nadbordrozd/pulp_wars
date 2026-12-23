/**
 * The offline review of the terrain looks of bead pulp_wars-0ply
 * (docs/art/IMPORTED_FROM_BORDER_MARCHES.md): the Cult peat bog, the Ice
 * Folk Snow and the Dinosaur jungle's small woods, drawn by the real board
 * renderer before and after the bead, at 1:1 and x2, with before | after
 * side by side. No browser.
 *
 *   npm run art:terrain-looks-review -- <out-dir> [scene-prefix]
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

async function main(): Promise<void> {
  const out = path.resolve(process.argv[2] ?? "terrain-looks-review");
  const only = process.argv[3];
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
      "/scripts/art/terrain-looks/review-scene.ts",
    )) as {
      renderTerrainLooksReview(out: string, only?: string): Promise<string[]>;
    };
    for (const file of await module.renderTerrainLooksReview(out, only))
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
