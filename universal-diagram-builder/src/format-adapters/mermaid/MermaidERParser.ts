import type { Diagram } from "../../types/Diagram";
import { NodeType } from "../../types/NodeType";
import { EdgeType } from "../../types/EdgeType";

function randomPosition() {
  return {
    x: Math.random() * 600,
    y: Math.random() * 400
  };
}

export function parseMermaidER(source: string): Diagram {
  const nodes = new Map<string, { id: string; type: NodeType; label: string; position: { x: number; y: number } }>();
  const edges: { id: string; source: string; target: string; type: EdgeType }[] = [];

  const lines = source.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("%%")) continue;
    if (line.toLowerCase() === "erdiagram") continue;

    // Example: CUSTOMER ||--o{ ORDER : places
    const match = line.match(/^([A-Za-z0-9_]+)\s+[^\s:]+\s+([A-Za-z0-9_]+)\s*:/);
    if (!match) continue;

    const left = match[1];
    const right = match[2];

    if (!nodes.has(left)) {
      nodes.set(left, {
        id: left,
        type: NodeType.TABLE,
        label: left,
        position: randomPosition()
      });
    }

    if (!nodes.has(right)) {
      nodes.set(right, {
        id: right,
        type: NodeType.TABLE,
        label: right,
        position: randomPosition()
      });
    }

    const edgeId = `${left}_${right}`;
    edges.push({
      id: edgeId,
      source: left,
      target: right,
      type: EdgeType.RELATIONSHIP
    });
  }

  return {
    nodes: Array.from(nodes.values()),
    edges
  };
}

