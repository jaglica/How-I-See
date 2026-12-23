import { useState } from "react";
import type { ReactNode } from "react";
import type { DragEvent } from "react";
import ImagePicker from "./ImagePicker";
import type { Sample } from "../data/sampleImgs";


type Props = {
  onFile: (f?: File) => void;
  onPickSample: (samples: Sample) => void;
  error: ReactNode;
};

export function EmptyState({ onFile, onPickSample, error }: Props) {
  const [dragging, setDragging] = useState(false);

  // only stop highlighting when the pointer really leaves, not when it moves over a child
  const onDragLeave = (e: DragEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
  };

  return (
    <section
      id="main-content"
      tabIndex={-1}
      aria-labelledby="intro-title"
      className={`flex w-full max-w-lg flex-col items-center gap-6 rounded-xl p-4 ${
        dragging ? "is-dragging" : ""
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        e.preventDefault(); // stops the browser opening the file in a new tab
        setDragging(false);
        onFile(e.dataTransfer.files[0]);
      }}
    >
      <h1 id="intro-title" className="text-center text-xl font-medium">
        Let the world see through your eyes
      </h1>
      <p className="text-center text-muted">
        Import an image or choose one from the sample photos below and adjust the settings to simulate different kinds of vision.
      </p>

      
      
      <ImagePicker 
        variant="intro"
        imageUrl={null}
        onFile={onFile}
        onPickSample={onPickSample}
        error={error}
      />

    </section>
  );
}