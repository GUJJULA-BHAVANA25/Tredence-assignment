import { useState, useCallback, useEffect } from 'react';
import { ReactFlowProvider } from '@reactflow/core';
import { useWorkflow } from './hooks/useWorkflow';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeSidebar } from './components/sidebar/NodeSidebar';
import { SandboxPanel } from './components/sandbox/SandboxPanel';
import { NodeForm } from './components/forms';
import { mockApi } from './api/mockApi';
import type { NodeType, AutomationAction, WorkflowNodeData } from './types';
import './App.css';

function App() {
  const {
    nodes,
    edges,
    selectedNode,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData
  } = useWorkflow();

  const [showSandbox, setShowSandbox] = useState(false);
  const [availableActions, setAvailableActions] = useState<AutomationAction[]>([]);

  // Load available actions on mount
  useEffect(() => {
    mockApi.getAutomations().then(setAvailableActions);
  }, []);

  const onDragStart = useCallback((event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!nodeType) return;

      // Get position relative to React Flow viewport
      const reactFlowBounds = (event.target as HTMLElement).closest('.react-flow')?.getBoundingClientRect();
      if (!reactFlowBounds) return;

      const position = {
        x: event.clientX - reactFlowBounds.left - 75,
        y: event.clientY - reactFlowBounds.top - 40
      };

      addNode(nodeType, position);
    },
    [addNode]
  );

  const handleNodeUpdate = useCallback(
    (data: Partial<WorkflowNodeData>) => {
      if (selectedNode) {
        updateNodeData(selectedNode.id, data);
      }
    },
    [selectedNode, updateNodeData]
  );

  // Update node type mapping for React Flow
  const nodesWithTypes = nodes.map(node => ({
    ...node,
    type: node.data.type === 'start' ? 'start' :
          node.data.type === 'task' ? 'task' :
          node.data.type === 'approval' ? 'approval' :
          node.data.type === 'automated' ? 'automated' :
          node.data.type === 'end' ? 'end' : 'custom'
  }));

  return (
    <ReactFlowProvider>
      <div className="app">
        <NodeSidebar onDragStart={onDragStart} />
        
        <div className="main-content">
          <WorkflowCanvas
          nodes={nodesWithTypes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
        />
        
        {selectedNode && (
          <div className="node-editor-panel">
            <div className="panel-header">
              <h3>Edit Node</h3>
              <button className="close-btn" onClick={() => setSelectedNode(null)}>×</button>
            </div>
            <NodeForm
              nodeData={selectedNode.data}
              onUpdate={handleNodeUpdate}
              availableActions={availableActions}
            />
          </div>
        )}
      </div>

      {showSandbox && (
        <SandboxPanel
          nodes={nodes}
          edges={edges}
          onClose={() => setShowSandbox(false)}
        />
      )}

      <div className="toolbar">
        <button
          className="toolbar-btn"
          onClick={() => setShowSandbox(!showSandbox)}
        >
          {showSandbox ? 'Hide' : 'Show'} Sandbox
        </button>
      </div>
    </div>
    </ReactFlowProvider>
  );
}

export default App;

