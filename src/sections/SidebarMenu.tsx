import { useEffect, useRef, useState } from "react";
import type { Sample } from "../data/sampleImgs";
import type { ReactNode } from "react";
import type { Prescription, EyeChoice } from "../App";
import ImagePicker from "./ImagePicker";
import ViewingDistance from "./ViewDistance";
import PrescriptionControls from "./PrescriptionControls";
import PresetButtons from "./PresetButtons";
import Conditions from "./Conditions";

type SidebarProps = {
  imageUrl: string | null;
  onFile: (file?: File) => void;
  onRemove: () => void;
  notSaved: boolean;
  error: ReactNode;
  prescription: Prescription;
  distanceM: number;
  eye: EyeChoice;
  colorVision: string;
  onPickSample: (sample: Sample) => void;
  onPrescriptionChange: (value: Prescription) => void;
  onDistanceChange: (m: number) => void;
  onEyeChange: (eye: EyeChoice) => void;
  onColorVisionChange: (id: string) => void;
};

function SidebarMenu({ imageUrl, prescription, distanceM, eye, colorVision, onPrescriptionChange, onDistanceChange, onEyeChange, onColorVisionChange, onFile, onRemove, notSaved, onPickSample, error }: SidebarProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the picker when a new image loads.
  // Errors don't change imageUrl, so the picker stays open to show them.
  const [lastUrl, setLastUrl] = useState(imageUrl);
  if (imageUrl !== lastUrl) {
    setLastUrl(imageUrl);
    setPickerOpen(false);
  }

  // When the picker closes, the button or sample that had focus disappears.
  // Put focus back on "Change image" so keyboard and screen reader users aren't lost.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (pickerOpen) {
      wasOpen.current = true;
      return;
    }
    if (wasOpen.current && document.activeElement === document.body) {
      toggleRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = false;
  }, [pickerOpen]);
  return (

    <aside
      id={imageUrl ? "main-content" : undefined}
      tabIndex={imageUrl ? -1 : undefined}
      aria-label="Image controls"
      className="flex w-full flex-col relative border-t border-line bg-sidebar md:w-85 md:shrink-0 md:border-t-0 md:border-l md:overflow-y-auto"
    >
      {imageUrl && (        
        <div className="flex flex-col gap-4 p-4">

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={pickerOpen}
            aria-controls="image-picker-panel"
            onClick={() => setPickerOpen((open) => !open)}
            className="flex min-h-11 items-center justify-between rounded-md border border-line bg-panel px-3 py-2 text-ink"
          >
            Change or remove an image
            <span aria-hidden="true">{pickerOpen ? "▴" : "▾"}</span>
          </button>
          
          {notSaved && (
            <p className="border-l-4 border-accent bg-panel px-3 py-2 text-sm text-ink">
              The image is <strong>too large</strong> to keep after reload.
            </p>
          )}

          <div id="image-picker-panel" hidden={!pickerOpen} className="flex flex-col gap-4">
            <ImagePicker
              variant="sidebar"
              imageUrl={imageUrl}
              onFile={onFile}
              onPickSample={onPickSample}
              error={error}
            />

            <button
              type="button"
              onClick={onRemove}
              className="rounded-md border border-line bg-panel px-3 py-2 text-ink"
            >
              Remove image
            </button>
          </div>
          
          
          
          <PresetButtons 
            prescription={prescription}
            eye={eye}
            distanceM={distanceM}
            onPrescriptionChange={onPrescriptionChange}
            onDistanceChange={onDistanceChange}
          />

          <ViewingDistance distanceM={distanceM} onChange={onDistanceChange}/>
          
          <PrescriptionControls 
            prescription={prescription} 
            onChange={onPrescriptionChange} 
            eye={eye}
            distanceM={distanceM}
            onEyeChange={onEyeChange}
          />

          <Conditions
            colorVision={colorVision}
            onColorVisionChange={onColorVisionChange} 
          />

          
        </div>
      )}
    </aside>  
    );
}

export default SidebarMenu;