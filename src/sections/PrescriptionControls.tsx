import Slider from "../components/Slider";
import EyeSwitch from "./EyeSwitch";
import type { Eye, EyeChoice, Prescription } from "../App";
import { approxShellen } from "../utils/optics";
import { help } from "../data/help";
import HelpTip from "./HelpTip";

type PrescriptionControlsProps = {
  prescription: Prescription;
  onChange: (value: Prescription) => void;
  eye: EyeChoice;
  distanceM: number;
  onEyeChange: (eye: EyeChoice) => void;
};

const sameEyes = (a: Eye, b: Eye) =>
  a.diopters === b.diopters && a.cylinder === b.cylinder && a.axis === b.axis;

function PrescriptionControls({ prescription, onChange, eye, distanceM, onEyeChange }: PrescriptionControlsProps) {
  const shown: Eye = eye === "left" ? prescription.left : prescription.right;
  const canEdit = eye !== "both" || sameEyes(prescription.right, prescription.left);

  // Changes one value for the selected eye, or for both eyes when "Both" is selected
  const setEyeValue = (field: keyof Eye) => (v: number) => {
    const updated = { ...shown, [field]: v };
    onChange({
      ...prescription,
      right: eye === "left" ? prescription.right : updated,
      left: eye === "right" ? prescription.left : updated,
    });
  };

  return (
    <div
      role="group"
      aria-labelledby="prescription-title"
      className="flex flex-col gap-3 rounded-md border border-line bg-panel px-4 pt-3 text-ink"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="prescription-title" className="font-medium">
          Prescription controls
        </h2>
        <EyeSwitch eye={eye} onChange={onEyeChange} />
      </div>
      <div className="rounded-md bg-raised px-3 py-2 text-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="text-muted">Estimated vision without glasses</p>
          <HelpTip help={help.acuity} />
        </div>
        <dl className="mt-1 grid grid-cols-2 gap-2">
          <div>
            <dt className="text-muted">Right (VOD)</dt>
            <dd className="font-medium tabular-nums">
              {approxShellen(prescription.right, distanceM, prescription.age)}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Left (VOS)</dt>
            <dd className="font-medium tabular-nums">
              {approxShellen(prescription.left, distanceM, prescription.age)}
            </dd>
          </div>
        </dl>
      </div>

      {canEdit ? (
        <div className="flex flex-col gap-3 divide-y divide-line/40">
          <div className="border-t border-line/40 pt-3">
          <Slider
            label="Age"
            id="age-range"
            min={0}
            max={105}
            step={1}
            format={(v) => String(v)}
            unit=" years"
            unitName="years"
            value={prescription.age}
            help={help.age}
            onChange={(v) => onChange({ ...prescription, age: v })}
          />
          </div>
      
          <Slider
            label="Diopters"
            id="diopters-range"
            min={-20}
            max={20}
            step={0.25}
            unit=" D"
            unitName="diopters"
            value={shown.diopters}
            help={help.diopters}
            onChange={setEyeValue("diopters")}
          />
          <Slider
            label="Cylinder"
            id="cylinder-range"
            min={-6}
            max={6}
            step={0.25}
            unit=" D"
            unitName="diopters"
            value={shown.cylinder}
            help={help.cylinder}
            onChange={setEyeValue("cylinder")}
          />
          <Slider
            label="Axis"
            id="axis-range"
            min={0}
            max={180}
            step={1}
            format={(v) => String(v)}
            unit="°"
            unitName="degrees"
            value={shown.axis}
            help={help.axis}
            onChange={setEyeValue("axis")}
          />
        </div>
      ) : (
        <p className="text-sm text-muted">
          Your eyes have different values. Choose Right or Left to change them.
        </p>
      )}

    </div>
  );
}

export default PrescriptionControls;