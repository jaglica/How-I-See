import { presets, type Preset } from "../data/presets";
import type { EyeChoice, Prescription } from "../App";
import { distances } from "../data/distances";

type PresetButtonsProps = {
  prescription: Prescription;
  distanceM: number;
  eye: EyeChoice;
  onPrescriptionChange: (value: Prescription) => void;
  onDistanceChange: (m: number) => void;
};

const signed = (v: number) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));

// "Diopters -2.50", built from the preset itself so it always matches
const valuesOf = ({ eye, minAge, distanceM }: Preset) =>
  [
    eye?.diopters !== undefined && `Diopters ${signed(eye.diopters)}`,
    eye?.cylinder !== undefined && `Cylinder ${signed(eye.cylinder)}`,
    eye?.axis !== undefined && `Axis ${eye.axis}°`,
    minAge !== undefined && `Age ${minAge} or more`,
    distanceM !== undefined && `Looking at: ${distances.find((d) => d.m === distanceM)?.label}`,
  ]
    .filter(Boolean)
    .join(", ");

function PresetButtons({ prescription, distanceM, eye, onPrescriptionChange, onDistanceChange }: PresetButtonsProps) {
  const { right, left, age } = prescription;

  // Checks the chosen eye, or both eyes when "Both" is selected
  const isActive = (preset: Preset) =>
    (eye === "left" || preset.matches(right, age, distanceM)) &&
    (eye === "right" || preset.matches(left, age, distanceM));

  const apply = (preset: Preset) => {
    if (isActive(preset)) return; // already on: keep the person's own values

    onPrescriptionChange({
      right: eye === "left" ? right : { ...right, ...preset.eye },
      left: eye === "right" ? left : { ...left, ...preset.eye },
      age: Math.max(age, preset.minAge ?? 0),
    });
    if (preset.distanceM !== undefined) onDistanceChange(preset.distanceM);
  };

  const hint = presets.find(
    (preset) => preset.hint && age >= (preset.hintMinAge ?? 0) &&
    isActive(preset))?.hint;

  return (
    <div
      role="group"
      aria-labelledby="presets-title"
      className="flex flex-col gap-3 rounded-md border border-line bg-panel px-4 py-3 text-ink"
    >
      <div>
        <h2 id="presets-title" className="font-medium">Presets</h2>
        <p className="text-sm text-muted">Combine them, then adjust the values below.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            title={valuesOf(preset)}
            aria-pressed={isActive(preset)}
            onClick={() => apply(preset)}
            className="group relative min-h-11 rounded-md border border-line bg-raised px-2 py-2 text-sm last:col-span-2 aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:inset-ring-1 aria-pressed:inset-ring-accent"
          >
            <span aria-hidden="true" className="absolute top-0.5 right-1.5 hidden text-xs font-bold text-accent group-aria-pressed:block">
                ✓
            </span>
            <span className="block">
                {preset.label}
            </span>
            <span className="block text-xs font-normal text-balance">
                {preset.summary}
            </span>
          </button>
        ))}
      </div>

      {hint && <p className="text-sm text-muted">{hint}</p>}
    </div>
  );
}

export default PresetButtons;