import React, { useState } from 'react';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode 
      id={id} 
      title="📤 Output Router" 
      inputs={[{ id: 'value' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={(e) => setCurrName(e.target.value)} 
            style={{ width: '100%', marginTop: '2px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Type:
          <select value={outputType} onChange={(e) => setOutputType(e.target.value)} style={{ width: '100%', marginTop: '2px', padding: '4px', borderRadius: '4px', border: '1px solid #ccc' }}>
            <option value="Text">Plain Text</option>
            <option value="Audio">Audio Stream</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
