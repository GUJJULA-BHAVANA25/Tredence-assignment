# HR Workflow Designer Module

A React-based workflow designer application built with React Flow, allowing HR admins to visually create and test internal workflows such as onboarding, leave approval, or document verification.

## 🎯 Objective

This project demonstrates:
- Deep knowledge of React and React Flow
- Ability to architect modular, scalable front-end systems
- Ability to integrate mock APIs
- Ability to build configurable nodes with custom edit forms
- Ability to simulate/test designed workflows in a small sandbox

## 📦 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Flow** - Workflow canvas and node management
- **CSS3** - Styling

## 🏗️ Architecture

### Folder Structure

```
src/
├── api/              # Mock API layer
│   └── mockApi.ts   # GET /automations, POST /simulate endpoints
├── components/
│   ├── canvas/      # React Flow canvas component
│   ├── forms/       # Node configuration forms (one per node type)
│   ├── nodes/       # Custom React Flow node components
│   ├── sandbox/     # Workflow testing/simulation panel
│   └── sidebar/     # Node templates sidebar
├── hooks/
│   └── useWorkflow.ts  # Custom hook for workflow state management
├── types/
│   └── index.ts     # TypeScript type definitions
├── App.tsx          # Main application component
└── main.tsx         # Application entry point
```

### Design Decisions

1. **Separation of Concerns**
   - Canvas logic separated from node logic
   - Node forms are modular and type-safe
   - API layer abstracted for easy replacement
   - Custom hooks for reusable state management

2. **Type Safety**
   - Comprehensive TypeScript types for all node data structures
   - Type-safe form components
   - Type-safe API responses

3. **Scalability**
   - Node types are easily extensible
   - Form structure supports dynamic fields
   - Mock API can be replaced with real backend
   - Component architecture supports feature additions

4. **User Experience**
   - Drag-and-drop node creation from sidebar
   - Visual node selection and editing
   - Real-time form updates
   - Workflow validation and simulation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd tredence-code
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📋 Features

### Core Functionality

✅ **Workflow Canvas (React Flow)**
- Drag nodes from sidebar onto canvas
- Connect nodes with edges
- Select nodes to edit configuration
- Delete nodes/edges
- Auto-validate basic constraints (e.g., Start Node must be first)

✅ **Node Types**
- **Start Node** - Workflow entry point
- **Task Node** - Human task assignment
- **Approval Node** - Manager or HR approval step
- **Automated Step Node** - System-triggered actions
- **End Node** - Workflow completion

✅ **Node Configuration Forms**
Each node type has a dedicated form panel that appears when selected:
- **Start Node**: Title, optional metadata (key-value pairs)
- **Task Node**: Title (required), description, assignee, due date, custom fields
- **Approval Node**: Title, approver role, auto-approve threshold
- **Automated Step Node**: Title, action selection from mock API, dynamic action parameters
- **End Node**: End message, summary flag

✅ **Mock API Integration**
- `GET /automations` - Returns available automated actions
- `POST /simulate` - Simulates workflow execution

✅ **Workflow Testing / Sandbox Panel**
- Serializes entire workflow graph
- Sends to mock `/simulate` API
- Displays step-by-step execution log
- Validates workflow structure (missing connections, cycles, etc.)

## 🎨 UI/UX Features

- Modern, clean interface with gradient node styling
- Color-coded node types for easy identification
- Responsive sidebar and panels
- Visual feedback on node selection
- Mini-map for canvas navigation
- Zoom controls

## 🔧 Technical Implementation

### Custom Hooks

**`useWorkflow`** - Manages workflow state:
- Node and edge state
- Node selection
- CRUD operations for nodes and edges
- Integration with React Flow's change handlers

### Node Components

Each node type is a separate React component with:
- Custom styling based on node type
- Handle positions for connections
- Visual representation of node data

### Form Components

Dynamic forms that:
- Update node data in real-time
- Support key-value pair fields
- Validate required fields
- Handle type-specific configurations

### Mock API

Lightweight API simulation using:
- Promise-based async operations
- Workflow graph traversal algorithms
- Validation logic
- Step-by-step execution simulation

## 📝 Assumptions

1. **No Authentication**: As specified, no authentication or backend persistence is required
2. **Browser Support**: Modern browsers with ES6+ support
3. **Workflow Validation**: Basic validation (start/end nodes, connections) is implemented
4. **Node Positioning**: Nodes are positioned manually by the user
5. **Edge Types**: All edges use smoothstep type for visual appeal

## 🚧 What Was Completed

✅ All core requirements from the specification
✅ Custom node types with visual styling
✅ Node configuration forms for all node types
✅ Drag-and-drop node creation
✅ Edge connections between nodes
✅ Node selection and editing
✅ Mock API layer with automation actions
✅ Workflow simulation and testing panel
✅ Basic workflow validation
✅ Clean architecture with separation of concerns

## 🔮 Future Enhancements (Given More Time)

If more time were available, I would add:

1. **Export/Import Functionality**
   - JSON export/import of workflows
   - Save/load workflows to localStorage

2. **Advanced Validation**
   - Visual error indicators on nodes
   - More comprehensive cycle detection
   - Connection validation (e.g., End nodes can't have outgoing edges)

3. **Enhanced UI Features**
   - Undo/Redo functionality
   - Auto-layout algorithms
   - Node version history
   - Workflow templates

4. **Better Simulation**
   - More realistic execution timing
   - Conditional branching simulation
   - Error handling simulation

5. **Performance Optimizations**
   - Virtualization for large workflows
   - Optimized re-renders
   - Lazy loading of node components

## 📄 License

This project was created as a technical assessment.

## 👤 Author

Built as a demonstration of React and React Flow proficiency for HR workflow design.

