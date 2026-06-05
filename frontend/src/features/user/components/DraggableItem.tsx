import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { faAngleRight, faGrip } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type DropPropsType = {
  id: string | number;
  children: React.ReactNode;
};
export default function DraggableItem({ id, children }: DropPropsType) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: "none",
    cursor: "grab",
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className={`flex items-center bg-card ${isDragging && "w-fit gap-3"} m-2 rounded-lg pr-4 pl-2 border-l-3 border-green-700/40 hover:scale-105 cursor-pointer z-50 duration-400`}
    >
      <div className="flex items-center w-full gap-3">
        <FontAwesomeIcon icon={faGrip} className="rotate-90 text-[#afd7b6]" />
        <span className="text-lg font-medium">{children}</span>
      </div>

      {!isDragging && (
        <FontAwesomeIcon
          icon={faAngleRight}
          className="text-[#7ebe98] text-xl"
        />
      )}
    </div>
  );
}
