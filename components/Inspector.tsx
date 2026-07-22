"use client";

import type { Node } from "@xyflow/react";
import { NODE_DEF_MAP } from "@/lib/nodeDefs";

interface InspectorProps {
  node: Node | null;
  onChange: (id: string, key: string, value: string) => void;
  onDelete: (id: string) => void;
}

export default function Inspector({ node, onChange, onDelete }: InspectorProps) {
  if (!node) {
    return (
      <aside className="inspector">
        <div className="inspector-empty">Select a node to edit its properties</div>
      </aside>
    );
  }

  const nodeType = (node.data?.nodeType as string) ?? "component";
  const def = NODE_DEF_MAP[nodeType];

  return (
    <aside className="inspector">
      <div className="inspector-header">
        <span className="palette-dot" style={{ background: def?.color ?? "#999" }} />
        <div>
          <div className="inspector-kind">{def?.label ?? nodeType}</div>
          <div className="inspector-id">#{node.id}</div>
        </div>
      </div>

      <div className="inspector-fields">
        {def?.fields.map((f) => {
          const value = (node.data?.[f.key] as string) ?? "";
          if (f.type === "select") {
            return (
              <label key={f.key} className="field">
                <span>{f.label}</span>
                <select value={value} onChange={(e) => onChange(node.id, f.key, e.target.value)}>
                  {f.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            );
          }
          if (f.type === "textarea") {
            return (
              <label key={f.key} className="field">
                <span>{f.label}</span>
                <textarea
                  rows={4}
                  value={value}
                  placeholder={f.placeholder}
                  onChange={(e) => onChange(node.id, f.key, e.target.value)}
                />
              </label>
            );
          }
          return (
            <label key={f.key} className="field">
              <span>{f.label}</span>
              <input
                type="text"
                value={value}
                placeholder={f.placeholder}
                onChange={(e) => onChange(node.id, f.key, e.target.value)}
              />
            </label>
          );
        })}
      </div>

      <button className="danger-btn" onClick={() => onDelete(node.id)}>
        Delete node
      </button>
    </aside>
  );
}
