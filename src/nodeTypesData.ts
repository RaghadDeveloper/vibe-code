/**
 * Node Types Data
 *
 * Centralized definition of all available node types in the automation workflow system.
 * This data is served by the backend API and consumed by the frontend.
 */

import type { NodeTypeDefinition } from "@/types";

export const nodeTypesData: NodeTypeDefinition[] = [
  {
    id: "log",
    name: "Log",
    icon: "📋",
    description: "Print a message to the console",
    category: "output",
    defaultData: {
      text: "",
    },
  },
  {
    id: "color",
    name: "Color",
    icon: "🎨",
    description: "Print colored text to the console",
    category: "output",
    defaultData: {
      text: "",
      color: "#ef4444",
    },
  },
];
