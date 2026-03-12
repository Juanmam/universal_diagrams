import type { Diagram } from "../types/Diagram";
import type { DiagramFormatStrategy } from "./DiagramFormatStrategy";

/**
 * Core in-memory engine for working with the universal graph model.
 *
 * This is intentionally minimal at this stage and will grow as we add
 * editing commands, history, layout, etc.
 */
export class DiagramEngine {
  private diagram: Diagram;

  constructor(initialDiagram?: Diagram) {
    this.diagram = initialDiagram ?? { nodes: [], edges: [] };
  }

  getDiagram(): Diagram {
    return this.diagram;
  }

  loadFromFormat(source: string, strategy: DiagramFormatStrategy): void {
    this.diagram = strategy.parse(source);
  }

  toFormat(strategy: DiagramFormatStrategy): string {
    return strategy.serialize(this.diagram);
  }
}

