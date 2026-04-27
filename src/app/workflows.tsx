"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { SavedWorkflow } from "@/types";
import {
  fetchAllWorkflows,
  deleteWorkflow,
  fetchWorkflowById,
} from "@/workflowService";

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<SavedWorkflow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] =
    useState<SavedWorkflow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Load workflows on mount
  useEffect(() => {
    const loadWorkflows = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchAllWorkflows();
        setWorkflows(data);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load workflows";
        setError(errorMessage);
        console.error("Error loading workflows:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadWorkflows();
  }, []);

  const handleDelete = async (workflowId: string) => {
    if (!confirm("Are you sure you want to delete this workflow?")) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteWorkflow(workflowId);
      setWorkflows((prev) => prev.filter((w) => w.id !== workflowId));
      setSelectedWorkflow(null);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to delete workflow";
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-950 border-b border-gray-200 dark:border-neutral-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              📋 Saved Workflows
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              View and manage your automation workflows
            </p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            ← Back to Canvas
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-gray-300 dark:border-neutral-600 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Loading workflows...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded-lg p-4">
            <p className="text-red-700 dark:text-red-200">⚠️ {error}</p>
          </div>
        ) : workflows.length === 0 ? (
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-8 text-center">
            <div className="text-4xl mb-3">📭</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              No workflows yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Create and save a workflow to see it here
            </p>
            <Link
              href="/"
              className="inline-block mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Create Workflow
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Workflows List */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-neutral-800 rounded-lg shadow overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 dark:bg-neutral-700 border-b border-gray-200 dark:border-neutral-600">
                  <h2 className="font-semibold text-gray-900 dark:text-white">
                    Workflows ({workflows.length})
                  </h2>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-neutral-700 max-h-[600px] overflow-y-auto">
                  {workflows.map((workflow) => (
                    <button
                      key={workflow.id}
                      onClick={() => setSelectedWorkflow(workflow)}
                      className={`w-full text-left px-4 py-3 transition-colors hover:bg-blue-50 dark:hover:bg-neutral-700 ${
                        selectedWorkflow?.id === workflow.id
                          ? "bg-blue-100 dark:bg-neutral-700"
                          : ""
                      }`}
                    >
                      <p className="font-medium text-gray-900 dark:text-white truncate">
                        {workflow.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {workflow.workflow.nodes.length} nodes
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Workflow Details */}
            <div className="lg:col-span-2">
              {selectedWorkflow ? (
                <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedWorkflow.name}
                      </h2>
                      {selectedWorkflow.description && (
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                          {selectedWorkflow.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 dark:bg-neutral-700 rounded-lg p-4">
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                        Nodes
                      </p>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                        {selectedWorkflow.workflow.nodes.length}
                      </p>
                    </div>

                    <div className="bg-purple-50 dark:bg-neutral-700 rounded-lg p-4">
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                        Connections
                      </p>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">
                        {selectedWorkflow.workflow.edges.length}
                      </p>
                    </div>

                    <div className="bg-green-50 dark:bg-neutral-700 rounded-lg p-4">
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                        Executions
                      </p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                        {selectedWorkflow.executionCount}
                      </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-neutral-700 rounded-lg p-4">
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                        Saved
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {formatDate(selectedWorkflow.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* Node Details */}
                  <div className="mb-6 border-t border-gray-200 dark:border-neutral-700 pt-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                      Workflow Steps
                    </h3>
                    <div className="space-y-2">
                      {selectedWorkflow.workflow.nodes.map((node, idx) => (
                        <div
                          key={node.id}
                          className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-neutral-700 rounded"
                        >
                          <span className="text-lg">{idx + 1}.</span>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white capitalize">
                              {node.type} Node
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 break-words">
                              {node.data.text || "(empty)"}
                            </p>
                            {node.data.color && (
                              <div className="flex items-center gap-2 mt-1">
                                <div
                                  className="w-4 h-4 rounded border border-gray-300"
                                  style={{ backgroundColor: node.data.color }}
                                ></div>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                  {node.data.color}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 border-t border-gray-200 dark:border-neutral-700 pt-6">
                    <button
                      onClick={() => handleDelete(selectedWorkflow.id)}
                      disabled={isDeleting}
                      className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
                    >
                      {isDeleting ? "Deleting..." : "🗑️ Delete"}
                    </button>
                    <Link
                      href="/"
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-center"
                    >
                      ✏️ Edit
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-8 text-center">
                  <p className="text-gray-600 dark:text-gray-400">
                    Select a workflow to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
