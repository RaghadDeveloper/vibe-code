#!/usr/bin/env node
/**
 * Complete Next.js App Setup Script
 * 
 * This script creates all required directories and files including:
 * - src/app/workflows/page.tsx (workflows page)
 * - All API routes under src/app/api/workflows/
 * 
 * Usage: node setup-complete.js
 */

const fs = require('fs');
const path = require('path');

const PROJECT_PATH = process.cwd();
const APP_BASE = path.join(PROJECT_PATH, 'src', 'app');

const directories = [
  'workflows',
  'api/workflows',
  'api/workflows/save',
  'api/workflows/[id]',
  'api/workflows/[id]/execute'
];

const files = {
  'workflows/page.tsx': `"use client";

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
      alert(\`Error: \${errorMessage}\`);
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
                      className={\`w-full text-left px-4 py-3 transition-colors hover:bg-blue-50 dark:hover:bg-neutral-700 \${
                        selectedWorkflow?.id === workflow.id
                          ? "bg-blue-100 dark:bg-neutral-700"
                          : ""
                      }\`}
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
`,

  'api/workflows/route.ts': `/**
 * Workflows API Route - Backend Handlers
 * 
 * File Path: src/app/api/workflows/route.ts
 * 
 * This route handler manages workflow operations:
 * - GET: List all saved workflows
 * - POST: Save a new workflow (via /save endpoint)
 */

import { getAllWorkflows, createWorkflow } from "@/workflowsData";
import type { Workflow } from "@/types";

/**
 * GET Handler - List all workflows
 */
export async function GET() {
  try {
    const workflows = getAllWorkflows();
    return Response.json(workflows, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch workflows";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}

/**
 * Note: POST is handled by /save endpoint to maintain clarity
 * See: src/app/api/workflows/save/route.ts
 */
`,

  'api/workflows/save/route.ts': `/**
 * Save Workflow API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/save/route.ts
 * Endpoint: POST /api/workflows/save
 * 
 * This route handler saves new workflows to the backend.
 */

import { createWorkflow } from "@/workflowsData";
import type { Workflow } from "@/types";

/**
 * POST Handler - Save a new workflow
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, workflow } = body;

    // Validation
    if (!name || typeof name !== "string") {
      return Response.json(
        { error: "Workflow name is required" },
        { status: 400 },
      );
    }

    if (!workflow) {
      return Response.json(
        { error: "Workflow data is required" },
        { status: 400 },
      );
    }

    const savedWorkflow = createWorkflow(name, description, workflow);
    return Response.json(savedWorkflow, { status: 201 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to save workflow";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
`,

  'api/workflows/[id]/route.ts': `/**
 * Workflow Detail & Management API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/[id]/route.ts
 * Endpoints:
 * - GET /api/workflows/{id} - Get workflow by ID
 * - DELETE /api/workflows/{id} - Delete workflow
 */

import {
  getWorkflowById,
  deleteWorkflowById,
  incrementWorkflowExecutions,
} from "@/workflowsData";

/**
 * GET Handler - Get workflow by ID
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = params;
    const workflow = getWorkflowById(id);

    if (!workflow) {
      return Response.json({ error: "Workflow not found" }, { status: 404 });
    }

    return Response.json(workflow, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch workflow";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}

/**
 * DELETE Handler - Delete workflow
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = params;
    const deleted = deleteWorkflowById(id);

    if (!deleted) {
      return Response.json({ error: "Workflow not found" }, { status: 404 });
    }

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to delete workflow";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
`,

  'api/workflows/[id]/execute/route.ts': `/**
 * Execute Workflow API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/[id]/execute/route.ts
 * Endpoint: POST /api/workflows/{id}/execute
 * 
 * This route increments the execution count for a workflow.
 */

import { incrementWorkflowExecutions } from "@/workflowsData";

/**
 * POST Handler - Increment execution count
 */
export async function POST(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = params;
    incrementWorkflowExecutions(id);
    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to update execution count";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
`
};

function createSetup() {
  console.log('\n🚀 Setting up Complete Next.js App Structure...\n');

  // Create directories
  console.log('📁 Creating directories...');
  directories.forEach(dir => {
    const fullPath = path.join(APP_BASE, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(\`  ✓ Created: src/app/\${dir}\`);
    } else {
      console.log(\`  ✓ Already exists: src/app/\${dir}\`);
    }
  });

  // Create files
  console.log('\n📝 Creating files...');
  Object.entries(files).forEach(([filePath, content]) => {
    const fullPath = path.join(APP_BASE, filePath);
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(\`  ✓ Created: src/app/\${filePath}\`);
    } else {
      console.log(\`  ✓ Already exists: src/app/\${filePath}\`);
    }
  });

  console.log('\n✅ Setup complete!\n');
  console.log('📋 Summary:');
  console.log('  • 5 directories created under src/app/');
  console.log('  • 5 files created with full implementations\n');
  console.log('📂 Created Structure:');
  console.log('  src/app/');
  console.log('  ├── workflows/');
  console.log('  │   └── page.tsx              (Workflows history page)');
  console.log('  └── api/');
  console.log('      └── workflows/');
  console.log('          ├── route.ts           (GET all workflows)');
  console.log('          ├── save/');
  console.log('          │   └── route.ts       (POST save workflow)');
  console.log('          └── [id]/');
  console.log('              ├── route.ts       (GET/DELETE workflow by ID)');
  console.log('              └── execute/');
  console.log('                  └── route.ts   (POST increment executions)\n');
  console.log('🚀 Next steps:');
  console.log('  1. Restart your Next.js development server');
  console.log('  2. All endpoints are now ready:\n');
  console.log('     - GET  /api/workflows');
  console.log('     - POST /api/workflows/save');
  console.log('     - GET  /api/workflows/{id}');
  console.log('     - DELETE /api/workflows/{id}');
  console.log('     - POST /api/workflows/{id}/execute');
  console.log('     - GET  /workflows (page)\n');
}

// Run the setup
try {
  createSetup();
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}
