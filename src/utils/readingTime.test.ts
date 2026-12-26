import { describe, expect, it } from "vitest";

import { countWords, readingTimeInMinutes } from "./readingTime";

describe("readingTime", () => {
  it("ignora blocos de código e markup na contagem", () => {
    const body =
      "# título\n\numa frase com [link](https://x.com)\n\n```ts\nconst a = 1;\n```";

    expect(countWords(body)).toBe(5);
  });

  it("arredonda pra pelo menos 1 minuto", () => {
    expect(readingTimeInMinutes("poucas palavras")).toBe(1);
  });

  it("calcula os minutos pela média de 200 palavras", () => {
    const body = Array.from({ length: 1000 }, () => "palavra").join(" ");

    expect(readingTimeInMinutes(body)).toBe(5);
  });
});
