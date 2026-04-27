# ✅ Next.js API Routes Setup - COMPLETE GUIDE

## 📦 What Was Created

I've created several setup files for you to use. Choose the method that works best for you:

### Option 1: PowerShell Script (Recommended) ⭐

**File:** `setup-api-routes.ps1`

- Fully automated setup
- Creates directories and files automatically
- Just run: `.\setup-api-routes.ps1`

### Option 2: Batch Script (Windows CMD)

**File:** `setup-api-routes.bat`

- Creates directories using Windows batch commands
- Basic setup for directory structure

### Option 3: Manual Copy

If you prefer manual setup, I've created individual TypeScript files in the project root:

- `workflows-route.ts` → Copy to `src/app/api/workflows/route.ts`
- `workflows-save-route.ts` → Copy to `src/app/api/workflows/save/route.ts`
- `workflows-id-route.ts` → Copy to `src/app/api/workflows/[id]/route.ts`
- `workflows-execute-route.ts` → Copy to `src/app/api/workflows/[id]/execute/route.ts`

---

## 🚀 Quick Start

### Method 1: Run PowerShell Script (Fastest)

```powershell
# Navigate to your project directory
cd c:\Users\RAGHAD\projects\university\automation\automation

# Run the setup script
.\setup-api-routes.ps1
```

This will:

1. ✅ Create all 4 directories
2. ✅ Create all 4 route.ts files with code
3. ✅ Display a success summary

### Method 2: Manual with Copy-Paste

1. Create the directories:

   ```
   src\app\api\workflows\
   src\app\api\workflows\save\
   src\app\api\workflows\[id]\
   src\app\api\workflows\[id]\execute\
   ```

2. Copy the route.ts files from the root directory to the correct locations

---

## 📁 Final Directory Structure

Once setup is complete, you'll have:

```
src/app/api/
└── workflows/
    ├── route.ts                              (GET all workflows)
    ├── save/
    │   └── route.ts                          (POST save workflow)
    └── [id]/
        ├── route.ts                          (GET/DELETE by ID)
        └── execute/
            └── route.ts                      (POST increment count)
```

---

## 🔌 API Endpoints

After setup and restart, these endpoints will be available:

| Method | Endpoint                      | Handler                   |
| ------ | ----------------------------- | ------------------------- |
| GET    | `/api/workflows`              | Get all workflows         |
| POST   | `/api/workflows/save`         | Save new workflow         |
| GET    | `/api/workflows/{id}`         | Get workflow by ID        |
| DELETE | `/api/workflows/{id}`         | Delete workflow           |
| POST   | `/api/workflows/{id}/execute` | Increment execution count |

---

## 📝 What Each File Does

### 1. workflows/route.ts

- **Endpoint:** GET `/api/workflows`
- **Function:** Fetches and returns all workflows
- **Uses:** `getAllWorkflows()` from workflowsData

### 2. workflows/save/route.ts

- **Endpoint:** POST `/api/workflows/save`
- **Function:** Saves a new workflow to the database
- **Validates:** Workflow name and data structure
- **Uses:** `createWorkflow()` from workflowsData

### 3. workflows/[id]/route.ts

- **Endpoints:**
  - GET `/api/workflows/{id}` - Fetch a specific workflow
  - DELETE `/api/workflows/{id}` - Delete a workflow
- **Uses:** `getWorkflowById()`, `deleteWorkflowById()`

### 4. workflows/[id]/execute/route.ts

- **Endpoint:** POST `/api/workflows/{id}/execute`
- **Function:** Increments the execution count for a workflow
- **Uses:** `incrementWorkflowExecutions()`

---

## ⚠️ Important Notes

1. **Restart Required:** After creating files, restart your Next.js dev server
2. **File Names:** The `[id]` folder name MUST include the square brackets - it's Next.js syntax
3. **Dependencies:** All files import from:
   - `@/workflowsData` - Your backend data functions
   - `@/types` - Type definitions
4. **Error Handling:** All routes include proper error handling and validation
5. **Response Format:** All responses use JSON format with status codes

---

## ✅ Verification Checklist

After running the setup script:

- [ ] All 4 directories exist under `src/app/api/workflows/`
- [ ] All 4 `route.ts` files are created with code
- [ ] No syntax errors in TypeScript files
- [ ] Next.js dev server restarted
- [ ] Test API endpoints from browser or Postman

---

## 🐛 Troubleshooting

### PowerShell Script Won't Run?

- Open PowerShell as Administrator
- Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
- Then run the script again

### Files Not Being Found?

- Check that all `route.ts` files are in the correct directories
- Verify no typos in directory names (especially `[id]`)
- Restart Next.js dev server

### Import Errors?

- Ensure workflowsData.ts exists in the src root
- Check that @/ alias is configured in next.config.js
- Verify types.ts exists in the src root

---

## 📞 Support

If you encounter any issues:

1. Check the error message in your dev server console
2. Verify all files are in the correct locations
3. Restart your Next.js server
4. Review the setup instructions above

Good luck! 🎉
