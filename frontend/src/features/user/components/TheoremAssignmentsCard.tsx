import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useMemo, useState } from "react";
import AssignmentCard from "./AssignmentCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faEyeSlash,
  faFaceSmileWink,
} from "@fortawesome/free-regular-svg-icons";
import { type TheoremType } from "../types";
import { nbCompletedTasks } from "@/shared/utils";
import TheoremCardAdd from "@/features/admin/components/TheoremCardAdd";
import { useUserContext } from "@/app/context/AuthContext";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import CreateAssignmentPopup from "@/features/admin/components/CreateAssignmentPopup";

type TheoremAssignmentsCardPropsType = {
  theorem: TheoremType;
  activeFilterID: number;
  showAll?: boolean;
};

export default function TheoremAssignmentsCard({
  theorem,
  activeFilterID,
  showAll,
}: TheoremAssignmentsCardPropsType) {
  const ASSIGNMENT_DISPLAY_LIMIT = 4;

  const { user } = useUserContext();

  const filteredAssignments = useMemo(() => {
    return theorem.assignments?.filter((assignment) => {
      const progress =
        (nbCompletedTasks(assignment.tasks, user?.userTaskProgresses || []) /
          assignment.tasks.length) *
          100 || 0;

      return (
        activeFilterID === 0 ||
        (activeFilterID === 1 && progress === 100) ||
        (activeFilterID === 2 && progress > 0 && progress < 100) ||
        (activeFilterID === 3 && progress === 0)
      );
    });
  }, [theorem.assignments, activeFilterID, user]);

  const [showAllAssignment, setShowAllAssignment] = useState<boolean>(
    showAll || false,
  );

  function toggleShowMore(e: React.MouseEvent<HTMLDivElement>) {
    e.stopPropagation();
    setShowAllAssignment((prev) => !prev);
  }

  function handleAddAssignment(e: React.MouseEvent<HTMLSpanElement>) {
    e.stopPropagation();
  }

  const visibleAssignments = showAllAssignment
    ? filteredAssignments
    : filteredAssignments?.slice(0, ASSIGNMENT_DISPLAY_LIMIT);
  return (
    <div>
      <Accordion type="single" collapsible defaultValue="shipping">
        <AccordionItem
          value="shipping"
          className="w-full rounded-xl overflow-hidden"
        >
          <AccordionTrigger className="w-full cursor-pointer">
            <div className="w-full flex items-center justify-between px-3 pr-5 bg-card border border-border mb-2 font-medium rounded-lg">
              <div className="flex items-center gap-2">
                <img
                  src={theorem.icon || "/public/assets/imgs/iconTheorem1.png"}
                  alt="icon-theorem"
                  className="h-15"
                />
                <h2 className="text-xl">{theorem.title}</h2>
              </div>

              <div className="flex items-center gap-5">
                {user.isAdmin && (
                  <CreateAssignmentPopup theoremId={theorem.id}>
                    <span
                      className="bg-input px-3 py-1 rounded-md cursor-pointer"
                      onClick={handleAddAssignment}
                    >
                      <FontAwesomeIcon icon={faPlus} /> Add Assignment
                    </span>
                  </CreateAssignmentPopup>
                )}
              </div>
            </div>
          </AccordionTrigger>

          {/* Toggle button */}
          {!showAll &&
            filteredAssignments &&
            filteredAssignments.length >= ASSIGNMENT_DISPLAY_LIMIT && (
              <div
                className="text-gray-500 text-sm cursor-pointer flex items-center gap-2 px-3 py-1"
                onClick={toggleShowMore}
              >
                <span>
                  {!showAllAssignment &&
                    filteredAssignments.length - ASSIGNMENT_DISPLAY_LIMIT >
                      0 && (
                      <>
                        +{" "}
                        {filteredAssignments.length -
                          ASSIGNMENT_DISPLAY_LIMIT}{" "}
                      </>
                    )}
                  {showAllAssignment ? "Hide Assignments" : "More Assignments"}
                </span>

                {showAllAssignment ? (
                  <FontAwesomeIcon icon={faEye} className="text-sm" />
                ) : (
                  <FontAwesomeIcon icon={faEyeSlash} className="text-sm" />
                )}
              </div>
            )}

          <AccordionContent className="h-auto">
            <div className="grid grid-cols-4 gap-5 ">
              {filteredAssignments ? (
                filteredAssignments.length === 0 ? (
                  user.isAdmin ? (
                    <TheoremCardAdd type="assignment" theoremId={theorem.id} />
                  ) : (
                    <div className="col-start-2 col-end-4 text-center text-lg text-gray-500">
                      Is Empty
                    </div>
                  )
                ) : (
                  <>
                    {visibleAssignments?.map((assignment) => {
                      return (
                        <AssignmentCard
                          key={assignment.id}
                          assignment={assignment}
                          theoremId={theorem.id}
                        />
                      );
                    })}

                    {(showAllAssignment ||
                      (visibleAssignments?.length || 0) <=
                        ASSIGNMENT_DISPLAY_LIMIT - 1) &&
                      user.isAdmin && (
                        <TheoremCardAdd
                          type="assignment"
                          theoremId={theorem.id}
                        />
                      )}
                  </>
                )
              ) : user.isAdmin ? (
                <TheoremCardAdd type="assignment" theoremId={theorem.id} />
              ) : (
                <div className="flex w-full justify-center items-center col-start-2 col-end-4 gap-3">
                  <span className="text-center text-lg text-gray-500">
                    No assignments yet — check back soon!
                  </span>
                  <FontAwesomeIcon
                    icon={faFaceSmileWink}
                    className="text-gray-500"
                  />
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
