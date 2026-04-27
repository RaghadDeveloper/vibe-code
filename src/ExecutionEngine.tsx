import React from "react";

export interface ExecutionOutput {
  id: string;
  nodeId: string;
  nodeType: "log" | "color";
  message: string;
  color?: string;
  timestamp: number;
}

export interface ExecutionState {
  isRunning: boolean;
  outputs: ExecutionOutput[];
  currentNodeId: string | null;
  error?: string;
}

interface CanvasNode {
  id: string;
  type: "log" | "color";
  data: { text: string; color?: string };
}

interface WorkflowEdge {
  from: string;
  to: string;
}

/**
 * Executes a workflow by traversing nodes in connection order
 * Returns execution outputs from each node
 */
export async function executeWorkflow(
  nodes: CanvasNode[],
  edges: WorkflowEdge[],
  onProgress?: (state: ExecutionState) => void,
): Promise<ExecutionOutput[]> {
  const outputs: ExecutionOutput[] = [];

  // Build adjacency list for graph traversal
  const adjacencyList = new Map<string, string[]>();
  const hasIncoming = new Set<string>();

  nodes.forEach((node) => {
    if (!adjacencyList.has(node.id)) {
      adjacencyList.set(node.id, []);
    }
  });

  edges.forEach((edge) => {
    const connections = adjacencyList.get(edge.from) || [];
    connections.push(edge.to);
    adjacencyList.set(edge.from, connections);
    hasIncoming.add(edge.to);
  });

  // Find start nodes (no incoming connections)
  const startNodes = nodes.filter((node) => !hasIncoming.has(node.id));

  if (startNodes.length === 0) {
    throw new Error(
      "No start nodes found. Create a node with no incoming connections.",
    );
  }

  // Execute workflow using BFS (Breadth-First Search)
  const visited = new Set<string>();
  const queue: string[] = [...startNodes.map((n) => n.id)];

  while (queue.length > 0) {
    const nodeId = queue.shift()!;

    if (visited.has(nodeId)) {
      continue;
    }

    visited.add(nodeId);

    const node = nodes.find((n) => n.id === nodeId);
    if (!node) continue;

    // Update progress
    if (onProgress) {
      onProgress({
        isRunning: true,
        outputs,
        currentNodeId: nodeId,
      });
    }

    // Add small delay for visual feedback
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Execute node
    const output: ExecutionOutput = {
      id: `output-${Date.now()}-${Math.random()}`,
      nodeId,
      nodeType: node.type,
      message: node.data.text,
      color: node.data.color,
      timestamp: Date.now(),
    };

    outputs.push(output);

    // Get connected nodes
    const nextNodes = adjacencyList.get(nodeId) || [];
    nextNodes.forEach((nextNodeId) => {
      if (!visited.has(nextNodeId)) {
        queue.push(nextNodeId);
      }
    });
  }

  // Final progress update
  if (onProgress) {
    onProgress({
      isRunning: false,
      outputs,
      currentNodeId: null,
    });
  }

  return outputs;
}

/**
 * ExecutionPanel Component - Displays workflow execution results
 */
interface ExecutionPanelProps {
  outputs: ExecutionOutput[];
  isRunning: boolean;
  currentNodeId: string | null;
  error?: string;
  onClear?: () => void;
}

export function ExecutionPanel({
  outputs,
  isRunning,
  currentNodeId,
  error,
  onClear,
}: ExecutionPanelProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-48 bg-gray-900 dark:bg-black border-t-2 border-gray-700 dark:border-gray-800 flex flex-col z-30 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 dark:border-gray-800 bg-gray-800 dark:bg-neutral-950">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white">Execution Output</h3>
          {isRunning && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-xs text-blue-400">Running...</span>
            </div>
          )}
          {error && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-xs text-red-400">Error</span>
            </div>
          )}
        </div>
        <button
          onClick={onClear}
          className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-200 transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Output Display */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 font-mono text-sm">
        {error && (
          <div className="text-red-400 bg-red-950/30 px-2 py-1 rounded">
            <span className="font-semibold">Error:</span> {error}
          </div>
        )}

        {outputs.length === 0 && !isRunning && !error && (
          <div className="text-gray-500 text-center py-4">
            Run a workflow to see output here
          </div>
        )}

        {outputs.map((output) => (
          <div
            key={output.id}
            className="flex items-start gap-2 py-1"
            style={{
              color:
                output.nodeType === "color" && output.color
                  ? output.color
                  : output.nodeType === "color"
                    ? "#ef4444"
                    : "#94a3b8",
            }}
          >
            <span className="text-gray-600 dark:text-gray-500 flex-shrink-0">
              [{new Date(output.timestamp).toLocaleTimeString()}]
            </span>
            <span className="flex-1 break-words">
              {output.nodeType === "log" ? "📋" : "🎨"} {output.message}
            </span>
          </div>
        ))}

        {isRunning && currentNodeId && (
          <div className="text-blue-400 animate-pulse">⏳ Processing...</div>
        )}
      </div>
    </div>
  );
}
