import Slider from "../components/Slider"

type PrescriptionControlsProps = {
    diopters: number
    onDioptersChange: (value: number) => void;
}

function PrescriptionControls({diopters, onDioptersChange}: PrescriptionControlsProps) {
    return (
        
            <fieldset 
                className="rounded-md border border-line bg-panel px-3 py-2 text-ink"
            >
                <legend    
                    className="px-1 font-medium"
                > 
                    Prescription controls  
                </legend>          
            
                        <div className="m-4 flex justify-center rounded-md border border-line px-3 py-2">
                            <span>20/20</span>
                        </div>

                        <Slider 
                            label="Diopters"
                            id="diopters-range"
                            min= {-20}
                            max= {+20}
                            step={0.25}
                            value={diopters}
                            onChange={onDioptersChange} 
                        /> 
                    
                
            </fieldset>
                
        
    )

}

export default PrescriptionControls;