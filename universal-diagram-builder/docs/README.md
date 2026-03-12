## Universal Diagram Builder

This is the core skeleton for the **Universal Diagram Builder** desktop application.

- **Frontend**: React, TypeScript, React Flow
- **Desktop runtime**: Tauri
- **Internal model**: Graph-based `Diagram` / `DiagramNode` / `DiagramEdge`
- **Format layer**: Strategy + adapter pattern (e.g. `MermaidStrategy`)

At this stage the app provides:

- A Tauri shell configured to load the React frontend
- A three-part UI: **Toolbar**, **Diagram Canvas**, **Mermaid Source Panel**
- An empty React Flow canvas wired up to the internal structure
- Core engine types and a placeholder Mermaid format strategy

Future steps will add:

- Real Mermaid parsing/serialization
- Visual editing and layout persistence
- Additional format strategies (PlantUML, SQL, DB schema introspection, etc.)

