// Turns one word as people type it into the plain letters the word list is written in.

// Numbers and symbols that stand in for letters ("g4go", "p0ta", "$hit")
const LOOKALIKE: Record<string, string> = {
  "0": "o", "1": "i", "!": "i", "|": "i", "3": "e", "4": "a", "@": "a", "5": "s", "$": "s",
  "7": "t", "8": "b", "9": "g", "+": "t", "€": "e", "£": "l",
};

/**
 * Lower case, no accents, look-alike characters swapped for letters, other symbols inside the
 * word dropped ("f.u.c.k") and long repeats cut to three ("putaaaaa" → "putaaa").
 * A "*" or "#" stands for one hidden letter ("p*ta", "f**k") and becomes WILDCARD.
 * What is left is only the letters a–z and WILDCARD.
 */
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
