import { useEffect, useState } from "react";
import type { Orientation } from "../sections/OrientationChoice";

function ImageEditor({ orientation }: { orientation: Orientation }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const nextUrl = URL.createObjectURL(file);
    setImageUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return nextUrl;
    });
  }

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const frameClass =
    orientation === "landscape"
      ? "relative mx-auto w-[min(100%,calc(70vh*4/3))] overflow-hidden rounded-lg bg-zinc-100 aspect-[4/3] dark:bg-zinc-900"
      : "relative mx-auto w-[min(100%,calc(70vh*3/4))] overflow-hidden rounded-lg bg-zinc-100 aspect-[3/4] dark:bg-zinc-900";

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <label
        htmlFor="chooseFileBtn"
        className="flex min-h-20 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 focus-within:outline-2 focus-within:outline-offset-2"
      >
        <span>{imageUrl ? "Choose a different image" : "Choose an image"}</span>
        <input
          id="chooseFileBtn"
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="sr-only"
        />
      </label>

      {imageUrl && (
        <div className={frameClass}>
          <img
            src={imageUrl}
            alt="Chosen image"
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

export default ImageEditor;
