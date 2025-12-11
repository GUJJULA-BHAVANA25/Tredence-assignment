import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@reactflow/core';
import type { ApprovalNodeData } from '../../types';
import './NodeStyles.css';

function ApprovalNode({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div className={`custom-node approval-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <div className="node-header">
        <div className="node-icon">✅</div>
        <div className="node-title">{data.title || 'Approval'}</div>
      </div>
      <div className="node-label">{data.label}</div>
      {data.approverRole && (
        <div className="node-meta">Role: {data.approverRole}</div>
      )}
    </div>
  );
}

export default memo(ApprovalNode);

