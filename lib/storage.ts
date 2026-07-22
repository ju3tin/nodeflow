import type { Edge, Node } from "@xyflow/react";

export interface FlowDoc {
  name: string;
  nodes: Node[];
  edges: Edge[];
  savedAt: string;
}

const STORAGE_KEY = "flow-builder:flows";

export function listSavedFlows(): FlowDoc[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as FlowDoc[];
  } catch {
    return [];
  }
}

export function saveFlow(doc: FlowDoc) {
  const all = listSavedFlows().filter((f) => f.name !== doc.name);
  all.push(doc);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function deleteFlow(name: string) {
  const all = listSavedFlows().filter((f) => f.name !== name);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function exportFlowAsFile(doc: FlowDoc) {
  const blob = new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${doc.name || "flow"}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importFlowFromFile(file: File): Promise<FlowDoc> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string) as FlowDoc;
        resolve(parsed);
      } catch (e) {
        reject(e);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
