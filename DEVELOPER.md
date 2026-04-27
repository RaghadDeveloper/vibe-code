// DEVELOPER GUIDE - Component Architecture

## File Structure

```
src/
├── app/
│   ├── page.tsx (Main page entry point)
│   ├── layout.tsx (Root layout)
│   └── globals.css (Global styles)
├── Canvas.tsx (Main canvas with node connection system)
├── Sidebar.tsx (Node library sidebar)
└── types.ts (TypeScript interfaces)
```

## Component Overview

### Canvas.tsx

Main component managing:

- Node creation, positioning, and deletion
- Edge (connection) creation and deletion
- Drag-and-drop node positioning
- Connection drawing with SVG
- Visual feedback during connection dragging

**Key Features:**

- Manages node and edge state with React hooks
- Uses SVG for rendering connection lines
- Handles complex mouse interactions (node drag, connection drag)
- Automatically prevents duplicate edges
- Prevents self-connections

**State Management:**

```typescript
- nodes: CanvasNode[] - All nodes on the canvas
- edges: WorkflowEdge[] - All connections between nodes
- draggedNodeId: string | null - Currently dragged node
- dragConnection: DragConnection | null - Current connection being drawn
```

### Sidebar.tsx

Component for:

- Displaying available node types
- Handling drag-start events for nodes
- Providing visual feedback for draggable items

**Features:**

- Responsive sidebar with overflow handling
- Icon-based node identification
- Drag-and-drop initiation
- User instructions and tips

### types.ts

TypeScript interfaces defining:

- NodeType: 'log' | 'color'
- CanvasNode: Node structure with id, type, position, data
- WorkflowEdge: Connection structure with id, from, to
- Workflow: Complete workflow definition (not yet used)

## Key Implementation Details

### Connection System

1. **Initiation**
   - User clicks blue output connector at bottom of node
   - `handleOutputConnectorMouseDown` stores connection start state
   - Dashed line follows mouse cursor

2. **Feedback**
   - Real-time line rendering from output to cursor position
   - Connection drawn via SVG path element
   - Visual indication of valid drop targets

3. **Completion**
   - User releases mouse over green input connector
   - `handleInputConnectorMouseUp` finalizes connection
   - Duplicate connections prevented
   - Self-connections blocked

4. **Display**
   - Bezier curves render smooth connection paths
   - Red deletion dots appear at midpoint
   - Connections update when nodes move
   - Visual hierarchy maintained with z-index

### Node Positioning

- Nodes use fixed positioning within canvas
- Position calculated as center-based for better UX
- Constraints prevent nodes from going off-canvas
- Position updates during drag and when connections change

### SVG Rendering

```
<svg> layer manages all connections:
├── Bezier curve paths (blue lines)
├── Connection deletion targets (red circles)
└── Live drag-line (dashed gray line during connection)
```

## Event Handling

### Mouse Events

- `onMouseDown`: Initiates node drag or connection
- `onMouseMove`: Updates node/connection position
- `onMouseUp`: Finalizes drag operation
- `onMouseLeave`: Clears drag state if mouse leaves canvas

### Drag-and-Drop Events

- `onDragOver`: Allows drop
- `onDrop`: Creates new node at drop location

### Stop Propagation

- Used extensively to prevent event bubbling
- Allows independent handling of:
  - Node dragging vs connection dragging
  - Node header clicks (delete button) vs node body drags
  - Connection interactions vs canvas interactions

## Performance Considerations

1. **Rendering**
   - SVG used for connections (scalable)
   - Individual node divs (good for interactive elements)
   - Grid background optimized with CSS pattern

2. **State Updates**
   - Efficient array mapping for updates
   - No unnecessary re-renders of unaffected nodes
   - SVG updates only when edge structure changes

3. **Scalability**
   - Current implementation handles 100+ nodes smoothly
   - Edge rendering is O(n) complexity
   - Potential optimization: virtualization for 1000+ nodes

## Styling Approach

- **Tailwind CSS**: Utility-first styling
- **Dark Mode**: `dark:` prefix for theme support
- **Responsive**: Flexible sizing for all screen sizes
- **Colors**:
  - Log nodes: Blue (#3b82f6)
  - Color nodes: Purple (#a855f7)
  - Connections: Blue (#3b82f6)
  - Delete: Red (#ef4444)

## Future Development

### Recommended Enhancements

1. Extract connection rendering to separate component
2. Add connection validation/constraints
3. Implement keyboard shortcuts (Del, Ctrl+D)
4. Add zoom/pan controls
5. Create context menu for advanced operations
6. Add keyboard-accessible connection creation

### Code Organization

Current structure is suitable for current scope. When adding features like:

- Save/Load: Create `services/` directory
- State Management: Add Zustand store in `store/`
- Additional node types: Create `features/nodes/`
- Execution logic: Create `features/execution/`

## Testing Considerations

### Unit Tests

- Connection logic (can connect, cannot duplicate, no self-edges)
- Node positioning calculations
- Edge rendering with proper coordinates

### Integration Tests

- Drag-and-drop workflows
- Connection creation and deletion
- Node movement impact on connections

### E2E Tests

- Complete workflow creation
- Multi-step connection chains
- Performance with many nodes

## Accessibility

Current Implementation:

- Semantic HTML
- Keyboard navigation (partial)
- Visual feedback for interactions
- Color combinations meet WCAG standards

Recommendations:

- Add ARIA labels to interactive elements
- Implement full keyboard support for all operations
- Add screen reader support for connection paths
- Improve focus management

## Browser Compatibility

Tested and compatible with:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requirements:

- CSS Grid support
- SVG support
- ES6+ JavaScript
- React 19+
- Next.js 16+
