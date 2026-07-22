"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  Panel,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  type Connection,
  type Edge,
  type Node,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nanoid } from "nanoid";

import Sidebar from "@/components/Sidebar";
import Inspector from "@/components/Inspector";
import FlowNode from "@/components/nodes/FlowNode";
import { NODE_DEF_MAP } from "@/lib/nodeDefs";
import {
  listSavedFlows,
  saveFlow,
  deleteFlow,
  exportFlowAsFile,
  importFlowFromFile,
  type FlowDoc,
} from "@/lib/storage";

const nodeTypes = { flowNode: FlowNode };

const initialNodes: Node[] = [
  {
    id: "n1",
    type: "flowNode",
    position: { x: 80, y: 160 },
    data: { nodeType: "page", label: "HomePage", route: "/" },
  },
  {
    id: "n2",
    type: "flowNode",
    position: { x: 380, y: 60 },
    data: { nodeType: "fetch", label: "getPosts", method: "GET", endpoint: "/api/posts" },
  },
  {
    id: "n3",
    type: "flowNode",
    position: { x: 380, y: 260 },
    data: { nodeType: "state", label: "posts", initial: "[]" },
  },
  {
    id: "n4",
    type: "flowNode",
    position: { x: 680, y: 160 },
    data: { nodeType: "render", label: "PostList", jsx: "<PostList items={posts} />" },
  },
];

const initialEdges: Edge[] = [
  { id: "e1", source: "n1", target: "n2" },
  { id: "e2", source: "n2", target: "n3" },
  { id: "e3", source: "n3", target: "n4" },
];

function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [flowName, setFlowName] = useState("Untitled Flow");
  const [savedFlows, setSavedFlows] = useState<FlowDoc[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  useEffect(() => {
    setSavedFlows(listSavedFlows());
  }, []);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: false }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData("application/flow-node-type");
      if (!nodeType) return;
      const def = NODE_DEF_MAP[nodeType];
      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const newNode: Node = {
        id: nanoid(6),
        type: "flowNode",
        position,
        data: { nodeType, ...def.defaultData },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedId(node.id);
  }, []);

  const onPaneClick = useCallback(() => setSelectedId(null), []);

  const updateNodeField = useCallback(
    (id: string, key: string, value: string) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, [key]: value } } : n))
      );
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      setSelectedId(null);
    },
    [setNodes, setEdges]
  );

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? null;

  const handleSave = () => {
    const doc: FlowDoc = { name: flowName || "Untitled Flow", nodes, edges, savedAt: new Date().toISOString() };
    saveFlow(doc);
    setSavedFlows(listSavedFlows());
    flash(`Saved "${doc.name}"`);
  };

  const handleLoad = (name: string) => {
    const doc = listSavedFlows().find((f) => f.name === name);
    if (!doc) return;
    setNodes(doc.nodes);
    setEdges(doc.edges);
    setFlowName(doc.name);
    setSelectedId(null);
    flash(`Loaded "${doc.name}"`);
  };

  const handleDeleteSaved = (name: string) => {
    deleteFlow(name);
    setSavedFlows(listSavedFlows());
  };

  const handleExport = () => {
    exportFlowAsFile({ name: flowName, nodes, edges, savedAt: new Date().toISOString() });
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const doc = await importFlowFromFile(file);
      setNodes(doc.nodes ?? []);
      setEdges(doc.edges ?? []);
      setFlowName(doc.name ?? "Imported Flow");
      flash(`Imported "${doc.name}"`);
    } catch {
      flash("Import failed: invalid file");
    }
    e.target.value = "";
  };

  const handleNew = () => {
    setNodes([]);
    setEdges([]);
    setFlowName("Untitled Flow");
    setSelectedId(null);
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="canvas-area" ref={wrapperRef}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode={["Backspace", "Delete"]}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={18} size={1} color="#333" />
          <Controls showInteractive={false} />
          <MiniMap pannable zoomable nodeColor={(n) => NODE_DEF_MAP[n.data?.nodeType as string]?.color ?? "#888"} />

          <Panel position="top-left" className="toolbar">
            <input
              className="flow-name-input"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              placeholder="Flow name"
            />
            <button onClick={handleNew}>New</button>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleExport}>Export JSON</button>
            <button onClick={handleImportClick}>Import JSON</button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={handleImportFile}
            />
            {savedFlows.length > 0 && (
              <select
                className="saved-select"
                defaultValue=""
                onChange={(e) => e.target.value && handleLoad(e.target.value)}
              >
                <option value="" disabled>
                  Load saved…
                </option>
                {savedFlows.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.name}
                  </option>
                ))}
              </select>
            )}
            {savedFlows.length > 0 && selectedId === null && (
              <button className="ghost-btn" onClick={() => handleDeleteSaved(flowName)}>
                Delete saved
              </button>
            )}
          </Panel>

          {toast && (
            <Panel position="bottom-center" className="toast">
              {toast}
            </Panel>
          )}
        </ReactFlow>
      </div>

      <Inspector node={selectedNode} onChange={updateNodeField} onDelete={deleteNode} />
    </div>
  );
}

export default function FlowBuilder() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}
