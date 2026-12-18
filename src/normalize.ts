const LOOKALIKE: Record<string, string> = {
  "0": "o", "1": "i", "!": "i", "|": "i", "3": "e", "4": "a", "@": "a", "5": "s", "$": "s",
  "7": "t", "8": "b", "9": "g", "+": "t", "€": "e", "£": "l",
};

export const WILDCARD = "_";

export function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[0-9!|@$+€£]/g, (c) => LOOKALIKE[c] ?? c)
    .replace(/[*#]/g, WILDCARD)
    .replace(/(.)\1{3,}/g, "$1$1$1")
    .replace(/[^a-z_]/g, "");
}
