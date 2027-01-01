import React from 'react';

export const PipelineToolbar = () => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  // Helper component to keep button styles consistent and clean
  const DraggableButton = ({ type, label }) => (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      draggable
      style={{
        cursor: 'grab',
        minWidth: '90px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #5c6bc0',
        borderRadius: '6px',
        color: '#5c6bc0',
        backgroundColor: '#fff',
        fontSize: '12px',
        fontWeight: '500',
        padding: '0 8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        userSelect: 'none'
      }}
    >
      {label}
    </div>
  );

  return (
    <div style={{ padding: '16px', borderBottom: '1px solid #e0e0e0', backgroundColor: '#f8f9fa' }}>
      <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '10px', color: '#333' }}>
        🛠️ Drag and Drop Nodes onto the Canvas:
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {/* Core Template Nodes */}
        <DraggableButton type="customInput" label="📥 Input" />
        <DraggableButton type="llm" label="🤖 LLM" />
        <DraggableButton type="customOutput" label="📤 Output" />
        <DraggableButton type="text" label="📝 Text" />

        {/* Your 5 New Abstraction Nodes */}
        <DraggableButton type="fileUpload" label="📁 File Upload" />
        <DraggableButton type="api" label="🌐 API Request" />
        <DraggableButton type="condition" label="🔀 Condition" />
        <DraggableButton type="database" label="🗄️ Database" />
        <DraggableButton type="chatHistory" label="💬 Chat Memory" />
      </div>
    </div>
  );
};
