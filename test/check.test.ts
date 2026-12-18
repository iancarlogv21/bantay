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
    "bug0k", "p.a.k@n.t.0.t", "t@n6a", "6ag0", "cantot", "ph0ta", "phuta", "potangena", "kopal", "b0b0ng",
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

describe("sees through words typed apart", () => {
  it.each(["pu ta", "ga go ka", "pak yu", "tang i na mo", "bu gok"])("%s", (text) => expect(isClean(text)).toBe(false));
});

describe("sees through look-alike characters", () => {
  it.each([
    ["Cyrillic letters", "g\u0430g\u043e"],
    ["Greek letters", "\u03c1uta"],
    ["full-width letters", "\uff27\uff21\uff27\uff2f"],
    ["bold math letters", "\u{1d420}\u{1d41a}\u{1d420}\u{1d428}"],
    ["invisible characters", "ga\u200bgo"],
    ["an emoji for a letter", "g\u{1f92c}go"],
  ])("%s", (_, text) => expect(isClean(text)).toBe(false));
});
