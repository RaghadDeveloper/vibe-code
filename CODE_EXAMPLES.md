# Code Examples - Node Message Input Feature

## How the Feature Works (Code Level)

### 1. Node Data Structure

```typescript
// How messages are stored in each node
interface CanvasNode {
  id: string; // Unique identifier
  type: "log" | "color"; // Node type
  position: { x: number; y: number }; // Position on canvas
  data: {
    text: string; // ← Your custom message HERE
    color?: string; // ← Color for Color nodes (optional)
  };
}

// Example: A node with a message
const myNode: CanvasNode = {
  id: "node-1",
  type: "log",
  position: { x: 100, y: 50 },
  data: {
    text: "This is my custom message", // ← This is what user enters
  },
};
```

---

### 2. React State Management

```typescript
// Inside Canvas.tsx component
export default function Canvas() {
  // Store all nodes in state
  const [nodes, setNodes] = useState<CanvasNode[]>([]);

  // When user types in message field:
  const handleMessageChange = (nodeId: string, newText: string) => {
    setNodes((prevNodes) =>
      prevNodes.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, text: newText } } // ← Update message
          : n,
      ),
    );
  };

  // Example: User types "Hello World"
  // Before: node.data.text = ""
  // After:  node.data.text = "Hello World"
}
```

---

### 3. UI Component - Text Input Field

```typescript
// The actual input field users interact with
<input
  type="text"
  value={node.data.text}                    // ← Show current message
  onChange={(e) => {
    setNodes((prevNodes) =>
      prevNodes.map((n) =>
        n.id === node.id
          ? { ...n, data: { ...n.data, text: e.target.value } }  // ← Save when typing
          : n
      )
    );
  }}
  placeholder="Type message here..."         // ← Helpful hint
  className="w-full text-xs bg-white dark:bg-neutral-800
             border-2 border-blue-300 dark:border-blue-600
             rounded px-2 py-1.5 text-gray-900 dark:text-white
             placeholder-gray-400 dark:placeholder-gray-500
             focus:outline-none focus:border-blue-500
             dark:focus:border-blue-400 focus:ring-1
             focus:ring-blue-400"
/>
```

---

### 4. Workflow Execution - Reading Messages

```typescript
// ExecutionEngine.tsx - How messages are displayed
export async function executeWorkflow(
  nodes: CanvasNode[],
  edges: WorkflowEdge[],
  onProgress?: (state: ExecutionState) => void,
): Promise<ExecutionOutput[]> {
  const outputs: ExecutionOutput[] = [];

  // ... BFS traversal logic ...

  // Execute each node
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) continue;

  // ← Create output with user's message
  const output: ExecutionOutput = {
    id: `output-${Date.now()}-${Math.random()}`,
    nodeId,
    nodeType: node.type,
    message: node.data.text, // ← YOUR MESSAGE GOES HERE
    color: node.data.color,
    timestamp: Date.now(),
  };

  outputs.push(output);
}
```

---

### 5. Display Execution Results

```typescript
// ExecutionPanel.tsx - Display messages to user
export function ExecutionPanel({
  outputs,
  isRunning,
  currentNodeId,
  error,
  onClear,
}: ExecutionPanelProps) {
  return (
    <div className="execution-panel">
      <div className="output-display">
        {outputs.map((output) => (
          <div
            key={output.id}
            style={{
              color:
                output.nodeType === 'color' && output.color
                  ? output.color           // ← Use chosen color
                  : '#94a3b8',             // ← Default gray
            }}
          >
            <span className="timestamp">
              [{new Date(output.timestamp).toLocaleTimeString()}]
            </span>
            <span>
              {output.nodeType === 'log' ? '📋' : '🎨'}
              {output.message}  {/* ← Display the message */}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## Complete Flow Example

### Step 1: User Creates Node and Enters Message

```typescript
// User drags node to canvas
const newNode: CanvasNode = {
  id: "node-abc123",
  type: "log",
  position: { x: 200, y: 300 },
  data: { text: "" }, // Empty initially
};

// User types in the message field
// onChange fires repeatedly...
// State updates each time:
setNodes([
  {
    id: "node-abc123",
    type: "log",
    position: { x: 200, y: 300 },
    data: { text: "H" }, // After typing 'H'
  },
]);

// Continue typing...
setNodes([
  {
    id: "node-abc123",
    type: "log",
    position: { x: 200, y: 300 },
    data: { text: "Hello" }, // After typing more
  },
]);

// User finishes typing
setNodes([
  {
    id: "node-abc123",
    type: "log",
    position: { x: 200, y: 300 },
    data: { text: "Hello World!" }, // Final message
  },
]);
```

### Step 2: User Starts Workflow

```typescript
// User clicks START button
handleStartWorkflow();

// Execution engine processes nodes...
const outputs = await executeWorkflow(nodes, edges);

// For our node, it creates:
const output: ExecutionOutput = {
  id: "output-1234567890-0.123",
  nodeId: "node-abc123",
  nodeType: "log",
  message: "Hello World!", // ← User's message
  color: undefined,
  timestamp: 1234567890000,
};
```

### Step 3: Display Result

```typescript
// ExecutionPanel renders:
<div style={{ color: '#94a3b8' }}>
  <span>[10:45:23 AM]</span>
  <span>📋 Hello World!</span>
</div>

