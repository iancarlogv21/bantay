import { describe, expect, it } from "vitest";
import { normalizeWord } from "../src/normalize";

describe("normalizeWord", () => {
  it("lowers case and drops accents", () => {
    expect(normalizeWord("GaGo")).toBe("gago");
    expect(normalizeWord("pútá")).toBe("puta");
  });

  it("reads numbers and symbols as the letters they stand for", () => {
    expect(normalizeWord("g4go")).toBe("gago");
    expect(normalizeWord("p0t4")).toBe("pota");
    expect(normalizeWord("$h1t")).toBe("shit");
    expect(normalizeWord("t@ng!na")).toBe("tangina");
  });

  it("drops symbols put inside a word", () => {
    expect(normalizeWord("p*ta")).toBe("pta");
    expect(normalizeWord("f.u.c.k")).toBe("fuck");
    expect(normalizeWord("ta-ngi-na")).toBe("tangina");
  });

  it("cuts long repeats to three letters", () => {
    expect(normalizeWord("putaaaaaaa")).toBe("putaaa");
    expect(normalizeWord("gaaagooo")).toBe("gaaagooo");
  });
});
