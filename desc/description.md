# Full-Stack Automation Project

## Overview
This project is a full-stack web application that allows users to build simple automation workflows using a node-based interface. Users can visually create flows by dragging and connecting nodes, then execute these flows and see the output in real time.

The goal of this project is to provide a simple and interactive way to design and run automation processes.

---

## Frontend

The frontend is a web application that provides a visual editor for building automation workflows.

### Layout
The interface is divided into two main sections:

- **Sidebar (Left Side):**
  Contains the available nodes that the user can use.

- **Main Canvas (Content Area):**
  A workspace where users can drag, drop, and connect nodes.

### Node Types

There are two main types of nodes:

1. **Log Node**
   - Used to print a specific message.
   - The user can define the text that will be displayed during execution.

2. **Color Node**
   - Used to print text in a specific color.
   - The user can choose both the text and the color.

### Features

- **Drag and Drop**
  - Users can drag nodes from the sidebar and drop them into the canvas.

- **Node Connections**
  - Users can connect nodes together to create a workflow.
  - Each node can be linked to another node to define execution order.

- **Start Button**
  - A "Start" button is located in the top-right corner.
  - When clicked, it starts the execution of the workflow.

- **Execution Output**
  - The user can see the execution results.
  - Logs and colored text should be displayed clearly.

---

## Backend

The backend is responsible for storing and managing the workflow data.

### Responsibilities

- **Save Nodes**
  - Store node data such as:
    - Node type (log or color)
    - Content (text)
    - Additional settings (like color)

- **Save Connections**
  - Store how nodes are connected.
  - Represent the flow between nodes.

- **Save Workflow**
  - Save the entire automation process so it can be reused later.

- **(Optional) Execution Handling**
  - The backend can handle execution logic.
  - Or execution can be handled on the frontend side.

---

## Summary

This project combines a visual frontend editor with a backend system to create a simple automation tool. Users can build workflows using nodes, connect them together, and execute them to see the result.
