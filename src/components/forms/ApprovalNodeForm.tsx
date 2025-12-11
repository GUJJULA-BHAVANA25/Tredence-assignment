import { useState, useEffect } from 'react';
import type { ApprovalNodeData } from '../../types';
import './FormStyles.css';

interface ApprovalNodeFormProps {
  nodeData: ApprovalNodeData;
  onUpdate: (data: Partial<ApprovalNodeData>) => void;
}

export function ApprovalNodeForm({ nodeData, onUpdate }: ApprovalNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [approverRole, setApproverRole] = useState(nodeData.approverRole || 'Manager');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    nodeData.autoApproveThreshold?.toString() || '0'
  );

  useEffect(() => {
    setTitle(nodeData.title || '');
    setApproverRole(nodeData.approverRole || 'Manager');
    setAutoApproveThreshold(nodeData.autoApproveThreshold?.toString() || '0');
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleApproverRoleChange = (value: string) => {
    setApproverRole(value);
    onUpdate({ approverRole: value });
  };

  const handleThresholdChange = (value: string) => {
    setAutoApproveThreshold(value);
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue)) {
      onUpdate({ autoApproveThreshold: numValue });
    }
  };

  return (
    <div className="node-form">
      <h3>Approval Node Configuration</h3>
      
      <div className="form-field">
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter approval title"
        />
      </div>

      <div className="form-field">
        <label>Approver Role</label>
        <select
          value={approverRole}
          onChange={(e) => handleApproverRoleChange(e.target.value)}
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="VP">VP</option>
          <option value="CEO">CEO</option>
        </select>
      </div>

      <div className="form-field">
        <label>Auto-Approve Threshold</label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => handleThresholdChange(e.target.value)}
          placeholder="0"
          min="0"
        />
        <small>Threshold value for auto-approval</small>
      </div>
    </div>
  );
}

