import { describe, expect, it } from "vitest";
import { check, createFilter, isClean, words } from "../src";

describe("options", () => {
  it("checks only the chosen languages", () => {
    expect(isClean("yawa", { languages: ["tl", "en"] })).toBe(true);
    expect(isClean("yawa", { languages: ["ceb"] })).toBe(false);
  });

  it("checks only the chosen kinds", () => {
    const text = "gago ka, tangina";
    expect(check(text, { categories: ["swear"] }).matches.map((m) => m.text)).toEqual(["tangina"]);
    expect(check(text, { categories: ["insult"] }).matches.map((m) => m.text)).toEqual(["gago"]);
  });

  it("allows words an app needs", () => {
    expect(isClean("tanga", { allow: ["tanga"] })).toBe(true);
    expect(isClean("T4NGA", { allow: ["tanga"] })).toBe(true);
  });

  it("adds more words", () => {
    expect(isClean("bwiset")).toBe(true);
    expect(isClean("bwiset", { add: ["=bwiset"] })).toBe(false);
    expect(check("chaka", { add: [{ word: "=chaka", language: "tl", category: "insult" }] }).matches[0]).toMatchObject({
      category: "insult",
    });
  });

  it("a filter made once can be used many times", () => {
    const filter = createFilter({ languages: ["tl"] });
    expect(filter.isClean("gago")).toBe(false);
    expect(filter.isClean("fuck")).toBe(true);
    expect(filter.censor("gago")).toBe("****");
  });
});

describe("word list", () => {
  it("has no repeated entries", () => {
    const seen = words.map((w) => w.word);
    expect(seen.length).toBe(new Set(seen).size);
  });

  it("covers every language", () => {
    expect(new Set(words.map((w) => w.language))).toEqual(new Set(["en", "tl", "ceb", "ilo", "pam"]));
  });
});
