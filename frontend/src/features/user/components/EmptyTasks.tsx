import { IconChecklist } from "@tabler/icons-react";
import { ArrowUpRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useNavigate } from "react-router-dom";

export function EmptyTasks({
  theoremId,
  assignmentId,
  isAdmin,
}: {
  theoremId: string;
  assignmentId: string;
  isAdmin: boolean;
}) {
  const navigate = useNavigate();
  return (
    <Empty className="px-0 py-10 bg-card w-fit! mx-auto mt-15">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconChecklist className="w-[30px]! h-[30px]!" />
        </EmptyMedia>
        <EmptyTitle className="text-base">No Tasks Yet</EmptyTitle>
        <EmptyDescription>
          You don’t have any tasks right now. Start by creating your first task
          to get things organized.
        </EmptyDescription>
      </EmptyHeader>

      {isAdmin && (
        <EmptyContent className="flex-row justify-center gap-2">
          <Button
            className="w-1/2 cursor-pointer"
            onClick={() =>
              navigate(`/admin/createTask/${theoremId}/${assignmentId} `)
            }
          >
            Create Task
          </Button>
        </EmptyContent>
      )}

      <Button
        variant="link"
        asChild
        className="text-muted-foreground"
        size="sm"
      >
        <a href="#">
          Learn how tasks work <ArrowUpRightIcon />
        </a>
      </Button>
    </Empty>
  );
}
