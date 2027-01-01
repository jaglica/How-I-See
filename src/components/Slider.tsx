import type { Help } from "../data/help";
import HelpTip from "../sections/HelpTip";

type SliderProps = {
    label: string;
    id: string;
    min: number;
    max: number;
    step: number;
    value: number;
    unit: string;
    unitName: string; //for SR to announce
    format?: (value: number) => string;
    help?: Help;
    onChange: (value: number ) => void;
}

const signed = (v: number) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));

function Slider({ label, id, min, max, step, value, unit, unitName, format = signed, help, onChange }: SliderProps) {
    const shown = format(value)

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <label htmlFor={id}>{label}</label>
                {help && <HelpTip help={help} />}
                </div>
                <span aria-hidden="true" className="tabular-nums">
                    {shown}
                    {unit}
                </span>
            </div>
            <input  
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                className="range "
                aria-valuetext={`${shown.replace("-", "minus ")} ${unitName}`}
                onChange={(e) => onChange(Number(e.target.value))}
            />       
        </div>
        
              
    )
}

export default Slider;