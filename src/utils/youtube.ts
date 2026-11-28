export function buildYouTubeEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  const separator = trimmed.includes("?") ? "&" : "?";
  return `${trimmed}${separator}autoplay=1&rel=0`;
}

export function getYouTubeThumbnails(videoId: string): { primary: string; fallback: string } {
  const cleanId = videoId.trim();
  return {
    primary: `https://img.youtube.com/vi/${cleanId}/maxresdefault.jpg`,
    fallback: `https://img.youtube.com/vi/${cleanId}/hqdefault.jpg`
  };
}
