/**
 * Workflows Data Storage
 *
 * In-memory storage for workflows (can be replaced with database later).
 * This serves as the backend data source for workflow persistence.
 */

import type { SavedWorkflow } from "@/types";

// In-memory storage - replace with database later
let workflows: Map<string, SavedWorkflow> = new Map();

/**
 * Generate a unique workflow ID
 */
function generateWorkflowId(): string {
  return `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Save a new workflow
 */
export function createWorkflow(
  name: string,
  description: string | undefined,
  workflow: any,
): SavedWorkflow {
  const id = generateWorkflowId();
  const now = new Date().toISOString();

  const savedWorkflow: SavedWorkflow = {
    id,
    name,
    description,
    workflow,
    createdAt: now,
    updatedAt: now,
    executionCount: 0,
  };

  workflows.set(id, savedWorkflow);
  return savedWorkflow;
}

/**
 * Get all workflows
 */
export function getAllWorkflows(): SavedWorkflow[] {
  return Array.from(workflows.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * Get a workflow by ID
 */
export function getWorkflowById(id: string): SavedWorkflow | undefined {
  return workflows.get(id);
}

/**
 * Delete a workflow by ID
 */
export function deleteWorkflowById(id: string): boolean {
  return workflows.delete(id);
}

/**
 * Update execution count
 */
export function incrementWorkflowExecutions(id: string): void {
  const workflow = workflows.get(id);
  if (workflow) {
    workflow.executionCount += 1;
    workflow.updatedAt = new Date().toISOString();
  }
}

/**
 * Clear all workflows (for testing)
 */
export function clearAllWorkflows(): void {
  workflows.clear();
}
