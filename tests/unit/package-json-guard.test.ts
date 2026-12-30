import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { packageJsonProblems } from "../../scripts/build/package-json-guard-plugin";
import { PACKAGE_VERSION_V7 } from "../../src/app/package-version-v7";
import { failureReportBuildForThisAppV7 } from "../../src/render/failure-report-v7";

/**
 * package.json in the page (bead pulp_wars-511w): only its version. Both
 * builds run `packageJsonProblems` over every bundle they write.
 */

const packageJson = readFileSync("package.json", "utf8");
const manifest = JSON.parse(packageJson) as {
  readonly version: string;
  readonly scripts: Readonly<Record<string, string>>;
  readonly devDependencies: Readonly<Record<string, string>>;
};

describe("package.json in the page", () => {
  it("gives the reports its version", () => {
    expect(PACKAGE_VERSION_V7).toBe(manifest.version);
    expect(failureReportBuildForThisAppV7()).toBe(
      `${manifest.version} failure-report-v7.ts`,
    );
  });

  it("is imported by one module, which takes the version by its name", () => {
    const importers = readdirSync("src", { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".ts"))
      .filter((file) =>
        /["'][./]*\/package\.json["']/.test(
          readFileSync(path.join("src", file), "utf8"),
        ),
      )
      .map((file) => file.split(path.sep).join("/"));
    expect(importers).toEqual(["app/package-version-v7.ts"]);
    expect(readFileSync("src/app/package-version-v7.ts", "utf8")).toContain(
      'import { version } from "../../package.json";',
    );
  });

  it("is noticed by the build when a bundle holds its scripts or dependencies", () => {
    const problems = (source: string) =>
      packageJsonProblems("a.js", source, packageJson);
    // As the file is, and as the minifier writes it.
    const whole = problems(packageJson);
    expect(whole).toContain('a.js holds package.json\'s script "build"');
    expect(whole).toContain('a.js holds package.json\'s dependency "vite"');
    expect(
      problems(`x={scripts:{build:\`${manifest.scripts.build ?? ""}\`}}`),
    ).toEqual(['a.js holds package.json\'s script "build"']);
    expect(
      problems(
        `{"@capacitor/app":'${manifest.devDependencies["@capacitor/app"] ?? ""}'}`,
      ),
    ).toEqual(['a.js holds package.json\'s dependency "@capacitor/app"']);
    expect(
      problems(`const v="${manifest.version}",n="@capacitor/app",t={vite:1};`),
    ).toEqual([]);
  });
});
