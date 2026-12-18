import { describe, expect, it } from "vitest";
import { findContacts, hasContact } from "../src";

describe("phone numbers", () => {
  it.each(["09171234567", "0917 123 4567", "0917-123-4567", "+639171234567", "+63 917 123 4567", "639171234567"])("%s", (text) =>
    expect(findContacts(`text me ${text} ok`)).toMatchObject([{ kind: "phone", text }])
  );

  it("leaves other numbers alone", () => {
    expect(hasContact("Room 304, 2026, ₱1,500, 12345")).toBe(false);
    expect(hasContact("order 091712345678901")).toBe(false);
    expect(hasContact("ref 1209171234567")).toBe(false);
  });
});

describe("emails", () => {
  it.each(["juan@gmail.com", "juan.dela.cruz@up.edu.ph", "juan (at) gmail (dot) com", "juan [at] yahoo [dot] com"])("%s", (text) =>
    expect(findContacts(`email ${text} po`)).toMatchObject([{ kind: "email", text }])
  );

  it("leaves a plain @ mention alone", () => {
    expect(hasContact("thanks @juan see you")).toBe(false);
  });
});