// Output shown to user:
// [10:45:23 AM] 📋 Hello World!
```

---

## Color Node Example

### User Enters Message + Color

```typescript
// User creates Color node
const colorNode: CanvasNode = {
  id: "node-color-001",
  type: "color",
  position: { x: 400, y: 300 },
  data: {
    text: "", // Empty initially
    color: "#ef4444", // Default red
  },
};

// User types message
colorNode.data.text = "Task completed!";

// User picks color
colorNode.data.color = "#00FF00"; // Green

// Result:
const colorNode: CanvasNode = {
  id: "node-color-001",
  type: "color",
  position: { x: 400, y: 300 },
  data: {
    text: "Task completed!",
    color: "#00FF00",
  },
};
```

### Execution Output

```typescript
// When executed:
const output: ExecutionOutput = {
  id: "output-987654321-0.456",
  nodeId: "node-color-001",
  nodeType: "color",
  message: "Task completed!", // ← Message
  color: "#00FF00", // ← Color (GREEN)
  timestamp: 1234567890000,
};

// Displays as:
// [10:45:24 AM] 🎨 Task completed!   (in GREEN)
```

---

## Multi-Node Workflow Example

### Workflow Setup

```typescript
// Create 3 nodes with different messages
const node1: CanvasNode = {
  id: "node-1",
  type: "log",
  position: { x: 100, y: 100 },
  data: { text: "Starting process..." },
};

const node2: CanvasNode = {
  id: "node-2",
  type: "log",
  position: { x: 300, y: 100 },
  data: { text: "Processing data..." },
};

const node3: CanvasNode = {
  id: "node-3",
  type: "color",
  position: { x: 500, y: 100 },
  data: {
    text: "Process completed!",
    color: "#00FF00", // GREEN
  },
};

// Connect them
const edges: WorkflowEdge[] = [
  { id: "edge-1", from: "node-1", to: "node-2" },
  { id: "edge-2", from: "node-2", to: "node-3" },
];

// Execute workflow
const outputs = await executeWorkflow(nodes, edges);
```

### Execution Result

```typescript
// outputs array contains:
[
  {
    nodeId: "node-1",
    message: "Starting process...", // ← From node 1
    timestamp: 1000,
  },
  {
    nodeId: "node-2",
    message: "Processing data...", // ← From node 2
    timestamp: 2000,
  },
  {
    nodeId: "node-3",
    message: "Process completed!", // ← From node 3
    color: "#00FF00",
    timestamp: 3000,
  },
];

// Displayed as:
// [10:45:23 AM] 📋 Starting process...
// [10:45:24 AM] 📋 Processing data...
// [10:45:25 AM] 🎨 Process completed!    (in GREEN)
```

---

## React Patterns Used

### 1. Controlled Component Pattern

```typescript
// Input is "controlled" by React state
<input
  value={node.data.text}        // ← Value from state
  onChange={(e) => {            // ← Update state on change
    setNodes(/* ... */);
  }}
/>
```

### 2. Array Map for State Updates

```typescript
// Update specific node in array without mutation
setNodes((prevNodes) =>
  prevNodes.map(
    (n) =>
      n.id === nodeId
        ? { ...n, data: { ...n.data, text: e.target.value } } // ← Update this one
        : n, // ← Keep others unchanged
  ),
);
```

### 3. Conditional Rendering

```typescript
// Show color picker only for Color nodes
{node.type === "color" && (
  <div>
    <label>Color</label>
    <input type="color" /* ... */ />
  </div>
)}
```

### 4. Event Handling

```typescript
// onChange fires on every keystroke
<input
  onChange={(e) => {
    // e.target.value = newest text
    handleMessageChange(nodeId, e.target.value);
  }}
/>
```

---

## State Flow Diagram

```
User types 'H'
    ↓
onChange event fires
    ↓
setNodes() called with updated node
    ↓
React re-renders component
    ↓
Input field shows 'H'

User types 'e'
    ↓
onChange event fires
    ↓
setNodes() called with updated node
    ↓
React re-renders component
    ↓
Input field shows 'He'

... continues for each character ...

User types '!'
    ↓
onChange event fires
    ↓
setNodes() called with updated node
    ↓
React re-renders component
    ↓
Input field shows 'Hello!'
    ↓
node.data.text = 'Hello!'  ← Final state
```

---

## Type Safety with TypeScript

```typescript
// These types ensure data integrity
type NodeType = "log" | "color"; // Only 2 valid types

interface NodeData {
  text: string; // Always a string
  color?: string; // Optional, but must be string
}

interface CanvasNode {
  id: string;
  type: NodeType; // TypeScript enforces 'log' or 'color'
  position: { x: number; y: number };
  data: NodeData;
}

// This would cause TypeScript error:
const badNode: CanvasNode = {
  id: "test",
  type: "invalid", // ❌ Error: not 'log' or 'color'
  position: { x: 0, y: 0 },
  data: { text: "test" },
};

// This is correct:
const goodNode: CanvasNode = {
  id: "test",
  type: "log", // ✅ Valid
  position: { x: 0, y: 0 },
  data: { text: "test" },
};
```

---

## Summary

The message input feature works through:

1. **Storage**: Messages stored in `node.data.text`
2. **Input**: React `<input>` field bound to state
3. **Real-time**: onChange updates state on every keystroke
4. **Execution**: ExecutionEngine reads `node.data.text`
5. **Display**: ExecutionPanel renders messages with colors
6. **Types**: TypeScript ensures data integrity

It's a complete, type-safe implementation ready for production use!
