import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { faFileLines } from "@fortawesome/free-regular-svg-icons";
import {
  faCheck,
  faChevronDown,
  faChevronUp,
  faCircleInfo,
  faFileCircleQuestion,
  faFire,
  faHandSparkles,
  faStar,
  faUpDownLeftRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import DraggableItem from "../components/DraggableItem";
import DropZone from "../components/DropZone";
import {
  type commandeStateType,
  type commandeType,
  type currentAnswerType,
  type TaskType,
} from "../types";
import PopUpModel from "../components/PopUpModel";
import { useParams } from "react-router-dom";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { useSentenceSegments } from "@/features/admin/services";
import { TaskViewer } from "@/features/admin/components/TaskViewer";
import { nbCompletedTasks } from "@/shared/utils";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useUserContext } from "@/app/context/AuthContext";

export default function TaskWorkspace() {
  const { theoremId, assignmentId, taskId } = useParams();
  const { user } = useUserContext();
  const [open, setOpen] = useState<boolean>(false);
  const [correct, setCorrect] = useState<boolean>(true);
  const [isStatementOpen, setIsStatementOpen] = useState<boolean>(true);
  const { theme } = useThemeContext();
  const { theoremsData, getAssignmentById, markTaskAsCompleted } =
    useTheoremContext();
  const selectedTask: TaskType | undefined = useMemo(() => {
    const currentTheorem = theoremsData.find((el) => el.id === theoremId);
    const currentAssignment = currentTheorem?.assignments?.find(
      (el) => el.id === assignmentId,
    );
    return currentAssignment?.tasks.find((el) => el.id === taskId);
  }, [assignmentId, taskId, theoremId, theoremsData]);

  // currentAnswer : {blankId,rightAnswerId,currentAnswerId:""}
  const [currentAnswers, setCurrentAnswers] = useState<
    currentAnswerType[] | undefined
  >(
    selectedTask?.correctAnswers?.map((el) => ({
      blankId: el.blankId,
      rightAnswerId: el.commandeId,
      currentAnswerId: null,
    })),
  );
  // commandesState : {idCommande,labbelCommande,isUsed:false}
  const [commandesState, setCommandesState] = useState<
    commandeStateType[] | undefined
  >(selectedTask?.commandes.map((cmd) => ({ ...cmd, isUsed: false })));
  const selectedAssignment = getAssignmentById(
    theoremId || "",
    assignmentId || "",
  );
  function handleDragEnd(event: DragEndEvent) {
    const { over, active } = event;
    if (over) {
      const blankOver = currentAnswers?.find((el) => el.blankId === over.id);
      //Check if they are a commande already in the current blank spot (current distination)
      // if yes, i changed the state of this commande to appear in the list of the commandes to used again
      if (blankOver?.currentAnswerId)
        changeStateOfCommande(blankOver?.currentAnswerId);
      setAnswerToBlank(over.id, active.id);
      changeStateOfCommande(active.id);
    }
  }

  function changeStateOfCommande(idCmd: string | number): void {
    setCommandesState((old) =>
      old?.map((cmd) =>
        cmd.idCommande === idCmd ? { ...cmd, isUsed: !cmd.isUsed } : cmd,
      ),
    );
  }

  function getCommandeById(idCmd: string | number): commandeType | undefined {
    return commandesState?.find((el) => el.idCommande === idCmd);
  }

  function setAnswerToBlank(
    blankId: string | number,
    currentAnswerId: string | number | null,
  ) {
    setCurrentAnswers((old) =>
      old?.map((el) =>
        el.blankId === blankId ? { ...el, currentAnswerId } : el,
      ),
    );
  }

  function handleSubmitSentence() {
    const nbAnswers = currentAnswers?.filter(
      (el) => el.currentAnswerId !== null,
    ).length;

    if (currentAnswers?.length === nbAnswers) {
      const hasError = currentAnswers?.some(
        (el) => el.currentAnswerId !== el.rightAnswerId,
      );
      setCorrect(!hasError);
      if (!hasError && theoremId && assignmentId && taskId)
        markTaskAsCompleted(taskId, selectedTask?.xp || 0);
    } else setCorrect(false);

    setOpen(true);
  }

  const segments = useSentenceSegments(selectedTask?.sentences);

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex-1 sm:px-6 sm:py-5 max-sm:p-2 pr-0 flex gap-10">
        {/* Drop Area */}
        <div className="flex-1">
          <div className="p-2">
            <h1 className="sm:text-2xl max-sm:text-2xl font-medium mb-2 text-gray-900 dark:text-white">
              Practice Arena{" "}
              <span className="text-xl cursor-pointer">
                <span className="text-[#add7c0] dark:text-[#4ade80]"> / </span>
                <span className="text-[#3c66b5] dark:text-[#60a5fa]">
                  {selectedTask?.title}
                </span>
              </span>
            </h1>
          </div>

          <div
            className={`p-3 rounded-lg ${
              theme === "light" ? "bg-[#dae6f6]" : "bg-[#0f1f2e]"
            }`}
          >
            <div className="w-full flex items-center gap-5 text-lg font-medium pr-2 text-gray-800 dark:text-gray-200">
              <span>
                <FontAwesomeIcon
                  icon={faCircleInfo}
                  className={`text-xl ${
                    theme === "light" ? "text-[#318ef8]" : "text-[#60a5fa]"
                  }`}
                />
              </span>
              <p>
                Complete the expression below by dragging the correct commands
                from the right sidebar into the empty slots
              </p>
            </div>
          </div>

          <div className="w-full bg-card shadow-lg shadow-cyan-800/10 rounded-2xl mt-8 px-10 pb-6">
            <h1
              className={`text-4xl py-7 font-semibold flex gap-2 justify-center items-center ${
                theme === "light" ? "text-[#145ba6]" : "text-[#60a5fa]"
              }`}
            >
              <FontAwesomeIcon icon={faHandSparkles} className="text-3xl" />
              <span>Drop Area</span>
            </h1>

            <div
              className={`py-5 min-h-20 text-center font-medium rounded-xl border-2 border-dashed ${
                theme === "light"
                  ? "bg-[#e4f0fb] border-[#96c5e4]"
                  : "bg-[#0f2a3a] border-[#1f3b5a]"
              }`}
            >
              <TaskViewer
                contentHtml={selectedTask?.sentenceHeader || ""}
                sizeStyle="20px"
              />
            </div>

            <div
              className={`py-5 text-center text-xl font-medium rounded-xl border-2 mt-3 flex-center gap-3 flex-wrap ${
                theme === "light"
                  ? "bg-[#eff3fa]/90 border-cyan-900/5"
                  : "bg-[#0f172a] border-cyan-900/20"
              }`}
            >
              {segments.map((seg, i) => {
                if (seg.type === "html") {
                  return (
                    <span
                      key={i}
                      dangerouslySetInnerHTML={{ __html: seg.html }}
                    />
                  );
                }

                const answer = currentAnswers?.find(
                  (a) => a.blankId === seg.zoneId,
                );

                return (
                  <DropZone
                    key={seg.zoneId}
                    idBlank={seg.zoneId}
                    currentAnswerID={answer?.currentAnswerId ?? null}
                    changeStateOfCommande={changeStateOfCommande}
                    setAnswerToBlank={setAnswerToBlank}
                    getCommandeById={getCommandeById}
                  />
                );
              })}
            </div>

            <div
              className={`py-3 text-center text-lg font-medium rounded-xl border-2 mt-3 ${
                theme === "light"
                  ? "bg-[#eff3fa]/90 border-cyan-900/5"
                  : "bg-[#0f172a] border-cyan-900/20 text-gray-300"
              }`}
            >
              <FontAwesomeIcon
                icon={faUpDownLeftRight}
                className="text-gray-600/50 mr-2"
              />
              Drag commands here to complete the expression
            </div>

            <button
              onClick={handleSubmitSentence}
              className={`flex-center gap-2 py-3 px-8 font-medium text-xl mx-auto rounded-xl mt-8 cursor-pointer text-white ${
                theme === "light"
                  ? "bg-[#09852d] hover:bg-green-600"
                  : "bg-[#22c55e] hover:bg-[#16a34a]"
              }`}
            >
              <FontAwesomeIcon icon={faCheck} />
              Submit
            </button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-full max-w-75 rounded-lg h-full">
          {/* Commands */}
          <div className="w-full rounded-xl mb-5 z-50">
            <div
              className={`text-xl flex justify-between items-center p-3 ${
                theme === "light" ? "bg-card" : "bg-[#0f172a]"
              }`}
            >
              <span className="font-medium flex items-center gap-1 text-gray-900 dark:text-white">
                <FontAwesomeIcon
                  icon={faFileLines}
                  className="text-green-700 dark:text-green-400"
                />
                Commands
              </span>

              <FontAwesomeIcon
                icon={faCircleInfo}
                className="text-[#71a6e5] dark:text-[#60a5fa] cursor-pointer"
              />
            </div>

            <div
              className={`py-3 ${
                theme === "light" ? "bg-[#ecf4ea]" : "bg-[#0f1f15]"
              }`}
            >
              {commandesState?.map(
                (cmd) =>
                  !cmd.isUsed && (
                    <DraggableItem key={cmd.idCommande} id={cmd.idCommande}>
                      <TaskViewer contentHtml={cmd.labbelCommande} />
                    </DraggableItem>
                  ),
              )}
            </div>
          </div>

          {/* Statement */}
          <Accordion
            type="single"
            collapsible
            defaultValue="shipping"
            className="max-w-lg"
          >
            <AccordionItem
              value="shipping"
              className="w-full rounded-xl overflow-hidden h-100"
            >
              <AccordionTrigger className="w-full">
                <div
                  className={`text-xl flex justify-between items-center p-3 w-full ${
                    theme === "light" ? "bg-[#fdf5e1]" : "bg-[#2a1f0f]"
                  }`}
                  onClick={() => setIsStatementOpen((old) => !old)}
                >
                  <span className="font-medium flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faFileCircleQuestion}
                      className={`${
                        theme === "light" ? "text-[#feb707]" : "text-[#fbbf24]"
                      }`}
                    />
                    Statement
                  </span>

                  <FontAwesomeIcon
                    icon={isStatementOpen ? faChevronDown : faChevronUp}
                    className="text-gray-600 dark:text-gray-400 text-base cursor-pointer"
                  />
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <div
                  className={`px-4 py-2 font-medium ${
                    theme === "light"
                      ? "bg-[#fcf2d8]"
                      : "bg-[#2a1f0f] text-gray-200"
                  }`}
                >
                  <TaskViewer
                    contentHtml={selectedTask?.problemStatement || ""}
                  />

                  <div className="mt-3">
                    Tasks{" "}
                    {selectedAssignment &&
                      nbCompletedTasks(
                        selectedAssignment.tasks,
                        user?.userTaskProgresses || [],
                      )}{" "}
                    / {selectedAssignment?.tasks.length} completed
                  </div>

                  <hr className="my-2 border-gray-300 dark:border-gray-700" />

                  <p className="mb-1">
                    <FontAwesomeIcon
                      icon={faStar}
                      className="text-[#feb707] mr-1"
                    />
                    Score: {selectedTask?.xp} XP
                  </p>

                  <p>
                    <FontAwesomeIcon
                      icon={faFire}
                      className="text-[#feb707] mr-1"
                    />
                    Streak: 12 Days
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <PopUpModel
          successMessage={selectedTask?.successMessage}
          failureMessage={selectedTask?.failureMessage}
          isOpen={open}
          onClose={() => setOpen(false)}
          isCorrect={correct}
          theoremId={theoremId || ""}
          assignmentId={assignmentId || ""}
          xp={selectedTask?.xp || 0}
        />
      </div>
    </DndContext>
  );
}
