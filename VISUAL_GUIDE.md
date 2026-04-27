# Visual Guide - Node Message Input Feature

## What You'll See on Screen

### 1. Canvas with Sidebar

```
┌─────────────────────────────────────────────────────────┐
│                    Your Automation Workflow              │
├──────────┬────────────────────────────────────────────┤
│          │                                              │
│ SIDEBAR  │         CANVAS (Main Workspace)            │
│          │                                              │
│ ┌──────┐ │  ┌──────────────┐      ┌──────────────┐    │
│ │ Log  │ │  │ 📋 Log  [×]  │      │ 🎨 Color [×] │    │
│ │ Node │ │  ├──────────────┤      ├──────────────┤    │
│ └──────┘ │  │ Message      │      │ Message      │    │
│          │  │ [Your text]  │      │ [Your text]  │    │
│ ┌──────┐ │  │              │      │              │    │
│ │Color │ │  └──────────────┘      │ Color        │    │
│ │Node  │ │         ↓               │ [Color Box]  │    │
│ └──────┘ │         ↓               │ #FF0000      │    │
│          │  ┌──────────────┐      └──────────────┘    │
│          │  │ 📋 Log  [×]  │                           │
│          │  ├──────────────┤                           │
│          │  │ Message      │                           │
│          │  │ [Your text]  │                           │
│          │  │              │                           │
│          │  └──────────────┘                           │
│          │                    [START]                   │
│          └────────────────────────────────────────────┘
│                                                         │
├──────────┴────────────────────────────────────────────┤
│ EXECUTION OUTPUT PANEL                    [CLEAR]     │
│ ▼                                                      │
│ [10:45:23 AM] 📋 Your message here                    │
│ [10:45:24 AM] 🎨 Your second message    (in color)   │
│ [10:45:25 AM] 📋 Third message here                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Detailed Node View

### Log Node (Expanded)

```
┌─────────────────────┐
│ 📋 Log        [×]   │  ← Header with title and delete
├─────────────────────┤
│ Message             │  ← Label (bold, clear)
│ ┌─────────────────┐ │
│ │ Type here...    │ │  ← Input field (focused = blue border)
│ │                 │ │
│ └─────────────────┘ │
│ Prompt text:        │
│ "Type message here"│
└─────────────────────┘

Blue focus border when clicked:
┌─────────────────────┐
│ ┌─────────────────┐ │  ← Focus ring shows
│ │ Your message    │ │
│ │_______________  │ │
│ └─────────────────┘ │
└─────────────────────┘
```

### Color Node (Expanded)

```
┌──────────────────────────┐
│ 🎨 Color          [×]    │  ← Header
├──────────────────────────┤
│ Message                  │  ← Label
│ ┌──────────────────────┐ │
│ │ Type message...      │ │  ← Message input
│ └──────────────────────┘ │
│                          │
│ Color                    │  ← Label
│ ┌─────────────┐          │
│ │ ●● RED     │ #FF0000  │  ← Color picker and hex value
│ └─────────────┘          │
│                          │
│ Preview: RED COLORED OUT │  ← Shows preview
│                          │
└──────────────────────────┘

