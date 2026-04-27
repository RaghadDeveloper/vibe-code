/**
 * Workflows API Route - Backend Handlers
 *
 * File Path: src/app/api/workflows/route.ts
 *
 * This route handler manages workflow operations:
 * - GET: List all saved workflows
 * - POST: Save a new workflow (via /save endpoint)
 *
 * HOW TO INSTALL:
 * 1. Create folder: src/app/api/workflows/
 * 2. Move this file to: src/app/api/workflows/route.ts
 * 3. Restart your dev server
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
