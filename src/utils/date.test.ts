import { describe, expect, it } from "vitest";

import {
  formatLongDate,
  formatShortDate,
  groupByYear,
  toISODate,
} from "./date";

describe("date", () => {
  it("formata a data longa em pt-BR", () => {
    expect(formatLongDate("2023/08/09")).toBe("9 de agosto de 2023");
  });

  it("formata a data curta sem ponto", () => {
    expect(formatShortDate("2026/12/26")).toBe("26 dez");
  });

  it("aceita data com hífen sem cair no fuso UTC", () => {
    expect(toISODate("2026-01-01")).toBe("2026-01-01");
  });

  it("agrupa por ano mantendo a ordem de entrada", () => {
    const posts = [
      { id: "c", date: "2026/12/26" },
      { id: "b", date: "2026/03/01" },
      { id: "a", date: "2023/08/09" },
    ];

    expect(groupByYear(posts, (post) => post.date)).toEqual([
      { year: 2026, items: [posts[0], posts[1]] },
      { year: 2023, items: [posts[2]] },
    ]);
  });
});
