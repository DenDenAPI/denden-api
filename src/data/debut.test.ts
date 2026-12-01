import { describe, expect, it } from "vitest";
import { debutResolver } from "./debut.js";

const chapters = [
  { number: 0, release_date: "2001-01-01" },
  { number: 1, release_date: "2000-01-01" },
  { number: 2, release_date: "2000-01-08" },
  { number: 3, release_date: "2000-01-15" },
  { number: 4 },
];
const volumes = [
  { number: 1, release_date: "2000-01-10" },
  { number: 2, release_date: "2000-01-15" },
  { number: 3 },
];

describe("debutResolver", () => {
  const { debut, volumeChapter } = debutResolver(chapters, volumes);

  it("counts a volume from the last chapter out on its release day", () => {
    expect(volumeChapter(1)).toBe(2);
    expect(volumeChapter(2)).toBe(3);
  });

  it("ignores chapter 0 and volumes without a release date", () => {
    expect(debutResolver(chapters, [{ number: 1, release_date: "2001-06-01" }]).volumeChapter(1)).toBe(3);
    expect(volumeChapter(3)).toBeUndefined();
    expect(volumeChapter(9)).toBeUndefined();
  });

  it("prefers the chapter and falls back to the volume", () => {
    expect(debut({ chapter: 0 })).toBe(0);
    expect(debut({ volume: 1, episode: 5 })).toBe(2);
    expect(debut({ revealed_chapter: 3, episode: 5 })).toBe(3);
    expect(debut({ episode: 5 })).toBeUndefined();
    expect(debut(undefined)).toBeUndefined();
  });
});
