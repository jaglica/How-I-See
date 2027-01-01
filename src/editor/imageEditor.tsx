import { useRef, useState } from "react";
import type { Prescription, EyeChoice } from "../App";
import BlurredImage from "./BlurredImage";
import { seenBlur } from "../utils/optics"
import { colorVisions } from "../data/colorVision";

type ImageEditorProps = {
  imageUrl: string;
  prescription: Prescription;
  distanceM: number;
  colorVision: string;
  eye: EyeChoice
};

function ImageEditor({ imageUrl, prescription, distanceM, colorVision, eye }: ImageEditorProps) {
  const blur = seenBlur(prescription, eye, distanceM);
  const colorMatrix = colorVisions.find((c) => c.id === colorVision)?.matrix;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  
  const open = () => {
    setZoomed(false); 
    dialogRef.current?.showModal();
  }

  return (
    <div>
      <button
        type="button"
        onClick={open}
        aria-label="Open the image in full screen"
        className="cursor-zoom-in overflow-hidden rounded-md"
      >
        <BlurredImage 
          src={imageUrl}
          label="Chosen image"
          blur={blur}
          colorMatrix={colorMatrix}
          className="block h-auto max-h-[40dvh] w-auto max-w-full md:max-h-full"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Full screen image"
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-stage p-0 text-ink backdrop:bg-black/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end gap-2 p-2">
            <button
              type="button"
              onClick={() => setZoomed((zoom) => !zoom)}
              aria-pressed={zoomed}
              className="hidden rounded-md border border-line bg-panel px-3 py-2 sm:inline-flex"
            >
              {zoomed ? "Fit to screen" : "Zoom in"}
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-md border border-line bg-panel px-3 py-2"
            >
              Close
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-auto">
            <BlurredImage
              src={imageUrl}
              label="Chosen image, full screen"
              blur={blur}
              colorMatrix={colorMatrix}
              className={zoomed ? "block max-w-none" : "mx-auto block h-full w-full"}
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default ImageEditor;