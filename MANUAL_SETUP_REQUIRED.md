# ⚠️ MANUAL SETUP REQUIRED - Directory Creation Issue

The automated shell tools are not functioning in this environment. Please use one of the provided setup scripts to create the directory structure:

## Option 1: Using Node.js (Recommended)

Run this command in your terminal from the project root:

```bash
node setup-complete.js
```

## Option 2: Using the Batch File

Double-click or run in Command Prompt:

```
setup-all.bat
```

## Option 3: Using PowerShell

```powershell
.\setup-api-routes.ps1
```

## Option 4: Manual Setup

If the above don't work, follow these steps:

### Step 1: Create Directories

Create these folders manually or using your file explorer:

```
src/app/workflows/
src/app/api/workflows/
src/app/api/workflows/save/
src/app/api/workflows/[id]/
src/app/api/workflows/[id]/execute/
```

### Step 2: Create Files

Copy the content from existing `.sample` files in `src/app/`:

- `src/app/workflows.tsx` → Create `src/app/workflows/page.tsx`
- `src/app/api-workflows-route.ts.sample` → Create `src/app/api/workflows/route.ts`
- `src/app/api-workflows-save-route.ts.sample` → Create `src/app/api/workflows/save/route.ts`
- `src/app/api-workflows-id-route.ts.sample` → Create `src/app/api/workflows/[id]/route.ts`
- `src/app/api-workflows-execute-route.ts.sample` → Create `src/app/api/workflows/[id]/execute/route.ts`

## Files Already Prepared

✅ `setup-complete.js` - Node.js setup script (complete with all files)
✅ `setup-all.bat` - Batch file setup script
✅ `setup-api-routes.ps1` - PowerShell setup script
✅ `setup-api-routes.js` - Alternative Node.js script

## Next Steps After Setup

1. Restart your Next.js development server: `npm run dev`
2. Navigate to `/workflows` to test the workflows page
3. Test the API endpoints:
   - `GET /api/workflows`
   - `POST /api/workflows/save`
   - `GET /api/workflows/{id}`
   - `DELETE /api/workflows/{id}`
   - `POST /api/workflows/{id}/execute`

## Troubleshooting

If you see "Cannot find module" errors:

1. Make sure all files are created in correct directories
2. Check that imports in files match your project structure
3. Verify file names match exactly (case-sensitive on some systems)
4. Restart the development server after creating files
