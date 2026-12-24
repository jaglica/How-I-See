import ImagePicker from "./ImagePicker";
import type { Sample } from "../data/sampleImgs";
import type { ReactNode } from "react";


type SidebarProps = {
  imageUrl: string | null;
  onFile: (file?: File) => void;
  onRemove: () => void;
  notSaved: boolean;
  error: ReactNode;
  onPickSample: (sample: Sample) => void;
};

function SidebarMenu({imageUrl, onFile, onRemove, notSaved, onPickSample, error }: SidebarProps) {
    return (

        <aside 
          id={imageUrl ? "main-content" : undefined}
          tabIndex={imageUrl ? -1 : undefined}
          aria-label="Image controls"
          className="flex w-full flex-col border-t border-line bg-sidebar md:w-85 md:shrink-0 md:border-t-0 md:border-l md:overflow-y-auto">            
            <div
              className="flex flex-col gap-6 p-4 "
             
            > {imageUrl && (
              <ImagePicker
                variant="sidebar"
                imageUrl={imageUrl}
                onFile={onFile}
                onPickSample={onPickSample}
                error={error}
              />
            )}

            {imageUrl && (
              <button 
              type="button"
              onClick={onRemove}
              className="rounded-md border border-line bg-panel px-3 py-2 text-ink"
            >
              Remove image
            </button>
            )}

            {imageUrl && notSaved && (
              <p className="border-l-4 border-accent bg-panel px-3 py-2 text-sm text-ink">
                The image is <strong>too large</strong> to keep after reload.
              </p>
            )}
            
          </div>

            
          </aside>
          
    )
}

export default SidebarMenu;