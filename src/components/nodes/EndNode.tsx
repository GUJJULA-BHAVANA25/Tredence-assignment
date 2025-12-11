import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@reactflow/core';
import type { EndNodeData } from '../../types';
import './NodeStyles.css';

function EndNode({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div className={`custom-node end-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <div className="node-icon">🏁</div>
        <div className="node-title">{data.endMessage || 'End'}</div>
      </div>
      <div className="node-label">{data.label}</div>
    </div>
  );
}

export default memo(EndNode);

