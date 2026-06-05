import {
  faAngleRight,
  faBraille,
  faCheck,
  faCircle,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { TaskType } from "../types";
import {
  faClock,
  faPenToSquare,
  faTrashCan,
} from "@fortawesome/free-regular-svg-icons";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useNavigate, useParams } from "react-router-dom";
import { useUserContext } from "@/app/context/AuthContext";
import { Badge } from "@/components/ui/badge";
import { DeleteAlertDialog } from "@/features/admin/components/DeleteAlertDialog";
import { useState } from "react";
import { useThemeContext } from "@/app/context/ThemeContext";

type PropsType = {
  task: TaskType;
};

export default function TaskItem({ task }: PropsType) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { theoremId, assignmentId } = useParams();
  const { theme } = useThemeContext();
  const { attributes, listeners, setNodeRef, transform } = useSortable({
    id: String(task.id),
    disabled: dialogOpen,
  });
  const { user } = useUserContext();
  const navigate = useNavigate();
  const style = {
    transform: CSS.Transform.toString(transform),
    padding: "10px",
    border: "1px solid #ccc",
    marginBottom: "5px",
    background: "white",
    cursor: "grab",
    transition: "none",
  };

  function handleClickStart(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();

    navigate(
      `/${user?.isAdmin ? "admin" : "user"}/assignments/${theoremId}/${assignmentId}/${task.id}`,
    );
  }

  function getTaskStatus(taskId) {
    return user?.userTaskProgresses.find((el) => el.taskId === taskId);
  }
  console.log(user);
  return (
    <li
      className="py-2 px-6 flex items-center w-full bg-card! border-border! justify-between rounded-md mt-2"
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      {...(dialogOpen ? {} : listeners)}
    >
      <div className="flex items-center gap-4">
        {getTaskStatus(task.id) ? (
          <FontAwesomeIcon
            icon={faCircleCheck}
            className={`text-2xl ${
              theme === "light" ? "text-[#338b70]" : "text-[#4ade80]"
            }`}
          />
        ) : (
          <FontAwesomeIcon
            icon={faClock}
            className="text-2xl text-gray-500/60 dark:text-gray-400/60"
          />
        )}

        <div className="text-lg flex flex-col">
          <span className="font-medium text-[#6b7186] dark:text-gray-300">
            Task {task.id} :
          </span>

          <span className="flex items-center text-sm gap-0.5">
            <FontAwesomeIcon
              icon={faCircle}
              className="text-[8px] font-semibold text-[#9eadc4] dark:text-gray-500"
            />
            <span className="font-medium text-gray-500 dark:text-gray-400">
              {task.duration} min
            </span>
          </span>
        </div>

        <div className="flex flex-col">
          <span className="text-xl dark:text-white">{task.title}</span>

          <span
            className={`text-sm ${
              getTaskStatus(task.id)
                ? "text-[#3c8d72] dark:text-[#4ade80]"
                : "text-gray-500/80 dark:text-gray-400"
            }`}
          >
            {getTaskStatus(task.id) ? (
              <span className="font-semibold">
                <FontAwesomeIcon icon={faCheck} /> Completed
              </span>
            ) : (
              <span className="font-medium">Not Started</span>
            )}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {getTaskStatus(task.id) && (
          <div
            className={`px-2 py-1 rounded-xl font-medium text-sm ${
              theme === "light"
                ? "bg-[#eaf0f2] text-[#1d725b]"
                : "bg-[#0f2a1f] text-[#4ade80]"
            }`}
          >
            +{getTaskStatus(task.id)?.xp || 0} XP
          </div>
        )}

        <hr className="w-px h-8 border dark:border-gray-700" />

        {user?.isAdmin && theoremId && assignmentId && task && (
          <>
            {/* MODIFY */}
            <Badge
              variant="secondary"
              className={`flex-1 group cursor-pointer flex gap-1.25 items-center py-3! px-2.5 border-[1.5px] ${
                theme === "light"
                  ? "border-[#fde68a] bg-[#fffbeb] text-[#d9903e] hover:bg-[#fff8de] hover:border-[#d97706d2]"
                  : "border-[#3a2a12] bg-[#2a1f0f] text-[#fbbf24] hover:bg-[#3a2a12] hover:border-[#f59e0b]"
              }`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                navigate(
                  `/admin/createTask/${theoremId}/${assignmentId}/${task.id}`,
                );
              }}
            >
              <FontAwesomeIcon icon={faPenToSquare} className="ml-1" />
              <span className="w-10 text-sm">Modify</span>
            </Badge>

            {/* DELETE */}
            <DeleteAlertDialog
              theoremId={theoremId}
              task={task}
              type="task"
              onOpenChange={setDialogOpen}
            >
              <Badge
                variant="secondary"
                className={`flex-1 cursor-pointer flex gap-1.25 items-center py-3 px-2.5 border-[1.5px] ${
                  theme === "light"
                    ? "border-[#fecaca] bg-[#fff5f5] text-[#ef4444] hover:bg-[#fee2e2] hover:border-[#ef4444]"
                    : "border-[#3b1f1f] bg-[#2a1515] text-[#f87171] hover:bg-[#3a1b1b] hover:border-[#fb7185]"
                }`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
              >
                <FontAwesomeIcon icon={faTrashCan} className="ml-1" />
                <span className="w-10 text-sm">Delete</span>
              </Badge>
            </DeleteAlertDialog>

            <FontAwesomeIcon
              icon={faBraille}
              className="text-xl mx-2 text-gray-500/40 dark:text-gray-600/40"
            />
          </>
        )}

        {/* START BUTTON */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={handleClickStart}
          className={`font-medium w-30 px-3 py-2 rounded-xl text-lg cursor-pointer flex items-center gap-5 justify-end text-white ${
            getTaskStatus(task.id)
              ? "bg-[#288d61] dark:bg-[#22c55e]"
              : "bg-[#0e6bd7] dark:bg-[#3b82f6]"
          }`}
        >
          <span>Start</span>
          <FontAwesomeIcon icon={faAngleRight} />
        </button>
      </div>
    </li>
  );
}
