/**
 * Workflow Detail & Management API Route - Backend Handler
 *
 * File Path: src/app/api/workflows/[id]/route.ts
 * Endpoints:
 * - GET /api/workflows/{id} - Get workflow by ID
 * - DELETE /api/workflows/{id} - Delete workflow
 *
 * HOW TO INSTALL:
 * 1. Create folder: src/app/api/workflows/[id]/
 * 2. Move this file to: src/app/api/workflows/[id]/route.ts
 * 3. Restart your dev server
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
