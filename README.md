# Automation Workflow Builder

A professional, node-based workflow automation interface built with Next.js, React, and TypeScript. Create visual workflows by dragging nodes, connecting them, and executing automated processes.

## 🚀 Features

### Core Features

- ✅ **Drag-and-Drop Interface**: Intuitively add nodes to the canvas
- ✅ **Node Connection System**: Connect nodes to define execution order
- ✅ **Visual Workflow Builder**: See your automation flow in real-time
- ✅ **Node Types**: Log nodes and Color nodes with customizable properties
- ✅ **Professional UI**: Clean, modern design with dark mode support

## 📋 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
# Open http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── Canvas.tsx
├── Sidebar.tsx
└── types.ts
```

## 🎯 How to Use

1. **Add Nodes**: Drag from sidebar to canvas
2. **Edit Properties**: Click to edit text and colors
3. **Connect Nodes**: Drag blue output → green input
4. **Manage**: Click red dots to delete connections
5. **Execute**: Click "Start" button

## 📚 Documentation

- **[FEATURES.md](./FEATURES.md)** - Complete user guide
- **[DEVELOPER.md](./DEVELOPER.md)** - Technical documentation
- **[CONNECTION_SYSTEM.md](./CONNECTION_SYSTEM.md)** - Connection algorithms
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Implementation details
- **[COMPLETION_SUMMARY.md](./COMPLETION_SUMMARY.md)** - Project summary

## 🔧 Technologies

- Next.js 16+
- React 19+
- TypeScript
- Tailwind CSS 4
- SVG

## ✅ Status

Complete and production-ready for workflow execution phase.
