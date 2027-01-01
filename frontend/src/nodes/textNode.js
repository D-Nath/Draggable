import React, { useState, useEffect, useRef } from 'react';
import { BaseNode } from './baseNode'; // Ensure lowercase 'b'

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{ input }}');
  const [variables, setVariables] = useState([]);
  
  const textareaRef = useRef(null);

  // Parse text to find variables wrapped in double curly brackets: {{ variable }}
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      // Ensure we don't add duplicate handles for the same variable name
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    setVariables(matches);
  }, [text]);

  // Handle auto-resizing of the textarea input field
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto'; // Reset height calculation frame
      textarea.style.height = `${textarea.scrollHeight}px`; // Match text volume height
    }
  }, [text]);

  // Construct dynamic left input handles based on variables parsed from the text
  const inputHandles = variables.map((varName) => ({
    id: `var-${varName}`,
    style: { backgroundColor: '#ff4081' } // Giving variable handles a distinct color accent
  }));

  return (
    <BaseNode 
      id={id} 
      title="Text" 
      inputs={inputHandles}            // Left side dynamic variables
      outputs={[{ id: 'output_text' }]} // Right side default output
      styles={{ width: '220px' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          Text content:
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              resize: 'none', // Disables browser manual resize corners
              borderRadius: '4px',
              border: '1px solid #ccc',
              padding: '6px',
              fontSize: '12px',
              marginTop: '4px',
              overflowY: 'hidden'
            }}
            rows={1}
          />
        </label>
      </div>
    </BaseNode>
  );
};