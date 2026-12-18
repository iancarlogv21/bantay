export interface Contact {
  kind: "phone" | "email";
  text: string;
  start: number;
  end: number;
}

const PHONE = /(?<!\d)(?:\+?63|0)[\s-]*9(?:[\s.-]*\d){9}(?!\d)/g;
const EMAIL = /[a-z0-9._%+-]+\s*(?:@|\(at\)|\[at\])\s*[a-z0-9-]+(?:\s*(?:\.|\(dot\)|\[dot\])\s*[a-z0-9-]+)*\s*(?:\.|\(dot\)|\[dot\])\s*[a-z]{2,}/gi;

export function findContacts(text: string): Contact[] {
  const found: Contact[] = [];
  for (const [kind, re] of [["phone", PHONE], ["email", EMAIL]] as const) {
    for (const m of text.matchAll(re)) found.push({ kind, text: m[0], start: m.index, end: m.index + m[0].length });
  }
  return found.sort((a, b) => a.start - b.start);
}

export const hasContact = (text: string) => findContacts(text).length > 0;
