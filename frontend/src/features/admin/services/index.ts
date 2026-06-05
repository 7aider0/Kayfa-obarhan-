import type { TheoremType } from "@/features/user/types";
import { useMemo } from "react";

export function getStatsStatus(theoremsData: TheoremType[]): {
  total: number;
  published: number;
  drafts: number;
  archived: number;
} {
  let published = 0;
  let drafts = 0;
  let archived = 0;

  theoremsData.forEach((el) => {
    if (el.status === "Published") published++;
    else if (el.status === "Archived") archived++;
    else drafts++;
  });

  return {
    total: theoremsData.length,
    published,
    drafts,
    archived,
  };
}

// utils/parseSentenceSegments.ts

export type Segment =
  | { type: "html"; html: string }
  | { type: "dropzone"; zoneId: string };

export function parseSentenceSegments(html: string): Segment[] {
  if (!html) return [];

  const container = document.createElement("div");
  container.innerHTML = html;

  const segments: Segment[] = [];
  const nodes = Array.from(container.childNodes);

  for (const node of nodes) {
    if (
      node.nodeType === Node.ELEMENT_NODE &&
      (node as HTMLElement).dataset.type === "dropzone"
    ) {
      const zoneId = (node as HTMLElement).dataset.zoneId ?? "";
      segments.push({ type: "dropzone", zoneId });
    } else {
      // Serialize back to HTML string for mixed inline content
      const wrapper = document.createElement("div");
      wrapper.appendChild(node.cloneNode(true));
      const fragment = wrapper.innerHTML;
      if (fragment.trim()) {
        segments.push({ type: "html", html: fragment });
      }
    }
  }

  return segments;
}

export function useSentenceSegments(html: string | undefined) {
  return useMemo(() => parseSentenceSegments(html ?? ""), [html]);
}