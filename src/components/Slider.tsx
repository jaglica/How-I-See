
type SliderProps = {
    label: string;
    id: string;
    min: number;
    max: number;
    step: number;
    value: number;
    unit: string;
    unitName: string; //for SR to announce
    onChange: (value: number ) => void;
}

function Slider({ label, id, min, max, step, value, unit, unitName, onChange }: SliderProps) {
    const shown = value > 0 ? `+${value.toFixed(2)}` : value.toFixed(2);

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
                <label htmlFor={id}
                > {label} 
                <span aria-hidden="true" className="tabular-nums ">
                    {shown}  {unit}
                </span> 
                </label>
            </div>
                    <input  
                        id={id}
                        type="range"
                        min={min}
                        max={max}
                        step={step}
                        value={value}
                        className="range min-w-0 flex-1"
                        aria-valuetext={`${shown} ${unitName}`}
                        onChange={(e) => onChange(Number(e.target.value))}
                    />         
        </div>
        
              
    )
}

export default Slider;