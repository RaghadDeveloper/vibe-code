#!/usr/bin/env node
/**
 * Next.js API Routes Setup Script
 * 
 * This script automatically creates the directory structure and files
 * for Next.js API routes for workflow management.
 * 
 * Usage: node setup-api-routes.js
 * or: npm run setup-api-routes (if configured in package.json)
 */

const fs = require('fs');
const path = require('path');

const PROJECT_PATH = process.cwd();
const API_BASE = path.join(PROJECT_PATH, 'src', 'app', 'api');

const directories = [
  'workflows',
  'workflows/save',
  'workflows/[id]',
  'workflows/[id]/execute'
];

const files = {
  'workflows/route.ts': `/**
 * Workflows API Route - Backend Handlers
 * 
 * File Path: src/app/api/workflows/route.ts
 * 
 * This route handler manages workflow operations:
 * - GET: List all saved workflows
 * - POST: Save a new workflow (via /save endpoint)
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
`,

  'workflows/save/route.ts': `/**
 * Save Workflow API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/save/route.ts
 * Endpoint: POST /api/workflows/save
 * 
 * This route handler saves new workflows to the backend.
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
`,

  'workflows/[id]/route.ts': `/**
 * Workflow Detail & Management API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/[id]/route.ts
 * Endpoints:
 * - GET /api/workflows/{id} - Get workflow by ID
 * - DELETE /api/workflows/{id} - Delete workflow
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
`,

  'workflows/[id]/execute/route.ts': `/**
 * Execute Workflow API Route - Backend Handler
 * 
 * File Path: src/app/api/workflows/[id]/execute/route.ts
 * Endpoint: POST /api/workflows/{id}/execute
 * 
 * This route increments the execution count for a workflow.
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
      error instanceof Error ? error.message : "Failed to update execution count";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
`
};

function createSetup() {
  console.log('\n🚀 Setting up Next.js API Routes...\n');

  // Create directories
  console.log('📁 Creating directories...');
  directories.forEach(dir => {
    const fullPath = path.join(API_BASE, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(\`  ✓ Created: src/app/api/\${dir}\`);
    } else {
      console.log(\`  ✓ Already exists: src/app/api/\${dir}\`);
    }
  });

  // Create files
  console.log('\n📝 Creating route.ts files...');
  Object.entries(files).forEach(([filePath, content]) => {
    const fullPath = path.join(API_BASE, filePath);
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(\`  ✓ Created: src/app/api/\${filePath}\`);
    } else {
      console.log(\`  ✓ Already exists: src/app/api/\${filePath}\`);
    }
  });

  console.log('\n✅ Setup complete!\n');
  console.log('📋 Summary:');
  console.log('  • 4 directories created under src/app/api/workflows/');
  console.log('  • 4 route.ts files created with full implementations\n');
  console.log('🚀 Next steps:');
  console.log('  1. Restart your Next.js development server');
  console.log('  2. API endpoints are now ready to use:\n');
  console.log('     - GET  /api/workflows');
  console.log('     - POST /api/workflows/save');
  console.log('     - GET  /api/workflows/{id}');
  console.log('     - DELETE /api/workflows/{id}');
  console.log('     - POST /api/workflows/{id}/execute\n');
}

// Run the setup
try {
  createSetup();
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}
