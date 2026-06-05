import { useEffect, useRef, useState } from "react";
import type { TheoremType } from "../types";
import { loadKatex } from "@/features/admin/components/MathEditor";
import { useThemeContext } from "@/app/context/ThemeContext";
import { getStyleHighlight } from "@/shared/constants";

export function TheoremViewer({ data }: { data: TheoremType }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(() => !!window.katex);
  const { theme } = useThemeContext();

  useEffect(() => {
    if (!window.katex) {
      loadKatex().then(() => setReady(true));
    }
  }, []);

  useEffect(() => {
    if (!ready || !containerRef.current) return;
    containerRef.current.innerHTML = data?.content;

    // Re-render any raw .math-inline / .math-block nodes whose KaTeX was lost
    containerRef.current
      .querySelectorAll<HTMLElement>(
        ".mte-math-inline[data-tex], .mte-math-block[data-tex]",
      )
      .forEach((el) => {
        const tex = el.dataset.tex || "";
        const isBlock = el.classList.contains("mte-math-block");
        try {
          const hint = el.querySelector(".mte-edit-hint");
          el.innerHTML = window.katex.renderToString(tex, {
            throwOnError: false,
            displayMode: isBlock,
          });
          if (hint) el.appendChild(hint as HTMLElement);
        } catch {
          /* leave as-is */
        }
      });

    // Make all interactive/editable elements read-only but still selectable
    containerRef.current
      .querySelectorAll<HTMLElement>("table, pre, code, [contenteditable]")
      .forEach((el) => {
        el.setAttribute("contenteditable", "false");
      });
  }, [ready, data?.content]);

  if (!ready) return <div className="mte-viewer-loading">Chargement…</div>;
  const highlightsColor = getStyleHighlight(theme);

  return (
    <>
      <style>{VIEWER_CSS}</style>
      <article className="mte-viewer rounded-lg mt-4! pb-5 bg-card">
        <header className="mte-viewer-header">
          <h1 className="mte-viewer-title text-foreground!">{data?.title}</h1>
          <div className="mte-viewer-meta">
            {data?.category && (
              <span className="mte-viewer-badge">{data?.category}</span>
            )}
            {data?.tags?.map((t) => (
              <span key={t.id} className="mte-viewer-tag">
                {t.label}
              </span>
            ))}
            <span className="mte-viewer-stats">
              {data?.wordCount} mots · {data?.charCount} caractères
            </span>
            <span className="mte-viewer-date">
              {new Date(data?.createdAt).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </header>
        <div className="px-10">
          {data.image?.url && (
            <div className="w-full overflow-hidden flex-center mb-3">
              <img
                src={`${import.meta.env.VITE_STRAPI_URL}${data.image?.url}`}
                alt="theorem"
                className={`mx-auto h-60 my-3 ${theme !== "light" && "bg-white! rounded-lg"} `}
              />
            </div>
          )}
          <p className="text-base text-gray-500 font-medium">
            {data?.description}
          </p>
          <h3 className="text-2xl font-medium mt-5">Explanation</h3>
          <div ref={containerRef} className="mte-viewer-body" />
          <div>
            {data.highlights?.map((el) => (
              <div
                className={`${highlightsColor.boxStyle} ${highlightsColor.colors[el.type].extraStyle} whitespace-pre-wrap flex items-center justify-between px-5 py-3`}
                style={{
                  backgroundColor: highlightsColor.colors[el.type].bgColor,
                  color: highlightsColor.colors[el.type].textColor,
                }}
              >
                <span>{el.value}</span>
              </div>
            ))}
          </div>
          <div className="p-6">
            <div className="aspect-video max-w-xl mx-auto">
              <iframe
                className="w-full h-full rounded-lg"
                src={data.explanationVideoURL}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export const VIEWER_CSS = `
.mte-viewer {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  margin: 0 auto;
  border-radius: 12px;
  overflow: hidden;
}
.mte-viewer-loading { padding: 32px; text-align: center; color: #9ca3af; font-size: 14px; }
.mte-viewer-header { padding: 28px 32px 20px; border-bottom: 1px solid #f3f4f6; }
.mte-viewer-title { font-size: 26px; font-weight: 700; color: #111827; margin: 0 0 12px; }
.mte-viewer-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 12px; }
.mte-viewer-badge {
  background: #5b50f0; color: #fff;
  border-radius: 20px; padding: 3px 12px; font-weight: 600;
}
.mte-viewer-tag {
  background: #ede9ff; color: #5b50f0;
  border-radius: 20px; padding: 3px 10px; font-weight: 500;
}
.mte-viewer-stats { color: #9ca3af; margin-left: 4px; }
.mte-viewer-date { color: #9ca3af; margin-left: auto; }

/* ── Read-only body: text is selectable, no edit caret ever appears ── */
.mte-viewer-body {
  padding: 10px 0 10px;
   line-height: 1.85; color: #6a7282;
  caret-color: transparent;
  -webkit-user-modify: read-only;
}
.mte-viewer-body h1 { font-size: 24px; font-weight: 700; color: #111827; margin: .9em 0 .35em; }
.mte-viewer-body h2 { font-size: 20px; font-weight: 600; color: #111827; margin: .9em 0 .35em; }
.mte-viewer-body h3 { font-size: 17px; font-weight: 600; color: #111827; margin: .8em 0 .3em; }
.mte-viewer-body p { margin: .35em 0; }
.mte-viewer-body blockquote { border-left: 3px solid #5b50f0; padding-left: 16px; color: #6b7280; font-style: italic; margin: 12px 0; }
.mte-viewer-body a { color: #5b50f0; text-decoration: underline; }
.mte-viewer-body hr { border: none; border-top: 2px solid #e5e7eb; margin: 20px 0; }
.mte-viewer-body ul, .mte-viewer-body ol { padding-left: 1.6em; margin: .6em 0; }
.mte-viewer-body li { margin: .25em 0; }

/* code & pre: selectable, no caret, no edit cursor */
.mte-viewer-body code {
  background: #f3f4f6; color: #e11d48;
  font-family: 'Courier New', monospace; font-size: 1em;
  padding: 1px 5px; border-radius: 4px; border: 1px solid #e5e7eb;
  user-select: text; -webkit-user-select: text;
  caret-color: transparent;
  cursor: text;
  outline: none;
}
.mte-viewer-body pre {
  background: #1e1e2e; color: #cdd6f4;
  font-family: 'Courier New', monospace; font-size: 16px;
  padding: 16px 20px; border-radius: 8px; margin: 14px 0;
  overflow-x: auto; line-height: 1.7; border: 1px solid #313244;
  user-select: text; -webkit-user-select: text;
  caret-color: transparent;
  cursor: text;
  outline: none;
}

/* table: selectable, no caret, no edit cursor */
.mte-viewer-body table {
  border-collapse: collapse; width: 100%; font-size: 16px; margin: 14px 0;
  user-select: text; -webkit-user-select: text;
  caret-color: transparent;
  cursor: text;
  outline: none;
}
.mte-viewer-body th, .mte-viewer-body td { border: 1px solid #e5e7eb; padding: 8px 12px; text-align: left; }
.mte-viewer-body th { background: #f3f4f6; font-weight: 600; color: #374151; }
.mte-viewer-body tr:nth-child(even) td { background: #fafafa; }

/* any contenteditable="false" element: same treatment */
.mte-viewer-body [contenteditable="false"] {
  user-select: text; -webkit-user-select: text;
  caret-color: transparent;
  cursor: text;
  outline: none;
}

.mte-viewer-body .mte-math-inline { display: inline; color: #5b50f0; padding: 1px 2px; }
.mte-viewer-body .mte-math-block { display: block; text-align: center; margin: 18px 0; padding: 14px 20px; background: #f8f7ff; border: 1.5px solid #ddd8ff; border-radius: 8px; }
.mte-viewer-body .mte-math-block .katex { font-size: 1.3em; color: #5b50f0; }
.mte-viewer-body .mte-edit-hint { display: none; }

/* drop zones: not interactive in viewer mode */
.mte-viewer-body .mte-drop-zone {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 90px; height: 30px; padding: 0 12px;
  border: 1.5px solid #ddd8ff; border-radius: 6px;
  background: #f8f7ff; color: #5b50f0;
  font-size: 16px; font-weight: 500; margin: 0 4px; vertical-align: middle;
  pointer-events: none;
  user-select: none; -webkit-user-select: none;
}
.mte-viewer-body .mte-drop-zone.filled {
  background: #5b50f0; border-color: #5b50f0; color: #fff; border-style: solid;
}
`;
