import { Trash2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { capitalize } from "@/shared/utils";
import type { AssignmentType, TaskType } from "@/features/user/types";

export function DeleteAlertDialog({
  children,
  theoremId,
  assignment,
  task,
  type,
  onOpenChange,
}: {
  children: React.ReactNode;
  theoremId: string;
  assignment?: AssignmentType;
  task?: TaskType;
  type: "theorem" | "assignment" | "task";
  onOpenChange?: (open: boolean) => void;
}) {
  const { deleteTheorem, deleteAssignment, deleteTask } = useTheoremContext();

  function handleDelete() {
    if (type === "theorem") deleteTheorem(theoremId);
    else if (type === "assignment" && assignment) deleteAssignment(assignment);
    else if (type === "task" && task) deleteTask(task);
  }
  return (
    <AlertDialog onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent size="sm" className="py-7">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete {capitalize(type)}?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this {type}. View{" "}
            <a href="#">Settings</a> delete any memories saved.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" className="cursor-pointer">
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            className="cursor-pointer"
            onClick={handleDelete}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
