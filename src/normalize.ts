const LOOKALIKE: Record<string, string> = {
  "0": "o", "1": "i", "!": "i", "|": "i", "3": "e", "4": "a", "@": "a", "5": "s", "$": "s",
  "6": "g", "7": "t", "8": "b", "9": "g", "+": "t", "€": "e", "£": "l", "(": "c", "¢": "c", "ß": "s", "đ": "d", "ð": "d", "ø": "o", "ł": "l", "ı": "i", "æ": "ae", "œ": "oe",
  "а": "a", "в": "b", "е": "e", "ё": "e", "и": "u", "к": "k", "м": "m", "н": "h", "о": "o", "п": "n", "р": "p",
  "с": "c", "т": "t", "у": "y", "х": "x", "ѕ": "s", "і": "i", "ј": "j", "ԁ": "d", "ԛ": "q", "ԝ": "w", "ӏ": "l",
  "α": "a", "β": "b", "γ": "y", "ε": "e", "η": "n", "ι": "i", "κ": "k", "μ": "u", "ν": "v", "ο": "o", "ρ": "p",
  "σ": "o", "τ": "t", "υ": "u", "χ": "x", "ω": "w",
};

export const WILDCARD = "_";

const OTHER_SCRIPT = /[\u0370-\u03ff\u0400-\u04ff]/;

export function normalizeWord(word: string): string {
  if (OTHER_SCRIPT.test(word) && !/[a-z0-9@$]/i.test(word)) return "";
  return word
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[̀-ͯ\p{Cf}]/gu, "")
    .replace(/./gsu, (c) => LOOKALIKE[c] ?? c)
    .replace(/[*#]|\p{Extended_Pictographic}/gu, WILDCARD)
    .replace(/(.)\1{3,}/g, "$1$1$1")
    .replace(/[^a-z_]/g, "");
}

export const isAccented = (word: string) => /[\u0300-\u036f]/.test(word.normalize("NFKD")) || /[đðøłı]/i.test(word);
