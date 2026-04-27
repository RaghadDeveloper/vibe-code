# Automation Workflow Builder - Features

## Overview

This is a professional, node-based workflow automation interface. Users can create automation workflows by dragging nodes onto a canvas and connecting them to define execution order.

---

## User Interface Layout

### Sidebar (Left Panel)

- **Nodes Library**: Lists all available node types
- **Available Nodes**:
  - 📋 **Log Node**: Prints a specific message during execution
  - 🎨 **Color Node**: Prints text in a specific color with customizable color selection
- **Drag-to-Canvas**: Simply drag any node to the canvas to add it to your workflow

### Main Canvas (Center/Right Panel)

- **Grid Background**: Visual grid for better node positioning
- **Header Bar**: Shows workflow stats (node count, connection count) and Start button
- **Node Manipulation**:
  - Drag nodes to reposition them
  - Click the X button to delete a node
  - Edit node properties inline
- **Connection System**: Draw connections between nodes to define execution flow

---

## Node Connection System

### How to Connect Nodes

1. **Drag from Output Connector**
   - Each node has a **blue output connector** at the bottom
   - Click and drag from this connector to create a connection

2. **Drop on Input Connector**
   - Each node has a **green input connector** at the top
   - Release the mouse over the input connector to complete the connection

3. **Visual Feedback**
   - A dashed line follows your mouse while connecting
   - Connections are drawn as smooth curved lines between nodes
   - A red dot appears on each connection for deletion

### Managing Connections

- **Delete a Connection**: Click the red dot on any connection line to remove it
- **Multiple Connections**: A node can have multiple incoming and outgoing connections
- **Connection Constraints**:
  - Cannot connect a node to itself
  - Duplicate connections are automatically prevented

### Connection Display

- **Curved Lines**: Connections are rendered as Bézier curves for clarity
- **Execution Flow**: Connections define the order in which nodes execute
- **Live Counter**: The header shows the total number of connections

---

## Node Properties

### Log Node

```
Type: log
Properties:
- text: The message to display during execution
Example: "Processing started..."
```

### Color Node

```
Type: color
Properties:
- text: The message to display
- color: Hex color code (e.g., #FF0000 for red)
Example: Display "Error occurred!" in red (#FF0000)
```

---

## Workflow Execution

- Click the **"Start"** button in the top-right corner to execute the workflow
- Nodes execute in order following the connection flow
- Output is displayed in real-time as each node executes

---

## Keyboard & Mouse Controls

| Action                | Control                                                 |
| --------------------- | ------------------------------------------------------- |
| **Add Node**          | Drag from Sidebar to Canvas                             |
| **Move Node**         | Click and drag the node body                            |
| **Delete Node**       | Click the X button on the node header                   |
| **Connect Nodes**     | Drag output connector (blue) to input connector (green) |
| **Delete Connection** | Click the red dot on the connection line                |
| **Edit Node Text**    | Click the text input field and type                     |
| **Change Color**      | Click the color picker in Color nodes                   |

---

## Best Practices

1. **Organize Horizontally**: Arrange nodes from left to right for better visual flow
2. **Use Meaningful Text**: Give nodes descriptive labels so the workflow is easy to understand
3. **Avoid Circular Dependencies**: Ensure nodes flow in a logical direction (no loops)
4. **Start Simple**: Begin with a few nodes and gradually add complexity
5. **Label Clearly**: Use specific messages for Log nodes to track execution progress

---

## Technical Details

### Node Structure

Each node contains:

- Unique ID (generated from type + timestamp)
- Type (log or color)
- Position (x, y coordinates on canvas)
- Data (text content and optional color)

### Edge Structure

Each connection contains:

- Unique ID
- Source node ID (from)
- Target node ID (to)

### Rendering

- Nodes are rendered as absolutely positioned divs
- Connections are rendered as SVG paths with cubic Bézier curves
- All interactive elements use proper z-index layering for correct interaction

---

## Future Enhancements

- [ ] Save/Load workflows
- [ ] Workflow execution with real-time output
- [ ] Undo/Redo functionality
- [ ] Multiple workflow tabs
- [ ] Node comments/documentation
- [ ] Export workflow as JSON
- [ ] Import workflows from JSON
- [ ] Additional node types (API calls, conditions, loops)
- [ ] Workflow validation
- [ ] Performance optimization for large workflows
