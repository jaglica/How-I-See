import EyeIcon from "../components/icons/EyeIcon";

export type Orientation = "landscape" | "portrait";

type OrientationChoiceProps = {
  orientation: Orientation;
  onChange: (orientation: Orientation) => void;
};

function OrientationChoice({ orientation, onChange }: OrientationChoiceProps) {
  const portrait = orientation === "portrait";

  return (
    <fieldset>
      <legend id="orientation-label">Choose the orientation that fits your image</legend>
      <div className="flex items-center justify-center gap-3 cursor-pointer">
        <span
          onClick={() => onChange("landscape")}
          className={`px-2 py-3 ${
            portrait
              ? "text-zinc-400"
              : "font-medium text-zinc-900 dark:text-zinc-100"
          }`}
        >
          Landscape
        </span>

        <button
          type="radio"
          aria-checked={portrait}
          aria-label={`Show the image in ${orientation}`}
          onClick={() => onChange(portrait ? "landscape" : "portrait")}
          className="flex h-8 w-16 border shrink-0 items-center rounded-full bg-zinc-200 p-1.5 dark:bg-zinc-700"
        >
          <EyeIcon
            className={`size-6  rounded-full  transition-transform duration-200 ${
              portrait ? "translate-x-7" : "translate-x-0"
            }`}
          />
        </button>

        <span
          onClick={() => onChange("portrait")}
          className={`px-2 py-3 ${
            portrait
              ? "font-medium text-zinc-900 dark:text-zinc-100"
              : "text-zinc-400"
          }`}
        >
          Portrait
        </span>
      </div>
    </fieldset>
  );
}

export default OrientationChoice;
