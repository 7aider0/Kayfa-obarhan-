import { Badge } from "@/components/ui/badge";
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
import { categoryTheorem, getCardBackground } from "@/shared/constants";
import {
  faCaretRight,
  faFileCirclePlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import TheoremsCardModel from "./TheoremsCardModel";
import { faBookmark, faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { useNavigate } from "react-router-dom";
import {
  getSchoolClasses,
  useTheoremContext,
} from "@/app/context/TheoremContext";
import type { CategoryTheorem, ClassesType } from "@/features/user/types";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useUserContext } from "@/app/context/AuthContext";

type PropsType = {
  children: React.ReactNode;
  id?: string;
  title?: string;
  description?: string;
  category?: string;
  image?: { id: string; name: string; url: string } | null;
  cardColor?: string;
  classes?: {
    id: string;
    label: ClassesType;
  }[];
};
export default function CreateTheoremPopup({
  children,
  id: theoremId,
  title: theoremTitle,
  description: theoremDescription,
  category: theoremCategory,
  image: theoremImage,
  cardColor: theoremColor,
  classes: theoremClasses,
}: PropsType) {
  const { theme } = useThemeContext();
  const { token } = useUserContext();
  const { updateTheorem, addTheorem } = useTheoremContext();
  const cardColors = getCardBackground(theme);
  const cardColorsLight = getCardBackground("light");
  const [titleInput, setTitleInput] = useState(theoremTitle ?? "");
  const [descriptionInput, setDescriptionInput] = useState(
    theoremDescription ?? "",
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    theoremCategory ?? categoryTheorem[0],
  );
  const [selectedBgColor, setSelectedBgColor] = useState<string>(
    theoremColor ?? cardColorsLight[0],
  );
  const [selectedClasses, setSelectedClasses] = useState<
    {
      id: string;
      label: ClassesType;
    }[]
  >(theoremClasses ?? []);
  const anchor = useComboboxAnchor();
  const navigate = useNavigate();
  const [classesList, setClassesList] = useState([
    { documentId: "", label: "" },
  ]);
  useEffect(() => {
    async function fetchClasses() {
      if (!token) return;

      const classes = await getSchoolClasses(token);
      setClassesList(classes);
    }

    fetchClasses();
  }, [token]);

  const data = {
    id: theoremId ?? null,
    title: titleInput,
    description: descriptionInput,
    category: selectedCategory,
    cardColor: encodeURIComponent(selectedBgColor),
    classes: selectedClasses,
  };
  const { t } = useTranslation();

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="sm:max-w-3xl p-0! gap-0">
          <DialogHeader className="border-b-[0.5px]! px-4.5 py-5.5 mb-0! border-gray-500/30">
            <DialogTitle className="mt-3 ml-2 flex items-center gap-2 ">
              <FontAwesomeIcon
                icon={theoremId ? faPenToSquare : faFileCirclePlus}
                className=""
              />
              {theoremId ? "Update theorem card" : "New theorem card"}
            </DialogTitle>
            <DialogDescription>{t("assignmentHint")}</DialogDescription>
          </DialogHeader>
          <div className="flex">
            <FieldGroup className="flex-1 px-4.5 py-5.5 border-r-[0.5px] border-gray-500/30">
              <Field>
                <Label htmlFor="title">{t("theoremTitle")}</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Ex : Pythagorean theorem"
                  className="border-[0.5px] border-gray-500/50"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
              </Field>
              <Field>
                <Label htmlFor="username-1">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Brief descrption for theorem"
                  className="border-[0.5px] border-gray-500/50"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                />
              </Field>
              <Field>
                <Label htmlFor="username-1">{t("category")}</Label>
                <div className="flex w-full flex-wrap px-2 gap-2">
                  {categoryTheorem.map((el) => (
                    <Badge
                      variant="outline"
                      className={`border-[0.5px] border-gray-500/50 cursor-pointer ${el === selectedCategory && "border-cyan-500 text-cyan-600 bg-cyan-50"}`}
                      onClick={() => setSelectedCategory(el)}
                    >
                      {el}
                    </Badge>
                  ))}
                </div>
              </Field>
              <Field>
                <Label htmlFor="username-1">Card background</Label>
                <div className="flex w-full flex-wrap px-2 gap-2">
                  {cardColorsLight.map((el, i) => (
                    <div
                      className={`border-2 cursor-pointer w-8 h-8 rounded-md ${el === selectedBgColor && "border-cyan-600 border-2"}`}
                      style={{ backgroundColor: cardColors[i] }}
                      onClick={() => setSelectedBgColor(el)}
                    />
                  ))}
                </div>
              </Field>
              <Field>
                <Label htmlFor="classes">{t("classes")}</Label>

                <Combobox
                  multiple
                  autoHighlight
                  items={classesList.map((el) => ({
                    id: el.documentId,
                    label: el.label,
                  }))}
                  value={selectedClasses}
                  onValueChange={(val: { id: string; label: ClassesType }[]) =>
                    setSelectedClasses(val)
                  }
                >
                  <ComboboxChips ref={anchor} className="w-full max-w-xs">
                    <ComboboxValue>
                      {(values) => (
                        <React.Fragment>
                          {values.map(
                            (value: { id: string; label: string }) => (
                              <ComboboxChip key={value.id}>
                                {value.label}
                              </ComboboxChip>
                            ),
                          )}
                          <ComboboxChipsInput />
                        </React.Fragment>
                      )}
                    </ComboboxValue>
                  </ComboboxChips>
                  <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                      {(item) => (
                        <ComboboxItem key={item.id} value={item}>
                          {item.label}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </Field>
            </FieldGroup>
            <div
              className={`flex-1 px-4.5 py-5.5 ${theme === "light" ? "bg-[#f5f4ed]" : "bg-dark-4"}`}
            >
              <h3 className="text-base font-medium mb-5">Live preview </h3>
              <TheoremsCardModel
                theoremModel={{
                  title: titleInput,
                  description: descriptionInput,
                  category: selectedCategory,
                  cardColor: selectedBgColor,
                  image: theoremImage ?? null,
                }}
              />
            </div>
          </div>
          <DialogFooter className="box-border! m-0 p-5">
            <DialogClose asChild>
              <Button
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
                onClick={() => {
                  if (titleInput) {
                    if (theoremId)
                      updateTheorem({
                        id: theoremId,
                        title: titleInput,
                        description: descriptionInput,
                        category: selectedCategory as CategoryTheorem,
                        image: theoremImage || undefined,
                        cardColor: selectedBgColor,
                        classes: selectedClasses || undefined,
                      });
                    else {
                      addTheorem({
                        id: String(Date.now()),
                        title: titleInput ?? "",
                        description: descriptionInput,
                        category: selectedCategory as CategoryTheorem,
                        image: {
                          id: "",
                          url: "/public/assets/imgs/theme1.png",
                          name: "theorem1",
                        },
                        cardColor: selectedBgColor,
                        classes: selectedClasses,
                        content: "",
                        charCount: 0,
                        createdAt: String(new Date()),
                        wordCount: 0,
                      });
                    }
                  } else {
                    toast.error("Titre manquant", {
                      description: "Veuillez saisir le titre du théoreme",
                    });
                  }
                }}
              >
                Save Theorem <FontAwesomeIcon icon={faBookmark} />
              </Button>
            </DialogClose>
            <Button
              type="submit"
              variant="outline"
              className="border-[0.5px] border-gray-500/50 text-base px-5 hover:bg-[#f5f4ed] cursor-pointer"
              onClick={() =>
                navigate(
                  `/admin/createTheorem/?action=${theoremId ? "update" : "create"}&data=${encodeURIComponent(JSON.stringify(data))} `,
                )
              }
            >
              Theorem Details <FontAwesomeIcon icon={faCaretRight} />
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
