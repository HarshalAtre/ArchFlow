import { describe, expect, it } from "vitest";

import { BOARD_ELEMENT_TYPES, type BoardGraph } from "../../types/board.js";

import { validateBoardGraph } from "./board.validation.js";

describe("validateBoardGraph", () => {
  it("accepts every supported HLD component type", () => {
    const graph: BoardGraph = {
      elements: BOARD_ELEMENT_TYPES.map((type) => ({
        id: type,
        label: type,
        position: { x: 0, y: 0 },
        size: { width: 180, height: 64 },
        type,
      })),
      edges: [],
    };

    expect(validateBoardGraph(graph)).toEqual([]);
  });

  it("rejects an unknown component type received at runtime", () => {
    const graph = {
      elements: [
        {
          id: "unknown",
          label: "Unknown",
          position: { x: 0, y: 0 },
          size: { width: 180, height: 64 },
          type: "unknown-component",
        },
      ],
      edges: [],
    } as unknown as BoardGraph;

    expect(validateBoardGraph(graph)).toContain(
      "Element unknown has unknown type unknown-component",
    );
  });
});
