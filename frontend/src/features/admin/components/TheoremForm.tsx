import { useUserContext } from "@/app/context/AuthContext";
import { useThemeContext } from "@/app/context/ThemeContext";
import { getSchoolClasses } from "@/app/context/TheoremContext";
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
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  type CategoryTheorem,
  type ClassesType,
  type HighlightType,
} from "@/features/user/types";
import {
  categoryTheorem,
  getCardBackground,
  getStyleHighlight,
  type HighlightKey,
} from "@/shared/constants";
import { capitalize } from "@/shared/utils";
import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

// ── Types ─────────────────────────────────────────────────────────────────────
export interface TheoremFormValues {
  title: string;
  description: string;
  category: CategoryTheorem;
  cardColor: string;
  tags: { id: string; label: string }[];
  highlights: HighlightType[];
  classes: { id: string; label: ClassesType }[];
  image?: {
    id: string;
    name: string;
    url: string | File | null;
  };
  explanationVideoURL?: string;
}

interface TheoremFormProps {
  values: TheoremFormValues;
  onChange: (partial: Partial<TheoremFormValues>) => void;
}

export default function TheoremForm({ values, onChange }: TheoremFormProps) {
  const {
    title,
    description,
    category,
    cardColor,
    tags,
    highlights,
    classes,
    image,
    explanationVideoURL,
  } = values;

  console.log(values);
  const anchor = useComboboxAnchor();
  const highlightCountRef = useRef(0);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const [tagInput, setTagInput] = useState("");
  const [highlightInput, setHighlightInput] = useState("");
  const [imageDragOver, setImageDragOver] = useState(false);
  const [videoExplicationURL, setVideoExplicationURL] =
    useState(explanationVideoURL);
  const { token } = useUserContext();
  const [classesList, setClassesList] = useState([
    { documentId: "", label: "" },
  ]);
  const [selectedClasses, setSelectedClasses] = useState<
    {
      id: string;
      label: ClassesType;
    }[]
  >(classes);

  useEffect(() => {
    setSelectedClasses(classes);
  }, [classes]);

  useEffect(() => {
    async function fetchClasses() {
      if (!token) return;

      const classes = await getSchoolClasses(token);
      setClassesList(classes);
    }

    fetchClasses();
  }, [token]);

  // ── Tag handlers ────────────────────────────────────────────────────────────

  const addTag = (text: string) => {
    if (text.trim())
      onChange({ tags: [...tags, { id: "", label: text.trim() }] });
  };

  const removeTag = (idx: number) => {
    onChange({ tags: tags.filter((_, j) => j !== idx) });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = tagInput.trim().replace(/,$/, "");
      if (val) addTag(val);
      setTagInput("");
    } else if (e.key === "Backspace" && tagInput === "") {
      onChange({ tags: tags.slice(0, -1) });
    }
  };

  // ── Image handlers ──────────────────────────────────────────────────────────

  const handleImageFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast("⚠ Fichier non valide : image uniquement");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast("⚠ Image trop lourde (max 5 Mo)");
        return;
      }
      onChange({
        image: {
          id: "",
          name: file.name,
          url: file,
        },
      });
    },
    [onChange],
  );

  const handleImageDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setImageDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleImageFile(file);
    },
    [handleImageFile, setImageDragOver],
  );

  const handleImageInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleImageFile(file);
      e.target.value = "";
    },
    [handleImageFile],
  );

  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const highlightsColor = getStyleHighlight(theme);
  const cardColorss = getCardBackground(theme);
  const cardColorsLight = getCardBackground("light");
