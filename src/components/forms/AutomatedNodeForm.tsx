import { useState, useEffect } from 'react';
import type { AutomatedNodeData, AutomationAction } from '../../types';
import './FormStyles.css';

interface AutomatedNodeFormProps {
  nodeData: AutomatedNodeData;
  onUpdate: (data: Partial<AutomatedNodeData>) => void;
  availableActions: AutomationAction[];
}

export function AutomatedNodeForm({ nodeData, onUpdate, availableActions }: AutomatedNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [actionId, setActionId] = useState(nodeData.actionId || '');
  const [actionParams, setActionParams] = useState<Record<string, string>>(
    nodeData.actionParams || {}
  );

  const selectedAction = availableActions.find(a => a.id === actionId);

  useEffect(() => {
    setTitle(nodeData.title || '');
    setActionId(nodeData.actionId || '');
    setActionParams(nodeData.actionParams || {});
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleActionChange = (value: string) => {
    setActionId(value);
    const newAction = availableActions.find(a => a.id === value);
    const newParams: Record<string, string> = {};
    if (newAction) {
      newAction.params.forEach(param => {
        newParams[param] = actionParams[param] || '';
      });
    }
    setActionParams(newParams);
    onUpdate({ actionId: value, actionParams: newParams });
  };

  const handleParamChange = (paramName: string, value: string) => {
    const updated = { ...actionParams, [paramName]: value };
    setActionParams(updated);
    onUpdate({ actionParams: updated });
  };

  return (
    <div className="node-form">
      <h3>Automated Step Node Configuration</h3>
      
      <div className="form-field">
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter step title"
        />
      </div>

      <div className="form-field">
        <label>Choose Action</label>
        <select
          value={actionId}
          onChange={(e) => handleActionChange(e.target.value)}
        >
          <option value="">Select an action</option>
          {availableActions.map(action => (
            <option key={action.id} value={action.id}>
              {action.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="form-field">
          <label>Action Parameters</label>
          {selectedAction.params.map(param => (
            <div key={param} className="form-field">
              <input
                type="text"
                value={actionParams[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

