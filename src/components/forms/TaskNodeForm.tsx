import { useState, useEffect } from 'react';
import type { TaskNodeData } from '../../types';
import './FormStyles.css';

interface TaskNodeFormProps {
  nodeData: TaskNodeData;
  onUpdate: (data: Partial<TaskNodeData>) => void;
}

export function TaskNodeForm({ nodeData, onUpdate }: TaskNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [description, setDescription] = useState(nodeData.description || '');
  const [assignee, setAssignee] = useState(nodeData.assignee || '');
  const [dueDate, setDueDate] = useState(nodeData.dueDate || '');
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(
    nodeData.customFields
      ? Object.entries(nodeData.customFields).map(([k, v]) => ({ key: k, value: v }))
      : []
  );

  useEffect(() => {
    setTitle(nodeData.title || '');
    setDescription(nodeData.description || '');
    setAssignee(nodeData.assignee || '');
    setDueDate(nodeData.dueDate || '');
    setCustomFields(
      nodeData.customFields
        ? Object.entries(nodeData.customFields).map(([k, v]) => ({ key: k, value: v }))
        : []
    );
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    onUpdate({ description: value || undefined });
  };

  const handleAssigneeChange = (value: string) => {
    setAssignee(value);
    onUpdate({ assignee: value });
  };

  const handleDueDateChange = (value: string) => {
    setDueDate(value);
    onUpdate({ dueDate: value });
  };

  const handleCustomFieldsChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customFields];
    updated[index] = { ...updated[index], [field]: value };
    setCustomFields(updated);
    
    const customFieldsObj = updated.reduce((acc, item) => {
      if (item.key && item.value) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ customFields: Object.keys(customFieldsObj).length > 0 ? customFieldsObj : undefined });
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    const updated = customFields.filter((_, i) => i !== index);
    setCustomFields(updated);
    
    const customFieldsObj = updated.reduce((acc, item) => {
      if (item.key && item.value) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ customFields: Object.keys(customFieldsObj).length > 0 ? customFieldsObj : undefined });
  };

  return (
    <div className="node-form">
      <h3>Task Node Configuration</h3>
      
      <div className="form-field">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="form-field">
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          placeholder="Enter task description"
          rows={3}
        />
      </div>

      <div className="form-field">
        <label>Assignee</label>
        <input
          type="text"
          value={assignee}
          onChange={(e) => handleAssigneeChange(e.target.value)}
          placeholder="Enter assignee name"
        />
      </div>

      <div className="form-field">
        <label>Due Date</label>
        <input
          type="text"
          value={dueDate}
          onChange={(e) => handleDueDateChange(e.target.value)}
          placeholder="Enter due date (e.g., 2024-12-31)"
        />
      </div>

      <div className="form-field">
        <label>Custom Fields (Key-Value)</label>
        {customFields.map((item, index) => (
          <div key={index} className="key-value-pair">
            <input
              type="text"
              value={item.key}
              onChange={(e) => handleCustomFieldsChange(index, 'key', e.target.value)}
              placeholder="Key"
            />
            <input
              type="text"
              value={item.value}
              onChange={(e) => handleCustomFieldsChange(index, 'value', e.target.value)}
              placeholder="Value"
            />
            <button
              type="button"
              onClick={() => removeCustomField(index)}
              className="remove-btn"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addCustomField}
          className="add-btn"
        >
          + Add Custom Field
        </button>
      </div>
    </div>
  );
}

