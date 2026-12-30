import { distances } from "../data/distances";

type ViewingDistanceProps = {
    distanceM: number;
    onChange: (m: number) => void;  
}

function ViewingDistance({ distanceM, onChange }: ViewingDistanceProps) {
    const selected = distances.find((d) => d.m === distanceM) ?? distances[0];

    // The dropdown works with ids, because its values are always text
    const pick = (id: string) => {
        const distance = distances.find((d) => d.id === id);
        if (distance) onChange(distance.m);
    }
        return (
            <div className="flex flex-col gap-2 rounded-md border border-line bg-panel px-4 py-3 text-ink">
                <label htmlFor="viewing-distance" className="font-medium">
                    Looking at
                </label>
                <select
                    id="viewing-distance"
                    value={selected.id}
                    onChange={(e) => pick(e.target.value)}
                    className="min-h-11 w-full cursor-pointer rounded-md border border-line bg-raised px-2 text-ink"
                >
                    {distances.map((d) => (
                        <option key={d.id} value={d.id}>
                            {d.label}
                        </option>
                    ))}
                </select>
            </div>
    ); 
}

export default ViewingDistance;