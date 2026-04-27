// CONNECTION SYSTEM - VISUAL GUIDE

## Node Connection Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        SIDEBAR                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Nodes Library                                        │  │
│  │  ┌─────────────┐          ┌─────────────┐           │  │
│  │  │ 📋 Log Node │          │ 🎨 Color    │           │  │
│  │  │             │          │   Node      │           │  │
│  │  └─────────────┘          └─────────────┘           │  │
│  │     (Drag me!)                (Drag me!)            │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              ↓
                        Drag to Canvas
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      CANVAS                                 │
│                                                             │
│  ┌──────────────────┐                                     │
│  │ 📋 Log Node      │                                     │
│  │ ──────────────── │                                     │
│  │ Print message    │                                     │
│  │ [Enter text...] │                                     │
│  │ ──────────────── │                                     │
│  │        🔵 (OUTPUT CONNECTOR - Drag from here)         │
│  └──────────────────┘                                     │
│         │                                                 │
│         │ Drag connection to another node                │
│         │                                                 │
│         ↓ (Dashed line follows cursor)                   │
│                                                             │
│                  ┌──────────────────┐                     │
│                  │ 🎨 Color Node    │                     │
│                  │ ──────────────── │                     │
│                  │ 🟢 (INPUT CONNECTOR - Drop here)      │
│                  │ [Enter text...]  │                     │
│                  │ [Color picker]   │                     │
│                  │ ──────────────── │                     │
│                  └──────────────────┘                     │
│                                                             │
│  After connection:                                        │
│  ────────────────────────────────────────────────────   │
│                 (solid blue line)                        │
│  ●   Log → Color → ...                                 │
│  (red dot - click to delete)                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Connection State Machine

```
START
  │
  ├─► User Clicks Output Connector (Blue dot)
  │   └─► State: CONNECTING
  │
  ├─► Mouse Moves
  │   └─► Dashed line follows cursor (React state updated in real-time)
  │       Visual: dragConnection { fromNodeId, currentX, currentY }
  │
  └─► User Releases Mouse
      │
      ├─► Over Input Connector (Green dot)
      │   └─► Valid? (Different node, not duplicate)
      │       ├─► YES: Create Edge
      │       │   └─► State: edges.push({ id, from, to })
      │       │   └─► Re-render SVG paths
      │       │
      │       └─► NO: Cancel (same node or duplicate)
      │           └─► State: dragConnection = null
      │
      └─► Anywhere else
          └─► Cancel connection
              └─► State: dragConnection = null

END
```

---

## Component Interaction Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        APP.tsx (Page)                        │
│  Imports: Sidebar + Canvas                                  │
└─────────────────────────────────────────────────────────────┘
           │                           │
           │                           │
           ↓                           ↓
    ┌─────────────────┐        ┌──────────────────┐
    │    SIDEBAR      │        │     CANVAS       │
    ├─────────────────┤        ├──────────────────┤
    │ State:          │        │ State:           │
    │ (none - pure    │        │ • nodes[]        │
    │  UI)            │        │ • edges[]        │
    │                 │        │ • draggedNodeId  │
    │ Handlers:       │        │ • dragConnection │
    │ • onDragStart   │        │                  │
    │   → Sets        │        │ Handlers:        │
    │   "nodeType"    │        │ • onDrop         │
    │   data          │        │ • onMouseDown    │
    │                 │        │ • onMouseMove    │
    │                 │        │ • onMouseUp      │
    │                 │        │ • onDragOver     │
    └─────────────────┘        └──────────────────┘
           │                           │
           └──────────────────────────┘
                     ↓
        Data flow: Sidebar → Canvas
        (nodeType via drag/drop)
```

---

## Detailed Connection Algorithm

```typescript
// STEP 1: INITIATION
handleOutputConnectorMouseDown(event, nodeId)
├─ Prevent default & stop propagation
├─ Get canvas rect for coordinate conversion
├─ Set dragConnection state
│  └─ { fromNodeId: nodeId, currentX: x, currentY: y }
└─ Render dashed line in SVG

// STEP 2: TRACKING
handleMouseMove(event)
├─ If dragConnection exists
│  ├─ Convert mouse coords to canvas coords
│  ├─ Update dragConnection.currentX/Y
│  └─ SVG re-renders dashed line in real-time
└─ If draggedNodeId exists
   ├─ Update node position in state
   └─ All connected edges automatically re-render

// STEP 3: COMPLETION
handleInputConnectorMouseUp(event, toNodeId)
├─ Prevent default & stop propagation
├─ Validate connection
│  ├─ fromNodeId !== toNodeId (no self-connection)
│  └─ !edgeExists (no duplicate)
├─ If valid:
│  ├─ Create new edge: { id, from, to }
│  ├─ Add to edges state
│  └─ SVG renders solid curve
└─ Clear dragConnection state

