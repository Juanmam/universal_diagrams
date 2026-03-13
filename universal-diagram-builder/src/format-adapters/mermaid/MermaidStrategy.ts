import type { Diagram } from "../../types/Diagram";
import type { DiagramFormatStrategy } from "../../diagram-engine/DiagramFormatStrategy";
import { parseMermaidER } from "./MermaidERParser";

export class MermaidStrategy implements DiagramFormatStrategy {
  parse(source: string): Diagram {
    return parseMermaidER(source);
  }

  serialize(_diagram: Diagram): string {
    // placeholder – real Mermaid serialization will be implemented later
    return "";
  }
}

