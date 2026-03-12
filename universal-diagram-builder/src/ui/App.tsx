import React from "react";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";

const initialNodes: any[] = [];
const initialEdges: any[] = [];

export const App: React.FC = () => {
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

      <main className="layout">
        <section className="canvas-section">
          <div className="canvas-header">
            <div className="canvas-header-title">
              <span>Diagram Canvas</span>
              <span className="canvas-header-pill">Graph Model</span>
            </div>
            <span>Empty graph · 0 nodes · 0 edges</span>
          </div>
          <div className="canvas-inner">
            <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
              <Background />
              <MiniMap />
              <Controls />
            </ReactFlow>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <span className="panel-title">Mermaid Source Panel</span>
            <span className="panel-pill">Read-only · Skeleton</span>
          </div>
          <div className="panel-body">
            <pre className="panel-body-placeholder">
{`%% Mermaid source preview
%% Parsing and synchronization will be implemented in later steps.

%% Example (not active yet):
%% erDiagram
%%   USER ||--o{ ORDER : places
%%   ORDER ||--|{ LINE-ITEM : contains
%%   USER {
%%     string id
%%   }`}
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
};

