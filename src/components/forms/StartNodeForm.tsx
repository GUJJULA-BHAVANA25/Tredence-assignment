import { useState, useEffect } from 'react';
import type { StartNodeData } from '../../types';
import './FormStyles.css';

interface StartNodeFormProps {
  nodeData: StartNodeData;
  onUpdate: (data: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ nodeData, onUpdate }: StartNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(
    nodeData.metadata
      ? Object.entries(nodeData.metadata).map(([k, v]) => ({ key: k, value: v }))
      : []
  );

  useEffect(() => {
    setTitle(nodeData.title || '');
    setMetadata(
      nodeData.metadata
        ? Object.entries(nodeData.metadata).map(([k, v]) => ({ key: k, value: v }))
        : []
    );
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...metadata];
    updated[index] = { ...updated[index], [field]: value };
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc, item) => {
      if (item.key && item.value) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: Object.keys(metadataObj).length > 0 ? metadataObj : undefined });
  };

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const updated = metadata.filter((_, i) => i !== index);
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc, item) => {
      if (item.key && item.value) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: Object.keys(metadataObj).length > 0 ? metadataObj : undefined });
  };

  return (
    <div className="node-form">
      <h3>Start Node Configuration</h3>
      
      <div className="form-field">
        <label>Start Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter start title"
        />
      </div>

      <div className="form-field">
        <label>Metadata (Key-Value Pairs)</label>
        {metadata.map((item, index) => (
          <div key={index} className="key-value-pair">
            <input
              type="text"
              value={item.key}
              onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
              placeholder="Key"
            />
            <input
              type="text"
              value={item.value}
              onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
              placeholder="Value"
            />
            <button
              type="button"
              onClick={() => removeMetadataField(index)}
              className="remove-btn"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addMetadataField}
          className="add-btn"
        >
          + Add Metadata
        </button>
      </div>
    </div>
  );
}

