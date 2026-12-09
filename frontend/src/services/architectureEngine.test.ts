import { describe, expect, it } from "vitest";

import { cleanupArchitectureLayout } from "./architectureEngine";
import { labelForType } from "../components/board/boardLabels";
import {
  BOARD_ELEMENT_TYPES,
  type BoardElement,
  type BoardElementType,
  type BoardGraph,
} from "../types/board";

describe("cleanupArchitectureLayout", () => {
  it("places architecture elements into predictable layers without changing edges", () => {
    const graph: BoardGraph = {
      elements: [
        element("orders-db", "database", "Orders DB", 90, 20),
        element("web-client", "client", "Web Client", 800, 600),
        element("orders-api", "service", "Order Service", 200, 120),
        element("gateway", "api-gateway", "API Gateway", 300, 500),
      ],
      edges: [
        {
          id: "edge-client-gateway",
          sourceElementId: "web-client",
          targetElementId: "gateway",
        },
      ],
    };

    const cleanedGraph = cleanupArchitectureLayout(graph);

    expect(positionFor(cleanedGraph, "web-client").y).toBe(80);
    expect(positionFor(cleanedGraph, "gateway").y).toBe(220);
    expect(positionFor(cleanedGraph, "orders-api").y).toBe(360);
    expect(positionFor(cleanedGraph, "orders-db").y).toBe(520);
    expect(cleanedGraph.edges).toEqual(graph.edges);
  });

  it("keeps nodes in the same layer spaced apart", () => {
    const graph: BoardGraph = {
      elements: [
        element("orders-api", "service", "Order Service", 0, 0),
        element("billing-api", "service", "Billing Service", 0, 0),
        element("shipping-api", "service", "Shipping Service", 0, 0),
      ],
      edges: [],
    };

    const cleanedGraph = cleanupArchitectureLayout(graph);
    const xPositions = cleanedGraph.elements.map((currentElement) => currentElement.position.x);

    expect(xPositions[1] - xPositions[0]).toBe(260);
    expect(xPositions[2] - xPositions[1]).toBe(260);
  });

  it("labels and positions every supported component type", () => {
    const graph: BoardGraph = {
      elements: BOARD_ELEMENT_TYPES.map((type) =>
        element(type, type, labelForType(type), -1, -1),
      ),
      edges: [],
    };

    const cleanedGraph = cleanupArchitectureLayout(graph);

    expect(cleanedGraph.elements).toHaveLength(BOARD_ELEMENT_TYPES.length);
    for (const type of BOARD_ELEMENT_TYPES) {
      expect(labelForType(type)).not.toBe("");
      expect(positionFor(cleanedGraph, type).y).toBe(expectedLayerY(type));
    }
  });
});

function expectedLayerY(type: BoardElementType): number {
  if (["client", "dns", "cdn"].includes(type)) {
    return 80;
  }
  if (["waf", "load-balancer", "api-gateway", "reverse-proxy"].includes(type)) {
    return 220;
  }
  if (
    [
      "service",
      "background-worker",
      "auth-service",
      "notification-service",
      "scheduler",
    ].includes(type)
  ) {
    return 360;
  }
  if (["external-api", "monitoring"].includes(type)) {
    return 680;
  }
  if (type === "text") {
    return 820;
  }
  return 520;
}

function element(
  id: string,
  type: BoardElementType,
  label: string,
  x: number,
  y: number,
): BoardElement {
  return {
    id,
    label,
    type,
    position: { x, y },
    size: { width: 180, height: 64 },
  };
}

function positionFor(graph: BoardGraph, elementId: string) {
  const foundElement = graph.elements.find((currentElement) => currentElement.id === elementId);

  if (!foundElement) {
    throw new Error(`Missing test element ${elementId}`);
  }

  return foundElement.position;
}
