// ═══════════════════════════════════════════════════════════════════════════════
// MathEditor.tsx
// Reusable rich-text editor with LaTeX/KaTeX support + math command right panel.
// ═══════════════════════════════════════════════════════════════════════════════

import { useThemeContext } from "@/app/context/ThemeContext";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

// ── KaTeX loader ──────────────────────────────────────────────────────────────

declare global {
  interface Window {
    katex: {
      renderToString: (
        tex: string,
        opts: { throwOnError: boolean; displayMode: boolean },
      ) => string;
    };
  }
}

export function loadKatex(): Promise<void> {
  if (window.katex) return Promise.resolve();
  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js";
    script.onload = () => resolve();
    document.head.appendChild(script);
  });
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface SymbolDef {
  tex: string;
  hint?: string;
}

interface StructureDef {
  label: string;
  tex: string;
}

export interface MathEditorStats {
  words: number;
  chars: number;
}

/** Ref handle exposed to parent components */
export interface MathEditorHandle {
  getHTML: () => string;
  getText: () => string;
  setHTML: (html: string) => void;
  getStats: () => MathEditorStats;
  /** Returns all drop zone span elements currently in the editor (deduplicated by zoneId) */
  getDropZones: () => HTMLSpanElement[];
}

export interface MathEditorProps {
  /** Initial HTML content */
  initialHTML?: string;
  /** Called whenever content changes */
  onChange?: (html: string, stats: MathEditorStats) => void;
  placeholder?: string;
  /** Show the right-side math panel */
  showPanel?: boolean;
  panelSize?: "lg" | "md";
  /**
   * When true, the "Blancs" tab, the "⬜ Blanc" toolbar button, and all
   * drop-zone insertion/drag features are visible and usable.
   * Defaults to false.
   */
  showDropZones?: boolean;
  /**
   * Seed the internal drop-zone counter so that zones created in this editor
   * session never reuse IDs that already exist in initialHTML.
   *
   * TaskEditorPopup computes this automatically via countDropZones(initialContent).
   * If you use MathEditor standalone you can omit it — it defaults to 0.
   */
  initialDropZoneCount?: number;
}

// ── Symbol / Structure data ───────────────────────────────────────────────────

const SYMBOLS_COMMON: SymbolDef[] = [
  { tex: "x^{y}", hint: "Puissance" },
  { tex: "\\frac{a}{b}", hint: "Fraction" },
  { tex: "\\sqrt{x}", hint: "Racine carrée" },
  { tex: "\\int", hint: "Intégrale" },
  { tex: "\\sum_{i=1}^{n}", hint: "Somme" },
  { tex: "\\pi", hint: "Pi" },
  { tex: "\\infty", hint: "Infini" },
  { tex: "\\partial", hint: "Dérivée partielle" },
  { tex: "\\nabla", hint: "Nabla" },
  { tex: "\\Delta", hint: "Delta" },
];

const SYMBOLS_GREEK: SymbolDef[] = [
  { tex: "\\alpha" },
  { tex: "\\beta" },
  { tex: "\\gamma" },
  { tex: "\\delta" },
  { tex: "\\epsilon" },
  { tex: "\\zeta" },
  { tex: "\\eta" },
  { tex: "\\theta" },
  { tex: "\\lambda" },
  { tex: "\\mu" },
  { tex: "\\nu" },
  { tex: "\\xi" },
  { tex: "\\rho" },
  { tex: "\\sigma" },
  { tex: "\\tau" },
  { tex: "\\phi" },
  { tex: "\\chi" },
  { tex: "\\psi" },
  { tex: "\\omega" },
  { tex: "\\Gamma" },
];

const SYMBOLS_OPS: SymbolDef[] = [
  { tex: "\\leq" },
  { tex: "\\geq" },
  { tex: "\\neq" },
  { tex: "\\pm" },
  { tex: "\\div" },
  { tex: "\\times" },
  { tex: "\\cdot" },
  { tex: "|x|" },
  { tex: "\\approx" },
  { tex: "\\equiv" },
  { tex: "\\sim" },
  { tex: "\\propto" },
  { tex: "\\subset" },
  { tex: "\\in" },
  { tex: "\\cup" },
  { tex: "\\cap" },
  { tex: "\\forall" },
  { tex: "\\exists" },
  { tex: "\\emptyset" },
  { tex: "\\infty" },
];

const SYMBOLS_ARROWS: SymbolDef[] = [
  { tex: "\\to" },
  { tex: "\\leftarrow" },
  { tex: "\\leftrightarrow" },
  { tex: "\\Rightarrow" },
  { tex: "\\Leftarrow" },
  { tex: "\\Leftrightarrow" },
  { tex: "\\uparrow" },
  { tex: "\\downarrow" },
  { tex: "\\nearrow" },
  { tex: "\\implies" },
];

const STRUCTURES: StructureDef[] = [
  { label: "Fraction", tex: "\\frac{a}{b}" },
  { label: "Racine", tex: "\\sqrt{x}" },
  { label: "Racine nᵉ", tex: "\\sqrt[n]{x}" },
  { label: "Puissance", tex: "x^{n}" },
  { label: "Indice", tex: "x_{i}" },
  { label: "Intégrale", tex: "\\int_{a}^{b} f(x)\\,dx" },
  { label: "Intégrale dble", tex: "\\iint_{D} f(x,y)\\,dA" },
  { label: "Somme", tex: "\\sum_{i=1}^{n} x_i" },
  { label: "Produit", tex: "\\prod_{i=1}^{n} x_i" },
  { label: "Limite", tex: "\\lim_{x \\to 0} f(x)" },
  { label: "Dérivée", tex: "\\frac{df}{dx}" },
  { label: "Dérivée partielle", tex: "\\frac{\\partial f}{\\partial x}" },
  {
    label: "Matrice 2×2",
    tex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
  },
  {
    label: "Matrice 3×3",
    tex: "\\begin{pmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{pmatrix}",
  },
  { label: "Système", tex: "\\begin{cases} ax+by=c \\\\ dx+ey=f \\end{cases}" },
  { label: "Pythagore", tex: "a^2+b^2=c^2" },
  { label: "Binôme", tex: "\\binom{n}{k}" },
  { label: "Vecteur", tex: "\\vec{v}" },
  { label: "Norme", tex: "\\|\\vec{v}\\|" },
  { label: "Produit scalaire", tex: "\\langle u, v \\rangle" },
  { label: "Complexe", tex: "z = a + bi" },
  { label: "Module", tex: "|z| = \\sqrt{a^2+b^2}" },
];

const BLANKS = [
  "Blanc 1",
  "Blanc 2",
  "Blanc 3",
  "Blanc 4",
  "Blanc 5",
  "Blanc 6",
];

// ── Sub-component: SymbolGrid ─────────────────────────────────────────────────

interface SymbolGridProps {
  symbols: SymbolDef[];
  katexReady: boolean;
  onInsert: (tex: string) => void;
}

