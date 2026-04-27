export type NodeType = "log" | "color";

export interface NodeData {
  text: string;
  color?: string;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  data: NodeData;
  position?: { x: number; y: number };
}

export interface WorkflowEdge {
  from: string;
  to: string;
}

export interface Workflow {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface NodeTypeDefinition {
  id: NodeType;
  name: string;
  icon: string;
  description: string;
  category: string;
  defaultData: NodeData;
}

export interface SavedWorkflow {
  id: string;
  name: string;
  description?: string;
  workflow: Workflow;
  createdAt: string;
  updatedAt: string;
  executionCount: number;
}
