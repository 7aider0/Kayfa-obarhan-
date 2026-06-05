import { Progress } from "@/components/ui/progress";
import {
  faCheck,
  faCheckDouble,
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { useNavigate } from "react-router-dom";
import type { AssignmentType } from "../types";
import { capitalize, nbCompletedTasks } from "@/shared/utils";
import { useUserContext } from "@/app/context/AuthContext";
import CreateAssignmentPopup from "@/features/admin/components/CreateAssignmentPopup";
import { Badge } from "@/components/ui/badge";
import { faPenToSquare, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { DeleteAlertDialog } from "@/features/admin/components/DeleteAlertDialog";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";
import {
  getAssignmentButtonColors,
  getDifficultyColors,
  getProgressColors,
} from "@/shared/constants";

type PropsType = {
  assignment: AssignmentType;
  theoremId: string;
};

export default function AssignmentCard({ assignment, theoremId }: PropsType) {
  const [progress, setProgress] = React.useState(13);
  const { user } = useUserContext();
  const assignmentProgress =
    (nbCompletedTasks(assignment.tasks, user?.userTaskProgresses || []) /
      assignment.tasks.length) *
      100 || 0;
  const navigate = useNavigate();

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(assignmentProgress), 500);
    return () => clearTimeout(timer);
  }, [assignmentProgress]);
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const difficultyColors = getDifficultyColors(theme);
  const progressColors = getProgressColors(theme);
  const buttonColors = getAssignmentButtonColors(theme);
  return (
    <div className="bg-card rounded-lg flex-1 max-w-90 min-w-68 h-full  p-4 pb-2 flex flex-col justify-between shadow-md shadow-gray-500/10 hover:shadow-gray-500/30 hover:shadow-lg cursor-pointer">
      <div>
        <h3 className="text-xl font-medium mb-2 flex items-center justify-between min-h-14.25">
          <span>{assignment.title}</span>
          <span
            className={`px-3 rounded-lg text-sm`}
            style={{
              backgroundColor: difficultyColors[assignment.difficulty].bg,
              color: difficultyColors[assignment.difficulty].text,
            }}
          >
            {capitalize(assignment.difficulty)}
          </span>
        </h3>
        <Progress
          value={progress}
          className={`h-3 flex-1 w-full ${assignmentProgress === 100 ? "[&>div]:bg-[#369f77]" : "[&>div]:bg-[#fecc18]"} w-full}`}
          style={{ backgroundColor: progressColors.track }}
        />

        <div className="flex items-center gap-1 text-base font-medium justify-end mt-1 z-10 relative">
          {assignmentProgress === 100 ? (
            <>
              <FontAwesomeIcon
                icon={faCircleCheck}
                style={{ color: progressColors.completed.icon }}
              />
              <span style={{ color: progressColors.completed.text }}>
                {t("completed")}
              </span>
            </>
          ) : assignmentProgress === 0 ? (
            <span style={{ color: progressColors.notStarted.text }}>
              {t("notStarted")}
            </span>
          ) : (
            <>
              <FontAwesomeIcon
                icon={faCircleXmark}
                style={{ color: progressColors.inProgress.icon }}
              />
              <span style={{ color: progressColors.inProgress.text }}>
                {t("inProgress")}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="text-base font-medium mt-1 mb-3 relative">
        {theme === "light" && (
          <img
            src="/public/assets/imgs/iconAssignment1.png"
            className="w-40 absolute -right-8 -bottom-10 z-0"
          />
        )}
        <span className="z-20 relative">{assignment.description} </span>
      </div>
      <div className="z-20">
        <hr />
        <div className="flex items-center justify-between pt-1.5">
          <div className="text-gray-500">
            <div className="font-medium text-sm">
              Due in {assignment.dueInDays} days
            </div>
            <div className="-mt-1 flex items-center text-sm">
              <FontAwesomeIcon icon={faCheckDouble} className="text-xs" />{" "}
              {nbCompletedTasks(
                assignment.tasks,
                user?.userTaskProgresses || [],
              )}
              /{assignment.tasks.length} Tasks
            </div>
          </div>
          <button
            className="px-3 py-1 text-sm text-white font-medium flex-center gap-1 rounded-lg w-25 cursor-pointer tracking-wider"
            style={{
              backgroundColor:
                assignmentProgress === 100
                  ? buttonColors.completed.bg
                  : buttonColors.action.bg,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                assignmentProgress === 100
                  ? buttonColors.completed.hover
                  : buttonColors.action.hover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor =
                assignmentProgress === 100
                  ? buttonColors.completed.bg
                  : buttonColors.action.bg;
            }}
            onClick={() =>
              navigate(
                `/${user?.isAdmin ? "admin" : "user"}/assignments/${theoremId}/${assignment.id}`,
              )
            }
          >
            {assignmentProgress === 100 ? (
              <>
                <FontAwesomeIcon icon={faCheck} />
                <span>{t("review")}</span>
              </>
            ) : assignmentProgress === 0 ? (
              "Start"
            ) : (
              "Continue"
            )}
          </button>
        </div>
        <div>
          {user?.isAdmin && (
            <div>
              <hr className="my-2" />
              <div className="my-2 flex gap-1">
                {" "}
                <CreateAssignmentPopup
                  theoremId={theoremId}
                  assignmentId={assignment.id}
                  assignmentTitle={assignment.title}
                  assignmentDescription={assignment.description}
                  assignmentDifficulty={assignment.difficulty}
                >
                  <Badge
                    variant="secondary"
                    className={`flex-1 group cursor-pointer flex gap-1.25 items-center py-3! px-2.5 border-[1.5px] ${theme === "light" ? "border-[#fde68a] bg-[#fffbeb] text-[#d9903e] hover:bg-[#fff8de] hover:border-[#d97706d2]" : "border-[#3a2a12] bg-[#2a1f0f] text-[#fbbf24] hover:bg-[#3a2a12] hover:border-[#f59e0b]"}`}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} className="ml-1" />
                    <span className=" w-10 duration-400! text-sm!">
                      {t("update")}
                    </span>
                  </Badge>
                </CreateAssignmentPopup>
                <DeleteAlertDialog
                  theoremId={theoremId}
                  assignment={assignment}
                  type="assignment"
                >
                  <Badge
                    variant="secondary"
                    className={`flex-1 cursor-pointer flex gap-1.25 items-center py-3 px-2.5 border-[1.5px] ${theme === "light" ? "border-[#fecaca] bg-[#fff5f5] text-[#ef4444] hover:bg[#fee2e2] hover:border-[#ef4444]" : "border-[#3b1f1f] bg-[#2a1515] text-[#f87171] hover:bg-[#3a1b1b] hover:border-[#fb7185]"} `}
                  >
                    <FontAwesomeIcon icon={faTrashCan} className="ml-1" />
                    <span className="  w-10 duration-400! text-sm!">
                      {t("delete")}
                    </span>
                  </Badge>
                </DeleteAlertDialog>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
