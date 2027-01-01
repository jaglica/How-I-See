import { useState } from "react";
import type { DragEvent } from "react";

type ImportImgProps = {
  imageUrl?: string | null;
  inputId: string;
  variant: "drop" | "compact";
  onFile: (file?: File) => void;
};

function ImportImg({ imageUrl = null, inputId, variant, onFile }: ImportImgProps) {
  const label = imageUrl ? "Import or drag a different image here" : "Import or drag an image here";
  const [dragging, setDragging] = useState(false);
  const className =
    variant === "compact"
      ? "inline-flex cursor-pointer items-center justify-center rounded-md border border-line bg-panel px-3 py-2 text-ink focus-within:outline-2 focus-within:outline-offset-2"
      : "flex min-h-40 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-line bg-sidebar p-4 text-center text-muted focus-within:outline-2 focus-within:outline-offset-2";

      const onDragLeave = (e: DragEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
  };

  const onDragOver = (e: DragEvent<HTMLElement>) => {
  e.preventDefault();
  setDragging(true);
};
const onDrop = (e: DragEvent<HTMLElement>) => {
  e.preventDefault();
  e.stopPropagation(); // so EmptyState doesn't load it a second time
  setDragging(false);
  onFile(e.dataTransfer.files[0]);
};
  
  return (
    <label htmlFor={inputId} className={`${className}
      ${dragging ? " is-dragging" : ""}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
  >
      <span>{label}</span>
      {variant === "drop" && (
      <span className="mt-1 text-sm">JPG, PNG, WebP, GIF, AVIF or BMP</span>
      )}
      <input
        id={inputId}
        type="file"
        accept="image/*"
        aria-describedby={`${inputId}-hint`}
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = ""; // lets the same file be picked again
        }}
        className="sr-only"
      />
    </label>
  );
}

export default ImportImg;