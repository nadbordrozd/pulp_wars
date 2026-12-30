import { readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

/**
 * Keeps package.json's scripts and dependency list out of both builds (bead
 * pulp_wars-511w). The game shows the version only
 * (src/app/package-version-v7.ts); an import of the whole file would carry
 * the rest along, and nobody would see it.
 */

const LISTS = [
  "dependencies",
  "devDependencies",
  "optionalDependencies",
  "peerDependencies",
] as const;

/** Shorter commands ("vitest run") could stand in any text. */
const SHORTEST_COMMAND = 16;

const escaped = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** The parts of package.json a built file holds; empty when there are none. */
export function packageJsonProblems(
  file: string,
  source: string,
  packageJson: string,
): string[] {
  const manifest = JSON.parse(packageJson) as Readonly<
    Record<string, Readonly<Record<string, string>> | undefined>
  >;
  const problems = Object.entries(manifest.scripts ?? {})
    .filter(
      ([, command]) =>
        command.length >= SHORTEST_COMMAND && source.includes(command),
    )
    .map(([name]) => `${file} holds package.json's script "${name}"`);
  for (const list of LISTS)
    for (const [name, range] of Object.entries(manifest[list] ?? {}))
      if (
        // Whatever quotes the minifier chose.
        new RegExp(
          `(?<![\\w@/-])${escaped(name)}["'\`]?\\s*:\\s*["'\`]${escaped(range)}["'\`]`,
        ).test(source)
      )
        problems.push(`${file} holds package.json's dependency "${name}"`);
  return problems;
}

export function packageJsonGuardPlugin(): Plugin {
  let root = process.cwd();
  return {
    name: "pulp-wars-package-json-guard",
    apply: "build",
    configResolved(config) {
      root = config.root;
    },
    generateBundle(_options, bundle) {
      const packageJson = readFileSync(path.join(root, "package.json"), "utf8");
      const problems = Object.values(bundle).flatMap((output) =>
        output.type === "chunk"
          ? packageJsonProblems(output.fileName, output.code, packageJson)
          : [],
      );
      if (problems.length > 0)
        this.error(
          `import only the version (src/app/package-version-v7.ts):\n${problems.join("\n")}`,
        );
    },
  };
}
