import { createFilter, type CensorOptions, type Options, type Result } from "./filter";

export { createFilter, type CensorOptions, type Match, type Options, type Result } from "./filter";
export { normalizeWord } from "./normalize";
export { scriptWords, words, type Category, type Entry, type KnownLanguage, type Language } from "./words";

const shared = createFilter();
const pick = (options?: Options) => (options ? createFilter(options) : shared);

export function check(text: string, options?: Options): Result {
  return pick(options).check(text);
}

export function isClean(text: string, options?: Options): boolean {
  return pick(options).isClean(text);
}

export function censor(text: string, options?: Options & CensorOptions): string {
  const { mask, keepFirst, ...filter } = options ?? {};
  return pick(Object.keys(filter).length ? filter : undefined).censor(text, { mask, keepFirst });
}

export { findContacts, hasContact, type Contact } from "./contact";
