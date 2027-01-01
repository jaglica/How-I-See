import { useEffect, useId, useState } from "react";
import type { SeenBlur } from "../utils/optics";

const PUPIL_M = 0.004; // 4 mm pupil, normal indoor light
const SCENE_FOV_DEG = 60; // how wide a typical phone photo's view is

// Blur radius in the photo's own pixels, for `blurD` diopters on a photo `width` pixels wide
function blurPx(blurD: number, width: number) {
  const circleDeg = PUPIL_M * blurD * (180 / Math.PI);
  return ((circleDeg / SCENE_FOV_DEG) * width) / 2;
}

type BlurredImageProps = {
  src: string;
  label: string;
  blur: SeenBlur;
  colorMatrix?: string;
  className?: string;
};

function BlurredImage({ src, label, blur, colorMatrix, className }: BlurredImageProps) {
  // useId gives a unique id per image (main view and full screen each need their own filter)
  const filterId = "blur-" + useId().replace(/[^a-zA-Z0-9-]/g, "");
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  // The SVG needs the photo's real size for its coordinates
  useEffect(() => {
    const img = new Image();
    img.onload = () => setSize({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = src;
  }, [src]);

  if (!size) return null;
  const { w, h } = size;

  const along = blurPx(blur.alongAxis, w);
  const across = blurPx(blur.acrossAxis, w);
  const axis = blur.axis;

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      className={className}
    >
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          x={-w}
          y={-h}
          width={w * 3}
          height={h * 3}
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={`${along.toFixed(2)} ${across.toFixed(2)}`} />
          {/* Keep the edges solid instead of fading to transparent */}
          <feComponentTransfer>
            <feFuncA type="table" tableValues="1 1" />
          </feComponentTransfer>
        </filter>
        {colorMatrix && (
          <filter
            id={`${filterId}-color`}
            filterUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={w}
            height={h}
            colorInterpolationFilters="linearRGB"
          >
            <feColorMatrix type="matrix" values={colorMatrix} />
          </filter>
        )}
      </defs>
      
      <g filter={colorMatrix ? `url(#${filterId}-color)` : undefined}>

        <g
          transform={`rotate(${axis} ${w / 2} ${h / 2})`}
          filter={along > 0 || across > 0 ? `url(#${filterId})` : undefined}
        >
        
        <g transform={`rotate(${-axis} ${w / 2} ${h / 2})`}>
          <image href={src} width={w} height={h} />
        </g>
        </g>
      </g>
    </svg>
  );
}

export default BlurredImage;