# Quick Start - Message Input Feature

## 5-Minute Setup

### 1. Drag a Node

- Click and drag **Log** or **Color** node from the left sidebar
- Drop it on the canvas

### 2. Enter Your Message

- **Click the text input field** labeled "Message"
- **Type your custom message** (e.g., "Hello World!")
- Message auto-saves as you type

### 3. (Optional) Add Color (Color Node Only)

- Click the **color picker square**
- Choose a color, or type hex code (e.g., `#FF0000`)

### 4. Connect Nodes (Optional)

- Drag from the **bottom of one node**
- Drop on the **top of another node**
- Creates execution flow

### 5. Start Workflow

- Click **START** button (top-right)
- Watch messages print in the **Execution Output** panel (bottom)

---

## Complete Example

```
1. Create Log Node
   Message: "Starting..."

2. Create Color Node
   Message: "Done!"
   Color: #00FF00

3. Connect: Log → Color

4. Click START

5. Output shows:
   📋 Starting...
   🎨 Done!  (in green)
```

---

## Reference

| Node Type | Features                 |
| --------- | ------------------------ |
| **Log**   | Message only (gray text) |
| **Color** | Message + Color picker   |

| Action        | Result              |
| ------------- | ------------------- |
| Type in field | Message updates     |
| Pick color    | Preview shows color |
| Connect nodes | Defines order       |
| Click START   | Executes workflow   |
| Click CLEAR   | Clears output       |

---

## Tips

✅ Use **meaningful messages** - describe what each node does
✅ Use **colors** to highlight important nodes
✅ **Connect nodes** to create workflow logic
✅ **Test each node** before connecting them

🔴 Don't leave messages empty - they appear in output
🔴 Don't forget to **START** the workflow

---

That's it! You're ready to build automated workflows.
