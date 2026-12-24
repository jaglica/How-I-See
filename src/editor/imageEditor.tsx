import { useRef, useState } from "react";

type ImageEditorProps = {
  imageUrl: string;
};

function ImageEditor({ imageUrl }: ImageEditorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [ zoomed, setZoomed ] = useState(false);

  const open = () => {
    setZoomed(false);
    dialogRef.current?.showModal();
  };

  return (
  <div>

    
    <button 
        type="button"
        onClick={open}
        aria-label="Open the image in full screen"
        className="cursor-zoom-in rounded-md"

    >

        <img
          src={imageUrl}
          alt="Chosen image"
          className="max-h-[70dvh] max-w-full object-contain md:max-h-full"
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
            className="rounded-md hidden sm:inline-flex border border-line bg-panel px-3 py-2"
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

        <div className="min-h-0 flex-1 overflow-none">
          <img
            src={imageUrl}
            alt="Chosen image, full screen"
            className={
              zoomed
                ? "max-w-none"
                : "mx-auto h-full w-full object-containt"
            }
          />
        </div>
      </div>
    </dialog>
  </div> 
  );
}

export default ImageEditor;
