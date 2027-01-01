import React from 'react';
import { BaseNode } from './baseNode'; // Ensure lowercase 'b'

// 1. File Upload Node
export const FileUploadNode = ({ id }) => (
  <BaseNode id={id} title="📁 File Upload" outputs={[{ id: 'file_out' }]}>
    <input type="file" style={{ width: '100%' }} />
  </BaseNode>
);

// 2. API Request Node
export const ApiNode = ({ id }) => (
  <BaseNode id={id} title="🌐 API Request" inputs={[{ id: 'payload' }]} outputs={[{ id: 'response' }]}>
    <input type="text" placeholder="https://example.com" style={{ width: '100%' }} />
  </BaseNode>
);

// 3. Condition Node
export const ConditionNode = ({ id }) => (
  <BaseNode 
    id={id} 
    title="🔀 Condition" 
    inputs={[{ id: 'input_data' }]} 
    outputs={[{ id: 'true_branch' }, { id: 'false_branch' }]}
  >
    <div style={{ padding: '4px', fontStyle: 'italic' }}>Routes true or false paths</div>
  </BaseNode>
);

// 4. Database Node
export const DatabaseNode = ({ id }) => (
  <BaseNode id={id} title="🗄️ Database Query" inputs={[{ id: 'query_in' }]} outputs={[{ id: 'results' }]}>
    <textarea placeholder="SELECT * FROM users;" style={{ width: '100%', resize: 'none' }} rows={2} />
  </BaseNode>
);

// 5. Chat History Node
export const ChatHistoryNode = ({ id }) => (
  <BaseNode id={id} title="💬 Chat Memory" inputs={[{ id: 'new_msg' }]} outputs={[{ id: 'full_history' }]}>
    <label>Limit: <input type="number" defaultValue={10} style={{ width: '50px' }} /></label>
  </BaseNode>
);
