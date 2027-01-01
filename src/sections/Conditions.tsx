import { colorVisions } from "../data/colorVision";

type ConditionsProps = {
    colorVision: string;
    onColorVisionChange: (id: string) => void; 
}

function Conditions({ colorVision, onColorVisionChange}: ConditionsProps) {
    const note = colorVisions.find((c) => c.id === colorVision)?.note;
    return (
    <div
      role="group"
      aria-labelledby="conditions-title"
      className="flex flex-col gap-3 rounded-md border border-line bg-panel px-4 py-3 text-ink"
    >
      <h2 id="conditions-title" className="font-medium">
        Conditions
      </h2>

      <div className="flex flex-col gap-2">
        <label htmlFor="color-vision">Color deficiency</label>
        <select
          id="color-vision"
          value={colorVision}
          aria-describedby="color-vision-note"
          onChange={(e) => onColorVisionChange(e.target.value)}
          className="min-h-11 w-full cursor-pointer rounded-md border border-line bg-raised px-2 text-ink"
        >
          {colorVisions.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        
            <p 
                id="color-vision-note"
                role="status"
                className="empty:-mt-2 text-sm text-muted"
            >
                {note}
            </p>
        
      </div>
    </div>
    )
}

export default Conditions;