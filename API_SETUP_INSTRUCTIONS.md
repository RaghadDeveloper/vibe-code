# Next.js API Routes Setup Instructions

## Quick Setup (Windows)

Run this command in your Command Prompt or PowerShell:

```batch
mkdir "c:\Users\RAGHAD\projects\university\automation\automation\src\app\api\workflows\save"
mkdir "c:\Users\RAGHAD\projects\university\automation\automation\src\app\api\workflows\[id]\execute"
```

Or use the provided batch script:

```
cd c:\Users\RAGHAD\projects\university\automation\automation
setup-api-routes.bat
```

## Directory Structure to Create

```
src/app/api/
├── workflows/
│   ├── route.ts                    (GET all workflows)
│   ├── save/
│   │   └── route.ts               (POST save workflow)
│   └── [id]/
│       ├── route.ts               (GET/DELETE workflow by ID)
│       └── execute/
│           └── route.ts           (POST increment executions)
```

## Files to Create

### 1. src/app/api/workflows/route.ts

- GET endpoint to fetch all workflows
- Uses getAllWorkflows() from workflowsData

### 2. src/app/api/workflows/save/route.ts

- POST endpoint to save a new workflow
- Uses createWorkflow() from workflowsData
- Validates name and workflow data

### 3. src/app/api/workflows/[id]/route.ts

- GET endpoint to fetch workflow by ID
- DELETE endpoint to remove workflow by ID
- Uses getWorkflowById() and deleteWorkflowById()

### 4. src/app/api/workflows/[id]/execute/route.ts

- POST endpoint to increment execution count
- Uses incrementWorkflowExecutions()

## Manual Setup Steps

If you prefer to create files manually:

1. Create the directory structure as shown above
2. Copy the content from each route.ts file into the corresponding location
3. Restart your Next.js development server

## Verification

After creating the files, verify the setup:

```bash
# The directories should exist:
ls -R src/app/api/workflows/

# The API routes should be accessible at:
# GET  /api/workflows
# POST /api/workflows/save
# GET  /api/workflows/{id}
# DELETE /api/workflows/{id}
# POST /api/workflows/{id}/execute
```

## Notes

- These routes use Next.js App Router conventions
- Dynamic route parameters use [id] syntax
- All routes handle errors gracefully
- Check workflowsData.ts for the backend functions these routes use
