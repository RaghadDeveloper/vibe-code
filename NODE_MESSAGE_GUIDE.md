# Node Message Input Guide

## Overview

Each node in your automation workflow contains a **Message** input field where you can enter custom text. When the workflow executes, the messages you enter are displayed in the **Execution Output** panel.

---

## How to Use

### 1. **Creating a Node**

- Drag a node from the **Sidebar** (left panel) to the **Canvas** (main area)
- You can create two types of nodes:
  - **📋 Log Node**: Displays messages in default text color
  - **🎨 Color Node**: Displays messages in a custom color

### 2. **Entering a Message**

- Click on the node to focus on it
- Locate the **Message** input field
- Type your custom message in the text input

**Example Messages:**

```
"Starting the workflow..."
"Processing data"
"Task completed successfully"
```

### 3. **For Color Nodes - Choosing a Color**

- In addition to the message, Color nodes have a **Color** picker
- Click the **color square** to open the color picker dialog
- Select your desired color, or
- Enter a hex color code in the text field (e.g., `#FF5733`)
- The color will be displayed next to the color picker for preview

---

## Node Structure

### **Log Node**

```
┌─────────────────┐
│ 📋 Log    [×]   │  ← Header with title and delete button
├─────────────────┤
│ Message         │  ← Label
│ [Type message]  │  ← Input field
└─────────────────┘
```

### **Color Node**

```
┌─────────────────┐
│ 🎨 Color  [×]   │  ← Header with title and delete button
├─────────────────┤
│ Message         │  ← Label
│ [Type message]  │  ← Message input field
│                 │
│ Color           │  ← Label
│ [●] #FF5733     │  ← Color picker and hex value
└─────────────────┘
```

---

## Workflow Execution

### How Messages Are Used

1. **Connect nodes** to create a workflow flow
2. **Click the Start button** (top-right corner)
3. **Watch the Execution Output** panel (bottom of screen)
4. Your entered messages are **displayed in order** as nodes execute

### Execution Output Example

```
[10:45:23 AM] 📋 Starting the workflow...
[10:45:24 AM] 📋 Processing data
[10:45:25 AM] 🎨 Task completed successfully    ← Red color
```

---

## Features

✅ **Instant Updates**: Messages update in real-time as you type
✅ **Dark Mode Support**: Fully styled for light and dark themes
✅ **Focus States**: Clear visual feedback when editing
✅ **Placeholder Text**: Helpful hints for what to type
✅ **Color Validation**: Hex color codes are validated
✅ **Easy Deletion**: Delete nodes using the × button in the header

---

## Best Practices

1. **Be Descriptive**: Use meaningful messages that describe what the node does
   - Good: "Connecting to database..."
   - Avoid: "x", "ok"

2. **Use Colors for Clarity**: Color nodes help highlight important messages
   - Red (#FF0000) for errors or important alerts
   - Green (#00FF00) for success messages
   - Blue (#0000FF) for info messages

3. **Keep Messages Concise**: Shorter messages are easier to read in the output panel

4. **Test as You Build**: Enter test messages in each node to verify they execute correctly

---

## Troubleshooting

### Problem: Message doesn't appear in output

- **Solution**: Make sure your node is connected in the workflow
- Check that the workflow has a start node (a node with no incoming connections)

### Problem: Can't see the text I'm typing

- **Solution**: Make sure the input field has focus (blue border)
- Clear the node's current text if it's too long

### Problem: Color picker not working

- **Solution**: Only Color nodes have color pickers
- Make sure you're using a Color node, not a Log node

---

## Data Storage

Your node messages are stored in the browser's React state. They are displayed during workflow execution by the ExecutionEngine, which reads:

- `node.data.text` - The message you entered
- `node.data.color` - The color you selected (Color nodes only)

---

## Summary

| Action                | Result                                  |
| --------------------- | --------------------------------------- |
| Type in Message field | Message updates in real-time            |
| Connect nodes         | Defines workflow execution order        |
| Click Start button    | Workflow executes and displays messages |
| Click Clear button    | Clears execution output                 |
| Delete node           | Remove from canvas                      |

You now have complete control over the messages displayed during workflow execution!
