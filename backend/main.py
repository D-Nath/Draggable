# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

# Enable Cross-Origin Resource Sharing (CORS) so React can communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In development, allow traffic from npm start local addresses
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

def check_if_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    # 1. Extract all unique node IDs as clean strings directly from the node object keys
    node_ids = set(str(node.get('id', '')) for node in nodes if node.get('id') is not None)
    
    # 2. Initialize adjacency list maps and in-degree trackers strictly using valid node IDs
    adj_list = {node_id: [] for node_id in node_ids}
    in_degree = {node_id: 0 for node_id in node_ids}

    # 3. Populate network mappings based on active incoming and outgoing edge strings
    for edge in edges:
        source = str(edge.get('source', ''))
        target = str(edge.get('target', ''))
        
        # Only process connections where both the source and target nodes exist on the canvas
        if source in node_ids and target in node_ids:
            adj_list[source].append(target)
            in_degree[target] += 1

    # 4. Queue all root nodes (nodes that have an in-degree of 0 and no dependencies)
    queue = [node_id for node_id in node_ids if in_degree[node_id] == 0]
    visited_count = 0

    # 5. Process the queue using Kahn's topological sorting algorithm
    while queue:
        current = queue.pop(0)
        visited_count += 1
        
        for neighbor in adj_list[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    #  CRITICAL VALIDATION RULE:
    # If a cyclic loop exists, those looping nodes will never have an in-degree of 0.
    # They will stay stuck outside the queue, meaning visited_count will be less than len(node_ids).
    return visited_count == len(node_ids)

@app.post('/pipelines/parse')
def parse_pipeline(data: PipelineData):
    num_nodes = len(data.nodes)
    num_edges = len(data.edges)
    is_dag = check_if_dag(data.nodes, data.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
