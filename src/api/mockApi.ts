import type { AutomationAction, SimulationResult, SimulationStep, WorkflowNodeData } from '../types';
import type { Node, Edge } from '@reactflow/core';

// Mock automation actions
const mockAutomations: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body']
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format']
  },
  {
    id: 'create_notification',
    label: 'Create Notification',
    params: ['userId', 'message', 'priority']
  },
  {
    id: 'update_status',
    label: 'Update Status',
    params: ['status', 'reason']
  },
  {
    id: 'assign_task',
    label: 'Assign Task',
    params: ['assignee', 'taskName', 'dueDate']
  }
];

// Simulate workflow execution
function simulateWorkflowExecution(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): SimulationResult {
  const steps: SimulationResult['steps'] = [];
  const errors: string[] = [];
  
  // Validate workflow structure
  const startNodes = nodes.filter(n => n.data.type === 'start');
  const endNodes = nodes.filter(n => n.data.type === 'end');
  
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node');
  }
  if (startNodes.length > 1) {
    errors.push('Workflow can only have one Start node');
  }
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node');
  }
  
  // Check for cycles (basic check)
  const visited = new Set<string>();
  const recStack = new Set<string>();
  
  function hasCycle(nodeId: string): boolean {
    if (recStack.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;
    
    visited.add(nodeId);
    recStack.add(nodeId);
    
    const outgoingEdges = edges.filter(e => e.source === nodeId);
    for (const edge of outgoingEdges) {
      if (hasCycle(edge.target)) return true;
    }
    
    recStack.delete(nodeId);
    return false;
  }
  
  for (const node of nodes) {
    if (!visited.has(node.id) && hasCycle(node.id)) {
      errors.push(`Cycle detected in workflow involving node: ${node.data.label}`);
      break;
    }
  }
  
  if (errors.length > 0) {
    return {
      workflowId: 'workflow-1',
      status: 'failed',
      steps: [],
      errors
    };
  }
  
  // Simulate execution (BFS traversal from start node)
  if (startNodes.length === 0) {
    return {
      workflowId: 'workflow-1',
      status: 'failed',
      steps: [],
      errors: ['No start node found']
    };
  }
  
  const startNode = startNodes[0];
  const queue: string[] = [startNode.id];
  const executed = new Set<string>();
  
  while (queue.length > 0) {
    const currentNodeId = queue.shift()!;
    if (executed.has(currentNodeId)) continue;
    
    const currentNode = nodes.find(n => n.id === currentNodeId);
    if (!currentNode) continue;
    
    executed.add(currentNodeId);
    
    // Simulate node execution
    const step: SimulationStep = {
      stepId: `step-${steps.length + 1}`,
      nodeId: currentNodeId,
      nodeType: currentNode.data.type,
      status: 'completed',
      message: `Completed ${currentNode.data.type} node: ${currentNode.data.label}`,
      timestamp: new Date().toISOString()
    };
    
    steps.push(step);
    
    // Find next nodes
    const nextEdges = edges.filter(e => e.source === currentNodeId);
    for (const edge of nextEdges) {
      if (!executed.has(edge.target) && !queue.includes(edge.target)) {
        queue.push(edge.target);
      }
    }
  }
  
  // Mark all steps as completed (simplified for demo)
  steps.forEach(step => {
    step.status = 'completed';
  });
  
  return {
    workflowId: 'workflow-1',
    status: 'success',
    steps
  };
}

// Mock API functions
export const mockApi = {
  // GET /automations
  getAutomations: async (): Promise<AutomationAction[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockAutomations;
  },
  
  // POST /simulate
  simulate: async (
    nodes: Node<WorkflowNodeData>[],
    edges: Edge[]
  ): Promise<SimulationResult> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return simulateWorkflowExecution(nodes, edges);
  }
};

