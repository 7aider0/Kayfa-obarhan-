import {
  type AssignmentType,
  type commandeType,
  type HighlightType,
  type StatusTheoremType,
  type TaskType,
  type TheoremType,
} from "@/features/user/types";
import type { IContext_Theorems_State } from "@/shared/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useUserContext } from "./AuthContext";
import { toast } from "sonner";

const INITIAL_THEOREM: TheoremType = {
  id: "",
  category: "Algèbre",
  title: "",
  description: "",
  content: "",
  classes: [],
  charCount: 0,
  createdAt: "",
  wordCount: 0,
  status: "Published",
  image: { id: "", name: "", url: "" },
  icon: "",
  cardColor: "",
  assignments: [],
  highlights: [],
};

const INITIAL_THEOREM_STATE: IContext_Theorems_State = {
  theoremsData: [INITIAL_THEOREM],
  isLoading: false,
  addTheorem: () => {},
  deleteTheorem: () => {},
  getTheoremById: () => INITIAL_THEOREM,
  updateTheorem: () => {},
  updateStatus: () => {},
  addAssignment: () => {},
  updateAssignment: () => {},
  deleteAssignment: () => {},
  addTask: () => {},
  updateTask: () => {},
  deleteTask: () => {},
  getAssignmentById: () => null,
  getTaskById: () => null,
  markTaskAsCompleted: () => {},
};

const TheoremContext = createContext<IContext_Theorems_State>(
  INITIAL_THEOREM_STATE,
);

async function getTheorems(token: string) {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_STRAPI_URL}/api/theorems?populate[image][populate]=*&populate[highlights][populate]=*&populate[school_classes][populate]=*&populate[tags][populate]=*&populate[assignments][populate][tasks][populate][commandes][populate]=*&populate[assignments][populate][tasks][populate][correct_answers][populate]=*`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await res.json();

    if (!res.ok) {
      toast.error("Fetching theorems error", {
        description: data.error.message,
      });
      return null;
    }

    return data.data.sort(
      (a, b) => b.assignments.length - a.assignments.length,
    );
  } catch (error) {
    console.error(error);
  }
}
export async function getSchoolClasses(token: string) {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_STRAPI_URL}/api/school-classes`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await res.json();

    if (!res.ok) {
      toast.error("get School Classes Error", {
        description: data.error.message,
      });
      return null;
    }
    return data.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error);
      return null;
    }
  }
}
function getChangedFields<T extends object>(
  original: T,
  updated: Partial<T>,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(updated).filter(([key, value]) => {
      const originalValue = original[key as keyof T];
      return JSON.stringify(originalValue) !== JSON.stringify(value);
    }),
  ) as Partial<T>;
}

