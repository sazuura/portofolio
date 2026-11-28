import { describe, expect, it } from "vitest";
import { buildYouTubeEmbedUrl, getYouTubeThumbnails } from "./youtube";

describe("youtube utilities", () => {
  it("appends autoplay and rel params using & when query params already exist", () => {
    const url = buildYouTubeEmbedUrl("https://www.youtube.com/embed/5gMwPD_Ih_4?si=n3hvERFr8JMAbStG");
    expect(url).toBe("https://www.youtube.com/embed/5gMwPD_Ih_4?si=n3hvERFr8JMAbStG&autoplay=1&rel=0");
  });

  it("appends autoplay and rel params using ? when no query params exist", () => {
    const url = buildYouTubeEmbedUrl("  https://www.youtube.com/embed/abc123  ");
    expect(url).toBe("https://www.youtube.com/embed/abc123?autoplay=1&rel=0");
  });

  it("returns empty string for blank embed URL", () => {
    expect(buildYouTubeEmbedUrl("   ")).toBe("");
  });

  it("returns primary maxres and fallback hq YouTube thumbnail URLs", () => {
    expect(getYouTubeThumbnails(" 5gMwPD_Ih_4 ")).toEqual({
      primary: "https://img.youtube.com/vi/5gMwPD_Ih_4/maxresdefault.jpg",
      fallback: "https://img.youtube.com/vi/5gMwPD_Ih_4/hqdefault.jpg"
    });
  });
});
