# 🚀 Visual Workflow & AI Pipeline Builder

A full-stack, node-based workflow automation canvas that lets users visually design, configure, and validate data and AI pipelines. Built with a modular **React** frontend (**React Flow** + **Zustand**) and a **Python FastAPI** backend featuring topological cycle detection.

🔗 **Live Demo:** [View Live Application](https://draggable-workflow-canvas.vercel.app/)  
⚙️ **Backend API:** [FastAPI Service](https://onrender.com)  
*(Note: The backend runs on Render's free tier, so the first pipeline submission may take ~40 seconds to wake up the server.)*

---

## ✨ Key Features

* **Modular Node Abstraction (`BaseNode`):** Engineered a reusable wrapper component that standardizes node layouts, handles, styling, and one-click deletion (`✕`), enabling rapid creation of **9 distinct node types** (Input, LLM, Output, Text, File Upload, API Request, Condition, Database, and Chat Memory).
* **Dynamic Variable Handle Generation:** Built a live regex parser (`/\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g`) inside the Text node. Typing variables wrapped in double curly braces (e.g., `{{ customer_name }}`) dynamically spawns matching input handles on the card in real time.
* **Auto-Resizing Text Inputs:** Text node textareas dynamically scale in height as users write multi-line prompts or templates.
* **Interactive Canvas Controls:** Supports drag-and-drop node creation, loose directional connections, click-to-delete edges, and `localStorage` auto-save persistence across browser refreshes.
* **Directed Acyclic Graph (DAG) Validation:** The FastAPI backend parses the submitted graph topology using **Kahn’s Algorithm (in-degree topological sort)** to count nodes/edges and catch infinite feedback loops before execution.

---

## 🛠️ Tech Stack

* **Frontend:** React, React Flow, Zustand, JavaScript (ES6+), CSS3
* **Backend:** Python 3, FastAPI, Uvicorn, Pydantic
* **Deployment:** Render (Static Site & Web Service)

---

## 📂 Project Structure

```text
├── backend/
│   ├── main.py              # FastAPI endpoints & Kahn's DAG cycle-detection algorithm
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── baseNode.js      # Reusable node abstraction & delete handler
│   │   │   ├── customNodes.js   # File Upload, API, Condition, Database & Chat nodes
│   │   │   ├── inputNode.js     # Input configuration node
│   │   │   ├── llmNode.js       # LLM engine node
│   │   │   ├── outputNode.js    # Output router node
│   │   │   └── textNode.js      # Auto-resizing text & dynamic regex handle node
│   │   ├── App.js           # Main ReactFlowProvider layout
│   │   ├── store.js         # Zustand global canvas state
│   │   ├── submit.js        # Backend API integration & DAG alert handler
│   │   ├── toolbar.js       # Draggable node palette
│   │   └── ui.js            # Interactive React Flow canvas & localStorage sync
│   └── package.json
└── .gitignore
```

---

## 💻 Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com
cd repo-name
```

### 2. Start the Backend Server
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
The API will run at `http://127.0.0.1:8000`.

### 3. Start the Frontend Client
Open a new terminal window:
```bash
cd frontend
npm install
npm start
```
The app will open at `http://localhost:3000`.