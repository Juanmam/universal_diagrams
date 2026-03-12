import { EdgeType } from "./EdgeType";

export interface DiagramEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeType;
  metadata?: Record<string, any>;
}

