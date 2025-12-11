import { useState, useCallback } from 'react';
import { applyNodeChanges, applyEdgeChanges, type Node, type Edge, type Connection, type NodeChange, type EdgeChange } from '@reactflow/core';
import type { WorkflowNodeData } from '../types';

export function useWorkflow() {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => {
      const updatedNodes = applyNodeChanges(changes, nds);
      
      // Handle selection changes
      changes.forEach((change) => {
        if (change.type === 'select') {
          const node = updatedNodes.find((n) => n.id === change.id);
          if (change.selected && node) {
            setSelectedNode(node);
          } else if (!change.selected && selectedNode?.id === change.id) {
            setSelectedNode(null);
          }
        } else if (change.type === 'remove') {
          if (selectedNode?.id === change.id) {
            setSelectedNode(null);
          }
        }
      });
      
      return updatedNodes;
    });
  }, [selectedNode]);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  const onConnect = useCallback((connection: Connection) => {
    if (connection.source && connection.target) {
      setEdges((eds) => [
        ...eds,
        {
          id: `edge-${connection.source}-${connection.target}`,
          source: connection.source as string,
          target: connection.target as string,
          type: 'smoothstep'
        }
      ]);
    }
  }, []);

  const addNode = useCallback((type: WorkflowNodeData['type'], position: { x: number; y: number }) => {
    const id = `${type}-${Date.now()}`;
    let data: WorkflowNodeData;
    
    switch (type) {
      case 'start':
        data = {
          id,
          type: 'start',
          label: 'Start',
          title: 'Workflow Start'
        };
        break;
      case 'task':
        data = {
          id,
          type: 'task',
          label: 'Task',
          title: 'New Task',
          assignee: '',
          dueDate: ''
        };
        break;
      case 'approval':
        data = {
          id,
          type: 'approval',
          label: 'Approval',
          title: 'Approval Required',
          approverRole: 'Manager',
          autoApproveThreshold: 0
        };
        break;
      case 'automated':
        data = {
          id,
          type: 'automated',
          label: 'Automated Step',
          title: 'Automated Action',
          actionId: '',
          actionParams: {}
        };
        break;
      case 'end':
        data = {
          id,
          type: 'end',
          label: 'End',
          endMessage: 'Workflow Complete',
          summaryFlag: false
        };
        break;
    }
    
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: type, // Use the node type directly
      position,
      data
    };
    
    setNodes((nds) => [...nds, newNode]);
  }, []);

  const updateNodeData = useCallback((nodeId: string, newData: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...newData } as WorkflowNodeData }
          : node
      )
    );
    
    // Update selected node if it's the one being updated
    if (selectedNode?.id === nodeId) {
      setSelectedNode((prev) => {
        if (!prev) return null;
        return { ...prev, data: { ...prev.data, ...newData } as WorkflowNodeData };
      });
    }
  }, [selectedNode]);

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
    }
  }, [selectedNode]);

  const deleteEdge = useCallback((edgeId: string) => {
    setEdges((eds) => eds.filter((e) => e.id !== edgeId));
  }, []);

  return {
    nodes,
    edges,
    selectedNode,
    setNodes,
    setEdges,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    deleteEdge
  };
}

