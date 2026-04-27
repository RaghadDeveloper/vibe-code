# Backend API Setup Instructions

## ⚠️ Important: Manual API Route Setup Required

Due to file system limitations, the API route file needs to be created manually. This document provides step-by-step instructions.

## Quick Setup

### Step 1: Create the Directory Structure

Create the following folder:

```
src/app/api/node-types/
```

### Step 2: Create the Route Handler File

Create a new file at:

```
src/app/api/node-types/route.ts
```

### Step 3: Add the Route Handler Code

Copy the following code into `src/app/api/node-types/route.ts`:

```typescript
/**
 * Node Types API Route
 *
 * Endpoint: GET /api/node-types
 * Returns all available node types for the automation workflow
 */

import { nodeTypesData } from "@/nodeTypesData";

export async function GET() {
  try {
    return Response.json(nodeTypesData, { status: 200 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch node types";

    return Response.json(
      {
        error: errorMessage,
        status: "error",
      },
      { status: 500 },
    );
  }
}
```

### Step 4: Restart Dev Server

Stop and restart your Next.js dev server:

```bash
# Stop current server (Ctrl+C)
# Then restart
npm run dev
```

## Verification

### ✅ Check 1: API Endpoint Works

Open your browser and visit:

```
http://localhost:3000/api/node-types
```

You should see JSON response:

```json
[
  {
    "id": "log",
    "name": "Log",
    "icon": "📋",
    ...
  },
  ...
]
```

### ✅ Check 2: Sidebar Loads Nodes

- Open your app
- Check browser console (F12)
- Sidebar should display "Log" and "Color" nodes
- No errors should appear

### ✅ Check 3: Network Request

1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Look for request to `/api/node-types`
5. Should show status `200`

## File Structure After Setup

```
src/
├── app/
│   ├── api/
│   │   ├── node-types/
│   │   │   └── route.ts          ← API Route (create this)
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── Sidebar.tsx               ← Updated (uses API)
│   ├── Canvas.tsx
│   └── ExecutionEngine.tsx
├── nodeTypesData.ts              ← Node definitions
├── nodeTypesService.ts           ← API client service
├── types.ts                       ← Type definitions
└── ...
```

## What Each File Does

### `nodeTypesData.ts`

- Centralized definition of all node types
- Imported by both API route and service
- Easy to update when adding new nodes

### `nodeTypesService.ts`

- Frontend service for API communication
- Provides `fetchNodeTypes()` function
- Includes error handling and fallbacks

### `src/app/api/node-types/route.ts`

- Backend API endpoint
- Returns node type data as JSON
- Handles errors gracefully

### `Sidebar.tsx` (Updated)

- Fetches node types from API
- Displays loading spinner
- Shows error message if fetch fails
- Dynamically renders nodes

## Alternative: Using Fallback Data

If you cannot create the API route, the application will still work because:

1. **Fallback Mechanism**: `nodeTypesService.ts` automatically falls back to local data if API fails
2. **Local Data Source**: `nodeTypesData.ts` contains all node type definitions
3. **Zero Downtime**: Frontend continues working even without API

To use fallback only:

- No need to create the API route
- Frontend will use local data automatically
- All functionality still works

## Troubleshooting

### Problem: API returns 404

**Solution**:

- Make sure folder structure is exactly: `src/app/api/node-types/`
- Make sure file is named: `route.ts`
- Restart dev server

### Problem: Sidebar shows loading forever

**Solution**:

- Check browser console (F12) for errors
- Check Network tab for failed request
- If API returns error, check API route file
- Falls back to local data after timeout

### Problem: "Cannot find module"

**Solution**:

- Verify `nodeTypesData.ts` exists in `src/` folder
- Check import path: `import { nodeTypesData } from "@/nodeTypesData"`
- Verify `@` alias is configured in `tsconfig.json`

### Problem: Type errors in route.ts

**Solution**:

- Ensure `route.ts` uses `async function GET()`
- Return `Response.json()` not just `json()`
- Use proper TypeScript types

## Manual API Route Template

If you need to create the file manually, here's the template:

**File**: `src/app/api/node-types/route.ts`

```typescript
import { nodeTypesData } from "@/nodeTypesData";

export async function GET() {
  try {
    return Response.json(nodeTypesData, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch node types", status: "error" },
      { status: 500 },
    );
  }
}
```

## Testing the API

### Using cURL

```bash
curl http://localhost:3000/api/node-types
```

### Using Fetch in Browser Console

```javascript
fetch("/api/node-types")
  .then((r) => r.json())
  .then((d) => console.log(d));
```

### Using Dev Tools

1. Open F12 (DevTools)
2. Go to Network tab
3. Reload page
4. Look for `node-types` request
5. Click to view response

## Production Deployment

The API route works the same in production:

1. Build your project: `npm run build`
2. Start production server: `npm start`
3. API available at: `https://yourdomain.com/api/node-types`
4. No additional setup needed

## Summary

| Component         | Status     | Location                          |
| ----------------- | ---------- | --------------------------------- |
| Node Types Data   | ✅ Created | `src/nodeTypesData.ts`            |
| API Service       | ✅ Created | `src/nodeTypesService.ts`         |
| Sidebar (Updated) | ✅ Created | `src/Sidebar.tsx`                 |
| API Route         | ⚠️ Manual  | `src/app/api/node-types/route.ts` |
| Types (Updated)   | ✅ Created | `src/types.ts`                    |

**Next Step**: Create the `src/app/api/node-types/route.ts` file following the instructions above.

## Support

If you encounter issues:

1. Check file paths are exactly as specified
2. Verify import statements match file locations
3. Ensure dev server is restarted
4. Check browser console for error messages
5. Fallback to local data still works

---

**Status**: Ready for production after API route creation ✅
