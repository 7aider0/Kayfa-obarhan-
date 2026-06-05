import { useNavigate, useParams } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import TaskItem from "../components/TaskItem";
import { nbCompletedTasks } from "@/shared/utils";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useUserContext } from "@/app/context/AuthContext";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { EmptyTasks } from "../components/EmptyTasks";
import { useThemeContext } from "@/app/context/ThemeContext";
import { getProgressColors } from "@/shared/constants";

export default function AssignmentDetails() {
  const { theoremId, assignmentId } = useParams();
  const { user } = useUserContext();
  const { theoremsData } = useTheoremContext();
  const { theme } = useThemeContext();
  const navigate = useNavigate();
  const selectedTheorem = theoremsData.find((el) => el.id === theoremId);
  const selectedAssignment = selectedTheorem?.assignments?.find(
    (el) => el.id === assignmentId,
  );
  const assignmentProgress =
    selectedAssignment &&
    (nbCompletedTasks(
      selectedAssignment.tasks,
      user?.userTaskProgresses || [],
    ) /
      selectedAssignment.tasks.length) *
      100;
  const [items, setItems] = useState([{}]);
  useEffect(() => {
    setItems(selectedAssignment?.tasks.map((el) => String(el.id)) || []);
  }, [theoremsData]);
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(String(active.id));
        const newIndex = items.indexOf(String(over?.id));

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }
  const progressColor = getProgressColors(theme);
  return (
    <div className="w-full">
      <div className="px-8 py-5">
        <h2 className="text-lg font-medium">
          {selectedTheorem?.title} <span className="text-gray-400">/</span>{" "}
          <span className="text-[#054fc2]">
            {selectedAssignment?.title}
          </span>{" "}
        </h2>
        <h1 className="text-2xl mt-4 font-medium">
          {selectedAssignment?.title}{" "}
          <span className="text-base text-[#5b759d] font-medium">
            <span className="text-gray-500/35">|</span>{" "}
            {selectedAssignment &&
              nbCompletedTasks(
                selectedAssignment.tasks,
                user?.userTaskProgresses || [],
              )}{" "}
            / {selectedAssignment?.tasks.length} Taskes Completed
          </span>
        </h1>
        <div className="flex justify-between">
          <Progress
            value={assignmentProgress}
            className={`w-[38%] h-3.5 ${progressColor.track} ${assignmentProgress === 100 ? "[&>div]:bg-[#369f77]" : "[&>div]:bg-[#fecc18]"} mt-3 mb-2`}
          />
          {user?.isAdmin && (
            <button
              className="text-white py-2 px-4 bg-[#3b75df] rounded-lg cursor-pointer flex items-center gap-1 hover:bg-[#2e67d0]"
              onClick={() =>
                navigate(`/admin/createTask/${theoremId}/${assignmentId} `)
              }
            >
              <FontAwesomeIcon icon={faPlus} />
              <span>Create Task</span>
            </button>
          )}
        </div>
        <div className="w-full mt-7">
          {selectedAssignment?.tasks.length === 0 ? (
            <EmptyTasks
              theoremId={theoremId || ""}
              assignmentId={assignmentId || ""}
              isAdmin={user?.isAdmin ?? false}
            />
          ) : (
            <DndContext onDragEnd={handleDragEnd}>
              <SortableContext
                items={items}
                strategy={verticalListSortingStrategy}
              >
                <ul>
                  {items.map((id) => {
                    const task = selectedAssignment?.tasks.find(
                      (t) => String(t.id) === id,
                    );
                    if (!task) return null;

                    return <TaskItem key={task.id} task={task} />;
                  })}
                </ul>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>
    </div>
  );
}
