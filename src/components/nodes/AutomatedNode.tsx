import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@reactflow/core';
import type { AutomatedNodeData } from '../../types';
import './NodeStyles.css';

function AutomatedNode({ data, selected }: NodeProps<AutomatedNodeData>) {
  return (
    <div className={`custom-node automated-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <div className="node-icon">⚙️</div>
        <div className="node-title">{data.title || 'Automated Step'}</div>
      </div>
      <div className="node-label">{data.label}</div>
      {data.actionId && (
        <div className="node-meta">Action: {data.actionId}</div>
      )}
    </div>
  );
}

export default memo(AutomatedNode);

