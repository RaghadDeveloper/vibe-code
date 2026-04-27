"use client";

import React, { useEffect, useState } from "react";
import type { NodeTypeDefinition } from "@/types";
import { fetchNodeTypes } from "@/nodeTypesService";

interface SidebarItemProps {
  icon: string;
  label: string;
  nodeType: string;
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    nodeType: string,
  ) => void;
}

function SidebarItem({ icon, label, nodeType, onDragStart }: SidebarItemProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, nodeType)}
      className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 cursor-move hover:shadow-md transition-shadow"
    >
      <div className="shrink-0 text-2xl">{icon}</div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
        {label}
      </span>
    </div>
  );
}

export default function Sidebar() {
  const [nodeTypes, setNodeTypes] = useState<NodeTypeDefinition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNodeTypes = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const types = await fetchNodeTypes();
        setNodeTypes(types);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load node types";
        setError(errorMessage);
        console.error("Error loading node types:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadNodeTypes();
  }, []);

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    nodeType: string,
  ) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("nodeType", nodeType);
  };

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-neutral-800 bg-gray-50 dark:bg-neutral-950 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-neutral-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Nodes Library
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Drag nodes to canvas
        </p>
      </div>

      {/* Nodes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="w-6 h-6 border-2 border-gray-300 dark:border-neutral-600 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Loading nodes...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <p className="text-xs text-red-500 dark:text-red-400">
                ⚠️ {error}
              </p>
            </div>
          </div>
        ) : nodeTypes.length > 0 ? (
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
              Available Nodes
            </p>
            <div className="space-y-2">
              {nodeTypes.map((nodeType) => (
                <SidebarItem
                  key={nodeType.id}
                  icon={nodeType.icon}
                  label={nodeType.name}
                  nodeType={nodeType.id}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-8">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              No node types available
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-neutral-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          ℹ️ Drag nodes to the canvas and connect them to create workflows
        </p>
      </div>
    </aside>
  );
}
