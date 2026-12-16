import ImageEditor from "../editor/imageEditor";
import type { Orientation } from "./OrientationChoice";

function importImg({ orientation }: { orientation: Orientation }) {
  return (
    <div className="w-full">
      <ImageEditor orientation={orientation} />
    </div>
  );
}

export default importImg;
