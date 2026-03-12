import type { Diagram } from "../types/Diagram";

export interface DiagramFormatStrategy {
  parse(source: string): Diagram;
  serialize(diagram: Diagram): string;
}

