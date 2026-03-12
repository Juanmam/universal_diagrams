import { NodeType } from "./NodeType";
import type { Position } from "./Position";

export interface DiagramNode {
  id: string;
  type: NodeType;
  label: string;
  position?: Position;
  metadata?: Record<string, any>;
}

