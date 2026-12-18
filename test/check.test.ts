import { describe, expect, it } from "vitest";
import { check, isClean } from "../src";

const flagged = (text: string) => check(text).matches.map((m) => m.text);

describe("finds the words", () => {
  it.each([
    "gago", "Gago ka!", "ulol", "putangina mo", "tangina", "bobo", "tanga", "punyeta", "tarantado", "kupal",
    "yawa", "buang ka", "ukininam", "fuck", "bullshit", "motherfucker",
  ])("%s", (text) => expect(isClean(text)).toBe(false));
});

describe("sees through altered spellings", () => {
  it.each([
    "g4go", "G@GO", "p0ta", "p*ta", "pu*a", "t4ng!n4", "f**k", "sh*t", "gaaaagooooo", "putaaaaa", "p u t a", "g a g o",
    "gagoka", "bobomo", "tanginamo", "ptngina", "tngna", "whatthefuck", "t.a.n.g.a",
  ])("%s", (text) => expect(isClean(text)).toBe(false));
});

describe("finds phrases across words", () => {
  it.each(["hayop ka", "Mamatay ka na sana", "wala kang kwenta", "kill yourself", "walang hiya ka"])("%s", (text) =>
    expect(isClean(text)).toBe(false)
  );
});

describe("says where each word is", () => {
  it("gives its place and kind", () => {
    const text = "Ang galing mo, gago!";
    const [m] = check(text).matches;
    expect(m).toMatchObject({ word: "=gago", language: "tl", category: "insult", text: "gago" });
    expect(text.slice(m!.start, m!.end)).toBe("gago");
  });

  it("finds each word once", () => {
    expect(flagged("gago ka talaga, bobo")).toEqual(["gago", "bobo"]);
  });

  it("puts spaced-out letters back together", () => {
    expect(flagged("ang p u t a naman")).toEqual(["p u t a"]);
  });
});
