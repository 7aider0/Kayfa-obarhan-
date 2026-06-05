import { useEffect, useRef, useState } from "react";
import { loadKatex } from "@/features/admin/components/MathEditor";
import { VIEWER_CSS } from "@/features/user/components/TheoremViewer";

export function TaskViewer({
  contentHtml,
  sizeStyle,
}: {
  contentHtml: string;
  sizeStyle?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(() => !!window.katex);

  useEffect(() => {
    if (!window.katex) {
      loadKatex().then(() => setReady(true));
    }
  }, []);

  useEffect(() => {
    if (!ready || !containerRef.current) return;
    containerRef.current.innerHTML = contentHtml;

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
  }, [ready, contentHtml]);

  if (!ready) return <div className="mte-viewer-loading">Chargement…</div>;

  return (
    <>
      <style>{VIEWER_CSS}</style>
      <article className="mte-viewer rounded-lg min-h-10">
        <div
          ref={containerRef}
          className="mte-viewer-body bg-transparent"
          style={{
            fontSize: sizeStyle,
          }}
        />
      </article>
    </>
  );
}
