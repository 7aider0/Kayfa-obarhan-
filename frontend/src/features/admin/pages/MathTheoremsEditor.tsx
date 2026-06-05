import { useUserContext } from "@/app/context/AuthContext";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { Spinner } from "@/components/ui/spinner";
import { type ClassesType, type TheoremType } from "@/features/user/types";
import { categoryTheorem, getCardBackground } from "@/shared/constants";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import MathEditor, {
  type MathEditorHandle,
  type MathEditorStats,
} from "../components/MathEditor";
import TheoremForm, { type TheoremFormValues } from "../components/TheoremForm";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function MathTheoremsEditor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { theme } = useThemeContext();
  const cardColors = getCardBackground(theme);
  const { user } = useUserContext();
  const { addTheorem, getTheoremById, updateTheorem, isLoading } =
    useTheoremContext();

  // Ref to imperatively read editor content on save
  const editorRef = useRef<MathEditorHandle>(null);

  // Track latest editor stats so we can persist them
  const latestStatsRef = useRef<MathEditorStats>({ words: 0, chars: 0 });

  // ── Form state (all metadata) ───────────────────────────────────────────────
  const [formValues, setFormValues] = useState<TheoremFormValues>({
    title: "",
    description: "",
    category: categoryTheorem[0],
    cardColor: cardColors[0],
    tags: [],
    highlights: [],
    classes: [],
    image: undefined,
    explanationVideoURL: "",
  });

  // ── Initial HTML for the editor (in edit mode) ──────────────────────────────
  const [initialEditorHTML, setInitialEditorHTML] = useState<
    string | undefined
  >(undefined);

  // ── Load existing theorem in edit mode ─────────────────────────────────────
  useEffect(() => {
    try {
      const rawData = searchParams.get("data");

      const theoremData = rawData
        ? JSON.parse(decodeURIComponent(rawData))
        : {};

      const theoremDetails = getTheoremById(theoremData.id);

      setFormValues({
        title: theoremData?.title ?? theoremDetails?.title ?? "",
        description:
          theoremData?.description ?? theoremDetails?.description ?? "",
        category:
          theoremData?.category ??
          theoremDetails?.category ??
          categoryTheorem[0],
        cardColor:
          theoremData?.cardColor ?? theoremDetails?.cardColor ?? cardColors[0],
        classes: theoremData?.classes ?? theoremDetails?.classes ?? [],
        highlights: theoremDetails?.highlights ?? [],
        tags: theoremDetails?.tags ?? [],
        image: theoremDetails?.image,
        explanationVideoURL: theoremDetails?.explanationVideoURL,
      });

      if (theoremDetails?.content) {
        setInitialEditorHTML(theoremDetails.content);
      }

      latestStatsRef.current = {
        words: theoremDetails?.wordCount ?? 0,
        chars: theoremDetails?.charCount ?? 0,
      };
    } catch (error) {
      console.error("Error loading theorem data:", error);
    }
  }, [searchParams]);

  // ── Partial form update helper ──────────────────────────────────────────────
  const handleFormChange = (partial: Partial<TheoremFormValues>) => {
    setFormValues((prev) => ({ ...prev, ...partial }));
  };

  // ── Editor change handler ───────────────────────────────────────────────────
  const handleEditorChange = (_html: string, stats: MathEditorStats) => {
    latestStatsRef.current = stats;
  };

  // ── Save ────────────────────────────────────────────────────────────────────

  const saveTheorem = () => {
    if (!formValues.title.trim()) {
      toast("⚠ Veuillez saisir un titre");
      return;
    }

    const theoremData = JSON.parse(
      decodeURIComponent(searchParams.get("data") ?? "{}"),
    );

    const contentHtml = editorRef.current?.getHTML() ?? "";
    const stats = latestStatsRef.current;

    const data: TheoremType = {
      id:
        searchParams.get("action") === "update"
          ? theoremData.id
          : String(Date.now()),
      title: formValues.title.trim(),
      description: formValues.description,
      highlights: formValues.highlights,
      classes: formValues.classes.map((el) => ({
        id: el.id,
        label: el.label as ClassesType,
      })),
      cardColor: formValues.cardColor,
      content: contentHtml,
      category: formValues.category,
      tags: formValues.tags.map((el) => ({
        id: "",
        label: el.label,
      })),
      status: "Published",
      wordCount: stats.words,
      charCount: stats.chars,
      createdAt: new Date().toISOString(),
      explanationVideoURL: formValues.explanationVideoURL,
    };

    if (searchParams.get("action") === "update") {
      updateTheorem(data, formValues.image?.url as File);
    } else {
      addTheorem(data, formValues.image?.url as File);
    }
    navigate(`/${user?.isAdmin ? "admin" : "user"}/theorems`);
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  const isEditMode = searchParams.get("action") === "update";
  const { t } = useTranslation();

  return (
    <>
      <style>{PAGE_CSS}</style>

      <div
        className={`mte-root ${theme === "light" ? "bg-light-2" : "bg-dark-3"}`}
      >
        {/* Topbar */}
        <header className="mte-topbar bg-card">
          <div className="mte-topbar-left">
            <div className="mte-page-title-block">
              <h1 className="mte-page-title">
                {isEditMode ? "Modifier le théorème" : "Créer un théorème"}
              </h1>
              <nav className="mte-breadcrumb">
                <span>Tableau de bord</span>
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  stroke="#d1d5db"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{t("theorems")}</span>
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  stroke="#d1d5db"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span className="current">
                  {isEditMode ? "Modifier" : "Créer"}
                </span>
              </nav>
            </div>
          </div>
          <div className="mte-topbar-right">
            <button
              className="mte-btn"
              onClick={() => {
                toast("Modifications annulées");
                navigate("/admin/theorems");
              }}
            >
              {t("cancel")}
            </button>
            <button className="mte-btn mte-btn-primary" onClick={saveTheorem}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Spinner /> Saving ...
                </span>
              ) : (
                "Enregistrer"
              )}
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="mte-content-area">
          {/* Left column: form + editor stacked */}
          <div className="mte-left-col">
            {/* Metadata form */}
            <TheoremForm values={formValues} onChange={handleFormChange} />

            {/* Rich-text math editor (card wrapper) */}
            <div className="mte-card bg-card border-border!">
              <span className="mte-card-label">{t("explanation")}</span>
              {/*
                MathEditor is self-contained with its right panel.
                Pass ref to read content on save; onChange tracks stats.
              */}
              <MathEditor
                ref={editorRef}
                initialHTML={initialEditorHTML}
                onChange={handleEditorChange}
                placeholder="Commencez à écrire votre théorème..."
                showPanel={true}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Page-level CSS ────────────────────────────────────────────────────────────

