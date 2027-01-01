import ImportImg from "./ImportImg";
import { samples } from "../data/sampleImgs";
import type { Sample } from "../data/sampleImgs";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";


type Props = {
    variant: "intro" | "sidebar";
    imageUrl: string | null;
    onFile: (file?: File) => void;
    onPickSample: (samples: Sample) => void;
    error: ReactNode;
};


function ImagePicker({variant, imageUrl, onFile, onPickSample, error}: Props) {
    const errorRef = useRef<HTMLParagraphElement>(null);
    const isIntro = variant === "intro";
    const titleId = `${variant}-picker-title`;
    const samplesId = `${variant}-samples-title`;

    useEffect(() => {
      if (error)
        errorRef.current?.scrollIntoView({
          block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }, [error]);
    

    return (
    <div role="group" aria-labelledby={titleId} className="flex w-full flex-col gap-4">
      <h2 id={titleId} className={`font-medium ${isIntro ? "text-center" : ""}`}>
        {isIntro ? "Choose an image" : "Choose a different image"}
      </h2>

      <ImportImg
        imageUrl={imageUrl}
        inputId={`${variant}-file`}
        variant={isIntro ? "drop" : "compact"}
        onFile={onFile}
      />

      {!isIntro && (
        <p 
          id={`${variant}-file-hint`}
          className="-mt-2 text-sm text-muted"
        >
          JPG, PNG, WebP, GIF, AVIF or BMP
        </p>
      )}

      {error && (
        <p  role="alert"
            ref={errorRef}
            className={`rounded-md border border-danger bg-red-500 px-3 py-2 text-sm font-medium text-white ${
              isIntro ? "text-center" : ""
            }`}
        >
          {error}
        </p>
      )}

      <p id={samplesId} className={`text-sm text-muted ${isIntro ? "text-center" : ""}`}>
        Or use a sample photo
      </p>

      {/* role="list" keeps Safari announcing it as a list without bullets */}
      <ul
        role="list"
        aria-labelledby={samplesId}
        className={`grid grid-cols-2 gap-3 ${isIntro ? "sm:grid-cols-4" : ""}`}
      >
        {samples.map((sample) => {
          const active = sample.src === imageUrl;
          return (
            <li key={sample.src}>
              <button
                type="button"
                onClick={() => onPickSample(sample)}
                aria-current={active ? "true" : undefined}
                className={`w-full overflow-hidden rounded-md border-2 bg-panel text-ink ${
                  active ? "border-accent font-medium underline" : "border-line"
                }`}
              >
                <img src={sample.thumb} alt="" className="aspect-video w-full object-cover sm:aspect-4/3" />
                <span className="block px-2 py-1 text-sm">{sample.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ImagePicker;

