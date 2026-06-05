import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  faFaceGrinWink,
  faFaceSmileWink,
  faPenToSquare,
} from "@fortawesome/free-regular-svg-icons";
import {
  faCheck,
  faCheckDouble,
  faCircleCheck,
  faCircleXmark,
  faEllipsisVertical,
  faEnvelopeOpen,
  faFileCirclePlus,
  faPlus,
  faRectangleList,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useEffect, useMemo, useState } from "react";
import TaskEditorPopup from "../components/TaskEditorPopup";
import { VIEWER_CSS } from "@/features/user/components/TheoremViewer";
import { TaskViewer } from "../components/TaskViewer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { commandeType, CorrectAnswerType } from "@/features/user/types";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { toast } from "sonner";
import { useThemeContext } from "@/app/context/ThemeContext";

// ─── helpers ────────────────────────────────────────────────────────────────

function extractDropZonesFromHTML(html: string): HTMLSpanElement[] {
  if (!html) return [];

  const container = document.createElement("div");
  container.innerHTML = html;

  const zones = Array.from(
    container.querySelectorAll<HTMLSpanElement>('[data-type="dropzone"]'),
  );

  const seen = new Set<string>();
  return zones.filter((zone) => {
    const id = zone.dataset.zoneId;
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

// ─── sub-components ──────────────────────────────────────────────────────────
const TaskBlock = ({
  children,
  title,
  theme,
}: {
  children: React.ReactNode;
  title: React.ReactNode;
  theme: string;
}) => (
  <div className="rounded-xl overflow-hidden border-2 border-gray-500/20 h-fit shadow-sm shadow-gray-600/10">
    <h2
      className={`font-medium  text-xl py-3 px-4 ${theme === "light" ? "bg-[#dce6fb]" : "bg-[#1e2a44]"}  flex items-center gap-2`}
    >
      {title}
    </h2>
    <div className="bg-card px-5 pt-2 pb-3">{children}</div>
  </div>
);

const TaskItem = ({
  children,
  hasShadow,
  btn,
}: {
  children: React.ReactNode;
  hasShadow?: boolean;
  btn: React.ReactNode;
}) => (
  <div
    className={`text-xl font-medium border-gray-500/20 border-2 px-3 ${
      hasShadow ? "py-2 opacity-40" : ""
    } rounded-lg flex items-center justify-between mb-3`}
  >
    <div className="flex items-center gap-1">
      <FontAwesomeIcon
        icon={faEllipsisVertical}
        className="text-lg text-gray-600/30 cursor-pointer"
      />
      <div className="text-xl flex-1">{children}</div>
    </div>
    {btn}
  </div>
);

// ─── page ────────────────────────────────────────────────────────────────────

export default function CreateAssignement() {
  const [titleInput, setTitleInput] = useState<string>("");
  const [xpInput, setXpInput] = useState<string>("");
  const [StatementInput, setStatementInput] = useState<string>("");
  const [taskHeader, setTaskHeader] = useState<string>("");
  const [taskBody, setTaskBody] = useState<string>("");
  const [successMsgInput, setSuccessMsgInput] = useState<string>("");
  const [failureMsgInput, setFailureMsgInput] = useState<string>("");
  const [commandes, setCommandes] = useState<commandeType[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState<CorrectAnswerType[]>([]);

  const { addTask, getTaskById, updateTask } = useTheoremContext();
  const navigate = useNavigate();
  const { theoremId, assignmentId, taskId } = useParams();
  const { theme } = useThemeContext();
  const dropZones = useMemo(
    () => extractDropZonesFromHTML(taskBody),
    [taskBody],
  );
  const [refresh, setRefresh] = useState(false);

  //load the existing data in the update case
  useEffect(() => {
    if (theoremId && assignmentId && taskId) {
      try {
        const taskDetails = getTaskById(theoremId, assignmentId, taskId);
        setTitleInput(taskDetails?.title || "");
        setXpInput(String(taskDetails?.xp) || "");
        setSuccessMsgInput(taskDetails?.successMessage || "");
        setFailureMsgInput(taskDetails?.failureMessage || "");
        setTaskBody(taskDetails?.sentences || "");
        setTaskHeader(taskDetails?.sentenceHeader || "");
        setStatementInput(taskDetails?.problemStatement || "");
        setCommandes(taskDetails?.commandes || []);
        setCorrectAnswers(taskDetails?.correctAnswers || []);
        setRefresh(true);
      } catch (error) {
        console.error("Error loading theorem data:", error);
      }
    }
  }, [taskId, assignmentId, getTaskById, theoremId]);

  useEffect(() => {
    if (refresh || !taskId) {
      setCorrectAnswers((prev) =>
        dropZones.map((zone) => {
          const zoneId = zone.dataset.zoneId!;
          const existing = prev.find((a) => a.blankId === zoneId);
          return (
            existing ?? {
              id: zoneId,
              blankId: zoneId,
              commandeId:
                prev.find((el) => el.blankId === zoneId)?.commandeId || "",
            }
          );
        }),
      );
    }
  }, [dropZones, refresh]);

  function addCommande(content: string) {
    setCommandes((prev) => [
      ...prev,
      { idCommande: String(Date.now()), labbelCommande: content },
    ]);
  }

  function updateCommande(cmd: commandeType) {
    setCommandes((prev) =>
      prev.map((el) => (el.idCommande === cmd.idCommande ? cmd : el)),
    );
  }

  function handleTask() {
    if (titleInput) {
      if (commandes.length < dropZones.length) {
        toast.error("Nombre de commandes insuffisant", {
          description:
            "Chaque zone de dépot doit pouvoir recevoir une commande. Veuiller ajouter des commandes supplémentaires",
        });
        return;
      }
      if (theoremId && assignmentId && taskId) {
        updateTask(theoremId, assignmentId, {
          id: taskId,
          title: titleInput,
          xp: Number(xpInput),
          failureMessage: failureMsgInput,
          successMessage: successMsgInput,
          duration: 5,
          status: "not started",
          sentenceHeader: taskHeader,
          commandes: commandes,
          problemStatement: StatementInput,
          sentences: taskBody,
          correctAnswers,
        });
        navigate(`/admin/assignments/${theoremId}/${assignmentId}`);
      } else if (theoremId && assignmentId) {
        addTask(assignmentId, {
          id: String(Date.now()),
          title: titleInput,
          xp: Number(xpInput),
          failureMessage: failureMsgInput,
          successMessage: successMsgInput,
          duration: 5,
          status: "not started",
          sentenceHeader: taskHeader,
          commandes: commandes,
          problemStatement: StatementInput,
          sentences: taskBody,
          correctAnswers,
        });
      }
      navigate(`/admin/assignments/${theoremId}/${assignmentId}`);
    } else {
      toast.error("Titre manquant", {
        description: "Veuillez saisir le titre du task",
      });
    }
  }
  return (
    <>
      <style>{VIEWER_CSS}</style>
      <div className="flex-1 sm:px-10 sm:py-5 max-sm:p-2 pr-0 bg-transparent!">
        <div>
          <h1 className="sm:text-3xl max-sm:text-xl font-medium mb-5">
            {taskId ? "Update " : "Create New "} Drag and Drop Task
          </h1>
        </div>

        <TaskBlock
          title={
            <>
              <FontAwesomeIcon
                icon={faFileCirclePlus}
                className="text-[#30969e]"
              />
              <span>Task Details</span>
            </>
          }
          theme={theme}
        >
          <div className="text-lg flex gap-2 h-fit">
            {/* ── left side ── */}
            <div className="flex-3 pr-5 pb-1">
              <div className="flex  gap-3">
                <Field className="mb-2 flex-4">
                  <FieldLabel
                    htmlFor="input-field-title"
                    className="text-lg font-medium"
                  >
                    Title
                  </FieldLabel>
                  <Input
                    id="input-field-title"
                    type="text"
                    placeholder="Task 5"
                    className="placeholder:text-base -my-1 py-5! pl-3! focus-visible:ring-0"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                  />
                </Field>
                <Field className="w-full mb-7 text-lg flex-1">
                  <FieldLabel className="text-lg font-medium">XP</FieldLabel>
                  <div className="flex font-medium text-gray-500 items-center gap-2">
                    <Input
                      id="input-field-xp"
                      type="number"
                      placeholder="35XP"
                      min={0}
                      className="placeholder:text-base -my-1 py-5! pl-3! focus-visible:ring-0"
                      value={xpInput}
                      onChange={(e) => setXpInput(e.target.value)}
                    />
                    <span>XP</span>
                  </div>
                </Field>
              </div>

              {/* Header Sentence */}
              <TaskBlock
                title={
                  <div className="flex justify-between items-center w-full">
                    <span>Header Sentence</span>
                    <TaskEditorPopup
                      initialContent={taskHeader}
                      onSave={setTaskHeader}
                    >
                      <FontAwesomeIcon
                        icon={faPenToSquare}
                        className="cursor-pointer! text-foreground text-lg bg-transparent!"
                      />
                    </TaskEditorPopup>
                  </div>
                }
                theme={theme}
              >
                <div className="min-h-30 flex flex-col justify-between">
                  <div className="text-base font-medium border-gray-500/20 border-2 py-1 px-3 rounded-lg">
                    {taskHeader ? (
                      <TaskViewer contentHtml={taskHeader} />
                    ) : (
                      <div className="text-center text-gray-500 mx-auto">
                        <FontAwesomeIcon
                          icon={faFaceSmileWink}
                          className="mr-1"
                        />
                        Empty
                      </div>
                    )}
                  </div>
                </div>
              </TaskBlock>

              <div className="my-5" />

              {/* Incomplete Sentence */}
              <TaskBlock
                title={
                  <div className="flex justify-between items-center w-full">
                    <span>Incomplete Sentence</span>
                    <TaskEditorPopup
                      showDropZones={true}
                      initialContent={taskBody}
                      onSave={setTaskBody}
                    >
                      <FontAwesomeIcon
                        icon={faPenToSquare}
                        className="cursor-pointer! text-foreground text-lg bg-transparent!"
                      />
                    </TaskEditorPopup>
                  </div>
                }
                theme={theme}
              >
                <div className="min-h-30 flex flex-col justify-between">
                  <div className="text-base font-medium border-gray-500/20 border-2 py-1 px-3 rounded-lg">
                    {taskBody ? (
                      <TaskViewer contentHtml={taskBody} />
                    ) : (
                      <div className="text-center text-gray-500 mx-auto">
                        <FontAwesomeIcon
                          icon={faFaceSmileWink}
                          className="mr-1"
                        />
                        Empty
                      </div>
                    )}
                  </div>
                </div>
              </TaskBlock>
            </div>

            <hr className="border min-h-228 h-full! border-gray-500/20" />

            {/* ── right side ── */}
            <div className="flex-2 pl-5">
              <Field className="mb-5">
                <FieldLabel
                  htmlFor="input-statement"
                  className="text-lg text-foreground font-medium"
                >
                  Statement
                </FieldLabel>
                <Tabs defaultValue="input">
                  <TabsList>
                    <TabsTrigger value="input" className="cursor-pointer">
                      Simple Input
                    </TabsTrigger>
                    <TabsTrigger value="editor" className="cursor-pointer">
                      Advanced Editor
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="input">
                    <Textarea
                      id="input-statement"
                      value={StatementInput}
                      onChange={(e) => setStatementInput(e.target.value)}
                      placeholder="Complete the mathematical expression by dragging the commands into the empty slots"
                      className="-my-1 py-2! pl-2! focus-visible:ring-0 placeholder:text-base border-gray-500/30 max-h-50"
                    />
                  </TabsContent>
                  <TabsContent value="editor">
                    <div>
                      <div className="w-full flex justify-end">
                        <TaskEditorPopup
                          initialContent={StatementInput}
                          onSave={setStatementInput}
                        >
                          <FontAwesomeIcon
                            icon={faPenToSquare}
                            className="cursor-pointer! text-foreground text-lg bg-transparent!"
                          />
                          <span className="text-foreground!">Open Editor</span>
                        </TaskEditorPopup>
                      </div>
                      <div className="border rounded-lg px-3 mt-2">
                        <TaskViewer contentHtml={StatementInput} />
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </Field>

              <TaskBlock
                title={
                  <>
                    <FontAwesomeIcon
                      icon={faEnvelopeOpen}
                      className="text-[#30969e]"
                    />
                    <span>Message in Submission</span>
                  </>
                }
                theme={theme}
              >
                <Field className="mb-5 mt-2">
                  <FieldLabel className="text-base text-foreground font-medium flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      className="text-green-700"
                    />
                    Success message
                  </FieldLabel>
                  <Textarea
                    placeholder="Example: O is the midpoint of both [AC] and [BD]..."
                    className="-my-1 py-2! pl-4! focus-visible:ring-0 placeholder:text-base border-gray-500/30"
                    value={successMsgInput}
                    onChange={(e) => setSuccessMsgInput(e.target.value)}
                  />
                </Field>
                <Field className="mb-5 mt-2">
                  <FieldLabel className="text-base text-foreground font-medium flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCircleXmark}
                      className="text-red-700"
                    />
                    Failure message
                  </FieldLabel>
                  <Textarea
                    placeholder="Example: Think about midpoint properties in a parallelogram."
                    className="-my-1 py-2! pl-4! focus-visible:ring-0 placeholder:text-base border-gray-500/30"
                    value={failureMsgInput}
                    onChange={(e) => setFailureMsgInput(e.target.value)}
                  />
                </Field>
              </TaskBlock>

              <div className="mt-5" />

              {/* Commandes */}
              <div className="mt-2">
                <h2 className="font-medium text-xl py-3 px-4 flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faRectangleList}
                    className="text-[#358059]"
                  />
                  Commandes
                </h2>

                {commandes.length === 0 && (
                  <TaskItem
                    hasShadow
                    btn={
                      <FontAwesomeIcon
                        icon={faPenToSquare}
                        className="text-lg cursor-pointer"
                      />
                    }
                  >
                    <span>
                      <span className="text-[#146f94]">C</span> is the midpoint
                      [<span className="text-[#146f94]">AB</span>] at{" "}
                      <span className="text-[#358059]">O</span>
                    </span>
                  </TaskItem>
                )}

                {commandes.map((cmd) => (
                  <TaskItem
                    key={cmd.idCommande}
                    btn={
                      <TaskEditorPopup
                        initialContent={
                          commandes.find(
                            (el) => el.idCommande === cmd.idCommande,
                          )?.labbelCommande ?? ""
                        }
                        onSave={(value) =>
                          updateCommande({
                            idCommande: cmd.idCommande,
                            labbelCommande: value,
                          })
                        }
                      >
                        <FontAwesomeIcon
                          icon={faPenToSquare}
                          className="text-lg cursor-pointer text-gray-500"
                        />
                      </TaskEditorPopup>
                    }
                  >
                    <div className="w-full">
                      <TaskViewer contentHtml={cmd.labbelCommande} />
                    </div>
                  </TaskItem>
                ))}

                <div className="flex justify-end -mt-3">
                  <TaskEditorPopup initialContent="" onSave={addCommande}>
                    <button
                      className={`${theme === "light" ? "bg-[#e2eafb]" : "bg-dark-4"}  text-gray-500/80 border-2 mt-5 border-gray-400/20 rounded-lg px-5 text-base cursor-pointer font-medium h-8 z-50 relative`}
                    >
                      <FontAwesomeIcon
                        icon={faPlus}
                        className="text-[#5383b5] text-sm mr-1"
                      />
                      Add Commande
                    </button>
                  </TaskEditorPopup>
                </div>
              </div>

              <div className="mt-7" />

              {/* Correct Answer */}
              <TaskBlock
                title={
                  <>
                    <FontAwesomeIcon
                      icon={faCheckDouble}
                      className="text-[#30969e]"
                    />
                    <span>Correct Answer</span>
                  </>
                }
                theme={theme}
              >
                <div className="flex items-center gap-4 my-2">
                  {dropZones.length === 0 ? (
                    <div className="text-gray-500 flex items-center justify-center gap-1 w-full">
                      Choose a drop zone first{" "}
                      <FontAwesomeIcon icon={faFaceGrinWink} />
                    </div>
                  ) : (
                    <div className="grid w-full gap-3">
                      {dropZones.map((el, index) => (
                        <div
                          key={el.dataset.zoneId}
                          className="w-full flex items-center gap-5"
                        >
                          <span className="text-lg font-medium whitespace-nowrap">
                            Drop Area {index + 1}
                          </span>
                          <div className="flex-1">
                            <Select
                              value={
                                correctAnswers.find(
                                  (a) => a.blankId === el.dataset.zoneId,
                                )?.commandeId ?? ""
                              }
                              onValueChange={(commandeId) => {
                                setCorrectAnswers((prev) =>
                                  prev.map((a) =>
                                    a.blankId === el.dataset.zoneId
                                      ? { ...a, commandeId }
                                      : a,
                                  ),
                                );
                              }}
                            >
                              <SelectTrigger className="text-base w-full">
                                <SelectValue placeholder="Choose a commande" />
                              </SelectTrigger>
                              <SelectContent>
                                {commandes.map((cmd) => (
                                  <SelectItem
                                    key={cmd.idCommande}
                                    value={cmd.idCommande}
                                    className="text-base"
                                  >
                                    <TaskViewer
                                      contentHtml={cmd.labbelCommande}
                                    />
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TaskBlock>

              {/* Actions */}
              <div className="flex items-center gap-3 text-lg mt-8">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button className="cursor-pointer bg-[#248352] text-white flex-3 py-1.5 rounded-xl flex items-center gap-4 justify-center font-medium">
                      <FontAwesomeIcon icon={faCheck} />
                      <span>{taskId ? "Update " : "Create "} Task</span>
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        {taskId ? "Update " : "Create "} this Task?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will save the task and make it available to
                        students. You can edit or update it later if needed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleTask}>
                        {taskId ? "Update " : "Create "}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button
                      className={`${theme === "light" ? "bg-[#e2eafb]" : "bg-dark-4"}cursor-pointer flex-2 border-gray-500/20 border-2 py-1.5 rounded-xl flex items-center gap-4 justify-center font-medium`}
                    >
                      <span>Cancel</span>
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Cancel assignment creation?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        All unsaved changes will be lost. Are you sure you want
                        to discard this assignment?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep Editing</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          navigate(
                            `/admin/assignments/${theoremId}/${assignmentId}`,
                          )
                        }
                      >
                        Discard
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
        </TaskBlock>
      </div>
    </>
  );
}
