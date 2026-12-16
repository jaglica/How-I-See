import { useRef } from "react";
import EyeIcon from "../components/icons/EyeIcon";

export type Orientation = "landscape" | "portrait";

type OrientationChoiceProps = {
  orientation: Orientation;
  onChange: (orientation: Orientation) => void;
};

const radioClassName = "peer clip-path: inset(50%) pointer-events-none absolute size-px appearance-none opacity-0 outline-none! focus:outline-none! focus-visible:outline-none!";

function OrientationChoice({ orientation, onChange }: OrientationChoiceProps) {
  const portrait = orientation === "portrait";
  const usingMouse = useRef(false);


function onLabelPointerDown(event: React.PointerEvent<HTMLLabelElement>) {
    if (event.pointerType !== "mouse") return;
    event.preventDefault();
    usingMouse.current = true;
  }
  
  function onLabelPointerUp() {
    setTimeout(() => {
      usingMouse.current = false;
    }, 0);
  }

  function onRadioFocus(event: React.FocusEvent<HTMLInputElement>) {
    if (!usingMouse.current) return;
    event.currentTarget.blur();
  }
  function blurOrientationRadio() {
    const active = document.activeElement;
    if (
      active instanceof HTMLInputElement &&
      active.name === "image-orientation"
    ) {
      active.blur();
    }
  }



  return (
    <fieldset
      onKeyDown={() => {
        usingMouse.current = false;
      }}
    >
      <legend id="orientation-label">Choose the orientation that fits your image</legend>
      <div className="flex items-center justify-center gap-3">
        <label
          className="relative cursor-pointer"
          onPointerDown={onLabelPointerDown}
          onPointerUp={onLabelPointerUp}
        >
          <input
            type="radio"
            name="image-orientation"
            value="landscape"
            checked={orientation === "landscape"}
            onChange={() => onChange("landscape")}
            onFocus={onRadioFocus}
            className={radioClassName}
          />
          <span
            className={`inline-block px-2 py-3 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
              portrait
                ? "text-zinc-400"
                : "font-medium text-zinc-900 dark:text-zinc-100"
            }`}
          >
            Landscape
          </span>
        </label>
        <div
          aria-hidden="true"
          onMouseDown={blurOrientationRadio}
          onClick={() => onChange(portrait ? "landscape" : "portrait")}
          className="flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full border bg-zinc-200 p-1.5 dark:bg-zinc-700"
        >
          <EyeIcon
            className={`size-6 rounded-full transition-transform duration-200 ${
              portrait ? "translate-x-7" : "translate-x-0"
            }`}
          />
        </div>
        <label
          className="relative cursor-pointer"
          onPointerDown={onLabelPointerDown}
          onPointerUp={onLabelPointerUp}
        >
          <input
            type="radio"
            name="image-orientation"
            value="portrait"
            checked={orientation === "portrait"}
            onChange={() => onChange("portrait")}
            onFocus={onRadioFocus}
            className={radioClassName}
          />
          <span
            className={`inline-block px-2 py-3 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
              portrait
                ? "font-medium text-zinc-900 dark:text-zinc-100"
                : "text-zinc-400"
            }`}
          >
            Portrait
          </span>
        </label>
      </div>
    </fieldset>
  );
}


export default OrientationChoice;
