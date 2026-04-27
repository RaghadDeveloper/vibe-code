/**
 * Node Types Service
 *
 * Handles communication with the backend API for fetching available node types.
 * This service abstracts API communication and provides a clean interface for the frontend.
 */

import type { NodeTypeDefinition } from "@/types";
import { nodeTypesData } from "@/nodeTypesData";

const API_BASE_URL = "/api";

/**
 * Fetches all available node types from the backend API
 * Falls back to local data if API is unavailable
 *
 * @returns Promise containing array of node type definitions
 */
export async function fetchNodeTypes(): Promise<NodeTypeDefinition[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/node-types`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.warn(
        `API error: ${response.status}. Using fallback local data.`,
      );
      return nodeTypesData;
    }

    const nodeTypes: NodeTypeDefinition[] = await response.json();
    return nodeTypes;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch node types";
    console.warn(`API fetch failed: ${errorMessage}. Using fallback data.`);
    return nodeTypesData;
  }
}

/**
 * Get a single node type by ID
 *
 * @param nodeTypeId - The ID of the node type to retrieve
 * @returns Promise containing the node type definition
 * @throws Error if the node type is not found
 */
export async function getNodeTypeById(
  nodeTypeId: string,
): Promise<NodeTypeDefinition> {
  const nodeTypes = await fetchNodeTypes();
  const nodeType = nodeTypes.find((nt) => nt.id === nodeTypeId);

  if (!nodeType) {
    throw new Error(`Node type "${nodeTypeId}" not found`);
  }

  return nodeType;
}
