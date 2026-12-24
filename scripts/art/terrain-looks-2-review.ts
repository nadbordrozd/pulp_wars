/**
 * The offline review of the painted grounds of bead pulp_wars-hqck
 * (docs/art/TEXTURED_GROUNDS.md): the Dwarf moss-covered stones, the
 * Martian regolith and the Candy frosting, drawn by the real board renderer
 * before and after the bead, at 1:1 and x2, side by side, with squinted
 * copies of the open fields. No browser.
 *
 *   npm run art:terrain-looks-2-review -- <out-dir> [scene-prefix]
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

async function main(): Promise<void> {
  const out = path.resolve(process.argv[2] ?? "art/reviews/terrain-looks-2");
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
      "/scripts/art/terrain-looks-2/review-scene.ts",
    )) as {
      renderTerrainLooks2Review(out: string, only?: string): Promise<string[]>;
    };
    for (const file of await module.renderTerrainLooks2Review(out, only))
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
