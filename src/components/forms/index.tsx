import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';
import type { WorkflowNodeData, AutomationAction } from '../../types';

interface NodeFormProps {
  nodeData: WorkflowNodeData;
  onUpdate: (data: Partial<WorkflowNodeData>) => void;
  availableActions?: AutomationAction[];
}

export function NodeForm({ nodeData, onUpdate, availableActions = [] }: NodeFormProps) {
  switch (nodeData.type) {
    case 'start':
      return <StartNodeForm nodeData={nodeData} onUpdate={onUpdate} />;
    case 'task':
      return <TaskNodeForm nodeData={nodeData} onUpdate={onUpdate} />;
    case 'approval':
      return <ApprovalNodeForm nodeData={nodeData} onUpdate={onUpdate} />;
    case 'automated':
      return (
        <AutomatedNodeForm
          nodeData={nodeData}
          onUpdate={onUpdate}
          availableActions={availableActions}
        />
      );
    case 'end':
      return <EndNodeForm nodeData={nodeData} onUpdate={onUpdate} />;
    default:
      return <div>Unknown node type</div>;
  }
}

