import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VIDEO_SECTIONS } from "../data/videos";
import { useVideoPortfolio } from "./useVideoPortfolio";

describe("useVideoPortfolio", () => {
  it("starts with 'all' showing all 4 separated video sections", () => {
    const { result } = renderHook(() => useVideoPortfolio());
    expect(result.current.filter).toBe("all");
    expect(result.current.visibleSections.map((s) => s.id)).toEqual([
      "music-video",
      "promo",
      "reels",
      "other"
    ]);
  });

  it("filters to a single video category when setFilter is called", () => {
    const { result } = renderHook(() => useVideoPortfolio());
    act(() => {
      result.current.setFilter("music-video");
    });
    expect(result.current.visibleSections).toHaveLength(1);
    expect(result.current.visibleSections[0].id).toBe("music-video");
  });

  it("opens and closes the selected video modal state", () => {
    const { result } = renderHook(() => useVideoPortfolio());
    const sampleVideo = VIDEO_SECTIONS[0].videos[0];

    act(() => {
      result.current.openVideo(sampleVideo);
    });
    expect(result.current.isVideoModalOpen).toBe(true);
    expect(result.current.activeVideo?.id).toBe("mv-1");

    act(() => {
      result.current.closeVideo();
    });
    expect(result.current.isVideoModalOpen).toBe(false);
    expect(result.current.activeVideo).toBeNull();
  });
});
