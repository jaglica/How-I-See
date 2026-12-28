import { distances } from "../data/distances";

type ViewingDistanceProps = {
    distanceM: number;
    onChange: (m: number) => void;  
}

function ViewingDistance({ distanceM, onChange }: ViewingDistanceProps) {
        return (
            <fieldset className="rounded-md border border-line bg-panel px-4 pt-3 pb-1 text-ink">
                <legend className="float-left w-full pb-1 font-medium">
                    Looking at
                </legend>
                <div className="clear-left flex flex-col">
                    {distances.map((d) => (
                        <label key={d.id} className="flex min-h-11 cursor-pointer items-center gap-3">
                            <input 
                                type="radio"
                                name="viewing-distance"
                                value={d.id}
                                checked={d.m === distanceM}
                                onChange={() => onChange(d.m)}
                                className="size-5 accent-accent"
                            />
                                {d.label}
                        </label> 
                    ))}
                </div>
            </fieldset>
        ); 
}

export default ViewingDistance;