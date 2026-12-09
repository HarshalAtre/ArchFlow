import { describe, expect, it } from "vitest";

import { BOARD_ELEMENT_TYPES } from "../../types/board";

import { visualForBoardElement } from "./boardVisuals";

describe("boardVisuals", () => {
  it("provides an icon and tone for every HLD element type", () => {
    for (const type of BOARD_ELEMENT_TYPES) {
      const visual = visualForBoardElement(type);

      expect(visual.icon).toBeTypeOf("object");
      expect(visual.tone).toMatch(/^(amber|blue|cyan|green|magenta|red|yellow)$/);
    }
  });
});
