import type { Diagram } from "../types/Diagram";

export function graphToReactFlow(diagram: Diagram) {
  const nodes = diagram.nodes.map((node) => ({
    id: node.id,
    position: node.position ?? { x: 0, y: 0 },
    data: { label: node.label },
    type: "default" as const
  }));

  const edges = diagram.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target
  }));

  return { nodes, edges };
}

