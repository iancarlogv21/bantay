import { describe, expect, it } from "vitest";
import { check, isClean } from "../src";

describe("Philippine languages", () => {
  it.each([
    ["ceb", "puday"], ["ceb", "yawa ka"], ["ilo", "ukinnam"], ["ilo", "bagtit"], ["pam", "mulala"],
    ["hil", "yudiputa"], ["bik", "buray"], ["cbk", "kabron"],
    ["ceb", "bilat ina mo"], ["ceb", "danghag"], ["ilo", "ukin ina"], ["ilo", "murtit"], ["pam", "taksiapu"], ["pam", "murit"],
    ["bik", "dangag"], ["war", "lurong ka"], ["pag", "baoninam"], ["pag", "b4oninam!"], ["pag", "uten mo"], ["tsg", "dupang"],
    ["tsg", "miyatay kaw"],
  ])("%s: %s", (language, text) => expect(check(text).matches[0]?.language).toBe(language));
});

describe("languages written in Latin letters", () => {
  it.each([
    ["es", "hijo de puta"], ["es", "pendejo"], ["pt", "caralho"], ["pt", "filho da puta"], ["fr", "putain"], ["fr", "connard"],
    ["it", "vaffanculo"], ["it", "stronzo"], ["de", "arschloch"], ["de", "scheiße"], ["nl", "klootzak"], ["id", "bangsat"],
    ["id", "kontol"], ["hi", "madarchod"], ["hi", "chutiya"], ["tr", "siktir"], ["vi", "đụ má"], ["zh", "caonima"], ["ko", "ssibal"],
  ])("%s: %s", (language, text) => expect(check(text).matches[0]?.language).toBe(language));
});

describe("languages in their own scripts", () => {
  it.each([
    ["zh", "你真是个傻逼"], ["zh", "操你妈"], ["ja", "死ね"], ["ja", "このバカヤロウ"], ["ko", "씨발 진짜"], ["ko", "개새끼야"],
    ["th", "ไอ้เหี้ย"], ["ar", "يا شرموطة"], ["ru", "сука блять"],
  ])("%s: %s", (language, text) => expect(check(text).matches[0]?.language).toBe(language));

  it("sees through spaces and symbols between characters", () => {
    expect(isClean("傻 逼")).toBe(false);
    expect(isClean("傻.逼")).toBe(false);
  });

  it("gives the place in the original text", () => {
    const text = "你好, 傻 逼!";
    const [m] = check(text).matches;
    expect(m?.text).toBe("傻 逼");
    expect(text.slice(m!.start, m!.end)).toBe("傻 逼");
  });

  it("censors them", async () => {
    const { censor } = await import("../src");
    expect(censor("你是傻逼")).toBe("你是**");
  });
});

describe("leaves everyday text in other scripts alone", () => {
  it.each([
    "我妈的手机坏了", "今天天气很好", "シネマに行こう", "보지 마세요", "자지 마", "สัดส่วนของงาน", "ควายกินหญ้า",
    "Спасибо большое", "Как дела?", "مرحبا كيف حالك", "こんにちは、元気ですか",
  ])("%s", (text) => expect(check(text).matches).toEqual([]));
});

describe("everyday words that only look like bad ones once accents or letters are swapped", () => {
  it.each([
    "Рита пришла", "Работа и рота", "Кит в море", "نيكول وصلت", "Tôi yêu nước Pháp", "Bị cúm rồi", "Thốt lên",
    "Je suis en retard", "Merdeka!", "Saya minum susu", "Buang sampah", "keinginan saya", "C'est ma tête", "Ich aß Brot",
    "Hoe gaat het?", "Het is dik", "Pukul tonggak", "Boba tea please", "Pukpukin mo", "Phuket trip",
  ])("%s", (text) => expect(check(text).matches).toEqual([]));
});