console.log(explanationVideoURL);
  return (
    <div className="tf-stack">
      {/* Title */}
      <div className="mte-card bg-card! border-border!">
        <span className="mte-card-label text-foreground!">
          {t("theoremTitle")}
        </span>
        <input
          className="mte-field-input border-border! bg-input! focus:border-inputFocus! text-foreground!"
          type="text"
          placeholder={t("exampleTitle")}
          value={title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      {/* Description */}
      <div className="mte-card bg-card! border-border!">
        <span className="mte-card-label text-foreground! ">
          {t("theoremDescription")}
        </span>
        <textarea
          className="mte-field-input border-border! bg-input! focus:border-inputFocus! text-foreground!"
          placeholder={t("exampleDescription")}
          value={description}
          onChange={(e) => onChange({ description: e.target.value })}
        />
      </div>

      <div className="flex gap-5 ">
        {/* Classes */}
        <div className="mte-card bg-card! flex-1 border-border!">
          <Field className="w-full">
            <Label htmlFor="classes" className="font-semibold!">
              {t("classes")}
            </Label>
            <Combobox
              multiple
              autoHighlight
              items={classesList.map((el) => ({
                id: el.documentId,
                label: el.label,
              }))}
              value={selectedClasses}
              onValueChange={(val: { id: string; label: ClassesType }[]) => {
                setSelectedClasses(val);
                onChange({ classes: val });
              }}
            >
              <ComboboxChips ref={anchor} className="w-full max-w-xs">
                <ComboboxValue>
                  {(values) => (
                    <React.Fragment>
                      {values.map((value: { id: string; label: string }) => (
                        <ComboboxChip key={value.id}>
                          {value.label}
                        </ComboboxChip>
                      ))}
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
        </div>

        {/* Category */}
        <div className="mte-card bg-card! flex-1 border-border!">
          <span className="mte-card-label">{t("category")}</span>
          <Select
            value={category}
            onValueChange={(value) =>
              onChange({ category: value as CategoryTheorem })
            }
          >
            <SelectTrigger className="w-full  border-border! bg-input! text-foreground!">
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                {categoryTheorem.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-5 ">
        {/* Tags */}
        <div className="mte-card bg-card! flex-2 border-border!">
          <span className="mte-card-label">{t("tags")}</span>
          <div
            className="mte-tags-wrap border-border!  focus:border-inputFocus!"
            onClick={() => document.getElementById("mte-tag-input")?.focus()}
          >
            {tags.map((t, i) => (
              <span key={i} className="mte-tag-pill">
                {t.label}
                <button onClick={() => removeTag(i)}>×</button>
              </span>
            ))}
            <input
              id="mte-tag-input"
              className="mte-tag-input-inner text-foreground!"
              placeholder={t("addTag")}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
            />
          </div>
        </div>
        {/* Card color */}
        <div className="mte-card bg-card! flex-1 border-border!">
          <span className="mte-card-label">{t("cardColor")}</span>
          <div className="tf-color-row">
            {cardColorsLight.map((color, i) => (
              <button
                key={color}
                className={`tf-color-swatch${cardColor === color ? " selected" : ""}`}
                style={{ background: cardColorss[i] }}
                onClick={() => onChange({ cardColor: color })}
                title={color}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="mte-card bg-card! border-border!">
        <Tabs defaultValue="info" className="w-[90%]">
          <TabsList className="gap-1">
            {Object.keys(highlightsColor.colors).map((el: string) => (
              <TabsTrigger key={el} value={el} className="px-3 cursor-pointer">
                {capitalize(el)}
              </TabsTrigger>
            ))}
          </TabsList>

          {(Object.keys(highlightsColor.colors) as HighlightKey[]).map((el) => {
            const color = highlightsColor.colors[el];
            return (
              <TabsContent key={el} value={el} className="p-3">
                <span className="mte-card-label">
                  {capitalize(el)} Highlights
                </span>
                <div className="flex items-center w-full gap-5 font-medium">
                  <textarea
                    className={`mte-field-input border-border! mt-0 min-h-15 ${color.extraStyle}`}
                    placeholder={t("exampleTitle")}
                    value={highlightInput}
                    onChange={(e) => setHighlightInput(e.target.value)}
                    style={{
                      backgroundColor: color.bgColor,
                      color: color.textColor,
                      borderColor: color.textColor,
                    }}
                  />
                  <button
                    className={`mte-btn mte-btn-primary px-8! ${color.extraStyle ?? ""}`}
                    style={{
                      backgroundColor: color.bgColor,
                      color: color.textColor,
                      borderColor: color.textColor,
                    }}
                    onClick={() => {
                      if (highlightInput.trim()) {
                        onChange({
                          highlights: [
                            ...highlights,
                            {
                              id: highlightCountRef.current++,
                              type: el,
                              value: highlightInput.trim(),
                            },
                          ],
                        });
                      }
                      setHighlightInput("");
                    }}
                  >
                    Add
                  </button>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>

        <div className="px-3">
          {highlights.map((el) => (
            <div
              key={el.id}
              className={`${highlightsColor.boxStyle} ${highlightsColor.colors[el.type].extraStyle} whitespace-pre-wrap flex items-center justify-between`}
              style={{
                backgroundColor: highlightsColor.colors[el.type].bgColor,
                color: highlightsColor.colors[el.type].textColor,
              }}
            >
              <span>{el.value}</span>
              <FontAwesomeIcon
                icon={faTrashCan}
                className="cursor-pointer hover:opacity-60"
                onClick={() =>
                  onChange({
                    highlights: highlights.filter((h) => h.id !== el.id),
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* Image */}
      <div className="mte-card bg-card border-border!">
        <span className="mte-card-label">{t("theoremImage")}</span>
        {!image ? (
          <div
            className={`mte-img-dropzone${imageDragOver ? " drag-over" : ""} bg-card!`}
            onDragOver={(e) => {
              e.preventDefault();
              setImageDragOver(true);
            }}
            onDragLeave={() => setImageDragOver(false)}
            onDrop={handleImageDrop}
            onClick={() => imageInputRef.current?.click()}
          >
            <div className="mte-img-dz-icon bg-input">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <p className="mte-img-dz-title">Glissez une image ici</p>
            <p className="mte-img-dz-sub">
              ou <span className="mte-img-dz-link">parcourir</span> vos fichiers
            </p>
            <p className="mte-img-dz-hint">PNG, JPG, GIF, WebP · max 5 Mo</p>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageInputChange}
            />
          </div>
        ) : (
          <div className="mte-img-preview-wrap">
            <img
              src={
                image.id
                  ? `${import.meta.env.VITE_STRAPI_URL}${image.url}`
                  : image.url
                    ? URL.createObjectURL(image.url as File)
                    : ""
              }
              alt="theorem-image"
              className="mte-img-preview"
            />
            <div className="mte-img-preview-overlay">
              <span className="mte-img-preview-name">{image.name}</span>
              <button
                className="mte-img-remove-btn"
                onClick={() => onChange({ image: undefined })}
                title="Supprimer l'image"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                {t("delete")}
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="mte-card bg-card! border-border!">
        <span className="mte-card-label text-foreground! ">
          Explication Video
        </span>
        <textarea
          className="mte-field-input border-border! bg-input! focus:border-inputFocus! text-foreground!"
          placeholder={t("exampleDescription")}
          value={explanationVideoURL}
          onChange={(e) => {
            onChange({ explanationVideoURL: e.target.value });
          }}
        />
        {explanationVideoURL && (
          <iframe
            src={explanationVideoURL}
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        )}
      </div>
      <style>{THEOREM_FORM_CSS}</style>
    </div>
  );
}

// ── CSS ───────────────────────────────────────────────────────────────────────

const THEOREM_FORM_CSS = `
.tf-stack { display: flex; flex-direction: column; gap: 18px; }

/* Color row */
.tf-color-row { display: flex; flex-wrap: wrap; gap: 10px; }
.tf-color-swatch { width: 32px; height: 32px; border-radius: 50%; border: 3px solid transparent; cursor: pointer; transition: all .15s; padding: 0; outline: none; }
.tf-color-swatch:hover { transform: scale(1.15); }
.tf-color-swatch.selected { border-color: #5b50f0; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #5b50f0; }

/* Shared card & field styles (duplicated from parent for standalone use) */
.mte-card { border-radius: 10px; border: 1px solid #e5e7eb; padding: 18px 20px; box-shadow: 0 1px 3px rgba(0,0,0,.07); }
.mte-card-label { display: block; font-size: 13px; font-weight: 600;  margin-bottom: 10px; }
.mte-field-input {width: 100%; padding: 10px 14px; border: 1.5px solid #e5e7eb; border-radius: 6px; font-size: 14px; color: #111827; outline: none; transition: border-color .15s; font-family: inherit; box-sizing: border-box; }
.mte-field-input:focus { border-color: #5b50f0; }
.mte-field-input::placeholder { color: #d1d5db; }
.mte-btn { padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1.5px solid #e5e7eb; background: #fff; color: #374151; transition: all .15s; font-family: inherit; }
.mte-btn-primary { background: #5b50f0; color: #fff; border-color: #5b50f0; }
.mte-btn-primary:hover { background: #4a3fd4; }
.mte-category-select { width: 100%; padding: 10px 36px 10px 14px; border: 1.5px solid #e5e7eb; border-radius: 6px; font-size: 14px; color: #111827; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1L6 7L11 1' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat right 14px center; appearance: none; -webkit-appearance: none; outline: none; cursor: pointer; font-family: inherit; transition: border-color .15s; box-sizing: border-box; }
.mte-category-select:focus { border-color: #5b50f0; }
.mte-tags-wrap { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 10px; border: 1.5px solid #e5e7eb; border-radius: 6px; cursor: text; min-height: 42px; align-items: center; transition: border-color .15s; }
.mte-tags-wrap:focus-within { border-color: #5b50f0; }
.mte-tag-pill { display: flex; align-items: center; gap: 4px; background: #ede9ff; color: #5b50f0; border-radius: 20px; padding: 3px 10px; font-size: 12px; font-weight: 500; }
.mte-tag-pill button { border: none; background: transparent; cursor: pointer; color: #c4b5f8; font-size: 14px; line-height: 1; padding: 0; }
.mte-tag-pill button:hover { color: #5b50f0; }
.mte-tag-input-inner { border: none; outline: none; font-size: 13px; color: #374151; font-family: inherit; min-width: 80px; flex: 1; background: transparent; }
.mte-tag-input-inner::placeholder { color: #d1d5db; }

/* Image dropzone */
.mte-img-dropzone { border: 2px dashed #c4b5f8; border-radius: 12px; background: #faf9ff; padding: 28px 20px 22px; display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: all .2s; text-align: center; }
.mte-img-dropzone:hover, .mte-img-dropzone.drag-over { border-color: #5b50f0; background: #ede9ff; }
.mte-img-dz-icon { width: 52px; height: 52px; background: #ede9ff; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.mte-img-dz-icon svg { width: 26px; height: 26px; color: #5b50f0; }
.mte-img-dz-title { font-size: 14px; font-weight: 600; color: #374151; margin: 0; }
.mte-img-dz-sub { font-size: 13px; color: #9ca3af; margin: 0; }
.mte-img-dz-link { color: #5b50f0; font-weight: 500; text-decoration: underline; cursor: pointer; }
.mte-img-dz-hint { font-size: 11px; color: #d1d5db; margin: 0; }
.mte-img-preview-wrap { border-radius: 10px; overflow: hidden; position: relative; border: 1.5px solid #e5e7eb; background: #f9fafb; }
.mte-img-preview { display: block; width: 100%; max-height: 220px; object-fit: cover; }
.mte-img-preview-overlay { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: #f9fafb; border-top: 1px solid #e5e7eb; gap: 8px; }
.mte-img-preview-name { font-size: 12px; color: #6b7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }
.mte-img-remove-btn { display: flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 6px; border: 1.5px solid #fecaca; background: #fff5f5; color: #ef4444; font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0; transition: all .15s; }
.mte-img-remove-btn:hover { background: #fee2e2; border-color: #ef4444; }
.mte-img-remove-btn svg { width: 13px; height: 13px; }
`;
