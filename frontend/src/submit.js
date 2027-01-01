import React from 'react';
import { useReactFlow } from 'reactflow';

export const SubmitButton = () => {
  // Pull existing items right off the React Flow canvas hooks
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async () => {
    const nodes = getNodes();
    const edges = getEdges();

    try {
          const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

          const response = await fetch(`${API_URL}/pipelines/parse`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nodes, edges }),
        });


      if (!response.ok) {
        throw new Error('Network error parsing pipeline data.');
      }

      const data = await response.json();
      
      // Part 4 Alert Box Requirement
      alert(
        `📊 Pipeline Submission Results:\n\n` +
        `• Total Nodes: ${data.num_nodes}\n` +
        `• Total Edges: ${data.num_edges}\n` +
        `• Is Valid DAG: ${data.is_dag ? '✅ Yes (No loops found)' : '❌ No (Contains feedback loops)'}`
      );
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Error connecting to the backend repository parser.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px' }}>
      <button
        onClick={handleSubmit}
        type="button"
        style={{
          padding: '10px 24px',
          background: '#5c6bc0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};
