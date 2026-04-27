"use client";

import React, { useState, useRef } from "react";
import {
  ExecutionPanel,
  executeWorkflow,
  type ExecutionOutput,
  type ExecutionState,
} from "./ExecutionEngine";

interface CanvasNode {
  id: string;
  type: "log" | "color";
  position: { x: number; y: number };
  data: { text: string; color?: string };
}

interface WorkflowEdge {
  id: string;
  from: string;
  to: string;
}

interface DragConnection {
  fromNodeId: string;
  currentX: number;
  currentY: number;
}

const NODE_WIDTH = 128;
const NODE_HEIGHT_LOG = 140;
const NODE_HEIGHT_COLOR = 200;

const getNodeHeight = (nodeType: "log" | "color") => {
  return nodeType === "color" ? NODE_HEIGHT_COLOR : NODE_HEIGHT_LOG;
};

export default function Canvas() {
  const [nodes, setNodes] = useState<CanvasNode[]>([]);
  const [edges, setEdges] = useState<WorkflowEdge[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragConnection, setDragConnection] = useState<DragConnection | null>(
    null,
  );

  // Zoom and pan state
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [panStartX, setPanStartX] = useState(0);
  const [panStartY, setPanStartY] = useState(0);

  // Execution state
  const [executionOutputs, setExecutionOutputs] = useState<ExecutionOutput[]>(
    [],
  );
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [executionError, setExecutionError] = useState<string | null>(null);
  const [showOutput, setShowOutput] = useState(false);

  // Save workflow state
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [workflowName, setWorkflowName] = useState("");
  const [workflowDescription, setWorkflowDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const getNodeConnectorPositions = (node: CanvasNode) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { output: { x: 0, y: 0 }, input: { x: 0, y: 0 } };

    const nodeHeight = getNodeHeight(node.type);

    return {
      output: {
        x: node.position.x + NODE_WIDTH,
        y: node.position.y + nodeHeight / 2,
      },
      input: {
        x: node.position.x,
        y: node.position.y + nodeHeight / 2,
      },
    };
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const nodeType = e.dataTransfer.getData("nodeType") as "log" | "color";

    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const nodeHeight = getNodeHeight(nodeType);

    const newNode: CanvasNode = {
      id: `${nodeType}-${Date.now()}`,
      type: nodeType,
      position: {
        x: Math.max(0, x - NODE_WIDTH / 2),
        y: Math.max(56, y - nodeHeight / 2),
      },
      // data: { text: `${nodeType} node`, color: "#ef4444" },
      data: { text: "", color: "#ef4444" },
    };

    setNodes([...nodes, newNode]);
  };

  const handleNodeMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    nodeId: string,
  ) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    if (target.closest("input")) return;
    e.preventDefault();
    setDraggedNodeId(nodeId);
  };

  const handleOutputConnectorMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    nodeId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();

    setDragConnection({
      fromNodeId: nodeId,
      currentX: e.clientX - rect.left,
      currentY: e.clientY - rect.top,
    });
  };

  const handleInputConnectorMouseUp = (
    e: React.MouseEvent<HTMLDivElement>,
    toNodeId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!dragConnection || dragConnection.fromNodeId === toNodeId) {
      setDragConnection(null);
      return;
    }

    const edgeExists = edges.some(
      (edge) => edge.from === dragConnection.fromNodeId && edge.to === toNodeId,
    );

    if (!edgeExists) {
      const newEdge: WorkflowEdge = {
        id: `edge-${dragConnection.fromNodeId}-${toNodeId}`,
        from: dragConnection.fromNodeId,
        to: toNodeId,
      };
      setEdges([...edges, newEdge]);
    }

    setDragConnection(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragConnection && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setDragConnection({
        ...dragConnection,
        currentX: e.clientX - rect.left,
        currentY: e.clientY - rect.top,
      });
    }

    if (!draggedNodeId || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === draggedNodeId
          ? {
              ...node,
              position: {
                x: Math.max(0, x - NODE_WIDTH / 2),
                y: Math.max(56, y - getNodeHeight(node.type) / 2),
              },
            }
          : node,
      ),
    );
  };

  const handleMouseUp = () => {
    setDraggedNodeId(null);
    setDragConnection(null);
  };

  const handleStartWorkflow = async () => {
    if (nodes.length === 0) {
      setExecutionError(
        "No nodes in workflow. Add nodes to create a workflow.",
      );
      setShowOutput(true);
      return;
    }

    try {
      setIsExecuting(true);
      setExecutionError(null);
      setExecutionOutputs([]);
      setShowOutput(true);

      await executeWorkflow(nodes, edges, (state: ExecutionState) => {
        setExecutionOutputs(state.outputs);
        setCurrentNodeId(state.currentNodeId);
        setIsExecuting(state.isRunning);
      });

      setIsExecuting(false);
      setCurrentNodeId(null);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setExecutionError(errorMessage);
      setIsExecuting(false);
    }
  };

  const handleClearOutput = () => {
    setExecutionOutputs([]);
    setExecutionError(null);
  };

  const deleteNode = (nodeId: string) => {
    setNodes((prevNodes) => prevNodes.filter((node) => node.id !== nodeId));
    setEdges((prevEdges) =>
      prevEdges.filter((edge) => edge.from !== nodeId && edge.to !== nodeId),
    );
  };

  const deleteEdge = (edgeId: string) => {
    setEdges((prevEdges) => prevEdges.filter((edge) => edge.id !== edgeId));
  };

  const handleSaveWorkflow = async () => {
    if (!workflowName.trim()) {
      setSaveError("Workflow name is required");
      return;
    }

    if (nodes.length === 0) {
      setSaveError("Cannot save empty workflow. Add at least one node.");
      return;
    }

    try {
      setIsSaving(true);
      setSaveError(null);

      const { saveWorkflow } = await import("@/workflowService");
      const workflow = { nodes, edges };
      await saveWorkflow(
        workflowName,
        workflowDescription || undefined,
        workflow,
      );

      setWorkflowName("");
      setWorkflowDescription("");
      setShowSaveDialog(false);

      alert(
        `✅ Workflow "${workflowName}" saved successfully! You can view it in the Workflows page.`,
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to save workflow";
      setSaveError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  // Zoom and Pan Handlers
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;

    e.preventDefault();

    const zoomSpeed = 0.1;
    const newZoom = Math.max(
      0.5,
      Math.min(3, zoom - (e.deltaY > 0 ? zoomSpeed : -zoomSpeed)),
    );
    setZoom(newZoom);
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 2) {
      setIsPanning(true);
      setPanStartX(e.clientX - panX);
      setPanStartY(e.clientY - panY);
      e.preventDefault();
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isPanning) {
      setPanX(e.clientX - panStartX);
      setPanY(e.clientY - panStartY);
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(3, prev + 0.1));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(0.5, prev - 0.1));
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };

  const renderEdges = () => {
    return edges.map((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from);
      const toNode = nodes.find((n) => n.id === edge.to);

      if (!fromNode || !toNode) return null;

      const fromConnector = getNodeConnectorPositions(fromNode).output;
      const toConnector = getNodeConnectorPositions(toNode).input;

      const controlX = (fromConnector.x + toConnector.x) / 2;

      return (
        <g key={edge.id}>
          <path
            d={`M ${fromConnector.x} ${fromConnector.y} C ${controlX} ${fromConnector.y}, ${controlX} ${toConnector.y}, ${toConnector.x} ${toConnector.y}`}
            stroke="#3b82f6"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            className="dark:stroke-blue-400"
          />
          <circle
            cx={(fromConnector.x + toConnector.x) / 2}
            cy={(fromConnector.y + toConnector.y) / 2}
            r="5"
            fill="#ef4444"
            className="dark:fill-red-500 cursor-pointer hover:r-6 transition-all"
            onClick={() => deleteEdge(edge.id)}
            style={{ pointerEvents: "auto" }}
          />
        </g>
      );
    });
  };

  const renderDragLine = () => {
    if (!dragConnection) return null;

    const fromNode = nodes.find((n) => n.id === dragConnection.fromNodeId);
    if (!fromNode) return null;

    const fromConnector = getNodeConnectorPositions(fromNode).output;

    return (
      <line
        x1={fromConnector.x}
        y1={fromConnector.y}
        x2={dragConnection.currentX}
        y2={dragConnection.currentY}
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="5,5"
        pointerEvents="none"
      />
    );
  };

  return (
    <div
      ref={canvasRef}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseMove={(e) => {
        handleMouseMove(e);
        handleCanvasMouseMove(e);
      }}
      onMouseUp={() => {
        handleMouseUp();
        handleCanvasMouseUp();
      }}
      onMouseLeave={() => {
        handleMouseUp();
        handleCanvasMouseUp();
      }}
      onMouseDown={handleCanvasMouseDown}
      onWheel={handleWheel}
      onContextMenu={(e) => e.preventDefault()}
      className="flex-1 bg-white dark:bg-neutral-900 relative overflow-hidden cursor-grab active:cursor-grabbing"
      style={{
        backgroundImage:
          "radial-gradient(circle, #e5e7eb 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* SVG Layer for Edges */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{
          pointerEvents: dragConnection ? "none" : "none",
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "0 0",
          transition: isPanning ? "none" : "transform 0.2s ease-out",
        }}
      >
        {renderEdges()}
        {renderDragLine()}
      </svg>

      {/* Zoom Controls */}
      <div className="absolute bottom-6 right-6 flex gap-2 z-20">
        <button
          onClick={handleZoomIn}
          className="px-3 py-2 bg-white dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors font-medium text-sm"
          title="Zoom in (Ctrl + Scroll)"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="px-3 py-2 bg-white dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors font-medium text-sm"
          title="Zoom out (Ctrl + Scroll)"
        >
          −
        </button>
        <button
          onClick={handleResetZoom}
          className="px-3 py-2 bg-white dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors font-medium text-sm"
          title="Reset zoom (1:1)"
        >
          {Math.round(zoom * 100)}%
        </button>
      </div>

      {/* Header Bar */}
      <div className="absolute top-0 left-0 right-0 h-14 bg-white dark:bg-neutral-950 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between px-6 z-10">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
            Workflow Canvas
          </h1>
          {edges.length > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {nodes.length} nodes • {edges.length} connection
              {edges.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowSaveDialog(true)}
            disabled={nodes.length === 0}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
            title="Save current workflow"
          >
            💾 Save
          </button>
          <button
            onClick={handleStartWorkflow}
            disabled={isExecuting}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
          >
            {isExecuting ? "Running..." : "▶ Start"}
          </button>
        </div>
      </div>

      {/* Canvas Area with Zoom and Pan */}
      <div
        className="absolute top-14 left-0 right-0 bottom-0 overflow-hidden"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "0 0",
          transition: isPanning ? "none" : "transform 0.2s ease-out",
        }}
      >
        {nodes.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center z-5">
            <div className="text-center">
              <svg
                className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m0 0h6m0-6H6"
                />
              </svg>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                Drag nodes from the sidebar to get started
              </p>
            </div>
          </div>
        ) : null}

        {/* Rendered Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
            className={`absolute bg-white dark:bg-neutral-800 border-2 rounded-lg shadow-lg transition-shadow z-20 ${
              node.type === "log"
                ? "border-blue-500 dark:border-blue-400"
                : "border-purple-500 dark:border-purple-400"
            } ${draggedNodeId === node.id ? "shadow-2xl" : "hover:shadow-xl"} cursor-move`}
            style={{
              width: NODE_WIDTH,
              height: getNodeHeight(node.type),
              left: `${node.position.x}px`,
              top: `${node.position.y}px`,
            }}
          >
            {/* Node Header */}
            <div
              className={`px-3 py-2 rounded-t font-medium text-sm text-white ${
                node.type === "log"
                  ? "bg-blue-600 dark:bg-blue-500"
                  : "bg-purple-600 dark:bg-purple-500"
              } flex items-center justify-between`}
            >
              <span>{node.type === "log" ? "📋 Log" : "🎨 Color"}</span>
              <button
                onClick={() => deleteNode(node.id)}
                className="text-white hover:bg-white/20 rounded p-0.5 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Node Content */}
            <div className="p-3 border-t border-gray-200 dark:border-neutral-700 flex-1 overflow-y-auto">
              {/* Message Input */}
              <div className="mb-2">
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Message
                </label>
                <input
                  type="text"
                  value={node.data.text}
                  onChange={(e) => {
                    setNodes((prevNodes) =>
                      prevNodes.map((n) =>
                        n.id === node.id
                          ? { ...n, data: { ...n.data, text: e.target.value } }
                          : n,
                      ),
                    );
                  }}
                  placeholder={
                    node.type === "log"
                      ? "Type message here..."
                      : "Type message..."
                  }
                  className="w-full text-xs bg-white dark:bg-neutral-800 border-2 border-blue-300 dark:border-blue-600 rounded px-2 py-1.5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                />
              </div>

              {/* Color Input */}
              {node.type === "color" && (
                <div className="mt-2 pt-2 border-t border-gray-300 dark:border-neutral-600">
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Color
                  </label>
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="color"
                      value={node.data.color || "#ef4444"}
                      onChange={(e) => {
                        setNodes((prevNodes) =>
                          prevNodes.map((n) =>
                            n.id === node.id
                              ? {
                                  ...n,
                                  data: { ...n.data, color: e.target.value },
                                }
                              : n,
                          ),
                        );
                      }}
                      className="w-8 h-8 border-2 border-gray-300 dark:border-neutral-600 rounded cursor-pointer hover:opacity-80 transition-opacity"
                    />
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded bg-gray-100 dark:bg-neutral-700 flex-1 text-center"
                      style={{ color: node.data.color || "#ef4444" }}
                      title={node.data.color || "#ef4444"}
                    >
                      {(node.data.color || "#ef4444").toUpperCase()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Connector (Left) */}
            <div
              onMouseUp={(e) => handleInputConnectorMouseUp(e, node.id)}
              className="absolute left-0 top-1/2 w-3 h-3 bg-green-600 dark:bg-green-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:w-4 hover:h-4 transition-all hover:bg-green-700 dark:hover:bg-green-300"
              title="Drop connection here"
            />

            {/* Output Connector (Right) */}
            <div
              onMouseDown={(e) => handleOutputConnectorMouseDown(e, node.id)}
              className="absolute right-0 top-1/2 w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full transform translate-x-1/2 -translate-y-1/2 cursor-grab hover:w-4 hover:h-4 transition-all hover:bg-blue-700 dark:hover:bg-blue-300 active:cursor-grabbing"
              title="Drag to connect to another node"
            />
          </div>
        ))}
      </div>

      {/* Save Workflow Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              💾 Save Workflow
            </h2>

            {saveError && (
              <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded text-red-700 dark:text-red-200 text-sm">
                {saveError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Workflow Name *
                </label>
                <input
                  type="text"
                  value={workflowName}
                  onChange={(e) => setWorkflowName(e.target.value)}
                  placeholder="e.g., Log User Activity"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  value={workflowDescription}
                  onChange={(e) => setWorkflowDescription(e.target.value)}
                  placeholder="e.g., Logs user login information in red color"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <div className="bg-gray-100 dark:bg-neutral-700 p-3 rounded text-sm text-gray-600 dark:text-gray-300">
                <p>📊 Workflow Details:</p>
                <p>
                  {nodes.length} nodes • {edges.length} connections
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSaveDialog(false);
                  setSaveError(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveWorkflow}
                disabled={isSaving || !workflowName.trim()}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
              >
                {isSaving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Execution Output Panel */}
      {showOutput && (
        <ExecutionPanel
          outputs={executionOutputs}
          isRunning={isExecuting}
          currentNodeId={currentNodeId}
          error={executionError || undefined}
          onClear={handleClearOutput}
        />
      )}
    </div>
  );
}
