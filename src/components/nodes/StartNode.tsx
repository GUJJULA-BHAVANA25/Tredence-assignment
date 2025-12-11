import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@reactflow/core';
import type { StartNodeData } from '../../types';
import './NodeStyles.css';

function StartNode({ data, selected }: NodeProps<StartNodeData>) {
  return (
    <div className={`custom-node start-node ${selected ? 'selected' : ''}`}>
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <div className="node-icon">🚀</div>
        <div className="node-title">{data.title || 'Start'}</div>
      </div>
      <div className="node-label">{data.label}</div>
    </div>
  );
}

export default memo(StartNode);

