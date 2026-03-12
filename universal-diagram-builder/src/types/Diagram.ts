import type { DiagramNode } from "./DiagramNode";
import type { DiagramEdge } from "./DiagramEdge";

export interface Diagram {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

