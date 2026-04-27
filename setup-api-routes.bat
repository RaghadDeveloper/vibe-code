@echo off
REM Create Next.js API Routes Directory Structure

setlocal enabledelayedexpansion

set "BASE_PATH=c:\Users\RAGHAD\projects\university\automation\automation\src\app\api"

echo Creating directory structure...

mkdir "!BASE_PATH!\workflows\save" 2>nul
mkdir "!BASE_PATH!\workflows\[id]\execute" 2>nul

echo.
echo Creating route.ts files...

REM Create workflows route.ts
(
echo /**
echo  * Workflows API Route - Backend Handlers
echo  * 
echo  * File Path: src/app/api/workflows/route.ts
echo  * 
echo  * This route handler manages workflow operations:
echo  * - GET: List all saved workflows
echo  * - POST: Save a new workflow ^(via /save endpoint^)
echo  * 
echo  * HOW TO INSTALL:
echo  * 1. Create folder: src/app/api/workflows/
echo  * 2. Move this file to: src/app/api/workflows/route.ts
echo  * 3. Restart your dev server
echo  */
echo.
echo import { getAllWorkflows, createWorkflow } from "@/workflowsData";
echo import type { Workflow } from "@/types";
echo.
echo /**
echo  * GET Handler - List all workflows
echo  */
echo export async function GET^(^) {
echo   try {
echo     const workflows = getAllWorkflows^(^);
echo     return Response.json^(workflows, { status: 200 }^);
echo   } catch ^(error^) {
echo     const errorMessage =
echo       error instanceof Error ? error.message : "Failed to fetch workflows";
echo     return Response.json^({ error: errorMessage }, { status: 500 }^);
echo   }
echo }
echo.
echo /**
echo  * Note: POST is handled by /save endpoint to maintain clarity
echo  * See: src/app/api/workflows/save/route.ts
echo  */
) > "!BASE_PATH!\workflows\route.ts"

echo ✓ Directory structure created at: %BASE_PATH%
echo ✓ Created workflows\route.ts
echo.
pause
