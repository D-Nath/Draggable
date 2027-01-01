import React, { useState } from 'react';
import { BaseNode } from './baseNode'; // Ensure lowercase 'b'

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode 
      id={id} 
      title="Input" 
      outputs={[{ id: 'value' }]} // Defines 1 output handle on the right
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={(e) => setCurrName(e.target.value)} 
            style={{ width: '100%', marginTop: '2px' }}
          />
        </label>
        <label>
          Type:
          <select value={inputType} onChange={(e) => setInputType(e.target.value)} style={{ width: '100%', marginTop: '2px' }}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
