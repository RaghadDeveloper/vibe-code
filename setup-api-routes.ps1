# Next.js API Routes Setup Script
# Run this script in PowerShell to create all directories and files automatically
# Usage: .\setup-api-routes.ps1

param(
    [string]$ProjectPath = "c:\Users\RAGHAD\projects\university\automation\automation"
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 Setting up Next.js API Routes..." -ForegroundColor Cyan
Write-Host ""

$apiBasePath = Join-Path $ProjectPath "src\app\api"

# Create directory structure
$directories = @(
    "workflows",
    "workflows\save",
    "workflows\[id]",
    "workflows\[id]\execute"
)

Write-Host "📁 Creating directories..." -ForegroundColor Yellow
foreach ($dir in $directories) {
    $fullPath = Join-Path $apiBasePath $dir
    if (-not (Test-Path $fullPath)) {
        New-Item -ItemType Directory -Path $fullPath -Force | Out-Null
        Write-Host "  ✓ Created: src/app/api/$dir" -ForegroundColor Green
    } else {
        Write-Host "  ✓ Already exists: src/app/api/$dir" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "📝 Creating route.ts files..." -ForegroundColor Yellow

# Workflows route
$workflowsRoute = @"
/**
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
"@

$workflowsRoutePath = Join-Path $apiBasePath "workflows\route.ts"
Set-Content -Path $workflowsRoutePath -Value $workflowsRoute -Encoding UTF8
Write-Host "  ✓ Created: src/app/api/workflows/route.ts" -ForegroundColor Green

# Save Workflow route
$saveRoute = @"
/**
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
"@

$saveRoutePath = Join-Path $apiBasePath "workflows\save\route.ts"
Set-Content -Path $saveRoutePath -Value $saveRoute -Encoding UTF8
Write-Host "  ✓ Created: src/app/api/workflows/save/route.ts" -ForegroundColor Green

# Workflow by ID route
$idRoute = @"
/**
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
"@

$idRoutePath = Join-Path $apiBasePath "workflows\[id]\route.ts"
Set-Content -Path $idRoutePath -Value $idRoute -Encoding UTF8
Write-Host "  ✓ Created: src/app/api/workflows/[id]/route.ts" -ForegroundColor Green

# Execute route
$executeRoute = @"
/**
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
"@

$executeRoutePath = Join-Path $apiBasePath "workflows\[id]\execute\route.ts"
Set-Content -Path $executeRoutePath -Value $executeRoute -Encoding UTF8
Write-Host "  ✓ Created: src/app/api/workflows/[id]/execute/route.ts" -ForegroundColor Green

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Summary:" -ForegroundColor Cyan
Write-Host "  • 4 directories created under src/app/api/workflows/"
Write-Host "  • 4 route.ts files created with full implementations"
Write-Host ""
Write-Host "🚀 Next steps:" -ForegroundColor Yellow
Write-Host "  1. Restart your Next.js development server"
Write-Host "  2. API endpoints are now ready to use:"
Write-Host "     - GET  /api/workflows"
Write-Host "     - POST /api/workflows/save"
Write-Host "     - GET  /api/workflows/{id}"
Write-Host "     - DELETE /api/workflows/{id}"
Write-Host "     - POST /api/workflows/{id}/execute"
Write-Host ""
