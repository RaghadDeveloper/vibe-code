# Zoom & Pan Guide

## Overview

The Canvas now supports zoom and pan functionality, allowing you to work with large numbers of nodes efficiently.

## Features

### 🔍 **Zoom Controls**

Three ways to zoom:

#### 1. **Zoom Buttons** (Bottom Right Corner)

- **`+` Button**: Zoom in by 10%
- **`−` Button**: Zoom out by 10%
- **`% Button**: Shows current zoom level and resets to 100%

#### 2. **Keyboard + Mouse Wheel** (Most Efficient)

- **Ctrl + Scroll Up**: Zoom in
- **Ctrl + Scroll Down**: Zoom out
- Works on both Mac (Cmd key) and Windows (Ctrl key)

#### 3. **Zoom Ranges**

- **Minimum Zoom**: 50% (see more nodes)
- **Maximum Zoom**: 300% (see details clearly)
- **Default Zoom**: 100%

### 🖱️ **Pan (Navigate)**

#### Method 1: Right-Click Drag

- **Right-click and drag** on the canvas to pan around
- Works smoothly and intuitively
- Context menu is disabled for better UX

#### Method 2: Zoom Buttons

- Use the `%` button to **reset to 1:1 view**
- Automatically resets pan position to origin

## Usage Scenarios

### Scenario 1: **Many Nodes (20+)**

```
1. Zoom out to 50-75% to see all nodes at once
2. Right-click drag to navigate between node clusters
3. Zoom in to 150% when editing specific nodes
4. Reset zoom when done editing
```

### Scenario 2: **Detailed Editing**

```
1. Zoom in to 150-200% to see node details clearly
2. Edit message text with large font
3. Right-click drag to move around the canvas
4. Use zoom buttons to navigate quickly
```

### Scenario 3: **Workflow Overview**

```
1. Zoom out to 50% to see entire workflow
2. Identify bottlenecks and connections
3. Zoom in on problem areas
4. Make adjustments and reset
```

## Technical Details

### State Management

- **Zoom State**: Stored in `zoom` (0.5 to 3.0)
- **Pan State**: Stored in `panX` and `panY` offsets
- **Panning State**: Tracked with `isPanning` flag

### Transform Implementation

- **Zoom**: Applied via CSS `scale()` transform
- **Pan**: Applied via CSS `translate()` transform
- **Origin**: Top-left (0, 0) for consistent behavior

### Performance

- Transitions disabled during panning for smooth dragging
- Smooth 0.2s ease-out transition when not panning
- SVG connections scale automatically with zoom

### Accessibility

- All controls have `title` attributes (hover tooltips)
- Keyboard-friendly (Ctrl + Scroll)
- Right-click panning is intuitive

## Known Behavior

### ✅ **Works Well**

- Zooming in and out smoothly
- Panning large workspaces
- Right-click drag responsiveness
- Node interactions work at any zoom level
- Connections scale correctly
- Grid background stays fixed

### ⚠️ **Design Notes**

- **Grid Background**: Stays fixed (not panned) for reference
- **Zoom Buttons**: Always visible and accessible
- **Node Dragging**: Works with zoom/pan active
- **Connections**: Automatically recalculate positions

## Tips & Tricks

### 💡 **Pro Tips**

1. **Quick Overview**
   - Press Ctrl + Mouse Wheel Down several times to zoom out
   - See your entire workflow at once
   - Right-click drag to pan

2. **Precision Editing**
   - Zoom in to 150-200%
   - Use Ctrl + Mouse Wheel Up
   - Edit nodes with plenty of space

3. **Fast Navigation**
   - Use right-click drag for quick panning
   - Reset zoom with the `%` button when lost
   - Keyboard shortcuts faster than clicking buttons

4. **Workflow Organization**
   - Zoom out to see connections
   - Zoom in to see details
   - Alternate between zoom levels while working

## Troubleshooting

### "I Can't See My Nodes"

- **Solution**: Click the `%` button to reset zoom and pan

### "Right-Click Isn't Working"

- **Note**: Right-click is for panning, not context menus
- Context menu is intentionally disabled for better UX

### "Zoom Feels Slow"

- **Note**: Transitions are smooth (0.2s) by design
- This is intentional for professional feel

### "Nodes Are Hard to See"

- **Solution**: Zoom in with `+` button or Ctrl + Scroll Up
- Works up to 300% zoom

## Implementation Details

### Key Functions

```typescript
handleWheel(); // Ctrl + Scroll zooming
handleCanvasMouseDown(); // Right-click drag start
handleCanvasMouseMove(); // Pan during drag
handleZoomIn(); // Button: +10% zoom
handleZoomOut(); // Button: -10% zoom
handleResetZoom(); // Button: Reset to 100% + origin
```

### CSS Transform Applied

```typescript
style={{
  transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
  transformOrigin: "0 0",
  transition: isPanning ? "none" : "transform 0.2s ease-out",
}}
```

## Future Enhancements

Possible improvements (not implemented yet):

- [ ] Scroll wheel panning (without Ctrl)
- [ ] Double-click to zoom to fit all nodes
- [ ] Pinch zoom on trackpad
- [ ] Pan animation when jumping between nodes
- [ ] Persistent zoom/pan settings per project

## Files Modified

- **src/Canvas.tsx**
  - Added zoom/pan state management (lines 48-54)
  - Added handler functions (lines 253-296)
  - Updated render with transform styles (lines 384-390, 444-447)
  - Added zoom control buttons (lines 393-416)

## Testing Checklist

- ✅ Zoom in/out with buttons works
- ✅ Ctrl + Scroll zooming works
- ✅ Right-click panning works
- ✅ Reset zoom button works
- ✅ Nodes remain interactive at any zoom level
- ✅ Connections scale correctly
- ✅ Grid background stays fixed
- ✅ No performance degradation

## Version Information

- **Implementation**: Canvas v2 with zoom/pan
- **Date**: Current session
- **Browser Support**: All modern browsers (Chrome, Firefox, Safari, Edge)
