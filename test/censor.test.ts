import { describe, expect, it } from "vitest";
import { censor } from "../src";

describe("censor", () => {
  it("hides each word and keeps the rest", () => {
    expect(censor("Ang galing mo, gago!")).toBe("Ang galing mo, ****!");
    expect(censor("bobo ka talaga, tanga")).toBe("**** ka talaga, *****");
  });

  it("keeps the first letter when asked", () => {
    expect(censor("putangina mo", { keepFirst: true })).toBe("p******** mo");
  });

  it("uses another mask", () => {
    expect(censor("gago", { mask: "•" })).toBe("••••");
  });

  it("hides spaced-out letters but keeps the spaces", () => {
    expect(censor("ang p u t a naman")).toBe("ang * * * * naman");
  });

  it("leaves clean text as it is", () => {
    expect(censor("Gagawin ko bukas")).toBe("Gagawin ko bukas");
  });

  it("takes filter options too", () => {
    expect(censor("gago ka, fuck", { languages: ["en"] })).toBe("gago ka, ****");
  });
});
