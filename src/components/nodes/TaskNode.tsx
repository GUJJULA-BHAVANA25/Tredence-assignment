import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@reactflow/core';
import type { TaskNodeData } from '../../types';
import './NodeStyles.css';

function TaskNode({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div className={`custom-node task-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <div className="node-icon">📋</div>
        <div className="node-title">{data.title || 'Task'}</div>
      </div>
      <div className="node-label">{data.label}</div>
      {data.assignee && (
        <div className="node-meta">Assignee: {data.assignee}</div>
      )}
    </div>
  );
}

export default memo(TaskNode);

