import StartNode from './StartNode';
import TaskNode from './TaskNode';
import ApprovalNode from './ApprovalNode';
import AutomatedNode from './AutomatedNode';
import EndNode from './EndNode';

export const nodeTypes = {
  custom: StartNode, // This will be handled dynamically
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode
};

export { StartNode, TaskNode, ApprovalNode, AutomatedNode, EndNode };

