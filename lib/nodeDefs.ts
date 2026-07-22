export type FieldType = "text" | "textarea" | "select" | "code";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  placeholder?: string;
}

export interface NodeDef {
  type: string;
  category: "Structure" | "Data" | "Logic" | "Output";
  label: string;
  description: string;
  color: string;
  fields: FieldDef[];
  defaultData: Record<string, string>;
}

export const NODE_DEFS: NodeDef[] = [
  {
    type: "page",
    category: "Structure",
    label: "Page",
    description: "A Next.js route / page",
    color: "#6E56CF",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "HomePage" },
      { key: "route", label: "Route", type: "text", placeholder: "/dashboard" },
    ],
    defaultData: { label: "New Page", route: "/" },
  },
  {
    type: "component",
    category: "Structure",
    label: "Component",
    description: "A reusable React component",
    color: "#3E8FB0",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "UserCard" },
      { key: "props", label: "Props", type: "text", placeholder: "name, avatarUrl" },
    ],
    defaultData: { label: "New Component", props: "" },
  },
  {
    type: "layout",
    category: "Structure",
    label: "Layout",
    description: "A shared layout wrapper",
    color: "#5C6470",
    fields: [{ key: "label", label: "Name", type: "text", placeholder: "DashboardLayout" }],
    defaultData: { label: "New Layout" },
  },
  {
    type: "state",
    category: "Data",
    label: "State",
    description: "useState / local state",
    color: "#3E9B4F",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "isOpen" },
      { key: "initial", label: "Initial value", type: "text", placeholder: "false" },
    ],
    defaultData: { label: "newState", initial: "" },
  },
  {
    type: "fetch",
    category: "Data",
    label: "Fetch",
    description: "API call / data fetch",
    color: "#B0763E",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "getUsers" },
      { key: "method", label: "Method", type: "select", options: ["GET", "POST", "PUT", "DELETE"] },
      { key: "endpoint", label: "Endpoint", type: "text", placeholder: "/api/users" },
    ],
    defaultData: { label: "newFetch", method: "GET", endpoint: "" },
  },
  {
    type: "condition",
    category: "Logic",
    label: "Condition",
    description: "Conditional branch",
    color: "#B04E3E",
    fields: [{ key: "label", label: "Expression", type: "text", placeholder: "user.isAdmin" }],
    defaultData: { label: "condition" },
  },
  {
    type: "handler",
    category: "Logic",
    label: "Event Handler",
    description: "onClick / onSubmit etc",
    color: "#A03E9B",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "handleSubmit" },
      { key: "event", label: "Event", type: "select", options: ["onClick", "onSubmit", "onChange", "onLoad"] },
    ],
    defaultData: { label: "handleEvent", event: "onClick" },
  },
  {
    type: "render",
    category: "Output",
    label: "Render",
    description: "JSX output / render target",
    color: "#3E5FB0",
    fields: [
      { key: "label", label: "Name", type: "text", placeholder: "Render output" },
      { key: "jsx", label: "JSX note", type: "textarea", placeholder: "<div>...</div>" },
    ],
    defaultData: { label: "Render", jsx: "" },
  },
];

export const NODE_DEF_MAP: Record<string, NodeDef> = Object.fromEntries(
  NODE_DEFS.map((d) => [d.type, d])
);

export const CATEGORIES = Array.from(new Set(NODE_DEFS.map((d) => d.category)));
