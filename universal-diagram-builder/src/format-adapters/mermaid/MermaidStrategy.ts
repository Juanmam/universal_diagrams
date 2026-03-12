import type { Diagram } from "../../types/Diagram";
import type { DiagramFormatStrategy } from "../../diagram-engine/DiagramFormatStrategy";

export class MermaidStrategy implements DiagramFormatStrategy {
  parse(_source: string): Diagram {
    // placeholder – real Mermaid parsing will be implemented later
    return {
      nodes: [],
      edges: []
    };
  }

  serialize(_diagram: Diagram): string {
    // placeholder – real Mermaid serialization will be implemented later
    return "";
  }
}

