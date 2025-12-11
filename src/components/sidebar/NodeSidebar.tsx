import type { NodeType } from '../../types';
import './SidebarStyles.css';

interface NodeTemplate {
  type: NodeType;
  label: string;
  icon: string;
  description: string;
}

const nodeTemplates: NodeTemplate[] = [
  { type: 'start', label: 'Start', icon: '🚀', description: 'Workflow entry point' },
  { type: 'task', label: 'Task', icon: '📋', description: 'Human task assignment' },
  { type: 'approval', label: 'Approval', icon: '✅', description: 'Manager or HR approval' },
  { type: 'automated', label: 'Automated', icon: '⚙️', description: 'System-triggered action' },
  { type: 'end', label: 'End', icon: '🏁', description: 'Workflow completion' }
];

interface NodeSidebarProps {
  onDragStart: (event: React.DragEvent, nodeType: NodeType) => void;
}

export function NodeSidebar({ onDragStart }: NodeSidebarProps) {
  return (
    <div className="node-sidebar">
      <div className="sidebar-header">
        <h2>Node Templates</h2>
        <p className="sidebar-subtitle">Drag nodes onto canvas</p>
      </div>
      
      <div className="node-templates">
        {nodeTemplates.map((template) => (
          <div
            key={template.type}
            className="node-template"
            draggable
            onDragStart={(e) => onDragStart(e, template.type)}
          >
            <div className="template-icon">{template.icon}</div>
            <div className="template-info">
              <div className="template-label">{template.label}</div>
              <div className="template-description">{template.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

