/**
 * Execute Workflow API Route - Backend Handler
 *
 * File Path: src/app/api/workflows/[id]/execute/route.ts
 * Endpoint: POST /api/workflows/{id}/execute
 *
 * This route increments the execution count for a workflow.
 *
 * HOW TO INSTALL:
 * 1. Create folder: src/app/api/workflows/[id]/execute/
 * 2. Create file: src/app/api/workflows/[id]/execute/route.ts
 * 3. Add this code to that file
 * 4. Restart your dev server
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
      error instanceof Error
        ? error.message
        : "Failed to update execution count";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
