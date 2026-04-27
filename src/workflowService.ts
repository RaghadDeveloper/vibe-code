/**
 * Workflow Service
 *
 * Handles communication with the backend API for saving and loading workflows.
 * Provides methods to save new workflows, retrieve saved workflows, and manage workflow history.
 */

import type { Workflow, SavedWorkflow } from "@/types";

const API_BASE_URL = "/api";

/**
 * Save a workflow to the backend
 *
 * @param name - Workflow name
 * @param description - Optional workflow description
 * @param workflow - Workflow data (nodes and edges)
 * @returns Promise containing the saved workflow with ID
 * @throws Error if save fails
 */
export async function saveWorkflow(
  name: string,
  description: string | undefined,
  workflow: Workflow,
): Promise<SavedWorkflow> {
  try {
    const response = await fetch(`${API_BASE_URL}/workflows/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
        workflow,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to save workflow: ${response.statusText}`);
    }

    const savedWorkflow: SavedWorkflow = await response.json();
    return savedWorkflow;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to save workflow";
    console.error("Error saving workflow:", errorMessage);
    throw error;
  }
}

/**
 * Fetch all saved workflows
 *
 * @returns Promise containing array of saved workflows
 * @throws Error if fetch fails
 */
export async function fetchAllWorkflows(): Promise<SavedWorkflow[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/workflows`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch workflows: ${response.statusText}`);
    }

    const workflows: SavedWorkflow[] = await response.json();
    return workflows;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch workflows";
    console.error("Error fetching workflows:", errorMessage);
    throw error;
  }
}

/**
 * Fetch a single workflow by ID
 *
 * @param workflowId - The ID of the workflow to retrieve
 * @returns Promise containing the workflow
 * @throws Error if workflow not found or fetch fails
 */
export async function fetchWorkflowById(
  workflowId: string,
): Promise<SavedWorkflow> {
  try {
    const response = await fetch(`${API_BASE_URL}/workflows/${workflowId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Workflow not found: ${response.statusText}`);
    }

    const workflow: SavedWorkflow = await response.json();
    return workflow;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch workflow";
    console.error("Error fetching workflow:", errorMessage);
    throw error;
  }
}

/**
 * Delete a workflow by ID
 *
 * @param workflowId - The ID of the workflow to delete
 * @returns Promise that resolves when deletion is complete
 * @throws Error if deletion fails
 */
export async function deleteWorkflow(workflowId: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/workflows/${workflowId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete workflow: ${response.statusText}`);
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to delete workflow";
    console.error("Error deleting workflow:", errorMessage);
    throw error;
  }
}

/**
 * Update execution count for a workflow
 *
 * @param workflowId - The ID of the workflow
 * @returns Promise that resolves when update is complete
 */
export async function incrementExecutionCount(
  workflowId: string,
): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/workflows/${workflowId}/execute`, {
      method: "POST",
    });
  } catch (error) {
    console.warn("Failed to update execution count:", error);
    // Don't throw - execution count is not critical
  }
}
