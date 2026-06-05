import React, { useRef } from "react";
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
import { Button } from "@/components/ui/button";
import type { MathEditorHandle, MathEditorStats } from "./MathEditor";
import MathEditor from "./MathEditor";

type PropsType = {
  children: React.ReactNode;
  initialContent: string;
  showDropZones?: boolean;
  onSave: (value: string) => void;
  /**
   * Pass the number of drop zones already present in `initialContent` so that
   * MathEditor's internal counter starts AFTER them.  This prevents re-used IDs
   * when the editor is reopened after zones have been added previously.
   *
   * Derive this value from the saved HTML string before opening the dialog:
   *   const count = (html.match(/data-zone-id="/g) || []).length;
   */
  initialDropZoneCount?: number;
};

/**
 * Count how many distinct drop-zone IDs are present in an HTML string.
 * Used to seed MathEditor's counter so new zones never clash with existing ones.
 */
export function countDropZones(html: string): number {
  if (!html) return 0;
  const container = document.createElement("div");
  container.innerHTML = html;
  const ids = new Set(
    Array.from(container.querySelectorAll("[data-zone-id]")).map(
      (el) => (el as HTMLElement).dataset.zoneId,
    ),
  );
  return ids.size;
}

export default function TaskEditorPopup({
  children,
  initialContent,
  showDropZones,
  onSave,
  initialDropZoneCount,
}: PropsType) {
  const latestStatsRef = useRef<MathEditorStats>({ words: 0, chars: 0 });
  const editorRef = useRef<MathEditorHandle>(null);

  const handleEditorChange = (_html: string, stats: MathEditorStats) => {
    latestStatsRef.current = stats;
  };

  function handleSave() {
    onSave(editorRef.current?.getHTML() ?? "");
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="default" className="bg-transparent! cursor-pointer">
          {children}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="min-w-[70%] max-h-[90%] flex flex-col overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle>Edit content</AlertDialogTitle>
          <AlertDialogDescription>
            Use the editor below to write your content. Click Save when done.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex-1 mt-5">
          <MathEditor
            showDropZones={showDropZones}
            ref={editorRef}
            initialHTML={initialContent}
            onChange={handleEditorChange}
            placeholder="Start writing..."
            showPanel={true}
            /*
             * Seed the internal drop-zone counter so that zones created in a
             * subsequent edit session always get IDs higher than any zone that
             * already exists in the saved HTML.
             */
            initialDropZoneCount={
              initialDropZoneCount ?? countDropZones(initialContent)
            }
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer px-2!">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="px-5 cursor-pointer"
            onClick={handleSave}
          >
            Save
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
