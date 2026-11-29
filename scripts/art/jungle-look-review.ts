/**
 * The offline review of the Dinosaur jungle look (bead pulp_wars-i5xw,
 * docs/art/IMPORTED_FROM_BORDER_MARCHES.md): a patch of Dinosaur territory
 * drawn by the real board renderer before and after the look, at 1:1 and
 * x2, and a contact sheet of the copied sprites. No browser.
 *
 *   npm run art:jungle-look-review -- <out-dir>
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

async function main(): Promise<void> {
  const out = path.resolve(process.argv[2] ?? "jungle-look-review");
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
      "/scripts/art/jungle-look/review-scene.ts",
    )) as { renderJungleReview(out: string): Promise<string[]> };
    for (const file of await module.renderJungleReview(out))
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
