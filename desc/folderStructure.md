# Project Structure - Next.js Full-Stack Automation App

## Overview
This document defines the professional folder structure for a full-stack automation project built with Next.js (App Router). The structure is designed to be scalable, maintainable, and clear for both developers and AI agents.

---

## Root Structure
/automation
│
├── /src/app # Next.js App Router (pages, layouts, API routes)
├── /components # Reusable UI components
├── /features # Feature-based modules (nodes, workflow, execution)
├── /lib # Shared utilities and helpers
├── /services # API communication and business logic
├── /store # Global state management
├── /types # TypeScript types and interfaces
├── /styles # Global styles
├── /public # Static assets
├── /backend # Backend logic (if separated or hybrid)
│
├── .env
├── next.config.js
├── package.json
└── README.md


---

## Detailed Structure

### `/app`
Handles routing and page structure using Next.js App Router.
/app
├── layout.tsx # Root layout
├── page.tsx # Main page (canvas + sidebar)
├── globals.css # Global styles
│
├── /api # API routes (backend endpoints)
│ ├── /nodes
│ │ └── route.ts # CRUD operations for nodes
│ ├── /workflows
│ │ └── route.ts # Save and load workflows
│ └── /execute
│ └── route.ts # Execute workflow


---

### `/components`
Reusable UI components (pure UI, no business logic).
/components
├── /ui
│ ├── Button.tsx
│ ├── Panel.tsx
│ └── Input.tsx
│
├── /layout
│ ├── Sidebar.tsx
│ ├── Header.tsx
│ └── Canvas.tsx
│
├── /nodes
│ ├── BaseNode.tsx
│ ├── LogNode.tsx
│ └── ColorNode.tsx


---

### `/features`
Feature-based structure (recommended for scalability).
/features
├── /nodes
│ ├── nodeTypes.ts # Node definitions
│ ├── nodeFactory.ts # Create nodes dynamically
│ └── nodeUtils.ts
│
├── /workflow
│ ├── workflowTypes.ts
│ ├── workflowBuilder.ts # Build graph from nodes
│ └── workflowSerializer.ts
│
├── /execution
│ ├── executor.ts # Core execution engine
│ ├── runner.ts
│ └── logger.ts


---

### `/lib`
Shared helper functions and utilities.
/lib
├── utils.ts
├── constants.ts
├── validators.ts
└── idGenerator.ts


---

### `/services`
Handles communication with backend or APIs.
/services
├── nodeService.ts
├── workflowService.ts
└── executionService.ts


---

### `/store`
Global state management (Zustand, Redux, or similar).
/store
├── useNodeStore.ts
├── useWorkflowStore.ts
└── useExecutionStore.ts


---

### `/types`
TypeScript definitions used across the app.
/types
├── node.ts
├── workflow.ts
└── api.ts


---

### `/backend` (Optional - if separated logic)
If you want to isolate backend logic (even inside Next.js project):
/backend
├── /controllers
│ ├── nodeController.ts
│ └── workflowController.ts
│
├── /models
│ ├── nodeModel.ts
│ └── workflowModel.ts
│
├── /services
│ └── executionEngine.ts
│
└── /db
└── connection.ts


---

## Notes for AI Agents

- Nodes are the core building blocks (log, color).
- Workflows are graphs of connected nodes.
- Execution should follow node connections in order.
- Frontend handles drag-and-drop and visualization.
- Backend (API routes) handles persistence and optional execution.

---

## Best Practices

- Use feature-based structure for scalability.
- Keep UI components separate from logic.
- Use TypeScript for strict typing.
- Keep execution logic isolated and testable.
- Store workflows as JSON (nodes + edges).

---

## Example Workflow Data (JSON)

```json
{
  "nodes": [
    { "id": "1", "type": "log", "data": { "text": "Hello" } },
    { "id": "2", "type": "color", "data": { "text": "World", "color": "red" } }
  ],
  "edges": [
    { "from": "1", "to": "2" }
  ]
}