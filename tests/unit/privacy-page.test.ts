import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * The privacy policy (bead pulp_wars-ckkt.4), the page Google Play links
 * to: https://nadbordrozd.github.io/pulp_wars/privacy.html. The user
 * approved its text; that it is left out of the Android app is in
 * tests/unit/android-app.test.ts.
 */
const page = readFileSync("public/privacy.html", "utf8");
const matches = (pattern: RegExp): string[] =>
  [...page.matchAll(pattern)].map((match) => match[1] ?? "");

describe("the privacy policy", () => {
  it("has its date, its contact and all its parts", () => {
    expect(page).toContain('<html lang="en-GB">');
    expect(page).toContain("<title>Pulp Wars: privacy policy</title>");
    expect(page).toMatch(/<meta\s+name="viewport"/);
    expect(page).toContain("Date: 31 December 2026");
    expect(page).toContain('href="mailto:nadbordrozd@gmail.com"');
    expect(matches(/<h[1-3]>([^<]+)<\/h[1-3]>/g)).toEqual([
      "Pulp Wars: privacy policy",
      "The Android app",
      "The web game",
      "Play statistics, only if you agree",
      "The public leaderboard",
      "Online games",
      "Where this data is",
      "Children",
      "Your rights",
      "Changes",
    ]);
  });

  it("names everything the game's events tell Google (docs/ANALYTICS.md)", () => {
    const items = matches(/<li>([\s\S]*?)<\/li>/g).map((item) =>
      item.replace(/\s+/g, " ").trim(),
    );
    expect(items.slice(0, 3)).toEqual([
      "when a game starts and ends, with your faction, the map and its size, the game mode, the number of opponents, the difficulty, how you started it, the result, the rounds and the stars;",
      "which campaign mission you play, and that you finished the tutorial;",
      "the address of the page, the kind of browser and device, its language and screen size, how long the page is open, scrolling and clicks on links to other sites, and roughly where you are. Google works that out from your IP address, which it says it does not store in Analytics;",
    ]);
  });

  it("runs nothing and loads nothing but the site's own icon", () => {
    expect(page).not.toMatch(
      /<(?:script|iframe|img|form|object|embed|base)\b|\son\w+=|javascript:|http-equiv/i,
    );
    expect(page).not.toMatch(/@import|url\(|\bsrc=/i);
    expect(matches(/<link\b[^>]*\bhref="([^"]+)"/g)).toEqual([
      "favicon-32.png",
    ]);
  });

  it("leads back to the game and out only to the pages it names", () => {
    expect(matches(/<a\b[^>]*?\bhref="([^"]+)"/g)).toEqual([
      "./",
      "https://nadbordrozd.github.io/pulp_wars/",
      "mailto:nadbordrozd@gmail.com",
      "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
      "https://policies.google.com/privacy",
      "https://firebase.google.com/support/privacy",
    ]);
  });
});