// STEP 4: RENDERING
SVG Canvas
├─ For each edge in edges[]
│  ├─ Calculate fromNode output position
│  ├─ Calculate toNode input position
│  ├─ Draw Bezier curve (M...C command)
│  ├─ Draw deletion circle at midpoint
│  └─ Add click handler to circle
└─ If dragConnection
   └─ Draw dashed line from output to cursor

// STEP 5: DELETION
handleDeleteEdge(edgeId)
├─ Find edge in edges[]
├─ Remove from state
└─ SVG automatically re-renders (fewer paths)
```

---

## Visual Node Structure

```
┌─ Node Container (128×140px) ─────────────────────┐
│  position: absolute                              │
│  border: 2px (color-coded)                       │
│  shadow: elevation effect                        │
│                                                   │
│  ┌─ Header (colored bar) ──────────────────────┐ │
│  │ 📋 Log Node  ────────────  [×] Delete btn  │ │
│  │ background: blue/purple                     │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ┌─ Input Connector (top) ──────────────────────┐ │
│  │ 🟢  Position: top-center                    │ │
│  │     Color: green                            │ │
│  │     Hover: expand & darken                  │ │
│  │     Cursor: pointer                         │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ┌─ Content Area ───────────────────────────────┐ │
│  │ [Text input field]                          │ │
│  │ (optional color picker for Color nodes)     │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ┌─ Output Connector (bottom) ──────────────────┐ │
│  │ Position: bottom-center                     │ │
│  │ 🔵 Color: blue                              │ │
│  │ Hover: expand & darken                      │ │
│  │ Cursor: grab (active: grabbing)             │ │
│  └─────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

---

## Connection Line Rendering (SVG Path)

```
Math: Cubic Bézier Curve
└─ Creates smooth connections between nodes

Formula:
    M x1 y1 (Move to start point)
    C x2 y2 x3 y3 x4 y4 (Cubic curve with control points)

Example Path:
    M 320 150 (Start at output connector)
    C 320 300 680 300 680 450 (Smooth curve to input connector)

Visual Result:
    Start: 🔵 (output)
           │
           ╱─────────────╲
          ╱               ╲
         │                 │
          ╲               ╱
           ╲─────────────╱
                   │
                  🟢 (input)
```

---

## Edge Case Handling

```
1. Connecting to Self
   └─ Check: fromNodeId !== toNodeId
   └─ Result: Connection blocked

2. Duplicate Connection
   └─ Check: No edge exists from A→B
   └─ Result: Duplicate blocked

3. Node Movement
   └─ When node moves: All connected edges re-render
   └─ Bezier curve automatically recalculates

4. Node Deletion
   └─ Find all edges where node is from or to
   └─ Remove all connected edges
   └─ SVG paths automatically removed

5. Connection Deletion
   └─ Remove edge from state
   └─ SVG path immediately disappears

6. Invalid Drop
   └─ User releases mouse outside input connector
   └─ Connection state cleared
   └─ No edge created
```

---

## Performance Optimization Techniques Used

```
1. Event Delegation
   └─ SVG has single click handler for all delete buttons
   └─ Reduced memory footprint

2. Conditional Rendering
   └─ SVG only renders if dragConnection exists
   └─ Dashed line only drawn during active drag

3. State Structure
   └─ Nodes and edges in separate arrays
   └─ Efficient filtering for edge cleanup

4. Memoization (Future)
   └─ Can memoize node components if 100+ nodes
   └─ Can memoize SVG path calculation

5. Lazy Rendering (Future)
   └─ For 1000+ nodes: render only visible nodes
   └─ Use viewport intersection observer
```

---

## Interaction Examples

### Example 1: Create Simple Workflow

```
User Action                 → System Response
─────────────────────────────────────────────
1. Drag Log node to canvas   → Log node appears
2. Drag Color node to canvas → Color node appears
3. Type "Start" in Log       → Text updated
4. Drag output (Log)         → Dashed line appears
5. Release over input        → Solid connection drawn
   (Color)
6. Type "Done" in Color      → Text updated
7. Pick red color            → Color updated
```

Result: Log → Color workflow ready to execute

### Example 2: Delete Connection

```
User Action                      → System Response
────────────────────────────────────────────────
1. Locate red dot on connection  → Dot visible
2. Click red dot                 → Edge removed
3. Update state: edges[]         → SVG re-renders
```

Result: Connection removed, nodes remain

### Example 3: Modify Workflow

```
User Action                      → System Response
────────────────────────────────────────────────
1. Click-drag node to new pos    → Node moves
2. All connections update        → Bezier curves recalc
3. Release mouse                 → Position saved
```

Result: Workflow structure maintained, nodes relocated

```

---

## Summary

The connection system provides:
✅ **Intuitive** - Drag from output to input (natural UX)
✅ **Visual** - Real-time feedback with dashed lines
✅ **Robust** - Prevents invalid connections automatically
✅ **Smooth** - Bezier curves create professional appearance
✅ **Responsive** - Updates instantly as nodes move
✅ **Efficient** - Optimized for 100+ nodes

All rendered with React hooks, SVG paths, and modern web standards!
```
