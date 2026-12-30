import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { faults } from "../../scripts/store/rules";

const plain = (width: number, height: number, alpha?: number) =>
  sharp({
    create: {
      width,
      height,
      channels: alpha === undefined ? 3 : 4,
      background: { r: 196, g: 38, b: 28, alpha: alpha ?? 1 },
    },
  });

describe("Google's rules for the store pictures", () => {
  it("passes the sizes and formats the store takes", async () => {
    expect(
      await faults("icon", await plain(512, 512, 1).png().toBuffer()),
    ).toEqual([]);
    expect(
      await faults("feature", await plain(1024, 500).png().toBuffer()),
    ).toEqual([]);
    expect(
      await faults("phone", await plain(1080, 1920).png().toBuffer()),
    ).toEqual([]);
    expect(
      await faults("tablet", await plain(2560, 1440).png().toBuffer()),
    ).toEqual([]);
  });

  it("names a wrong size, shape, format and alpha channel", async () => {
    expect(
      await faults("phone", await plain(720, 1280).png().toBuffer()),
    ).toEqual(["720 x 1280 is not a size for it"]);
    expect(
      await faults("phone", await plain(1080, 2400).png().toBuffer()),
    ).toEqual(["1080 x 2400 is not the right shape"]);
    expect(
      await faults("feature", await plain(1024, 500).jpeg().toBuffer()),
    ).toEqual(["is jpeg, not PNG"]);
    expect(
      await faults("feature", await plain(1024, 500, 1).png().toBuffer()),
    ).toEqual(["has an alpha channel"]);
    expect(
      await faults("icon", await plain(512, 512).png().toBuffer()),
    ).toEqual(["has no alpha channel"]);
    expect(
      await faults("icon", await plain(512, 512, 0.5).png().toBuffer()),
    ).toEqual(["is see-through somewhere"]);
  });
});
