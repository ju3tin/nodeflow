"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { NODE_DEF_MAP } from "@/lib/nodeDefs";

export default function FlowNode({ data, selected }: NodeProps) {
  const nodeType = (data?.nodeType as string) ?? "component";
  const def = NODE_DEF_MAP[nodeType];
  const label = (data?.label as string) || def?.label || "Node";
  const subtitle =
    (data?.route as string) ||
    (data?.endpoint as string) ||
    (data?.event as string) ||
    (data?.props as string) ||
    def?.description;

  return (
    <div
      className="flow-node"
      style={{
        borderColor: selected ? def?.color ?? "#999" : "rgba(255,255,255,0.12)",
        boxShadow: selected ? `0 0 0 2px ${def?.color ?? "#999"}55` : "none",
      }}
    >
      <Handle type="target" position={Position.Left} className="flow-handle" />
      <div className="flow-node-bar" style={{ background: def?.color ?? "#999" }} />
      <div className="flow-node-body">
        <div className="flow-node-kind">{def?.label ?? nodeType}</div>
        <div className="flow-node-label">{label}</div>
        {subtitle ? <div className="flow-node-sub">{subtitle}</div> : null}
      </div>
      <Handle type="source" position={Position.Right} className="flow-handle" />
    </div>
  );
}
