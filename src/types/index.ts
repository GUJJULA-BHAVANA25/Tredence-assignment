// Core workflow node types
export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData {
  id: string;
  type: NodeType;
  label: string;
}

// Start Node
export interface StartNodeData extends BaseNodeData {
  type: 'start';
  title: string;
  metadata?: Record<string, string>;
}

// Task Node
export interface TaskNodeData extends BaseNodeData {
  type: 'task';
  title: string;
  description?: string;
  assignee: string;
  dueDate: string;
  customFields?: Record<string, string>;
}

// Approval Node
export interface ApprovalNodeData extends BaseNodeData {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

// Automated Step Node
export interface AutomatedNodeData extends BaseNodeData {
  type: 'automated';
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

// End Node
export interface EndNodeData extends BaseNodeData {
  type: 'end';
  endMessage: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomatedNodeData 
  | EndNodeData;

// Mock API Types
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  stepId: string;
  nodeId: string;
  nodeType: NodeType;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  workflowId: string;
  status: 'success' | 'failed';
  steps: SimulationStep[];
  errors?: string[];
}

// Workflow validation
export interface ValidationError {
  nodeId: string;
  message: string;
}

