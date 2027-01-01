import React from 'react';
import { ReactFlowProvider } from 'reactflow'; 
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    // 1. Enclosing inside the ReactFlowProvider enables useReactFlow() hooks to work safely
    <ReactFlowProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </div>
    </ReactFlowProvider>
  );
}
export default App;