import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DifficultyAssignmen } from "@/shared/constants";
import { faFileCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

import { faBookmark, faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { useTheoremContext } from "@/app/context/TheoremContext";
import type { DifficultyAssignmentType } from "@/features/user/types";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

type PropsType = {
  children: React.ReactNode;
  theoremId: string;
  theoremTitle?: string;
  assignmentId?: string;
  assignmentTitle?: string;
  assignmentDescription?: string;
  assignmentDifficulty?: DifficultyAssignmentType;
};
export default function CreateAssignmentPopup({
  children,
  theoremId,
  assignmentId,
  theoremTitle,
  assignmentTitle,
  assignmentDescription,
  assignmentDifficulty,
}: PropsType) {
  const [assignmentTitleInput, setAssignmentTitleInput] = useState(
    assignmentTitle ?? "",
  );
  const [descriptionInput, setDescriptionInput] = useState(
    assignmentDescription ?? "",
  );
  const [selectedDifficulty, setSselectedDifficulty] =
    useState<DifficultyAssignmentType>(
      assignmentDifficulty ?? DifficultyAssignmen[0],
    );

  const { addAssignment, updateAssignment } = useTheoremContext();

  const difficultyColors: Record<
    DifficultyAssignmentType,
    { textColor: string; bgColor: string; borderColor: string }
  > = {
    Easy: { textColor: "#0f6e56", bgColor: "#e1f5ee", borderColor: "#1d9e75" },
    Medium: {
      textColor: "#854f0b",
      bgColor: "#faeeda",
      borderColor: "#ba7517",
    },
    Hard: { textColor: "#791f1f", bgColor: "#fcebeb", borderColor: "#a32d2d" },
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (assignmentTitleInput) {
      if (assignmentId) {
        updateAssignment(theoremId, {
          id: assignmentId,
          title: assignmentTitleInput,
          description: descriptionInput,
          difficulty: selectedDifficulty,
        });
      } else {
        addAssignment(theoremId, {
          id: String(Date.now()),
          title: assignmentTitleInput,
          description: descriptionInput,
          difficulty: selectedDifficulty,
          estimatedTime: 5,
          tasks: [],
          type: "",
          dueInDays: 5,
          lastOpened: String(new Date()),
        });
      }
    } else {
      toast.error("Titre manquant", {
        description: "Veuillez saisir le titre de l'assignment",
      });
    }
  }
  const { t } = useTranslation();
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        className="sm:max-w-xl p-0! gap-0"
        onClick={(e) => e.stopPropagation()} // 👈 prevents backdrop clicks leaking through
      >
        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b-[0.5px]! px-4.5 py-5.5 mb-0! border-gray-500/30">
            <DialogTitle className="mt-3 ml-2 flex items-center gap-2">
              <FontAwesomeIcon
                icon={assignmentId ? faPenToSquare : faFileCirclePlus}
              />
              {assignmentId ? "Update Assignment card" : t("newAssignmentCard")}
            </DialogTitle>
            <DialogDescription>{t("assignmentHint")}</DialogDescription>
          </DialogHeader>

          <div className="flex">
            <FieldGroup className="flex-1 px-4.5 py-5.5 border-r-[0.5px] border-gray-500/30">
              <div className="flex items-center gap-3">
                <Field className="flex-1">
                  <Label htmlFor="title">{t("theoremTitle")}</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder={t("exampleTitle")}
                    className="border-[0.5px] border-gray-500/50"
                    value={theoremTitle}
                    disabled
                  />
                </Field>
                <Field className="flex gap-2 flex-1">
                  <Label>{t("difficulty")}</Label>
                  <div className="flex gap-2">
                    {DifficultyAssignmen.map((el) => (
                      <span
                        key={el}
                        className="border-[0.5px] text-base text-center rounded-lg py-2 flex-1 font-medium border-gray-500/50 cursor-pointer"
                        onClick={() => setSselectedDifficulty(el)}
                        style={
                          selectedDifficulty === el
                            ? {
                                backgroundColor: difficultyColors[el].bgColor,
                                color: difficultyColors[el].textColor,
                                borderColor: difficultyColors[el].borderColor,
                              }
                            : {}
                        }
                      >
                        {el}
                      </span>
                    ))}
                  </div>
                </Field>
              </div>

              <Field className="flex-1">
                <Label htmlFor="assignmentTitle">Assignment title</Label>
                <Input
                  id="assignmentTitle"
                  name="assignmentTitle"
                  placeholder="Ex : Pythagorean theorem"
                  className="border-[0.5px] border-gray-500/50"
                  value={assignmentTitleInput}
                  onChange={(e) => setAssignmentTitleInput(e.target.value)}
                />
              </Field>

              <Field>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder={t("briefDescription")}
                  className="border-[0.5px] border-gray-500/50"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                />
              </Field>
            </FieldGroup>
          </div>

          <DialogFooter className="box-border! m-0 p-5">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="border-[0.5px] border-gray-500/50 text-base px-5 hover:bg-[#f8e8e8] cursor-pointer"
              >
                {t("cancel")}
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button
                type="submit"
                variant="outline"
                className="border-[0.5px] border-gray-500/50 text-base px-5 hover:bg-[#f5f4ed] cursor-pointer"
              >
                {t("saveAssignment")} <FontAwesomeIcon icon={faBookmark} />
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
