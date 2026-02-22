# FlowCode

**Visualize your code's execution flow with interactive flowcharts**

FlowCode is a web-based flowchart editor designed specifically for developers who need to map out code workflows, document algorithms, or plan system architectures. Create nodes for functions, conditions, and loops, connect them to show execution flow, and export your diagrams to share with your team.

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd flowcode
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Usage

1. **Add Nodes**: Double-click anywhere on the canvas to add a new node
2. **Choose Node Type**: Use the toolbar on the left to select node types:
   - **Code** (blue): Regular function calls or code blocks
   - **Condition** (yellow): If/else statements or decision points
   - **Loop** (purple): For, while, or iteration blocks
3. **Connect Nodes**: Drag from one node's handle to another to create connections
4. **Delete Nodes**: Click on any node to delete it
5. **Export**: Click the "Export" button to download your flowchart as JSON

## 📂 Architecture Overview

```
flowcode/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx           # Landing page with hero and features
│   │   ├── editor/            # Flowchart editor route
│   │   │   └── page.tsx       # Editor page wrapper
│   │   ├── layout.tsx         # Root layout with metadata
│   │   └── globals.css        # Global styles and Tailwind imports
│   └── components/
│       ├── FlowEditor.tsx     # Main editor component with ReactFlow
│       └── nodes/             # Custom node components
│           ├── CodeNode.tsx   # Blue rectangular node for code
│           ├── ConditionNode.tsx  # Yellow diamond for conditions
│           └── LoopNode.tsx   # Purple node for loops
├── public/                    # Static assets
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

### Key Files:
- **`FlowEditor.tsx`**: Main editor logic using ReactFlow library. Handles node creation, deletion, connections, and export
- **`nodes/*.tsx`**: Custom styled node components with different shapes and colors for different code constructs
- **`app/page.tsx`**: Marketing landing page explaining the product
- **`app/editor/page.tsx`**: Full-screen editor interface

## 🛠 Tech Stack

**Framework**: Next.js 14 (React)
- **Why**: Server-side rendering for fast landing page, client components for interactive editor, excellent developer experience

**UI Library**: ReactFlow 11
- **Why**: Purpose-built for node-based editors, handles drag-and-drop, connections, and canvas interactions out of the box

**Styling**: Tailwind CSS
- **Why**: Rapid UI development with utility classes, easy to customize node styles

**State Management**: Zustand (via ReactFlow)
- **Why**: ReactFlow uses Zustand internally for node/edge state, simple and performant

**Language**: TypeScript
- **Why**: Type safety for node data structures and props, better IDE autocomplete

## 🎨 Features

- ✅ Interactive canvas with pan and zoom
- ✅ Three node types: Code, Condition, Loop
- ✅ Drag to connect nodes
- ✅ Click to delete nodes
- ✅ Visual minimap for navigation
- ✅ Export flowcharts as JSON
- ✅ Responsive toolbar
- ✅ Marketing landing page

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🤝 Contributing

This project was bootstrapped as a startup MVP. Contributions are welcome!

---

Built for developers who value clarity. Start visualizing your code today.
