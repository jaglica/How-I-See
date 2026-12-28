// Returns a smaller JPG of an already-loaded image, with its longest side at most `max` pixels.
// Small images are returned unchanged, so they don't lose quality.
export function shrinkImage(img: HTMLImageElement, max = 1600): string {
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  if (scale === 1) return img.src;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return img.src;

  ctx.fillStyle = "#fff"; // JPG has no transparency: transparent PNG areas become white, not black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.85);
}