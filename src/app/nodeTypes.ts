/**
 * Node Types API Route
 *
 * File: src/app/api/nodeTypes.ts
 * Endpoint: GET /api/nodeTypes
 *
 * Returns all available node types that can be used in the automation workflow.
 */

import { nodeTypesData } from "@/nodeTypesData";

export async function GET() {
  try {
    return Response.json(nodeTypesData, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch node types";

    return Response.json(
      {
        error: errorMessage,
        status: "error",
      },
      { status: 500 },
    );
  }
}
