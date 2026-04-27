# Backend API Implementation Guide

## Overview

The automation workflow builder now includes a backend API to serve node type definitions from a centralized location. This ensures scalability and maintainability when adding new node types in the future.

## Architecture

```
┌─────────────────────────────────┐
│   Frontend (Sidebar.tsx)        │
│   - Fetches node types          │
│   - Displays in library         │
└────────────┬────────────────────┘
             │ HTTP GET
             ▼
┌─────────────────────────────────┐
│   API Service (nodeTypesService.ts)
│   - Abstraction layer           │
│   - Error handling              │
│   - Fallback to local data      │
└────────────┬────────────────────┘
             │
      ┌──────┴──────┐
      ▼             ▼
  API Route      Local Data
  (Backend)      (Fallback)
```

## Files Structure

### Backend Files

**1. Node Types Data**

```
src/nodeTypesData.ts
- Central definition of all node types
- Contains: id, name, icon, description, category, defaultData
- Imported by both API and fallback service
```

**2. API Route**

```
src/app/api/node-types/route.ts
- GET endpoint returning all node types
- Returns: Array of NodeTypeDefinition
- Status: 200 on success, 500 on error
```

### Frontend Files

**3. Node Types Service**

```
src/nodeTypesService.ts
- Handles API communication
- fetchNodeTypes(): Get all node types
- getNodeTypeById(id): Get single node type
- Includes error handling and fallback
```

**4. Updated Components**

```
src/Sidebar.tsx (Updated)
- Uses fetchNodeTypes() instead of hardcoded nodes
- Loading state UI
- Error state UI
- Dynamic node rendering from API
```

### Type Definitions

**5. Type Interfaces**

```
src/types.ts (Updated)
- NodeTypeDefinition interface
- Used across frontend and backend
```

## API Endpoint

### GET /api/node-types

**Description**: Returns all available node types

**Response**:

```json
[
  {
    "id": "log",
    "name": "Log",
    "icon": "📋",
    "description": "Print a message to the console",
    "category": "output",
    "defaultData": {
      "text": ""
    }
  },
  {
    "id": "color",
    "name": "Color",
    "icon": "🎨",
    "description": "Print colored text to the console",
    "category": "output",
    "defaultData": {
      "text": "",
      "color": "#ef4444"
    }
  }
]
```

**Status Codes**:

- `200`: Success
- `500`: Server error

## Implementation Details

### Node Type Definition

```typescript
interface NodeTypeDefinition {
  id: NodeType; // "log" | "color"
  name: string; // Display name
  icon: string; // Emoji or icon
  description: string; // Human-readable description
  category: string; // "output" for now
  defaultData: NodeData; // Default values for new nodes
}
```

### Service Usage

**Fetch all node types:**

```typescript
import { fetchNodeTypes } from "@/nodeTypesService";

const nodeTypes = await fetchNodeTypes();
// Returns: NodeTypeDefinition[]
```

**Fetch single node type:**

```typescript
import { getNodeTypeById } from "@/nodeTypesService";

const nodeType = await getNodeTypeById("log");
// Returns: NodeTypeDefinition
```

### Error Handling

The service includes robust error handling:

1. **API Failure**: Falls back to local data
2. **Invalid Node Type**: Throws error with clear message
3. **Network Issues**: Automatically uses fallback
4. **Loading State**: Frontend shows spinner while fetching

```typescript
try {
  const types = await fetchNodeTypes();
} catch (error) {
  // Falls back to nodeTypesData automatically
}
```

## Frontend Integration

### Sidebar Component

The Sidebar now:

1. Fetches node types on mount
2. Shows loading spinner while fetching
3. Displays error message if fetch fails
4. Renders nodes dynamically from API data
5. Uses emoji icons directly from API

```typescript
useEffect(() => {
  const loadNodeTypes = async () => {
    const types = await fetchNodeTypes();
    setNodeTypes(types);
  };
  loadNodeTypes();
}, []);
```

## Adding New Node Types

To add a new node type:

1. **Add to nodeTypesData.ts:**

```typescript
{
  id: "new-type",
  name: "New Type",
  icon: "🆕",
  description: "Description",
  category: "output",
  defaultData: { text: "" }
}
```

2. **Update NodeType union in types.ts:**

```typescript
export type NodeType = "log" | "color" | "new-type";
```

3. **Update Canvas/ExecutionEngine:**

- Add rendering logic for new type
- Add execution logic if needed

4. **Automatic availability:**

- Frontend automatically discovers new type
- No hardcoding needed

## Features

### ✅ Implemented

- ✅ Centralized node types definition
- ✅ Backend API endpoint
- ✅ Frontend service layer
- ✅ Error handling and fallbacks
- ✅ Loading states
- ✅ TypeScript type safety
- ✅ Scalable architecture

### 🔄 Workflow

```
User opens app
    ↓
Sidebar mounts
    ↓
fetchNodeTypes() called
    ↓
API request to /api/node-types
    ↓
Return all node types
    ↓
Sidebar renders nodes dynamically
    ↓
User can drag and drop
```

## Testing

### Manual Testing

1. **API Endpoint:**
   - Open browser DevTools
   - Go to Network tab
   - Drag a node
   - See `/api/node-types` request

2. **Frontend:**
   - Check Sidebar loads nodes
   - Verify no console errors
   - Test drag-and-drop works

3. **Fallback:**
   - Disable network (DevTools)
   - Refresh page
   - Should still show nodes (from local data)

## Benefits

### 🎯 **Scalability**

- Easy to add new node types
- No frontend code changes needed for new types
- Single source of truth

### 🔒 **Maintainability**

- Centralized definition
- Type-safe interfaces
- Clear separation of concerns

### 🚀 **Performance**

- Efficient data transfer
- Fallback caching
- No unnecessary re-renders

### 🛡️ **Robustness**

- Error handling
- Network resilience
- Graceful degradation

## Future Enhancements

Possible improvements:

- [ ] Caching node types data
- [ ] Database storage for node types
- [ ] Dynamic node type registration
- [ ] Node type versioning
- [ ] Custom node type support
- [ ] Node type categories/filters

## Files Modified/Created

**New Files**:

- `src/nodeTypesData.ts` - Node type definitions
- `src/nodeTypesService.ts` - API communication service
- `src/app/api/node-types/route.ts` - Backend API endpoint
- `README_API.md` - This file
- `BACKEND_API_IMPLEMENTATION.md` - Detailed implementation guide

**Modified Files**:

- `src/types.ts` - Added NodeTypeDefinition interface
- `src/Sidebar.tsx` - Updated to use API and service

## Version Information

- **Implementation**: Backend API v1
- **Next.js**: v16.2.4 (App Router)
- **Node Type Definitions**: 2 types (Log, Color)
- **API Status**: Production-ready

## Conclusion

The backend API provides a professional, scalable foundation for managing node types. The architecture supports easy expansion and maintains clean separation between frontend and backend concerns.
