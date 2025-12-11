import { useState, useEffect } from 'react';
import type { EndNodeData } from '../../types';
import './FormStyles.css';

interface EndNodeFormProps {
  nodeData: EndNodeData;
  onUpdate: (data: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ nodeData, onUpdate }: EndNodeFormProps) {
  const [endMessage, setEndMessage] = useState(nodeData.endMessage || '');
  const [summaryFlag, setSummaryFlag] = useState(nodeData.summaryFlag || false);

  useEffect(() => {
    setEndMessage(nodeData.endMessage || '');
    setSummaryFlag(nodeData.summaryFlag || false);
  }, [nodeData]);

  const handleEndMessageChange = (value: string) => {
    setEndMessage(value);
    onUpdate({ endMessage: value });
  };

  const handleSummaryFlagChange = (value: boolean) => {
    setSummaryFlag(value);
    onUpdate({ summaryFlag: value });
  };

  return (
    <div className="node-form">
      <h3>End Node Configuration</h3>
      
      <div className="form-field">
        <label>End Message</label>
        <input
          type="text"
          value={endMessage}
          onChange={(e) => handleEndMessageChange(e.target.value)}
          placeholder="Enter end message"
        />
      </div>

      <div className="form-field">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={summaryFlag}
            onChange={(e) => handleSummaryFlagChange(e.target.checked)}
          />
          <span>Summary Flag</span>
        </label>
      </div>
    </div>
  );
}

