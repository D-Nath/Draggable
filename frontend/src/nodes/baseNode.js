import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow'; // 1. Import useReactFlow

export const BaseNode = ({ 
  id, 
  title, 
  children, 
  inputs = [], 
  outputs = [], 
  styles = {} 
}) => {
  // 2. Get the deleteElements function from the hook
  const { deleteElements } = useReactFlow();

  const handleDelete = () => {
    // 3. Trigger deletion of this specific node by its ID
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div style={{
      background: '#ffffff',
      border: '2px solid #5c6bc0',
      borderRadius: '8px',
      padding: '12px',
      minWidth: '180px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      fontFamily: 'sans-serif',
      position: 'relative', // Necessary for the delete button positioning
      ...styles
    }}>
      
      {/* 4. The Delete Button */}
      <button
        onClick={handleDelete}
        title="Delete Node"
        style={{
          position: 'absolute',
          top: '-8px',
          right: '-8px',
          width: '20px',
          height: '20px',
          backgroundColor: '#ff4d4d',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '11px',
          fontWeight: 'bold',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          zIndex: 10
        }}
      >
        ✕
      </button>

      {/* Target/Input Handles on Left Side */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-in-${index}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id || index}`}
          style={{ 
            top: inputs.length > 1 ? `${((index + 1) * 100) / (inputs.length + 1)}%` : '50%',
            background: '#5c6bc0',
            width: '8px',
            height: '8px',
            ...input.style 
          }}
        />
      ))}

      {/* Node Header Label */}
      <div style={{ 
        fontWeight: 'bold', 
        fontSize: '14px', 
        marginBottom: '8px', 
        color: '#1a237e',
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: '4px',
        marginRight: '12px' // Add spacing so title doesn't crash into the button
      }}>
        {title}
      </div>

      {/* Internal Node UI Content */}
      <div className="node-content" style={{ fontSize: '12px', color: '#333' }}>
        {children}
      </div>

      {/* Source/Output Handles on Right Side */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-out-${index}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id || index}`}
          style={{ 
            top: outputs.length > 1 ? `${((index + 1) * 100) / (outputs.length + 1)}%` : '50%',
            background: '#5c6bc0',
            width: '8px',
            height: '8px',
            ...output.style 
          }}
        />
      ))}
    </div>
  );
};