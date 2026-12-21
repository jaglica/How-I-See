import { useState } from "react";
import type { DragEvent } from "react";
import ImportImg from "./ImportImg";

type Props = {
  onFile: (f?: File) => void;
  onSample: () => void;
  error: string | null;
};

export function EmptyState({ onFile, onSample, error }: Props) {
  const [dragging, setDragging] = useState(false);

  // only stop highlighting when the pointer really leaves, not when it moves over a child
  const onDragLeave = (e: DragEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
  };

  return (
    <section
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
        Import a photo or choose one from the sample photos below and adjust the settings to simulate different kinds of vision.
      </p>
      <ImportImg inputId="chooseFileBtn" variant="drop" onFile={onFile} />
      
      <button
        type="button"
        onClick={onSample}
        className="rounded-md border border-line bg-panel px-3 py-2 text-ink"
      >
        Try a sample photo
      </button>
      {error && (
        <p role="alert" className="text-center font-medium text-danger">
          {error}
        </p>
      )}
    </section>
  );
}