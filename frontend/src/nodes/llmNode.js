import React from 'react';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      title="🤖 LLM Engine" 
      inputs={[{ id: 'system', style: { top: '33%' } }, { id: 'prompt', style: { top: '66%' } }]}
      outputs={[{ id: 'response' }]}
    >
      <div style={{ padding: '4px', textAlign: 'center', color: '#666' }}>
        Processes system instructions and dynamic prompts to produce text outputs.
      </div>
    </BaseNode>
  );
};
