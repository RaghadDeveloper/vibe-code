# 🚀 Next.js App Setup - Complete Guide

## ✅ Status: Setup Scripts Ready

All necessary setup scripts and source files have been prepared. The PowerShell/shell execution environment is not available in this session, but three automated setup methods are ready for you to use.

---

## 📦 What Needs to Be Created

The app requires 5 new directories and 5 new files:

### Directory Structure:

```
src/app/
├── workflows/                          (NEW)
│   └── page.tsx                       (NEW - copy from workflows.tsx)
└── api/                               (existing, new subdirs)
    └── workflows/                     (NEW)
        ├── route.ts                   (NEW - copy from api-workflows-route.ts.sample)
        ├── save/                      (NEW)
        │   └── route.ts               (NEW - copy from api-workflows-save-route.ts.sample)
        └── [id]/                      (NEW)
            ├── route.ts               (NEW - copy from api-workflows-id-route.ts.sample)
            └── execute/               (NEW)
                └── route.ts           (NEW - copy from api-workflows-execute-route.ts.sample)
```

---

## 🛠️ Setup Methods

### **Method 1: Node.js (Recommended)**

```bash
# In project root, run:
node auto-setup.js
# or
node setup-complete.js
```

**What it does:**

- Creates all 5 directories
- Copies workflows.tsx to workflows/page.tsx
- Copies all .sample files to their proper API route locations

### **Method 2: Batch File**

```cmd
setup-all.bat
```

Double-click this file or run in Command Prompt. It will:

- Create directories
- Call the Node.js setup script

### **Method 3: PowerShell**

```powershell
.\setup-api-routes.ps1
```

### **Method 4: Manual Setup**

If automated scripts fail:

1. **Using File Explorer or Terminal, create these folders:**

   ```
   mkdir src\app\workflows
   mkdir src\app\api\workflows\save
   mkdir src\app\api\workflows\[id]\execute
   ```

2. **Copy files:**
   - `src/app/workflows.tsx` → `src/app/workflows/page.tsx`
   - `src/app/api-workflows-route.ts.sample` → `src/app/api/workflows/route.ts`
   - `src/app/api-workflows-save-route.ts.sample` → `src/app/api/workflows/save/route.ts`
   - `src/app/api-workflows-id-route.ts.sample` → `src/app/api/workflows/[id]/route.ts`
   - `src/app/api-workflows-execute-route.ts.sample` → `src/app/api/workflows/[id]/execute/route.ts`

---

## 📋 File Locations

### Source Files (Currently in src/app/)

- ✅ `workflows.tsx` - Main workflows component
- ✅ `api-workflows-route.ts.sample` - GET all workflows endpoint
- ✅ `api-workflows-save-route.ts.sample` - POST save workflow endpoint
- ✅ `api-workflows-id-route.ts.sample` - GET/DELETE workflow by ID endpoints
- ✅ `api-workflows-execute-route.ts.sample` - POST increment executions endpoint

### Setup Scripts Available

- ✅ `setup-complete.js` - Complete Node.js setup script (includes workflows page)
- ✅ `setup-api-routes.js` - Node.js setup (API routes only)
- ✅ `setup-all.bat` - Batch file orchestration
- ✅ `setup-api-routes.ps1` - PowerShell setup
- ✅ `setup-api-routes.bat` - Alternative batch setup
- ✅ `auto-setup.js` - Quick setup script
- ✅ `SETUP_SUMMARY.js` - Summary and documentation

---

## 🎯 After Setup

### 1. **Restart Development Server**

```bash
npm run dev
# or if already running, restart it
```

### 2. **Test the Routes**

**Workflows Page:**

- Navigate to `http://localhost:3000/workflows`
- Should load the workflows list page

**API Endpoints:**

```bash
# Get all workflows
curl http://localhost:3000/api/workflows

# Save a workflow
curl -X POST http://localhost:3000/api/workflows/save \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Workflow",
    "description": "Test Description",
    "workflow": {
      "nodes": [],
      "edges": []
    }
  }'

# Get workflow by ID
curl http://localhost:3000/api/workflows/{id}

# Delete workflow
curl -X DELETE http://localhost:3000/api/workflows/{id}

# Increment execution count
curl -X POST http://localhost:3000/api/workflows/{id}/execute
```

---

## ✨ Features Enabled After Setup

✅ **Workflows History Page**

- View all saved workflows
- See workflow details (nodes, connections, execution count)
- Delete workflows
- Edit workflows

✅ **API Endpoints**

- `GET /api/workflows` - List all workflows
- `POST /api/workflows/save` - Save new workflow
- `GET /api/workflows/[id]` - Get workflow details
- `DELETE /api/workflows/[id]` - Delete workflow
- `POST /api/workflows/[id]/execute` - Track workflow execution

---

## 🔍 Verification Checklist

After running setup, verify these files exist:

- [ ] `src/app/workflows/page.tsx` (261 lines)
- [ ] `src/app/api/workflows/route.ts` (36 lines)
- [ ] `src/app/api/workflows/save/route.ts` (56 lines)
- [ ] `src/app/api/workflows/[id]/route.ts` (72 lines)
- [ ] `src/app/api/workflows/[id]/execute/route.ts` (35 lines)

**File sizes are approximate - exact count may vary depending on setup method**

---

## 🚨 Troubleshooting

| Problem                     | Solution                                                     |
| --------------------------- | ------------------------------------------------------------ |
| "Cannot find module" errors | Run setup script to create all files                         |
| `/workflows` page shows 404 | Restart dev server after setup                               |
| API endpoints return 404    | Verify files are in correct nested directories               |
| File already exists error   | Delete old files or use `setup-complete.js` which overwrites |

---

## 📝 Environment Info

- **Node Version**: Check with `node -v`
- **npm Version**: Check with `npm -v`
- **Next.js Version**: 16.2.4 (from package.json)
- **Project Root**: `c:\Users\RAGHAD\projects\university\automation\automation`

---

## 🎉 Summary

This setup creates a complete workflow management system for your Next.js app with:

- **1 page route**: Workflows history and management
- **4 API routes**: Full CRUD + execution tracking
- **2 directory levels**: Proper Next.js 13+ app router structure

**Total setup time**: < 1 minute with automated script