function SymbolGrid({ symbols, katexReady, onInsert }: SymbolGridProps) {
  return (
    <div className="mte-sym-grid">
      {symbols.map(({ tex, hint }) => (
        <button
          key={tex}
          className="mte-sym-btn"
          title={hint || tex}
          onMouseDown={(e) => {
            e.preventDefault();
            onInsert(tex);
          }}
          dangerouslySetInnerHTML={{
            __html: katexReady
              ? window.katex.renderToString(tex, {
                  throwOnError: false,
                  displayMode: false,
                })
              : tex,
          }}
        />
      ))}
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getBlockAncestor(node: Node, root: HTMLElement): Element | null {
  const blockTags = new Set([
    "P",
    "DIV",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "BLOCKQUOTE",
    "PRE",
    "LI",
  ]);
  let cur: Node | null = node;
  while (cur && cur !== root) {
    if (
      cur.nodeType === Node.ELEMENT_NODE &&
      blockTags.has((cur as Element).tagName)
    ) {
      return cur as Element;
    }
    cur = cur.parentNode;
  }
  return null;
}

/**
 * Checks whether a node is a contentEditable=false widget
 * (drop zone, math inline, or math block).
 */
function isNonEditableWidget(node: Node | null): node is HTMLElement {
  return (
    node !== null &&
    node.nodeType === Node.ELEMENT_NODE &&
    (node as HTMLElement).contentEditable === "false"
  );
}

// ── Main MathEditor component ─────────────────────────────────────────────────

const MathEditor = forwardRef<MathEditorHandle, MathEditorProps>(
  (
    {
      initialHTML,
      onChange,
      placeholder = "Commencez à écrire...",
      showPanel = true,
      showDropZones = false,
      initialDropZoneCount = 0, // ← NEW: seed the counter
    },
    ref,
  ) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const savedRangeRef = useRef<Range | null>(null);
    const dropZoneCounterRef = useRef(0);
    const currentEditNodeRef = useRef<HTMLElement | null>(null);
    const colorDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const textColorInputRef = useRef<HTMLInputElement>(null);

    const [katexReady, setKatexReady] = useState(false);
    const [activeTab, setActiveTab] = useState<
      "symbols" | "structures" | "blanks" | "equations"
    >("symbols");
    const [stats, setStats] = useState<MathEditorStats>({ words: 0, chars: 0 });
    const [eqInput, setEqInput] = useState("");
    const [eqPreviewHtml, setEqPreviewHtml] = useState("");
    const [eqPreviewError, setEqPreviewError] = useState("");
    const [showUpdateBtn, setShowUpdateBtn] = useState(false);

    // Toolbar state
    const [tbBold, setTbBold] = useState(false);
    const [tbItalic, setTbItalic] = useState(false);
    const [tbUnderline, setTbUnderline] = useState(false);
    const [headingVal, setHeadingVal] = useState("");

    // Color state
    const [showHighlightPicker, setShowHighlightPicker] = useState(false);
    const [, setShowColorPicker] = useState(false);
    const [textColor, setTextColor] = useState("#5b50f0");
    const [highlightColor, setHighlightColor] = useState("#fef08a");

    // Link modal
    const [showLinkModal, setShowLinkModal] = useState(false);
    const [linkUrl, setLinkUrl] = useState("https://");
    const [linkText, setLinkText] = useState("");

    // Table modal
    const [showTableModal, setShowTableModal] = useState(false);
    const [tableRows, setTableRows] = useState(3);
    const [tableCols, setTableCols] = useState(3);

    // ── Seed drop-zone counter from prop (runs once on mount) ───────────────
    // This prevents ID collisions when the editor is remounted after zones
    // were already created in a previous session.
    useEffect(() => {
      if (initialDropZoneCount > 0) {
        dropZoneCounterRef.current = initialDropZoneCount;
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── KaTeX load ──────────────────────────────────────────────────────────

    useEffect(() => {
      loadKatex().then(() => setKatexReady(true));
      return () => {
        if (colorDebounceRef.current) clearTimeout(colorDebounceRef.current);
      };
    }, []);

    // ── Initial HTML ────────────────────────────────────────────────────────

    useEffect(() => {
      if (!katexReady || !editorRef.current) return;
      if (initialHTML) {
        editorRef.current.innerHTML = initialHTML;
        updateStats();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [katexReady]);

    // Sync when initialHTML changes externally (e.g. edit mode load)
    useEffect(() => {
      if (!katexReady || !editorRef.current || !initialHTML) return;
      if (editorRef.current.innerHTML !== initialHTML) {
        editorRef.current.innerHTML = initialHTML;
        updateStats();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialHTML, katexReady]);

    // ── Drop zone query (scoped to editor DOM) ──────────────────────────────

    const getDropZones = useCallback((): HTMLSpanElement[] => {
      const editor = editorRef.current;
      if (!editor) return [];

      const zones = Array.from(
        editor.querySelectorAll<HTMLSpanElement>('[data-type="dropzone"]'),
      );

      const seen = new Set<string>();
      return zones.filter((zone) => {
        const id = zone.dataset.zoneId;
        if (!id || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    }, []);

    // ── Imperative handle ───────────────────────────────────────────────────

    useImperativeHandle(ref, () => ({
      getHTML: () => editorRef.current?.innerHTML ?? "",
      getText: () => editorRef.current?.innerText?.trim() ?? "",
      setHTML: (html: string) => {
        if (editorRef.current) {
          editorRef.current.innerHTML = html;
          updateStats();
        }
      },
      getStats: () => stats,
      getDropZones,
    }));

    // ── Stats ───────────────────────────────────────────────────────────────

    const updateStats = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      const text = editor.innerText.trim();
      const words = text
        ? text.split(/\s+/).filter((w) => w.length > 0).length
        : 0;
      const newStats = { words, chars: text.length };
      setStats(newStats);
      onChange?.(editor.innerHTML, newStats);
    }, [onChange]);

    // ── Toolbar state sync ──────────────────────────────────────────────────

    const updateToolbarState = useCallback(() => {
      setTbBold(document.queryCommandState("bold"));
      setTbItalic(document.queryCommandState("italic"));
      setTbUnderline(document.queryCommandState("underline"));
      const block = document.queryCommandValue("formatBlock").toLowerCase();
      setHeadingVal(["h1", "h2", "h3"].includes(block) ? block : "");
    }, []);

    // ── Selection save/restore ──────────────────────────────────────────────

    const saveSelection = useCallback(() => {
      const editor = editorRef.current;
      const sel = window.getSelection();
      if (sel && sel.rangeCount && editor && editor.contains(sel.anchorNode)) {
        savedRangeRef.current = sel.getRangeAt(0).cloneRange();
      }
    }, []);

    const restoreSelection = useCallback(() => {
      const editor = editorRef.current;
      if (savedRangeRef.current && editor) {
        const saved = savedRangeRef.current;
        try {
          if (
            editor.contains(saved.commonAncestorContainer) ||
            saved.commonAncestorContainer === editor
          ) {
            const sel = window.getSelection();
            if (sel) {
              sel.removeAllRanges();
              sel.addRange(saved.cloneRange());
            }
          }
        } catch {
          /* range stale */
        }
      }
    }, []);

    // ── Insert node at cursor ───────────────────────────────────────────────

    const insertNodeAtCursor = useCallback((node: Node) => {
      const editor = editorRef.current;
      if (!editor) return;
      const sel = window.getSelection();
      if (sel && sel.rangeCount) {
        const range = sel.getRangeAt(0);
        if (
          editor.contains(range.commonAncestorContainer) ||
          range.commonAncestorContainer === editor
        ) {
          range.deleteContents();
          range.insertNode(node);
          range.setStartAfter(node);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
          return;
        }
      }
      editor.appendChild(node);
    }, []);

    // ── Math node creators ──────────────────────────────────────────────────

    const makeMathInlineNode = useCallback((tex: string): HTMLSpanElement => {
      const span = document.createElement("span");
      span.className = "mte-math-inline";
      span.contentEditable = "false";
      span.dataset.tex = tex;
      try {
        span.innerHTML = window.katex.renderToString(tex, {
          throwOnError: false,
          displayMode: false,
        });
      } catch {
        span.textContent = tex;
      }
      span.addEventListener("click", () => openMathEdit(span));
      return span;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const makeMathBlockNode = useCallback((tex: string): HTMLDivElement => {
      const div = document.createElement("div");
      div.className = "mte-math-block";
      div.contentEditable = "false";
      div.dataset.tex = tex;
      const hint = document.createElement("span");
      hint.className = "mte-edit-hint";
      hint.textContent = "Cliquer pour modifier";
      try {
        div.innerHTML = window.katex.renderToString(tex, {
          throwOnError: false,
          displayMode: true,
        });
      } catch {
        div.textContent = tex;
      }
      div.appendChild(hint);
      div.addEventListener("click", () => openMathEdit(div));
      return div;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const renderKatexInto = useCallback(
      (el: HTMLElement, tex: string, displayMode: boolean) => {
        const hint = el.querySelector(".mte-edit-hint");
        el.innerHTML = "";
        try {
          el.innerHTML = window.katex.renderToString(tex, {
            throwOnError: false,
            displayMode,
          });
        } catch {
          el.textContent = tex;
        }
        el.dataset.tex = tex;
        if (hint) el.appendChild(hint);
      },
      [],
    );

    // ── Drop zone ───────────────────────────────────────────────────────────

    const makeDropZoneNode = useCallback(
      (initialLabel: string): HTMLSpanElement => {
        dropZoneCounterRef.current++;
        const counter = dropZoneCounterRef.current;
        const span = document.createElement("span");
        span.className = "mte-drop-zone";
        span.contentEditable = "false";
        span.textContent = initialLabel || `Zone ${counter}`;
        span.dataset.type = "dropzone";
        span.dataset.zoneId = String(counter);
        span.dataset.filled = initialLabel ? "true" : "false";
        if (initialLabel) span.classList.add("filled");

        span.addEventListener("dragover", (e) => {
          e.preventDefault();
          span.classList.add("drag-over");
        });
        span.addEventListener("dragleave", () =>
          span.classList.remove("drag-over"),
        );
        span.addEventListener("drop", (e) => {
          e.preventDefault();
          const blank = e.dataTransfer?.getData("text/blank");
          if (blank) {
            span.textContent = blank;
            span.dataset.filled = "true";
            span.classList.add("filled");
          }
          span.classList.remove("drag-over");
        });
        span.addEventListener("dblclick", () => {
          span.textContent = `Zone ${counter}`;
          span.dataset.filled = "false";
          span.classList.remove("filled");
        });
        return span;
      },
      [],
    );

    const insertDropZoneAtCursor = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      let rangeToUse: Range | null = null;
      if (savedRangeRef.current) {
        const saved = savedRangeRef.current;
        try {
          if (
            editor.contains(saved.commonAncestorContainer) ||
            saved.commonAncestorContainer === editor
          ) {
            rangeToUse = saved.cloneRange();
          }
        } catch {
          /* stale */
        }
      }
      if (!rangeToUse) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount) {
          const r = sel.getRangeAt(0);
          if (editor.contains(r.commonAncestorContainer))
            rangeToUse = r.cloneRange();
        }
      }
      if (!rangeToUse) {
        editor.appendChild(makeDropZoneNode(""));
        updateStats();
        return;
      }
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(rangeToUse);
      }
      editor.focus();
      insertNodeAtCursor(makeDropZoneNode(""));
      updateStats();
    }, [makeDropZoneNode, insertNodeAtCursor, updateStats]);

    // ── Open math edit ──────────────────────────────────────────────────────

    const openMathEdit = useCallback((node: HTMLElement) => {
      currentEditNodeRef.current = node;
      setEqInput(node.dataset.tex || "");
      setActiveTab("equations");
      setShowUpdateBtn(true);
    }, []);

    const updateCurrentMath = useCallback(() => {
      const node = currentEditNodeRef.current;
      if (!node || !eqInput.trim()) return;
      const isBlock = node.classList.contains("mte-math-block");
      renderKatexInto(node, eqInput.trim(), isBlock);
      currentEditNodeRef.current = null;
      setShowUpdateBtn(false);
      updateStats();
    }, [eqInput, renderKatexInto, updateStats]);

    // ── Equation preview ────────────────────────────────────────────────────

    useEffect(() => {
      if (!katexReady || !eqInput.trim()) {
        setEqPreviewHtml("");
        setEqPreviewError("");
        return;
      }
      try {
        setEqPreviewHtml(
          window.katex.renderToString(eqInput.trim(), {
            throwOnError: true,
            displayMode: true,
          }),
        );
        setEqPreviewError("");
      } catch (e: unknown) {
        setEqPreviewHtml("");
        setEqPreviewError(
          e instanceof Error ? e.message.split("\n")[0] : String(e),
        );
      }
    }, [eqInput, katexReady]);

    // ── Insert math ─────────────────────────────────────────────────────────

    const insertMathInline = useCallback(
      (tex: string) => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        insertNodeAtCursor(makeMathInlineNode(tex));
        updateStats();
      },
      [makeMathInlineNode, insertNodeAtCursor, updateStats],
    );

    const insertEquation = useCallback(
      (block: boolean) => {
        const tex = eqInput.trim();
        if (!tex) return;
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        restoreSelection();
        insertNodeAtCursor(
          block ? makeMathBlockNode(tex) : makeMathInlineNode(tex),
        );
        updateStats();
      },
      [
        eqInput,
        restoreSelection,
        makeMathBlockNode,
        makeMathInlineNode,
        insertNodeAtCursor,
        updateStats,
      ],
    );

    // ── Editor commands ─────────────────────────────────────────────────────

    const execCmd = useCallback(
      (cmd: string, val?: string) => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        document.execCommand(cmd, false, val || undefined);
        updateStats();
        updateToolbarState();
      },
      [updateStats, updateToolbarState],
    );

    const insertBlockquote = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const bq = document.createElement("blockquote");
      const content = range.extractContents();
      if (content.textContent?.trim()) {
        bq.appendChild(content);
      } else {
        bq.textContent = "Citation...";
      }
      range.insertNode(bq);
      range.selectNodeContents(bq);
      sel.removeAllRanges();
      sel.addRange(range);
    }, []);

    // ── Text color ──────────────────────────────────────────────────────────

    const applyTextColor = useCallback(
      (color: string) => {
        setTextColor(color);
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        restoreSelection();
        document.execCommand("foreColor", false, color);
        updateStats();
      },
      [restoreSelection, updateStats],
    );

    // ── Highlight ───────────────────────────────────────────────────────────

    const applyHighlight = useCallback(
      (color: string) => {
        setHighlightColor(color);
        setShowHighlightPicker(false);
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        restoreSelection();
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return;
        if (color === "transparent") {
          document.execCommand("hiliteColor", false, "transparent");
          updateStats();
          return;
        }
        const success = document.execCommand("hiliteColor", false, color);
        if (!success || sel.isCollapsed) {
          const range = sel.getRangeAt(0);
          if (!range.collapsed) {
            const mark = document.createElement("span");
            mark.style.backgroundColor = color;
            try {
              range.surroundContents(mark);
            } catch {
              const fragment = range.extractContents();
              mark.appendChild(fragment);
              range.insertNode(mark);
              range.selectNodeContents(mark);
              sel.removeAllRanges();
              sel.addRange(range);
            }
          }
        }
        updateStats();
      },
      [restoreSelection, updateStats],
    );

    // ── Link ────────────────────────────────────────────────────────────────

    const openLinkModal = useCallback(() => {
      const sel = window.getSelection();
      setLinkText(sel && sel.toString() ? sel.toString() : "");
      setLinkUrl("https://");
      saveSelection();
      setShowLinkModal(true);
    }, [saveSelection]);

    const insertLink = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      setShowLinkModal(false);
      editor.focus();
      restoreSelection();
      if (linkText) {
        const a = document.createElement("a");
        a.href = linkUrl;
        a.textContent = linkText;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        insertNodeAtCursor(a);
      } else {
        document.execCommand("createLink", false, linkUrl);
        editor
          .querySelectorAll<HTMLAnchorElement>(`a[href="${linkUrl}"]`)
          .forEach((l) => {
            l.target = "_blank";
          });
      }
      updateStats();
    }, [linkUrl, linkText, restoreSelection, insertNodeAtCursor, updateStats]);

    // ── Inline code / code block ────────────────────────────────────────────

    const insertInlineCode = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      const sel = window.getSelection();
      const selectedText = sel && sel.toString() ? sel.toString() : "code";
      restoreSelection();
      const code = document.createElement("code");
      code.className = "mte-inline-code";
      code.textContent = selectedText;
      insertNodeAtCursor(code);
      updateStats();
    }, [restoreSelection, insertNodeAtCursor, updateStats]);

    const insertCodeBlock = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      const sel = window.getSelection();
      const selectedText =
        sel && sel.toString() ? sel.toString() : "// votre code ici";
      restoreSelection();
      const pre = document.createElement("pre");
      pre.className = "mte-code-block";
      pre.contentEditable = "true";
      pre.textContent = selectedText;
      insertNodeAtCursor(pre);
      updateStats();
    }, [restoreSelection, insertNodeAtCursor, updateStats]);

    // ── Horizontal rule ─────────────────────────────────────────────────────

    const insertHorizontalRule = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      restoreSelection();
      document.execCommand("insertHorizontalRule", false);
      updateStats();
    }, [restoreSelection, updateStats]);

    // ── List toggle ─────────────────────────────────────────────────────────

    const toggleList = useCallback(
      (type: "UL" | "OL") => {
        const editor = editorRef.current;
        if (!editor) return;
        restoreSelection();
        editor.focus();
        const sel = window.getSelection();

        if (!sel || !sel.rangeCount) {
          const list = document.createElement(
            type.toLowerCase(),
          ) as HTMLElement;
          list.className = type === "UL" ? "mte-ul" : "mte-ol";
          const li = document.createElement("li");
          list.appendChild(li);
          editor.appendChild(list);
          const newRange = document.createRange();
          newRange.selectNodeContents(li);
          newRange.collapse(false);
          sel?.removeAllRanges();
          sel?.addRange(newRange);
          updateStats();
          return;
        }

        const range = sel.getRangeAt(0);
        if (!editor.contains(range.commonAncestorContainer)) {
          const list = document.createElement(
            type.toLowerCase(),
          ) as HTMLElement;
          const li = document.createElement("li");
          li.textContent = "Élément";
          list.appendChild(li);
          editor.appendChild(list);
          updateStats();
          return;
        }

        // Toggle off same type
        let ancestor: Node | null = range.commonAncestorContainer;
        while (ancestor && ancestor !== editor) {
          if (ancestor.nodeName === type) {
            const listEl = ancestor as HTMLElement;
            const parent = listEl.parentNode;
            if (parent) {
              Array.from(listEl.querySelectorAll("li")).forEach((li) => {
                const p = document.createElement("p");
                p.innerHTML = li.innerHTML;
                parent.insertBefore(p, listEl);
              });
              parent.removeChild(listEl);
            }
            updateStats();
            return;
          }
          ancestor = ancestor.parentNode;
        }

        // Convert other list type
        ancestor = range.commonAncestorContainer;
        while (ancestor && ancestor !== editor) {
          if (ancestor.nodeName === "UL" || ancestor.nodeName === "OL") {
            const oldList = ancestor as HTMLElement;
            const newList = document.createElement(
              type.toLowerCase(),
            ) as HTMLElement;
            newList.className = type === "UL" ? "mte-ul" : "mte-ol";
            newList.innerHTML = oldList.innerHTML;
            oldList.parentNode?.replaceChild(newList, oldList);
            updateStats();
            return;
          }
          ancestor = ancestor.parentNode;
        }

        // Wrap selection in new list
        const list = document.createElement(type.toLowerCase()) as HTMLElement;
        list.className = type === "UL" ? "mte-ul" : "mte-ol";
        const startBlock = getBlockAncestor(range.startContainer, editor);
        const endBlock = getBlockAncestor(range.endContainer, editor);
        if (startBlock && endBlock) {
          const blocks: Element[] = [];
          let node: Element | null = startBlock;
          while (node) {
            blocks.push(node);
            if (node === endBlock) break;
            node = node.nextElementSibling;
          }
          blocks.forEach((block) => {
            const li = document.createElement("li");
            li.innerHTML = block.innerHTML || block.textContent || "";
            list.appendChild(li);
          });
          startBlock.parentNode?.insertBefore(list, startBlock);
          blocks.forEach((b) => b.parentNode?.removeChild(b));
        } else {
          const li = document.createElement("li");
          if (!range.collapsed) {
            li.appendChild(range.extractContents());
          } else {
            li.textContent = "Élément";
          }
          list.appendChild(li);
          range.insertNode(list);
        }
        const lastLi = list.querySelector("li:last-child");
        if (lastLi) {
          const newRange = document.createRange();
          newRange.selectNodeContents(lastLi);
          newRange.collapse(false);
          sel.removeAllRanges();
          sel.addRange(newRange);
        }
        updateStats();
      },
      [restoreSelection, updateStats],
    );

    // ── Table ───────────────────────────────────────────────────────────────

    const insertTable = useCallback(() => {
      const editor = editorRef.current;
      if (!editor) return;
      setShowTableModal(false);
      editor.focus();
      restoreSelection();
      const table = document.createElement("table");
      table.className = "mte-table";
      for (let r = 0; r < tableRows; r++) {
        const tr = document.createElement("tr");
        for (let c = 0; c < tableCols; c++) {
          const cell =
            r === 0
              ? document.createElement("th")
              : document.createElement("td");
          cell.contentEditable = "true";
          cell.textContent = r === 0 ? `En-tête ${c + 1}` : "";
          tr.appendChild(cell);
        }
        table.appendChild(tr);
      }
      const wrapper = document.createElement("div");
      wrapper.className = "mte-table-wrapper";
      wrapper.appendChild(table);
      insertNodeAtCursor(wrapper);
      updateStats();
    }, [
      tableRows,
      tableCols,
      restoreSelection,
      insertNodeAtCursor,
      updateStats,
    ]);

    // ── Editor drop ─────────────────────────────────────────────────────────

    const handleEditorDrop = (e: React.DragEvent<HTMLDivElement>) => {
      const blank = e.dataTransfer.getData("text/blank");
      if (blank && showDropZones) {
        e.preventDefault();
        const dz = makeDropZoneNode("");
        dz.textContent = blank;
        dz.dataset.filled = "true";
        dz.classList.add("filled");
        const range = document.caretRangeFromPoint(e.clientX, e.clientY);
        if (range) {
          range.insertNode(dz);
          range.setStartAfter(dz);
          const sel = window.getSelection();
          if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
          }
        } else {
          editorRef.current?.appendChild(dz);
        }
        updateStats();
      }
    };

    // ── Ghost-node sweeper ──────────────────────────────────────────────────

    useEffect(() => {
      const editor = editorRef.current;
      if (!editor) return;

      const observer = new MutationObserver(() => {
        const widgets = Array.from(
          editor.querySelectorAll<HTMLElement>('[contenteditable="false"]'),
        );
        widgets.forEach((w) => {
          if (!editor.contains(w)) {
            w.parentNode?.removeChild(w);
          }
        });
      });

      observer.observe(editor, { childList: true, subtree: true });
      return () => observer.disconnect();
    }, []);

    // ── Keyboard shortcuts ──────────────────────────────────────────────────

    const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "b") {
        e.preventDefault();
        execCmd("bold");
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "i") {
        e.preventDefault();
        execCmd("italic");
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "u") {
        e.preventDefault();
        execCmd("underline");
      }

      if (e.key === "Backspace" || e.key === "Delete") {
        const editor = editorRef.current;
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount || !editor) {
          saveSelection();
          return;
        }

        const range = sel.getRangeAt(0);

        const removeWidget = (widget: HTMLElement) => {
          e.preventDefault();
          const newRange = document.createRange();
          if (widget.previousSibling) {
            newRange.setStartAfter(widget.previousSibling);
          } else if (widget.parentNode) {
            newRange.setStart(widget.parentNode, 0);
          }
          newRange.collapse(true);
          widget.parentNode?.removeChild(widget);
          sel.removeAllRanges();
          sel.addRange(newRange);
          updateStats();
        };

        if (!range.collapsed) {
          const widgets = Array.from(
            editor.querySelectorAll<HTMLElement>('[contenteditable="false"]'),
          ).filter((w) => range.intersectsNode(w));

          if (widgets.length > 0) {
            e.preventDefault();
            widgets.forEach((w) => w.parentNode?.removeChild(w));
            try {
              range.deleteContents();
            } catch {
              /* range may be stale */
            }
            updateStats();
            return;
          }
          saveSelection();
          return;
        }

        const { startContainer, startOffset } = range;

        if (e.key === "Backspace") {
          if (isNonEditableWidget(startContainer)) {
            removeWidget(startContainer as HTMLElement);
            return;
          }

          if (startContainer.nodeType === Node.ELEMENT_NODE) {
            const nodeBefore =
              startOffset > 0
                ? startContainer.childNodes[startOffset - 1]
                : null;
            if (isNonEditableWidget(nodeBefore)) {
              removeWidget(nodeBefore as HTMLElement);
              return;
            }
            const sibBefore = startContainer.previousSibling;
            if (isNonEditableWidget(sibBefore)) {
              removeWidget(sibBefore as HTMLElement);
              return;
            }
          }

          if (startContainer.nodeType === Node.TEXT_NODE && startOffset === 0) {
            const prev = startContainer.previousSibling;
            if (isNonEditableWidget(prev)) {
              removeWidget(prev as HTMLElement);
              return;
            }
            const parentPrev = startContainer.parentElement?.previousSibling;
            if (isNonEditableWidget(parentPrev ?? null)) {
              removeWidget(parentPrev as HTMLElement);
              return;
            }
          }
        } else {
          if (isNonEditableWidget(startContainer)) {
            removeWidget(startContainer as HTMLElement);
            return;
          }

          if (startContainer.nodeType === Node.ELEMENT_NODE) {
            const nodeAfter =
              startOffset < startContainer.childNodes.length
                ? startContainer.childNodes[startOffset]
                : null;
            if (isNonEditableWidget(nodeAfter)) {
              removeWidget(nodeAfter as HTMLElement);
              return;
            }
            const sibAfter = startContainer.nextSibling;
            if (isNonEditableWidget(sibAfter)) {
              removeWidget(sibAfter as HTMLElement);
              return;
            }
          }

          if (startContainer.nodeType === Node.TEXT_NODE) {
            const textLen = (startContainer as Text).length;
            if (startOffset === textLen) {
              const next = startContainer.nextSibling;
              if (isNonEditableWidget(next)) {
                removeWidget(next as HTMLElement);
                return;
              }
              const parentNext = startContainer.parentElement?.nextSibling;
              if (isNonEditableWidget(parentNext ?? null)) {
                removeWidget(parentNext as HTMLElement);
                return;
              }
            }
          }
        }
      }

      saveSelection();
    };

    const { theme } = useThemeContext();
    // ── Render ──────────────────────────────────────────────────────────────
    return (
      <>
        <style>{MATH_EDITOR_CSS}</style>

        <div
          className={`mte-editor-shell${showPanel ? " with-panel" : ""} bg-card`}
        >
          {/* ── Editor section ── */}
          <div className="mte-editor-section">
            <div className="mte-editor-wrapper border-border!">
              {/* Toolbar */}
              <div
                className={`mte-toolbar ${theme !== "light" && "bg-dark-3!"} border-border!`}
              >
                <select
                  className="mte-tb-select bg-card! text-foreground! border-border!"
                  value={headingVal}
                  onChange={(e) => {
                    const v = e.target.value;
                    setHeadingVal(v);
                    const editor = editorRef.current;
                    if (editor) {
                      editor.focus();
                      document.execCommand("formatBlock", false, v || "p");
                      updateStats();
                    }
                  }}
                >
                  <option value="">Paragraphe</option>
                  <option value="h1">Titre 1</option>
                  <option value="h2">Titre 2</option>
                  <option value="h3">Titre 3</option>
                </select>
                <div className="mte-tb-sep bg-border!" />

                <button
                  className={`mte-tb${tbBold ? " active" : ""}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("bold");
                  }}
                  title="Gras (Ctrl+B)"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
                    <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
                  </svg>
                </button>
                <button
                  className={`mte-tb${tbItalic ? " active" : ""}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("italic");
                  }}
                  title="Italique (Ctrl+I)"
                >
                  <svg viewBox="0 0 24 24">
                    <line x1="19" y1="4" x2="10" y2="4" />
                    <line x1="14" y1="20" x2="5" y2="20" />
                    <line x1="15" y1="4" x2="9" y2="20" />
                  </svg>
                </button>
                <button
                  className={`mte-tb${tbUnderline ? " active" : ""}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("underline");
                  }}
                  title="Souligné (Ctrl+U)"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
                    <line x1="4" y1="21" x2="20" y2="21" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("strikeThrough");
                  }}
                  title="Barré"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M16 4H9a3 3 0 0 0-2.83 4" />
                    <path d="M14 12a4 4 0 0 1 0 8H6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                  </svg>
                </button>

                {/* Text color */}
                <div className="mte-tb-color-wrap">
                  <button
                    className="mte-tb mte-tb-color"
                    title="Couleur du texte"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      saveSelection();
                      textColorInputRef.current?.click();
                    }}
                  >
                    <span
                      className="mte-color-A"
                      style={{ borderBottomColor: textColor }}
                    >
                      A
                    </span>
                  </button>
                  <input
                    ref={textColorInputRef}
                    type="color"
                    className="mte-hidden-color-input"
                    value={textColor}
                    onInput={(e) =>
                      setTextColor((e.target as HTMLInputElement).value)
                    }
                    onChange={(e) => applyTextColor(e.target.value)}
                  />
                </div>

                {/* Highlight */}
                <div
                  className="mte-tb-color-wrap"
                  style={{ position: "relative" }}
                >
                  <button
                    className="mte-tb mte-tb-color"
                    title="Surligner"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      saveSelection();
                      setShowHighlightPicker((p) => !p);
                      setShowColorPicker(false);
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      <line
                        x1="2"
                        y1="22"
                        x2="22"
                        y2="22"
                        stroke={highlightColor}
                        strokeWidth="3"
                      />
                    </svg>
                  </button>
                  {showHighlightPicker && (
                    <div
                      className="mte-color-picker"
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      {[
                        "#fef08a",
                        "#bbf7d0",
                        "#bfdbfe",
                        "#fecaca",
                        "#fed7aa",
                        "#e9d5ff",
                        "#ffffff",
                        "transparent",
                      ].map((c) => (
                        <button
                          key={c}
                          className="mte-color-swatch"
                          style={{
                            background:
                              c === "transparent"
                                ? "linear-gradient(135deg,#fff 45%,#f00 45%,#f00 55%,#fff 55%)"
                                : c,
                            border: "1px solid #e5e7eb",
                          }}
                          onMouseDown={() =>
                            applyHighlight(
                              c === "transparent" ? "transparent" : c,
                            )
                          }
                          title={c === "transparent" ? "Aucun" : c}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="mte-tb-sep bg-border!" />

                {/* Align */}
                {(
                  [
                    "justifyLeft",
                    "justifyCenter",
                    "justifyRight",
                    "justifyFull",
                  ] as const
                ).map((cmd, i) => {
                  const icons = [
                    <svg key="l" viewBox="0 0 24 24">
                      <line x1="17" y1="10" x2="3" y2="10" />
                      <line x1="21" y1="6" x2="3" y2="6" />
                      <line x1="21" y1="14" x2="3" y2="14" />
                      <line x1="17" y1="18" x2="3" y2="18" />
                    </svg>,
                    <svg key="c" viewBox="0 0 24 24">
                      <line x1="21" y1="6" x2="3" y2="6" />
                      <line x1="17" y1="10" x2="7" y2="10" />
                      <line x1="21" y1="14" x2="3" y2="14" />
                      <line x1="17" y1="18" x2="7" y2="18" />
                    </svg>,
                    <svg key="r" viewBox="0 0 24 24">
                      <line x1="21" y1="6" x2="3" y2="6" />
                      <line x1="21" y1="10" x2="11" y2="10" />
                      <line x1="21" y1="14" x2="3" y2="14" />
                      <line x1="21" y1="18" x2="11" y2="18" />
                    </svg>,
                    <svg key="j" viewBox="0 0 24 24">
                      <line x1="21" y1="6" x2="3" y2="6" />
                      <line x1="21" y1="10" x2="3" y2="10" />
                      <line x1="21" y1="14" x2="3" y2="14" />
                      <line x1="21" y1="18" x2="3" y2="18" />
                    </svg>,
                  ];
                  return (
                    <button
                      key={cmd}
                      className="mte-tb"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        execCmd(cmd);
                      }}
                    >
                      {icons[i]}
                    </button>
                  );
                })}

                <div className="mte-tb-sep bg-border!" />

                {/* Lists */}
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    saveSelection();
                    toggleList("UL");
                  }}
                  title="Liste à puces"
                >
                  <svg viewBox="0 0 24 24">
                    <line x1="9" y1="6" x2="20" y2="6" />
                    <line x1="9" y1="12" x2="20" y2="12" />
                    <line x1="9" y1="18" x2="20" y2="18" />
                    <circle
                      cx="4"
                      cy="6"
                      r="1.3"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle
                      cx="4"
                      cy="12"
                      r="1.3"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle
                      cx="4"
                      cy="18"
                      r="1.3"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    saveSelection();
                    toggleList("OL");
                  }}
                  title="Liste numérotée"
                >
                  <svg viewBox="0 0 24 24">
                    <line x1="10" y1="6" x2="21" y2="6" />
                    <line x1="10" y1="12" x2="21" y2="12" />
                    <line x1="10" y1="18" x2="21" y2="18" />
                    <path d="M4 6h1v4" strokeWidth="1.5" />
                    <path d="M4 10h2" strokeWidth="1.5" />
                    <path
                      d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>

                <div className="mte-tb-sep bg-border!" />

                {/* Extra formatting */}
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    insertBlockquote();
                  }}
                  title="Citation"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    insertInlineCode();
                  }}
                  title="Code inline"
                >
                  <svg viewBox="0 0 24 24">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    insertCodeBlock();
                  }}
                  title="Bloc de code"
                >
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="9" y1="9" x2="15" y2="9" />
                    <line x1="9" y1="12" x2="15" y2="12" />
                    <line x1="9" y1="15" x2="13" y2="15" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    openLinkModal();
                  }}
                  title="Insérer un lien"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    saveSelection();
                    setShowTableModal(true);
                  }}
                  title="Insérer un tableau"
                >
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="15" x2="21" y2="15" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <line x1="15" y1="3" x2="15" y2="21" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    insertHorizontalRule();
                  }}
                  title="Ligne horizontale"
                >
                  <svg viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2.5" />
                  </svg>
                </button>

                <div className="mte-tb-sep bg-border!" />

                {/* Blank & Sigma */}
                {showDropZones && (
                  <button
                    className="mte-tb mte-tb-blank"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      saveSelection();
                      insertDropZoneAtCursor();
                    }}
                    title="Insérer un blanc"
                  >
                    ⬜ Blanc
                  </button>
                )}
                <button
                  className="mte-tb mte-tb-sigma"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setActiveTab("equations");
                  }}
                  title="Équation (Σ)"
                >
                  Σ
                </button>

                <div className="mte-tb-sep bg-border!" />

                {/* Undo/Redo */}
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("undo");
                  }}
                  title="Annuler"
                >
                  <svg viewBox="0 0 24 24">
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 .49-5.51" />
                  </svg>
                </button>
                <button
                  className="mte-tb"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd("redo");
                  }}
                  title="Rétablir"
                >
                  <svg viewBox="0 0 24 24">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-.49-5.51" />
                  </svg>
                </button>
              </div>

              {/* Editable area */}
              <div
                ref={editorRef}
                className="mte-editor-area text-foreground!"
                contentEditable
                suppressContentEditableWarning
                data-placeholder={placeholder}
                onInput={() => {
                  updateStats();
                  updateToolbarState();
                }}
                onKeyUp={updateToolbarState}
                onMouseUp={() => {
                  updateToolbarState();
                  saveSelection();
                }}
                onKeyDown={handleEditorKeyDown}
                onBlur={saveSelection}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleEditorDrop}
              />

              {/* Footer */}
              <div
                className={`mte-editor-footer ${theme !== "light" && "bg-dark-3!"} border-border!`}
              >
                <span>
                  Mots : {stats.words} &nbsp;&nbsp; Caractères : {stats.chars}
                </span>
                <span className="mte-editor-footer-hint">
                  Cliquez sur une équation pour l'éditer
                </span>
              </div>
            </div>
          </div>

          {/* ── Right math panel ── */}
          {showPanel && (
            <div className="mte-right-panel ">
              <div
                className={`mte-panel-card ${theme !== "light" && "bg-dark-4!"} border-border!`}
              >
                <div
                  className={`mte-tabs mte-panel-card ${theme !== "light" && "bg-dark-3!"} border-border!`}
                >
                  {(
                    [
                      "symbols",
                      "structures",
                      ...(showDropZones ? ["blanks"] : []),
                      "equations",
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab}
                      className={`mte-tab-btn${activeTab === tab ? (theme === "light" ? " active" : " active bg-dark-4!") : ""}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab === "symbols"
                        ? "Symboles"
                        : tab === "structures"
                          ? "Structures"
                          : tab === "blanks"
                            ? "Blancs"
                            : "Équation"}
                    </button>
                  ))}
                </div>

                {activeTab === "symbols" && (
                  <div className="mte-tab-pane">
                    <p className="mte-panel-section-title">Symboles courants</p>
                    <SymbolGrid
                      symbols={SYMBOLS_COMMON}
                      katexReady={katexReady}
                      onInsert={insertMathInline}
                    />
                    <p className="mte-panel-section-title">Lettres grecques</p>
                    <SymbolGrid
                      symbols={SYMBOLS_GREEK}
                      katexReady={katexReady}
                      onInsert={insertMathInline}
                    />
                    <p className="mte-panel-section-title">
                      Opérateurs &amp; Relations
                    </p>
                    <SymbolGrid
                      symbols={SYMBOLS_OPS}
                      katexReady={katexReady}
                      onInsert={insertMathInline}
                    />
                    <p className="mte-panel-section-title">
                      Flèches &amp; Logique
                    </p>
                    <SymbolGrid
                      symbols={SYMBOLS_ARROWS}
                      katexReady={katexReady}
                      onInsert={insertMathInline}
                    />
                  </div>
                )}

                {activeTab === "structures" && (
                  <div className="mte-tab-pane">
                    <p className="mte-panel-section-title">
                      Modèles d'équations
                    </p>
                    <div className="mte-structure-grid">
                      {STRUCTURES.map(({ label, tex }) => (
                        <button
                          key={label}
                          className="mte-structure-btn"
                          onClick={() => {
                            setEqInput(tex);
                            setActiveTab("equations");
                          }}
                        >
                          <span className="s-label">{label}</span>
                          <span className="s-tex">
                            {tex.slice(0, 20)}
                            {tex.length > 20 ? "…" : ""}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "blanks" && showDropZones && (
                  <div className="mte-tab-pane">
                    <p className="mte-blanks-hint">
                      Faites glisser un élément dans un espace vide pour le
                      remplir.
                    </p>
                    <div className="mte-blanks-grid">
                      {BLANKS.map((label) => (
                        <div
                          key={label}
                          className="mte-blank-chip"
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData("text/blank", label);
                            e.dataTransfer.effectAllowed = "copy";
                            setTimeout(
                              () =>
                                ((e.target as HTMLElement).style.opacity =
                                  "0.5"),
                              0,
                            );
                          }}
                          onDragEnd={(e) => {
                            (e.target as HTMLElement).style.opacity = "1";
                          }}
                        >
                          <span className="mte-grip">⠿</span>
                          {label}
                        </div>
                      ))}
                    </div>
                    <button
                      className="mte-insert-blank-btn"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        saveSelection();
                      }}
                      onClick={insertDropZoneAtCursor}
                    >
                      + Insérer un espace vide
                    </button>
                  </div>
                )}

                {activeTab === "equations" && (
                  <div className="mte-tab-pane">
                    <p className="mte-panel-section-title">
                      Éditeur d'équation LaTeX
                    </p>
                    <textarea
                      className="mte-eq-textarea"
                      placeholder={"Ex: \\frac{a}{b}\n    x^2 + y^2 = r^2"}
                      rows={3}
                      value={eqInput}
                      onChange={(e) => setEqInput(e.target.value)}
                    />
                    <div className="mte-eq-preview-box">
                      {eqPreviewHtml ? (
                        <span
                          dangerouslySetInnerHTML={{ __html: eqPreviewHtml }}
                        />
                      ) : eqPreviewError ? (
                        <span className="mte-eq-preview-error">
                          ⚠ Erreur : {eqPreviewError}
                        </span>
                      ) : (
                        <span className="mte-eq-preview-placeholder">
                          Aperçu de l'équation...
                        </span>
                      )}
                    </div>
                    {showUpdateBtn && (
                      <button
                        className="mte-update-eq-btn"
                        onClick={updateCurrentMath}
                      >
                        ✓ Mettre à jour l'équation
                      </button>
                    )}
                    <div className="mte-insert-eq-row">
                      <button
                        className="mte-insert-eq-btn"
                        onClick={() => insertEquation(false)}
                        title="Inline"
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                        Inline
                      </button>
                      <button
                        className="mte-insert-eq-btn"
                        onClick={() => insertEquation(true)}
                        title="Bloc"
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                        Bloc
                      </button>
                    </div>
                    <hr className="mte-panel-div" />
                    <p className="mte-panel-section-title">Modèles rapides</p>
                    <div className="mte-template-grid">
                      {STRUCTURES.slice(0, 10).map(({ label, tex }) => (
                        <button
                          key={label}
                          className="mte-template-btn"
                          title={tex}
                          onClick={() => setEqInput(tex)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Link modal */}
        {showLinkModal && (
          <div
            className="mte-modal-overlay"
            onClick={() => setShowLinkModal(false)}
          >
            <div className="mte-modal" onClick={(e) => e.stopPropagation()}>
              <div className="mte-modal-header">
                <span className="mte-modal-title">Insérer un lien</span>
                <button
                  className="mte-modal-close"
                  onClick={() => setShowLinkModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="mte-modal-body">
                <label className="mte-modal-label">Texte du lien</label>
                <input
                  className="mte-field-input"
                  placeholder="Texte affiché"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                />
                <label className="mte-modal-label" style={{ marginTop: 12 }}>
                  URL
                </label>
                <input
                  className="mte-field-input"
                  placeholder="https://..."
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                />
              </div>
              <div className="mte-modal-footer">
                <button
                  className="mte-btn"
                  onClick={() => setShowLinkModal(false)}
                >
                  Annuler
                </button>
                <button
                  className="mte-btn mte-btn-primary"
                  onClick={insertLink}
                >
                  Insérer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table modal */}
        {showTableModal && (
          <div
            className="mte-modal-overlay"
            onClick={() => setShowTableModal(false)}
          >
            <div className="mte-modal" onClick={(e) => e.stopPropagation()}>
              <div className="mte-modal-header">
                <span className="mte-modal-title">Insérer un tableau</span>
                <button
                  className="mte-modal-close"
                  onClick={() => setShowTableModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="mte-modal-body">
                <div className="mte-table-grid-picker">
                  {Array.from({ length: 6 }, (_, r) =>
                    Array.from({ length: 6 }, (_, c) => (
                      <div
                        key={`${r}-${c}`}
                        className={`mte-table-cell-pick${
                          r < tableRows && c < tableCols ? " selected" : ""
                        }`}
                        onMouseEnter={() => {
                          setTableRows(r + 1);
                          setTableCols(c + 1);
                        }}
                        onClick={insertTable}
                      />
                    )),
                  )}
                </div>
                <p className="mte-table-pick-label">
                  {tableRows} × {tableCols}
                </p>
                <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                  <div style={{ flex: 1 }}>
                    <label className="mte-modal-label">Lignes</label>
                    <input
                      className="mte-field-input"
                      type="number"
                      min={1}
                      max={20}
                      value={tableRows}
                      onChange={(e) => setTableRows(Number(e.target.value))}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="mte-modal-label">Colonnes</label>
                    <input
                      className="mte-field-input"
                      type="number"
                      min={1}
                      max={10}
                      value={tableCols}
                      onChange={(e) => setTableCols(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>
              <div className="mte-modal-footer">
                <button
                  className="mte-btn"
                  onClick={() => setShowTableModal(false)}
                >
                  Annuler
                </button>
                <button
                  className="mte-btn mte-btn-primary"
                  onClick={insertTable}
                >
                  Insérer
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  },
);

MathEditor.displayName = "MathEditor";
export default MathEditor;

// ── CSS ───────────────────────────────────────────────────────────────────────

export const MATH_EDITOR_CSS = `
.mte-editor-shell { display: flex; gap: 24px; align-items: flex-start; }
.mte-editor-shell.with-panel .mte-editor-section { flex: 1; min-width: 0; }
.mte-editor-shell:not(.with-panel) .mte-editor-section { width: 100%; }

.mte-editor-wrapper { border: 1.5px solid #e5e7eb; border-radius: 10px; overflow: hidden; transition: border-color .15s; }
.mte-editor-wrapper:focus-within { border-color: #5b50f0; }

.mte-toolbar { display: flex; align-items: center; gap: 2px; padding: 8px 12px; background: #f9fafb; border-bottom: 1px solid #e5e7eb; flex-wrap: wrap; row-gap: 4px; }
.mte-tb { width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: none; background: transparent; border-radius: 6px; cursor: pointer; color: #6b7280; font-size: 13px; font-weight: 600; transition: all .12s; flex-shrink: 0; font-family: inherit; }
.mte-tb:hover { background: #ebe8ff; color: #5b50f0; }
.mte-tb.active { background: #ede9ff; color: #5b50f0; }
.mte-tb svg { width: 14px; height: 14px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
.mte-tb-sep { width: 1.5px; height: 20px; background: #e5e7eb; margin: 0 3px; flex-shrink: 0; }
.mte-tb-select { height: 30px; padding: 0 6px; border: 1px solid #e5e7eb; border-radius: 6px; background: #fff; color: #374151; font-size: 12px; font-family: inherit; cursor: pointer; outline: none; }
.mte-tb-sigma { font-size: 17px; font-weight: 400; width: 30px; height: 30px; font-family: 'Times New Roman', serif; }
.mte-tb-blank { width: auto; padding: 0 8px; font-size: 11px; }

.mte-editor-area { min-height: 280px; max-height: 480px; overflow-y: auto; padding: 22px 24px; outline: none; font-size: 15px; line-height: 1.85; color: #111827; cursor: text; }
.mte-editor-area:empty::before { content: attr(data-placeholder); color: #d1d5db; pointer-events: none; }
.mte-editor-area h1 { font-size: 24px; font-weight: 700; margin: .8em 0 .35em; }
.mte-editor-area h2 { font-size: 20px; font-weight: 600; margin: .8em 0 .35em; }
.mte-editor-area h3 { font-size: 17px; font-weight: 600; margin: .8em 0 .35em; }
.mte-editor-area p { margin: .3em 0; }
.mte-editor-area blockquote { border-left: 3px solid #5b50f0; padding-left: 14px; color: #6b7280; font-style: italic; margin: 10px 0; }
.mte-editor-area a { color: #5b50f0; text-decoration: underline; }
.mte-editor-area hr { border: none; border-top: 2px solid #e5e7eb; margin: 18px 0; }
.mte-editor-area .mte-inline-code, .mte-editor-area code { background: #f3f4f6; color: #e11d48; font-family: 'Courier New', monospace; font-size: .88em; padding: 1px 5px; border-radius: 4px; border: 1px solid #e5e7eb; }
.mte-editor-area .mte-code-block, .mte-editor-area pre { background: #1e1e2e; color: #cdd6f4; font-family: 'Courier New', monospace; font-size: 13px; padding: 16px 20px; border-radius: 8px; margin: 12px 0; overflow-x: auto; line-height: 1.7; border: 1px solid #313244; white-space: pre; }
.mte-editor-area ul, .mte-editor-area .mte-ul { list-style-type: disc; padding-left: 1.7em; margin: .5em 0; }
.mte-editor-area ol, .mte-editor-area .mte-ol { list-style-type: decimal; padding-left: 1.7em; margin: .5em 0; }
.mte-editor-area li { margin: .2em 0; padding-left: .2em; display: list-item; }

.mte-math-inline { display: inline; cursor: pointer; color: #5b50f0; padding: 1px 2px; border-radius: 3px; transition: background .12s; }
.mte-math-inline:hover { background: #ede9ff; }
.mte-math-inline .katex { font-size: 1.05em; }
.mte-math-block { display: block; text-align: center; margin: 18px 0; padding: 14px 20px; background: #f8f7ff; border: 1.5px solid #ddd8ff; border-radius: 8px; cursor: pointer; transition: border-color .15s, background .15s; position: relative; }
.mte-math-block:hover { border-color: #5b50f0; background: #ede9ff; }
.mte-math-block .katex-display { margin: 0; }
.mte-math-block .katex { font-size: 1.3em; color: #5b50f0; }
.mte-edit-hint { position: absolute; top: 6px; right: 8px; font-size: 10px; color: #c4b5f8; opacity: 0; transition: opacity .15s; }
.mte-math-block:hover .mte-edit-hint { opacity: 1; }

.mte-drop-zone { display: inline-flex; align-items: center; justify-content: center; min-width: 110px; height: 34px; padding: 0 14px; border: 1.5px dashed #c4b5f8; border-radius: 7px; background: #faf8ff; color: #c4b5f8; font-size: 12px; font-weight: 500; margin: 0 5px; vertical-align: middle; transition: all .15s; cursor: default; user-select: none; }
.mte-drop-zone.drag-over { background: #ede9ff; border-color: #5b50f0; color: #5b50f0; }
.mte-drop-zone.filled { background: #5b50f0; border-color: #5b50f0; border-style: solid; color: #fff; font-size: 13px; }

.mte-editor-footer { display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; background: #f9fafb; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; }
.mte-editor-footer-hint { color: #c4b5f8; font-size: 11px; }

.mte-table-wrapper { overflow-x: auto; margin: 14px 0; }
.mte-table { border-collapse: collapse; width: 100%; font-size: 14px; }
.mte-table th, .mte-table td { border: 1px solid #e5e7eb; padding: 8px 12px; text-align: left; min-width: 80px; outline: none; }
.mte-table th { background: #f3f4f6; font-weight: 600; color: #374151; }
.mte-table td:focus, .mte-table th:focus { background: #ede9ff; border-color: #5b50f0; }
.mte-table tr:nth-child(even) td { background: #fafafa; }

.mte-right-panel { width: 300px; flex-shrink: 0; position: sticky; top: 0; align-self: flex-start; max-height: 65vh; overflow-y: auto; }
.mte-panel-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.07); }
.mte-tabs { display: flex; border-bottom: 1px solid #e5e7eb; background: #f9fafb; }
.mte-tab-btn { flex: 1; padding: 10px 4px; font-size: 12px; font-weight: 500; color: #9ca3af; cursor: pointer; border: none; background: transparent; border-bottom: 2px solid transparent; transition: all .15s; font-family: inherit; }
.mte-tab-btn:hover { color: #374151; }
.mte-tab-btn.active { color: #5b50f0; border-bottom-color: #5b50f0; background: #fff; }
.mte-tab-pane { padding: 16px; }
.mte-panel-section-title { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #9ca3af; margin: 0 0 10px; }
.mte-sym-grid { display: grid; grid-template-columns: repeat(5,1fr); gap: 5px; margin-bottom: 16px; }
.mte-sym-btn { height: 36px; display: flex; align-items: center; justify-content: center; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; cursor: pointer; font-size: 14px; transition: all .13s; color: #374151; user-select: none; }
.mte-sym-btn:hover { background: #ede9ff; border-color: #c4b5f8; color: #5b50f0; transform: scale(1.05); }
.mte-structure-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.mte-structure-btn { padding: 10px 8px; border: 1px solid #e5e7eb; border-radius: 6px; background: #f9fafb; cursor: pointer; transition: all .13s; text-align: center; font-family: inherit; }
.mte-structure-btn:hover { background: #ede9ff; border-color: #c4b5f8; }
.mte-structure-btn .s-label { font-size: 11px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px; }
.mte-structure-btn .s-tex { font-size: 10px; color: #9ca3af; font-family: monospace; }
.mte-blanks-hint { font-size: 12px; color: #9ca3af; line-height: 1.55; margin-bottom: 14px; }
.mte-blanks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px; }
.mte-blank-chip { display: flex; align-items: center; gap: 7px; background: #ede9ff; border: 1.5px dashed #5b50f0; border-radius: 8px; padding: 9px 12px; cursor: grab; color: #5b50f0; font-size: 13px; font-weight: 500; user-select: none; transition: all .13s; }
.mte-blank-chip:hover { background: #ddd8ff; }
.mte-blank-chip:active { cursor: grabbing; transform: scale(.96); }
.mte-grip { font-size: 13px; opacity: .45; }
.mte-insert-blank-btn { width: 100%; padding: 9px; border-radius: 6px; border: 1.5px dashed #c4b5f8; background: transparent; color: #5b50f0; font-size: 12px; font-weight: 500; cursor: pointer; transition: all .15s; font-family: inherit; }
.mte-insert-blank-btn:hover { background: #ede9ff; border-style: solid; }
.mte-eq-textarea { width: 100%; padding: 10px 12px; border: 1.5px solid #e5e7eb; border-radius: 6px; font-size: 13px; font-family: 'Courier New', monospace; color: #111827; background: #f9fafb; outline: none; resize: vertical; min-height: 72px; line-height: 1.6; transition: border-color .15s; box-sizing: border-box; }
.mte-eq-textarea:focus { border-color: #5b50f0; background: #fff; }
.mte-eq-preview-box { min-height: 56px; padding: 12px 16px; background: #f8f7ff; border: 1px solid #ddd8ff; border-radius: 6px; text-align: center; display: flex; align-items: center; justify-content: center; font-size: 18px; margin: 10px 0; }
.mte-eq-preview-box .katex { color: #5b50f0; }
.mte-eq-preview-placeholder { color: #d1d5db; font-size: 12px; }
.mte-eq-preview-error { color: #ef4444; font-size: 11px; font-family: monospace; text-align: left; }
.mte-template-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 12px; }
.mte-template-btn { padding: 7px 6px; border: 1px solid #e5e7eb; border-radius: 6px; background: #f9fafb; cursor: pointer; font-size: 11px; color: #6b7280; text-align: center; transition: all .13s; font-family: 'Courier New', monospace; }
.mte-template-btn:hover { background: #ede9ff; border-color: #c4b5f8; color: #5b50f0; }
.mte-insert-eq-row { display: flex; gap: 8px; margin-top: 10px; }
.mte-insert-eq-btn { flex: 1; padding: 10px 8px; border-radius: 6px; border: none; background: #5b50f0; color: #fff; font-size: 12px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all .15s; font-family: inherit; }
.mte-insert-eq-btn:hover { background: #4a3fd4; }
.mte-insert-eq-btn svg { width: 13px; height: 13px; stroke: currentColor; fill: none; stroke-width: 2; flex-shrink: 0; }
.mte-update-eq-btn { width: 100%; padding: 9px; border-radius: 6px; border: none; background: #059669; color: #fff; font-size: 12px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all .15s; font-family: inherit; margin-top: 6px; }
.mte-update-eq-btn:hover { background: #047857; }
.mte-panel-div { border: none; border-top: 1px solid #f3f4f6; margin: 14px -16px; }
.mte-tb-color-wrap { position: relative; display: flex; align-items: center; }
.mte-color-A { font-size: 14px; font-weight: 700; border-bottom: 3px solid currentColor; line-height: 1; display: inline-block; color: inherit; }
.mte-hidden-color-input { position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%); width: 0; height: 0; opacity: 0; border: none; padding: 0; cursor: pointer; pointer-events: none; }
.mte-color-picker { position: absolute; top: 36px; left: 0; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px; display: grid; grid-template-columns: repeat(4, 24px); gap: 5px; z-index: 999; box-shadow: 0 4px 16px rgba(0,0,0,.12); }
.mte-color-swatch { width: 24px; height: 24px; border-radius: 4px; cursor: pointer; transition: transform .12s; padding: 0; }
.mte-color-swatch:hover { transform: scale(1.15); }

.mte-btn { padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1.5px solid #e5e7eb; background: #fff; color: #374151; transition: all .15s; font-family: inherit; }
.mte-btn:hover { background: #f3f4f6; border-color: #d1d5db; }
.mte-btn-primary { background: #5b50f0; color: #fff; border-color: #5b50f0; }
.mte-btn-primary:hover { background: #4a3fd4; border-color: #4a3fd4; }
.mte-field-input { width: 100%; padding: 10px 14px; border: 1.5px solid #e5e7eb; border-radius: 6px; font-size: 14px; color: #111827; background: #fff; outline: none; transition: border-color .15s; font-family: inherit; box-sizing: border-box; }
.mte-field-input:focus { border-color: #5b50f0; }

.mte-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; z-index: 9999; }
.mte-modal { background: #fff; border-radius: 12px; width: 380px; max-width: 95vw; box-shadow: 0 20px 60px rgba(0,0,0,.2); overflow: hidden; }
.mte-modal-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid #e5e7eb; }
.mte-modal-title { font-size: 15px; font-weight: 600; color: #111827; }
.mte-modal-close { border: none; background: transparent; font-size: 20px; cursor: pointer; color: #9ca3af; line-height: 1; }
.mte-modal-close:hover { color: #374151; }
.mte-modal-body { padding: 20px; }
.mte-modal-label { display: block; font-size: 12px; font-weight: 600; color: #6b7280; margin-bottom: 6px; }
.mte-modal-footer { display: flex; gap: 10px; justify-content: flex-end; padding: 14px 20px; border-top: 1px solid #e5e7eb; background: #f9fafb; }
.mte-table-grid-picker { display: grid; grid-template-columns: repeat(6, 28px); gap: 3px; margin-bottom: 10px; }
.mte-table-cell-pick { width: 28px; height: 28px; border: 1.5px solid #e5e7eb; border-radius: 3px; cursor: pointer; transition: all .1s; background: #f9fafb; }
.mte-table-cell-pick.selected { background: #ede9ff; border-color: #5b50f0; }
.mte-table-cell-pick:hover { background: #ede9ff; border-color: #5b50f0; }
.mte-table-pick-label { font-size: 12px; color: #6b7280; font-weight: 500; text-align: center; }

.mte-right-panel::-webkit-scrollbar, .mte-editor-area::-webkit-scrollbar, .mte-tab-pane::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
`;