export default function TheoremContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theoremsData, setTheoremsData] = useState<TheoremType[]>([]);
  const { user, token, setRefresh } = useUserContext();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [refreshTheorems, setRefreshTheorems] = useState(false);
  useEffect(() => {
    try {
      setIsLoading(true);
      async function fetchData() {
        if (token) {
          const theorems = await getTheorems(token);

          if (theorems) {
            setTheoremsData(
              theorems.map((theorem) => ({
                id: theorem.documentId,
                title: theorem.title,
                description: theorem.description,
                status: theorem.publishState,
                category: theorem.category,
                image: {
                  id: theorem.image?.id,
                  name: theorem.image?.name,
                  url: theorem.image?.url,
                },
                explanationVideoURL: theorem.explanationVideoURL,
                icon: theorem.icon,
                content: theorem.content,
                conclusion: theorem.conclusion,
                tags: theorem.tags?.map((el) => ({
                  id: el.documentId,
                  label: el.label,
                })),
                highlights: theorem.highlights?.map((el) => ({
                  id: el.documentId,
                  type: el.type,
                  value: el.value,
                })),
                cardColor: theorem.cardColor,
                classes: theorem.school_classes?.map((el) => ({
                  id: el.documentId,
                  label: el.label,
                })),
                wordCount: theorem.wordCount,
                charCount: theorem.charCount,
                createdAt: theorem.createdAt,
                assignments: theorem.assignments?.map((el) => ({
                  id: el.documentId,
                  title: el.title,
                  description: el.description,
                  difficulty: el.difficulty,
                  estimatedTime: el.estimatedTime,
                  type: el.type,
                  dueInDays: el.dueInDays,
                  lastOpened: "",
                  tasks: el.tasks?.map((task) => ({
                    id: task.documentId,
                    title: task.title,
                    duration: task.duration,
                    xp: task.XP,
                    sentenceHeader: task.sentenceHeader,
                    problemStatement: task.problemStatement,
                    successMessage: task.successMessage,
                    failureMessage: task.failureMessage,
                    sentences: task.sentences,
                    commandes: task.commandes?.map((cmd) => ({
                      idCommande: cmd.documentId,
                      labbelCommande: cmd.label,
                    })),
                    correctAnswers: task.correct_answers?.map((answer) => ({
                      id: answer.documentId,
                      blankId: answer.zoneId,
                      commandeId: answer.commande?.documentId,
                    })),
                  })),
                })),
              })),
            );
          }
        }
      }

      fetchData();
    } finally {
      setIsLoading(false);
    }
  }, [token, refreshTheorems]);
  async function addHighlight(highlight: HighlightType) {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/highlights`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              type: highlight.type,
              value: highlight.value,
            },
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error("Adding Highlight Error", {
          description: data.error.message,
        });
        return null;
      }
      return data.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Highlight Error", {
          description: "Network or server error",
        });
        return null;
      }
    }
  }
  async function deleteHighlight(highlightId: string) {
    try {
      await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/highlights/${highlightId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return true;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Deleting Highlight Error", {
          description: "Network or server error",
        });
        return false;
      }
    }
  }
  async function addTag(tag: string) {
    try {
      const res = await fetch(`${import.meta.env.VITE_STRAPI_URL}/api/tags`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          data: {
            label: tag,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Adding Tag Error", {
          description: data.error.message || "Something went wrong",
        });
        return null;
      }
      return data.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Tag Error", {
          description: "Network or server error",
        });
        return null;
      }
    }
  }
  async function deleteTag(tagId: string) {
    try {
      await fetch(`${import.meta.env.VITE_STRAPI_URL}/api/tags/${tagId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return true;
    } catch (error) {
      console.error(error);
      toast.error("Deleting Tags Error", {
        description: "Network or server error",
      });
      return false;
    }
  }
  async function addImage(imageFile: File) {
    try {
      const formatData = new FormData();
      formatData.append("files", imageFile);
      const res = await fetch(`${import.meta.env.VITE_STRAPI_URL}/api/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formatData,
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error("Adding Image Error", {
          description: data.error.message,
        });
        return null;
      }
      return data[0];
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        return null;
      }
    }
  }
  async function deleteImage(imageId: string) {
    try {
      await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/upload/files/${imageId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return true;
    } catch (error) {
      console.error(error);

      toast.error("Deleting Image Error", {
        description: "Network or server error",
      });

      return false;
    }
  }

  async function addCommande(cmd: commandeType) {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/commandes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              label: cmd.labbelCommande,
            },
          }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Adding Commande Error", {
          description: data.error.message || "Something went wrong",
        });
        return null;
      }
      return { ...data.data, tempId: cmd.idCommande };
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Commande Error", {
          description: "Network or server error",
        });
        return null;
      }
    }
  }
  async function deleteCommande(cmdId: string) {
    try {
      await fetch(`${import.meta.env.VITE_STRAPI_URL}/api/commandes/${cmdId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Commande Error", {
          description: "Network or server error",
        });
      }
    }
  }
  async function addAnswer(blankId: string, commandeId: string) {
    try {
      console.log(blankId, commandeId);
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/correct-answers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              zoneId: blankId,
              commande: {
                connect: commandeId,
              },
            },
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error("Adding Answer Error", {
          description: data.error.message || "Something went wrong",
        });
        return null;
      }
      return data.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Answer Error", {
          description: "Network or server error",
        });
        return null;
      }
    }
  }
  async function deleteAnswer(answerId: string) {
    try {
      await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/correct-answers/${answerId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("Adding Answer Error", {
          description: "Network or server error",
        });
      }
    }
  }
  // main functions
  async function addTheorem(newTheorem: TheoremType, imageFile: File | null) {
    try {
      console.log(newTheorem);
      setIsLoading(true);

      const imageId = imageFile ? (await addImage(imageFile)).id : null;

      const tagsId = newTheorem.tags
        ? await Promise.all(
            newTheorem.tags.map(
              async (tag) => (await addTag(tag.label)).documentId,
            ),
          )
        : null;
      const highlightsId = newTheorem.highlights
        ? await Promise.all(
            newTheorem.highlights.map(
              async (highlight) => (await addHighlight(highlight)).documentId,
            ),
          )
        : null;

      const classesId = newTheorem.classes.map((el) => el.id);
      console.log(classesId);
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/theorems`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              title: newTheorem.title,
              description: newTheorem.description,
              category: newTheorem.category,
              conclusion: newTheorem.conclusion,
              cardColor: newTheorem.cardColor,
              icon: newTheorem.icon,
              wordCount: newTheorem.wordCount,
              charCount: newTheorem.charCount,
              content: newTheorem.content,
              image: imageId,
              explanationVideoURL: newTheorem.explanationVideoURL,
              tags: {
                connect: tagsId || [],
              },
              highlights: {
                connect: highlightsId || [],
              },
              school_classes: {
                connect: classesId || [],
              },
            },
          }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Theorem creation failed", {
          description: data.error.message,
        });
        return;
      }
      toast.success("Theorem created successfully", {
        description: "Your theorem has been added to the collection.",
      });
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error) {
        toast.error("Theorem creation failed", {
          description: error.message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function updateTheorem(
    theorem: Partial<TheoremType> & { id: string },
    imageFile: File | null,
  ) {
    try {
      setIsLoading(true);
      console.log(theorem);
      const original = theoremsData.find((t) => t.id === theorem.id);
      if (!original) {
        toast.error("Theorem not found");
        return;
      }

      // ── Image ──────────────────────────────────────────────
      let newImageId = null;
      console.log(original.image);
      console.log(imageFile);

      if (imageFile && original.image) {
        await deleteImage(original.image.id);
        newImageId = (await addImage(imageFile)).id;
        console.log(newImageId);
      }

      // ── Tags ──────────────────────────────────────────────
      let tagsConnect: { documentId: string }[] = [];
      let tagsDisconnect: { documentId: string }[] = [];

      if (theorem.tags) {
        const originalTags = original.tags ?? [];
        const updatedTags = theorem.tags;

        const newTags = updatedTags.filter(
          (tag) => !originalTags.some((t) => t.id === tag.id),
        );
        const deletedTags = originalTags.filter(
          (tag) => !updatedTags.some((t) => t.id === tag.id),
        );

        const addedTagResults = await Promise.all(
          newTags.map((tag) => addTag(tag.label)),
        );

        tagsConnect = addedTagResults.map((result) => ({
          documentId: result.documentId,
        }));
        tagsDisconnect = deletedTags.map((tag) => ({
          documentId: tag.id,
        }));
      }

      // ── Highlights ────────────────────────────────────────
      let highlightsConnect: { documentId: string }[] = [];
      let highlightsDisconnect: { documentId: string }[] = [];

      if (theorem.highlights) {
        const originalHighlights = original.highlights ?? [];
        const updatedHighlights = theorem.highlights;

        const newHighlights = updatedHighlights.filter(
          (h) => !originalHighlights.some((oh) => oh.id === h.id),
        );
        const deletedHighlights = originalHighlights.filter(
          (oh) => !updatedHighlights.some((h) => h.id === oh.id),
        );

        const addedHighlightResults = await Promise.all(
          newHighlights.map((h) => addHighlight(h)),
        );

        highlightsConnect = addedHighlightResults.map((result) => ({
          documentId: result.documentId,
        }));
        highlightsDisconnect = deletedHighlights.map((h) => ({
          documentId: h.id,
        }));
      }

      // ── Main theorem fields (only changed ones) ────────────
      const fieldsToCheck: (keyof TheoremType)[] = [
        "title",
        "description",
        "category",
        "conclusion",
        "cardColor",
        "icon",
        "wordCount",
        "charCount",
        "content",
        "explanationVideoURL",
      ];

      const changedData = getChangedFields(
        original,
        Object.fromEntries(
          fieldsToCheck.map((k) => [k, theorem[k]]),
        ) as Partial<TheoremType>,
      );

      const classesChanged =
        JSON.stringify(original.classes?.map((c) => c.id).sort()) !==
        JSON.stringify(theorem.classes?.map((c) => c.id).sort());

      const imageChanged = newImageId !== null;
      const tagsChanged = tagsConnect.length > 0 || tagsDisconnect.length > 0;
      const highlightsChanged =
        highlightsConnect.length > 0 || highlightsDisconnect.length > 0;

      // Skip the PUT entirely if nothing changed
      if (
        Object.keys(changedData).length === 0 &&
        !classesChanged &&
        !imageChanged &&
        !tagsChanged &&
        !highlightsChanged
      ) {
        toast.info("No changes detected");
        return;
      }

      const body: Record<string, unknown> = { ...changedData };

      if (imageChanged) body.image = newImageId;

      if (classesChanged)
        body.school_classes = { set: theorem.classes?.map((c) => c.id) || [] };

      if (tagsChanged)
        body.tags = {
          ...(tagsConnect.length > 0 && { connect: tagsConnect }),
          ...(tagsDisconnect.length > 0 && { disconnect: tagsDisconnect }),
        };

      if (highlightsChanged)
        body.highlights = {
          ...(highlightsConnect.length > 0 && { connect: highlightsConnect }),
          ...(highlightsDisconnect.length > 0 && {
            disconnect: highlightsDisconnect,
          }),
        };

      // ── PUT request ───────────────────────────────────────
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/theorems/${theorem.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ data: body }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Theorem update failed", {
          description: data.error.message,
        });
        return;
      }

      toast.success("Theorem updated successfully", {
        description: "Your theorem has been updated successfully",
      });
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error)
        toast.error("Theorem update failed", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteTheorem(theoremId: string) {
    try {
      setIsLoading(true);

      const selectedTheorem = theoremsData.find((el) => el.id === theoremId);

      if (!selectedTheorem) {
        throw new Error("Theorem not found");
      }

      // Delete highlights
      const deletingHighlights = await Promise.all(
        selectedTheorem.highlights?.map((el) => deleteHighlight(el.id)) || [],
      );

      if (deletingHighlights.includes(false)) {
        throw new Error("Deleting highlights error");
      }

      // Delete tags
      const deletingTags = await Promise.all(
        selectedTheorem.tags?.map((el) => deleteTag(el.id)) || [],
      );

      if (deletingTags.includes(false)) {
        throw new Error("Deleting tags error");
      }

      // Delete image
      const deletingImage = selectedTheorem.image?.id
        ? await deleteImage(selectedTheorem.image.id)
        : true;

      if (!deletingImage) {
        throw new Error("Deleting image error");
      }

      // Delete highlights
      await Promise.all(
        selectedTheorem.assignments?.map((el) => deleteAssignment(el)) || [],
      );

      // Delete theorem
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/theorems/${theoremId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error("Deleting theorem error");
      }

      toast.success("Theorem deleted successfully");
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      console.error("Deleting theorem error:", error);

      toast.error("Deleting theorem error", {
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function getTheoremById(theoremId: string): TheoremType | null {
    return theoremsData.find((el) => el.id === theoremId) ?? null;
  }

  async function updateStatus(theoremId: string, newStats: StatusTheoremType) {
    console.log("yeeaahhh ", newStats);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/theorems/${theoremId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              publishState: newStats,
            },
          }),
        },
      );
      const data = await res.json();

      if (!res.ok) {
        toast.error("Updating status Error", {
          description: data.error.message || "Something went wrong",
        });
        return null;
      }

      setTheoremsData((prev) =>
        prev.map((el) =>
          el.id === theoremId ? { ...el, status: newStats } : el,
        ),
      );
      toast.success("Theorem status updated successfully", {
        description: "Your status has been updated successfully",
      });
    } catch (error) {
      console.error(error);
      toast.error("Updating status Error", {
        description: "Network or server error",
      });
    }
  }

  async function addAssignment(theoremId: string, assignment: AssignmentType) {
    try {
      setIsLoading(true);

      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/assignments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              title: assignment.title,
              description: assignment.description,
              ...(assignment.type && {
                type: assignment.type,
              }),
              estimatedTime: assignment.estimatedTime,
              dueInDays: assignment.dueInDays,
              difficulty: assignment.difficulty,
            },
          }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Assignment creation failed", {
          description: data.error.message,
        });
        return;
      }

      await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/theorems/${theoremId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              assignments: {
                connect: [data.data.documentId],
              },
            },
          }),
        },
      );

      toast.success("Assignment created successfully", {
        description: "Your Assignment has been added to the collection.",
      });
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error) {
        toast.error("Assignment creation failed", {
          description: error.message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  }
  async function updateAssignment(
    theoremId: string,
    assignment: Partial<AssignmentType>,
  ) {
    try {
      setIsLoading(true);

      const original = theoremsData
        .find((t) => t.id === theoremId)
        ?.assignments?.find((el) => el.id === assignment.id);
      if (!original) {
        toast.error("Assignment not found");
        return;
      }

      // ── Main theorem fields (only changed ones) ────────────
      const fieldsToCheck: (keyof AssignmentType)[] = [
        "title",
        "description",
        "difficulty",
        "dueInDays",
        "estimatedTime",
        "lastOpened",
        "type",
      ];

      const changedData = getChangedFields(
        original,
        Object.fromEntries(
          fieldsToCheck.map((k) => [k, assignment[k]]),
        ) as Partial<AssignmentType>,
      );

      // Skip the PUT entirely if nothing changed
      if (Object.keys(changedData).length === 0) {
        toast.info("No changes detected");
        return;
      }

      const body: Record<string, unknown> = { ...changedData };

      // ── PUT request ───────────────────────────────────────
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/assignments/${assignment.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ data: body }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Assignment update failed", {
          description: data.error.message,
        });
        return;
      }

      toast.success("Assignment updated successfully", {
        description: "Your theorem has been updated successfully",
      });
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error)
        toast.error("Assignment update failed", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  }
  async function deleteAssignment(assignment: AssignmentType) {
    try {
      setIsLoading(true);
      await Promise.all(
        assignment.tasks?.map(async (el) => await deleteTask(el)) || [],
      );
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/assignments/${assignment.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error("Deleting assignment error");
      }

      toast.success("Assignment deleted successfully");
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      console.error("Deleting assignment error:", error);

      toast.error("Deleting assignment error", {
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function getAssignmentById(
    TheoremId: string,
    assignmentId: string,
  ): AssignmentType | null {
    const selectedTheorem = theoremsData.find((el) => el.id === TheoremId);
    return (
      selectedTheorem?.assignments?.find((el) => el.id === assignmentId) || null
    );
  }

  async function addTask(assignmentId: string, newTask: TaskType) {
    try {
      setIsLoading(true);

      // Create commandes
      const commandesData = newTask.commandes
        ? await Promise.all(newTask.commandes.map(addCommande))
        : [];

      const commandesId = commandesData
        .map((cmd) => cmd.documentId)
        .filter(Boolean);

      // Create correct answers
      const correctAnswersData = newTask.correctAnswers
        ? await Promise.all(
            newTask.correctAnswers.map(async (answer) => {
              const cmdId = commandesData.find(
                (cmd) => cmd.tempId === answer.commandeId,
              )?.documentId;

              return await addAnswer(answer.blankId, cmdId);
            }),
          )
        : [];

      const correctAnswersId = correctAnswersData
        .map((answer) => answer.documentId)
        .filter(Boolean);

      // Create task
      const res = await fetch(`${import.meta.env.VITE_STRAPI_URL}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          data: {
            title: newTask.title,
            duration: newTask.duration,
            XP: newTask.xp,
            sentenceHeader: newTask.sentenceHeader,
            problemStatement: newTask.problemStatement,
            successMessage: newTask.successMessage,
            failureMessage: newTask.failureMessage,
            sentences: newTask.sentences,

            commandes: {
              connect: commandesId,
            },

            correct_answers: {
              connect: correctAnswersId,
            },
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Task creation failed", {
          description: data.error?.message || "Unknown error",
        });
        return;
      }

      // Attach task to assignment
      const assignmentRes = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/assignments/${assignmentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: {
              tasks: {
                connect: [data.data.documentId],
              },
            },
          }),
        },
      );

      const assignmentData = await assignmentRes.json();

      if (!assignmentRes.ok) {
        toast.error("Assignment update failed", {
          description: assignmentData.error?.message || "Unknown error",
        });
        return;
      }

      toast.success("Task created successfully", {
        description: "Your task has been added to the collection.",
      });

      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error) {
        toast.error("Task creation failed", {
          description: error.message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  function getTaskById(
    theoremId: string,
    assignmentId: string,
    taskId: string,
  ) {
    return (
      theoremsData
        ?.find((el) => el.id === theoremId)
        ?.assignments?.find((el) => el.id === assignmentId)
        ?.tasks.find((el) => el.id === taskId) || null
    );
  }

  async function updateTask(
    theoremId: string,
    assignmentId: string,
    task: TaskType,
  ) {
    try {
      setIsLoading(true);

      const original = getTaskById(theoremId, assignmentId, task.id);
      if (!original) {
        toast.error("Task not found");
        return;
      }

      // ── Commandes ──────────────────────────────────────────────
      let commandesConnect: { documentId: string }[] = [];

      if (task.commandes.length || original.commandes?.length) {
        const originalCommandes = original.commandes ?? [];
        const updatedCommandes = task.commandes;

        const newCommandes = updatedCommandes.filter(
          (cmd) =>
            !originalCommandes.some((c) => c.idCommande === cmd.idCommande),
        );
        const deletedCommandes = originalCommandes.filter(
          (cmd) =>
            !updatedCommandes.some((c) => c.idCommande === cmd.idCommande),
        );

        const addedCommandesResults = await Promise.all(
          newCommandes.map((cmd) => addCommande(cmd)),
        );

        await Promise.all(
          deletedCommandes.map((cmd) => deleteCommande(cmd.idCommande)),
        );

        commandesConnect = addedCommandesResults.map((result) => ({
          documentId: result.documentId,
        }));
      }

      // ── Answers ────────────────────────────────────────
      let answerConnect: { documentId: string }[] = [];

      if (task.correctAnswers.length || original.correctAnswers?.length) {
        const originalAnswers = original.correctAnswers ?? [];
        const updatedAnswers = task.correctAnswers;

        const newAnswers = updatedAnswers.filter(
          (answer) => !originalAnswers.some((a) => a.id === answer.id),
        );
        const deletedAnswers = originalAnswers.filter(
          (answer) => !updatedAnswers.some((a) => a.id === answer.id),
        );
        const addedAnswersResults = await Promise.all(
          newAnswers.map((answer) =>
            addAnswer(answer.blankId, answer.commandeId),
          ),
        );

        await Promise.all(
          deletedAnswers.map((answer) => deleteAnswer(answer.id)),
        );

        answerConnect = addedAnswersResults.map((result) => ({
          documentId: result.documentId,
        }));
      }
      // ── Main theorem fields (only changed ones) ────────────
      const fieldsToCheck: (keyof TaskType)[] = [
        "title",
        "duration",
        "xp",
        "sentenceHeader",
        "problemStatement",
        "successMessage",
        "failureMessage",
        "sentenceHeader",
        "problemStatement",
        "sentences",
      ];

      const changedData = getChangedFields(
        original,
        Object.fromEntries(
          fieldsToCheck.map((k) => [k, task[k]]),
        ) as Partial<TaskType>,
      );

      const commandesChanged =
        JSON.stringify(original.commandes?.map((c) => c.idCommande).sort()) !==
        JSON.stringify(task.commandes?.map((c) => c.idCommande).sort());

      const answersChanged = answerConnect.length > 0;

      // Skip the PUT entirely if nothing changed
      if (
        Object.keys(changedData).length === 0 &&
        !commandesChanged &&
        !answersChanged
      ) {
        toast.info("No changes detected");
        return;
      }

      const body: Record<string, unknown> = { ...changedData };
      if ("xp" in body) {
        body.XP = body.xp;
        delete body.xp;
      }

      if (commandesChanged)
        body.commandes = {
          ...(commandesConnect.length > 0 && { connect: commandesConnect }),
        };

      if (answersChanged)
        body.correct_answers = {
          ...(answerConnect.length > 0 && { connect: answerConnect }),
        };
      // ── PUT request ───────────────────────────────────────
      console.log("The body : ");
      console.log(body);
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/tasks/${task.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ data: body }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error("Task update failed", {
          description: data.error.message,
        });
        return;
      }

      toast.success("Task updated successfully", {
        description: "Your task has been updated successfully",
      });
      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      if (error instanceof Error)
        toast.error("Task update failed", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteTask(task: TaskType) {
    try {
      setIsLoading(true);

      // Delete correct answers
      await Promise.all(
        task.correctAnswers?.map((answer) => deleteAnswer(answer.id)) || [],
      );

      // Delete commandes
      await Promise.all(
        task.commandes?.map((cmd) => deleteCommande(cmd.idCommande)) || [],
      );

      // Delete task
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/tasks/${task.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        const data = await res.json();

        toast.error("Deleting task error", {
          description: data.error?.message || "Something went wrong",
        });

        return;
      }

      toast.success("Task deleted successfully");

      setRefreshTheorems((prev) => !prev);
    } catch (error) {
      console.error("Deleting task error:", error);

      toast.error("Deleting task error", {
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function markTaskAsCompleted(taskId: string, xp: number) {
    const hasCompletedTask = user?.userTaskProgresses.find(
      (el) => el.taskId === taskId,
    );
    if (hasCompletedTask) {
      toast.info("Task already completed", {
        description:
          "You have already completed this task and won't receive XP again.",
      });
    } else {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_STRAPI_URL}/api/user-task-progresses`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              data: {
                xpEarned: xp,
                task: {
                  connect: [taskId],
                },
                user: {
                  connect: [user?.documentId],
                },
              },
            }),
          },
        );
        const data = await res.json();

        if (!res.ok) {
          toast.error("Marking Task completed Error", {
            description: data.error.message || "Something went wrong",
          });
          return null;
        }
        setRefresh((prev) => !prev);
        return data.data;
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error(error);
          toast.error("Marking Task completed Error", {
            description: "Network or server error",
          });
          return null;
        }
      }
    }
  }

  const theoremState: IContext_Theorems_State = {
    theoremsData,
    isLoading,
    addTheorem,
    deleteTheorem,
    getTheoremById,
    updateTheorem,
    updateStatus,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    addTask,
    updateTask,
    deleteTask,
    getAssignmentById,
    getTaskById,
    markTaskAsCompleted,
  };
  return (
    <TheoremContext.Provider value={theoremState}>
      {children}
    </TheoremContext.Provider>
  );
}

export const useTheoremContext = () => useContext(TheoremContext);
