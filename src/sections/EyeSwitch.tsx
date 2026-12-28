import type { EyeChoice } from "../App";

const options: { value: EyeChoice; label: string; abbr: string }[] = [
  { value: "both", label: "Both", abbr: "OU" },
  { value: "right", label: "Right", abbr: "OD" },
  { value: "left", label: "Left", abbr: "OS" },
];

type EyeSwitchProps = {
  eye: EyeChoice;
  onChange: (eye: EyeChoice) => void;
};

function EyeSwitch({ eye, onChange }: EyeSwitchProps) {
  return (
    <div className="flex items-center gap-2">
      <span id="eye-label" className="text-sm text-muted">Eye</span>

      <div
        role="radiogroup"
        aria-labelledby="eye-label"
        className="flex rounded-md border border-line bg-raised p-0.5"
      >
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded px-2 text-sm
                       has-[:checked]:bg-accent has-[:checked]:font-medium has-[:checked]:text-on-accent
                       has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
          >
            <input
              type="radio"
              name="eye"
              value={o.value}
              checked={eye === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <span className="flex flex-col items-center leading-tight">
              <span>{o.label}</span>
              <span className="text-xs">{o.abbr}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default EyeSwitch;