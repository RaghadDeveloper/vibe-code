/**
 * Save Workflow API Route - Backend Handler
 *
 * File Path: src/app/api/workflows/save/route.ts
 * Endpoint: POST /api/workflows/save
 *
 * This route handler saves new workflows to the backend.
 *
 * Request Body:
 * {
 *   "name": "Workflow name",
 *   "description": "Optional description",
 *   "workflow": { nodes: [], edges: [] }
 * }
 *
 * HOW TO INSTALL:
 * 1. Create folder: src/app/api/workflows/save/
 * 2. Move this file to: src/app/api/workflows/save/route.ts
 * 3. Restart your dev server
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
