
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
    onChange: (value: number ) => void;
}

const signed = (v: number) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));

function Slider({ label, id, min, max, step, value, unit, unitName, format = signed, onChange }: SliderProps) {
    const shown = format(value)

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
                <label htmlFor={id}> {label} </label>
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
                        aria-valuetext={`${shown} ${unitName}`}
                        onChange={(e) => onChange(Number(e.target.value))}
                    />         
        </div>
        
              
    )
}

export default Slider;