const PAGE_CSS = `
.mte-root { display: flex; flex-direction: column; height: 100%; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; font-size: 14px;  line-height: 1.5; }

/* Topbar */
.mte-topbar {  border-bottom: 1px solid #e5e7eba; padding: 0 24px; height: 56px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
.mte-topbar-left { display: flex; align-items: center; gap: 16px; }
.mte-topbar-right { display: flex; align-items: center; gap: 10px; }
.mte-page-title { font-size: 20px; font-weight: 700;  line-height: 1.2; margin-bottom: 4px; }
.mte-breadcrumb { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #9ca3af; }
.mte-breadcrumb .current { color: #5b50f0; font-weight: 500; }

/* Buttons */
.mte-btn { padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1.5px solid #e5e7eb; color: #374151; transition: all .15s; font-family: inherit; }
.mte-btn:hover { background: #f3f4f6; border-color: #d1d5db; }
.mte-btn-primary { background: #5b50f0; color: #fff; border-color: #5b50f0; }
.mte-btn-primary:hover { background: #4a3fd4; border-color: #4a3fd4; }

/* Content area */
.mte-content-area { flex: 1; overflow-y: auto; padding: 24px 24px 40px; }
.mte-left-col { display: flex; flex-direction: column; gap: 18px; }

/* Card */
.mte-card {border-radius: 10px; border: 1px solid #e5e7eb; padding: 18px 20px; box-shadow: 0 1px 3px rgba(0,0,0,.07); }
.mte-card-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
`;
