import { describe, expect, it } from "vitest";
import { check } from "../src";

const tagalog = [
  "Gagawin ko bukas ang assignment",
  "Ginagawa pa namin ang capstone",
  "Titingnan ko muna sa library",
  "Titigil na ako sa pagpupuyat",
  "Kumain kami ng puto at kutsinta",
  "Ang sarap ng puto bumbong",
  "Bibili ako ng tanglad sa palengke",
  "Tangan niya ang bag ko",
  "Bobotohan natin siya sa eleksyon",
  "Bobotante na ako next year",
  "Pinakyaw na niya ang paninda",
  "Ang taenga ko ay masakit",
  "Pupunta kami sa Tagaytay",
  "Gaganda pa ang panahon bukas",
  "Gagamba ang nasa kisame",
  "Nagtataka ako kung bakit",
  "Ulan na naman sa Maynila",
  "Tumawag si Lola kanina",
  "Ang kitikiti ay nasa tubig",
  "Maganda ang pagkakagawa ng proyekto",
  "Bayaran mo na ang utang mo",
  "Tutulungan kita sa thesis",
  "Inuuna ko ang pag-aaral",
  "Ang pekeng balita ay delikado",
  "Kantahan tayo mamaya",
  "Tumutulo ang bubong namin",
  "Pukpukin mo ang pako",
  "Pinikpik niya ang likod ko",
  "Ang alibughang anak ay umuwi",
  "Molestiya lang ang ingay sa labas",
  "Umakyat kami sa tangga",
  "Kunti na lang matatapos na",
  "Sobrang init ngayon sa Pampanga",
  "Hindi ako tanga sa math, kulang lang sa tulog",
];

const bisaya = [
  "Maayong buntag sa tanan",
  "Salamat kaayo sa imong tabang",
  "Mokaon ta sa gawas",
  "Buang-buang ra ko sa kakapoy",
];

const english = [
  "I passed the class assessment",
  "Scunthorpe is a town in England",
  "The cockpit of the plane",
  "Please analyze the data",
  "Our hello world program",
  "Assistant manager position",
  "The shitake mushrooms are fresh",
  "Bass guitar and a cocktail",
  "Grape juice and a pen island",
  "The documentation is on GitHub",
  "Computation and reputation matter",
  "Middlesex is in London",
  "She is a classic hoe-down dancer",
  "He was kicking the ball",
  "Wind speed is 40 mph",
  "We did tai chi this morning",
  "The fire retardant worked",
  "My pussycat is sleeping",
  "Poke me when you are free",
];

describe("leaves everyday Tagalog alone", () => {
  it.each(tagalog.slice(0, -1))("%s", (text) => expect(check(text).matches).toEqual([]));
});

describe("leaves everyday Bisaya alone", () => {
  it.each(bisaya.slice(0, -1))("%s", (text) => expect(check(text).matches).toEqual([]));
});

describe("leaves everyday English alone", () => {
  it.each(english)("%s", (text) => expect(check(text).matches).toEqual([]));
});

describe("still finds the word in a clean-looking sentence", () => {
  it("flags only the word itself", () => {
    expect(check(tagalog[tagalog.length - 1]!).matches.map((m) => m.text)).toEqual(["tanga"]);
  });
});

describe("words with two meanings", () => {
  it("can be allowed by an app that needs them", () => {
    const text = "Ang suso ay mabagal gumapang";
    expect(check(text).clean).toBe(false);
    expect(check(text, { allow: ["suso"] }).clean).toBe(true);
  });
});
