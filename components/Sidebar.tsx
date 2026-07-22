"use client";

import { CATEGORIES, NODE_DEFS } from "@/lib/nodeDefs";

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/flow-node-type", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">Nodes</div>
        <div className="sidebar-hint">Drag onto the canvas</div>
      </div>
      <div className="sidebar-scroll">
        {CATEGORIES.map((cat) => (
          <div key={cat} className="sidebar-group">
            <div className="sidebar-group-label">{cat}</div>
            {NODE_DEFS.filter((n) => n.category === cat).map((n) => (
              <div
                key={n.type}
                className="palette-item"
                draggable
                onDragStart={(e) => onDragStart(e, n.type)}
                title={n.description}
              >
                <span className="palette-dot" style={{ background: n.color }} />
                <div>
                  <div className="palette-item-label">{n.label}</div>
                  <div className="palette-item-desc">{n.description}</div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
