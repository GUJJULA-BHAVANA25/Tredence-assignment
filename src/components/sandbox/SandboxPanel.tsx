import { useState } from 'react';
import type { Node, Edge } from '@reactflow/core';
import type { WorkflowNodeData, SimulationResult, SimulationStep } from '../../types';
import { mockApi } from '../../api/mockApi';
import './SandboxStyles.css';

interface SandboxPanelProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  onClose: () => void;
}

export function SandboxPanel({ nodes, edges, onClose }: SandboxPanelProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validateWorkflow = (): string[] => {
    const errors: string[] = [];
    
    const startNodes = nodes.filter(n => n.data.type === 'start');
    const endNodes = nodes.filter(n => n.data.type === 'end');
    
    if (startNodes.length === 0) {
      errors.push('❌ Workflow must have at least one Start node');
    }
    if (startNodes.length > 1) {
      errors.push('❌ Workflow can only have one Start node');
    }
    if (endNodes.length === 0) {
      errors.push('❌ Workflow must have at least one End node');
    }
    
    // Check for disconnected nodes
    const connectedNodeIds = new Set<string>();
    edges.forEach(edge => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });
    
    nodes.forEach(node => {
      if (node.data.type !== 'start' && !connectedNodeIds.has(node.id)) {
        errors.push(`⚠️ Node "${node.data.label}" is not connected to the workflow`);
      }
    });
    
    return errors;
  };

  const handleRunSimulation = async () => {
    setIsRunning(true);
    setResult(null);
    
    // Validate first
    const errors = validateWorkflow();
    setValidationErrors(errors);
    
    if (errors.length > 0) {
      setIsRunning(false);
      return;
    }
    
    try {
      const simulationResult = await mockApi.simulate(nodes, edges);
      setResult(simulationResult);
    } catch (error) {
      console.error('Simulation error:', error);
      setResult({
        workflowId: 'workflow-1',
        status: 'failed',
        steps: [],
        errors: ['Failed to simulate workflow']
      });
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'running':
        return '⏳';
      case 'failed':
        return '❌';
      default:
        return '⏸️';
    }
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <h2>Workflow Testing / Sandbox</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="sandbox-content">
        <div className="sandbox-controls">
          <button
            className="run-btn"
            onClick={handleRunSimulation}
            disabled={isRunning || nodes.length === 0}
          >
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
        </div>
        
        {validationErrors.length > 0 && (
          <div className="validation-errors">
            <h3>Validation Errors</h3>
            <ul>
              {validationErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}
        
        {result && (
          <div className="simulation-result">
            <h3>Simulation Result</h3>
            <div className={`result-status ${result.status}`}>
              Status: {result.status.toUpperCase()}
            </div>
            
            {result.errors && result.errors.length > 0 && (
              <div className="result-errors">
                <h4>Errors:</h4>
                <ul>
                  {result.errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {result.steps && result.steps.length > 0 && (
              <div className="execution-steps">
                <h4>Execution Steps:</h4>
                <div className="steps-timeline">
                  {result.steps.map((step, index) => (
                    <div key={step.stepId} className="step-item">
                      <div className="step-number">{index + 1}</div>
                      <div className="step-content">
                        <div className="step-header">
                          <span className="step-status">{getStatusIcon(step.status)}</span>
                          <span className="step-node-type">{step.nodeType}</span>
                        </div>
                        <div className="step-message">{step.message}</div>
                        <div className="step-timestamp">{new Date(step.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

