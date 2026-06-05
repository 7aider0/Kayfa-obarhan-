// components/DropZone.tsx
import { useDroppable } from "@dnd-kit/core";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { commandeType } from "../types";
import { TaskViewer } from "@/features/admin/components/TaskViewer";

interface DropZoneProps {
  idBlank: string;
  currentAnswerID: string | number | null;
  changeStateOfCommande: (id: string | number) => void;
  setAnswerToBlank: (
    blankId: string | number,
    id: string | number | null,
  ) => void;
  getCommandeById: (id: string | number) => commandeType | undefined;
}

export default function DropZone({
  idBlank,
  currentAnswerID,
  changeStateOfCommande,
  setAnswerToBlank,
  getCommandeById,
}: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id: idBlank });

  function handleRemoveCmd() {
    if (!currentAnswerID) return;
    changeStateOfCommande(currentAnswerID);
    setAnswerToBlank(idBlank, null);
  }

  const label = currentAnswerID
    ? getCommandeById(currentAnswerID)?.labbelCommande
    : null;

  return (
    <div
      ref={setNodeRef}
      className={`w-30 h-20 flex-center border-2 border-[#9cb7ce]/70 border-dashed relative rounded-lg cursor-pointer group ${
        isOver ? "bg-blue-300/30" : ""
      }`}
    >
      {label && (
        <span className=" font-medium px-2">
          <TaskViewer contentHtml={label} />{" "}
        </span>
      )}
      {currentAnswerID && (
        <div
          className="text-red-600 text-sm absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 duration-300"
          onClick={handleRemoveCmd}
        >
          <FontAwesomeIcon icon={faTrashCan} />
        </div>
      )}
    </div>
  );
}
