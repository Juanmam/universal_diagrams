import React, { useEffect, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState
} from "reactflow";
import { DiagramEngine } from "../diagram-engine/DiagramEngine";
import { graphToReactFlow } from "../diagram-engine/reactFlowAdapter";
import { MermaidStrategy } from "../format-adapters/mermaid/MermaidStrategy";

const initialMermaid = `erDiagram
CUSTOMER ||--o{ ORDER : places
ORDER ||--|{ LINE_ITEM : contains
`;

export const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [mermaidSource, setMermaidSource] = useState(initialMermaid);

  useEffect(() => {
    const strategy = new MermaidStrategy();
    const engine = new DiagramEngine();
    engine.loadFromFormat(mermaidSource, strategy);
    const { nodes: rfNodes, edges: rfEdges } = graphToReactFlow(
      engine.getDiagram()
    );
    setNodes(rfNodes);
    setEdges(rfEdges);
  }, [mermaidSource, setNodes, setEdges]);

  return (
    <div className="app-shell">
      <header className="toolbar">
        <div className="toolbar-left">
          <span className="app-title">Universal Diagram Builder</span>
          <span className="toolbar-badge">Core Shell</span>
        </div>
        <div className="toolbar-right">
          <span className="status-dot" />
          <span>React Flow canvas ready</span>
        </div>
      </header>

      <main className="main-layout">
        <section className="canvas-container">
          <div className="canvas-header">
            <div className="canvas-header-title">
              <span>Diagram Canvas</span>
              <span className="canvas-header-pill">Graph Model</span>
            </div>
            <span>
              Graph · {nodes.length} nodes · {edges.length} edges
            </span>
          </div>
          <div className="canvas-inner">
            <div className="react-flow-wrapper">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
              >
                <Background />
                <MiniMap />
                <Controls />
              </ReactFlow>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <span className="panel-title">Mermaid Source Panel</span>
            <span className="panel-pill">ER · Live preview</span>
          </div>
          <div className="panel-body">
            <textarea
              value={mermaidSource}
              onChange={(e) => setMermaidSource(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: "100%",
                resize: "none",
                border: "none",
                outline: "none",
                background: "transparent",
                color: "inherit",
                font: "inherit"
              }}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

