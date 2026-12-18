import { createFilter, type Options, type Result } from "./filter";

export { createFilter, type Match, type Options, type Result } from "./filter";
export { normalizeWord } from "./normalize";
export { words, type Category, type Entry, type Language } from "./words";

const shared = createFilter();
const pick = (options?: Options) => (options ? createFilter(options) : shared);

export function check(text: string, options?: Options): Result {
  return pick(options).check(text);
}

export function isClean(text: string, options?: Options): boolean {
  return pick(options).isClean(text);
}
