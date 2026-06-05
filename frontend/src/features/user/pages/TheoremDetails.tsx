import { useTheoremContext } from "@/app/context/TheoremContext";
import { useParams } from "react-router-dom";
import { TheoremViewer } from "../components/TheoremViewer";

export default function TheoremDetails() {
  const { theoremId } = useParams();
  const { theoremsData } = useTheoremContext();
  const selectedTheorem = theoremsData.find(
    (theorem) => theorem.id === theoremId,
  );

  return (
    <div className="w-[70%]">
      <div className="px-8 py-5">
        <h2 className="text-xl font-medium">
          Theorems
          <span className="text-gray-400"> / </span>
          <span className="text-[#054fc2]">{selectedTheorem?.title}</span>
        </h2>
        {selectedTheorem && <TheoremViewer data={selectedTheorem} />}
      </div>
    </div>
  );
}

/**
 * 

 * 
 * 
 */