Color picker opens when you click:
┌────────────────────────────┐
│ Pick a color:              │
│ ╔════════════════════════╗ │
│ ║                        ║ │
│ ║    [Color Palette]     ║ │
│ ║                        ║ │
│ ║                        ║ │
│ ╚════════════════════════╝ │
│ Hex: [#FF0000___________]  │
│    [OK]  [Cancel]          │
└────────────────────────────┘
```

---

## Workflow Execution View

### Before Execution

```
Canvas View:
┌────────────────┐
│ 📋 Log   [×]   │
├────────────────┤
│ Message        │
│ [Start here]   │
└────────────────┘
         │
         │ (connection)
         ↓
┌────────────────┐
│ 🎨 Color [×]   │
├────────────────┤
│ Message        │
│ [Process]      │
│                │
│ Color #00FF00  │
└────────────────┘
```

### During/After Execution

```
Execution Output Panel:
┌──────────────────────────────────────┐
│ Execution Output           [CLEAR]   │
├──────────────────────────────────────┤
│                                      │
│ [10:45:23 AM] 📋 Start here         │
│ [10:45:24 AM] 🎨 Process   (GREEN)  │
│                                      │
│ ✓ Execution completed                │
│                                      │
└──────────────────────────────────────┘
```

---

## Interaction Flow

### 1. Drag & Drop

```
Sidebar                Canvas
┌────────┐
│ Log    │ ───→ ┌──────────────────┐
│ Node   │      │ 📋 Log    [×]    │
└────────┘      ├──────────────────┤
                │ Message          │
                │ [Type here...]   │
                └──────────────────┘
```

### 2. Type Message

```
Before:                 After:
┌──────────────────┐   ┌──────────────────┐
│ Message          │   │ Message          │
│ [Type here...]   │   │ [My first log]   │
└──────────────────┘   └──────────────────┘
```

### 3. Connect Nodes

```
┌──────────────────┐
│ 📋 Log    [×]    │
├──────────────────┤
│ Message          │
│ [First message]  │
│ ●──────────────● │  ← Connector buttons
└──────────────────┘
        │
        │ (drag to connect)
        ↓
┌──────────────────┐
│ 🎨 Color  [×]    │
├──────────────────┤
│ Message          │
│ [Second message] │
│ ●──────────────● │
└──────────────────┘
```

### 4. Start Workflow

```
Canvas                Execution Output Panel
[START BUTTON]    →   ┌────────────────────────┐
                      │ [10:45:23 AM] 📋       │
                      │ First message          │
                      │                        │
                      │ [10:45:24 AM] 🎨       │
                      │ Second message (GREEN) │
                      └────────────────────────┘
```

---

## Color Variations in Output

### Log Node Output (Gray)

```
[10:45:23 AM] 📋 This appears in gray
              └─ Light gray color (#94a3b8)
```

### Color Node Output (User-Selected Color)

```
Red:
[10:45:24 AM] 🎨 Error occurred         (in RED #FF0000)

Green:
[10:45:25 AM] 🎨 Task completed        (in GREEN #00FF00)

Blue:
[10:45:26 AM] 🎨 Processing data...    (in BLUE #0000FF)

Custom:
[10:45:27 AM] 🎨 Custom color          (in chosen color)
```

---

## Keyboard & Mouse Interactions

### Mouse Actions

```
Action                  Result
─────────────────────────────────────────
Click message input  →  Focus (blue border)
Type text           →  Text appears live
Click color picker  →  Color dialog opens
Drag node           →  Move on canvas
Drag output point   →  Create connection
Click × button      →  Delete node
Click START         →  Run workflow
Click CLEAR         →  Clear output
```

### Keyboard Actions

```
Key             Context              Action
──────────────────────────────────────────
Text           In input field       Types text
Backspace      In input field       Delete char
Ctrl+A         In input field       Select all
Escape         In input field       Lose focus
Tab            Between inputs       Move focus
Enter          In input field       Confirm (no special action)
```

---

## Dark Mode Appearance

### Light Theme

```
┌─────────────────────────────┐
│ 📋 Log          [×]         │  ← Light blue header
├─────────────────────────────┤
│ Message                     │  ← Dark label
│ ┌─────────────────────────┐ │
│ │ Type message here... ⟷ │ │  ← Light input
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

### Dark Theme

```
┌─────────────────────────────┐
│ 📋 Log          [×]         │  ← Dark blue header
├─────────────────────────────┤
│ Message                     │  ← Light gray label
│ ┌─────────────────────────┐ │
│ │ Type message here... ⟷ │ │  ← Dark input
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

---

## Status Indicators

### Ready to Edit

```
┌──────────────────┐
│ Message          │
│ ┌──────────────┐ │
│ │ [Focus]      │ │  ← Blue border = ready
│ └──────────────┘ │
└──────────────────┘
```

### Editing Active

```
┌──────────────────┐
│ Message          │
│ ┌──────────────┐ │
│ │ Type here.◼  │ │  ← Cursor visible
│ └──────────────┘ │
└──────────────────┘
```

### Execution In Progress

```
Execution Output:
⏳ Processing...        ← Shows progress indicator
[Running with pulse animation]
```

### Execution Complete

```
Execution Output:
[10:45:23 AM] 📋 First message
[10:45:24 AM] 🎨 Second message
✓ Execution completed   ← Success indicator
```

---

## Summary of Visual Elements

| Element              | Appearance                  | Purpose              |
| -------------------- | --------------------------- | -------------------- |
| **Message Label**    | Bold, dark gray             | Identify input field |
| **Text Input**       | White/dark box, blue border | Enter message        |
| **Placeholder**      | Light gray text             | Show example         |
| **Focus Ring**       | Blue outline                | Show active field    |
| **Color Picker**     | Colored square button       | Select color         |
| **Hex Display**      | Monospace text              | Show color code      |
| **Execution Output** | Scrollable panel            | Show results         |
| **Timestamps**       | Dark gray                   | Time reference       |
| **Icons**            | 📋 for log, 🎨 for color    | Quick identification |

---

This visual guide shows exactly what users will see and interact with when using the message input feature!
