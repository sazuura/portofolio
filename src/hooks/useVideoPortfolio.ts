import { useMemo, useState } from "react";
import { VIDEO_SECTIONS } from "../data/videos";
import type { VideoFilter, VideoItem } from "../types/portfolio";
import { useModal } from "./useModal";

export function useVideoPortfolio() {
  const [filter, setFilter] = useState<VideoFilter>("all");
  const modal = useModal<VideoItem>();

  const visibleSections = useMemo(() => {
    if (filter === "all") return VIDEO_SECTIONS;
    return VIDEO_SECTIONS.filter((sec) => sec.id === filter);
  }, [filter]);

  return {
    filter,
    setFilter,
    visibleSections,
    activeVideo: modal.selectedItem,
    isVideoModalOpen: modal.isOpen,
    openVideo: modal.open,
    closeVideo: modal.close
  };
}
