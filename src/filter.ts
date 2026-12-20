import { WILDCARD, isAccented, normalizeWord } from "./normalize";
import { isPhilippine, safe, scriptWords, words as defaultWords, type Category, type Entry, type Language } from "./words";

export interface Options {
  languages?: Language[];
  categories?: Category[];
  allow?: string[];
  add?: (string | Entry)[];
}

export interface Match {
  word: string;
  language: Language;
  category: Category;
  text: string;
  start: number;
  end: number;
}

export interface CensorOptions {
  mask?: string;
  keepFirst?: boolean;
}

export interface Result {
  clean: boolean;
  matches: Match[];
}

const ENDINGS = "(?:ka|mo|kayo|nyo|niyo|ng)?";
const escape = (c: string) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const SAME: Record<string, string[]> = { f: ["f", "ph"] };
const SAME_PH: Record<string, string[]> = {
  o: ["o", "u"], u: ["u", "o"], e: ["e", "i"], i: ["i", "e"], k: ["k", "c", "q"], c: ["c", "k"], p: ["p", "ph"], f: ["f", "ph", "p"],
};

function letters(word: string, language: Language, strict: boolean) {
  const same = strict ? {} : isPhilippine(language) ? SAME_PH : SAME;
  return [...word]
    .map((c) => (c === " " ? " " : `(?:${[...(same[c] ?? [c]).map(escape), WILDCARD].join("|")})+`))
    .join("");
}

interface Rule extends Entry {
  pattern: RegExp;
  phrase: boolean;
  short: boolean;
}

function toRule(entry: Entry): Rule {
  const anywhere = entry.word.startsWith("*");
  const exact = entry.word.startsWith("=");
  const strict = entry.word.endsWith("!");
  const plain = entry.word.slice(anywhere || exact ? 1 : 0, strict ? -1 : undefined);
  const body = letters(plain, entry.language, strict);
  const endings = isPhilippine(entry.language) ? ENDINGS : "";
  const pattern = anywhere ? new RegExp(body) : exact ? new RegExp(`^${body}${endings}$`) : new RegExp(`^${body}`);
  const short = exact && plain.length <= 4 && !isPhilippine(entry.language) && entry.language !== "vi";
  return { ...entry, pattern, phrase: plain.includes(" "), short };
}

interface Token {
  norm: string;
  start: number;
  end: number;
  accented?: boolean;
  number?: boolean;
}

const EDGES = /^[.,!?;:"'`()[\]{}<>~\-_…]+|[.,!?;:"'`()[\]{}<>~\-_…]+$/g;

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const m of text.matchAll(/\S+/g)) {
    const raw = m[0];
    const lead = raw.length - raw.replace(/^[.,!?;:"'`()[\]{}<>~\-_…]+/, "").length;
    const core = raw.replace(EDGES, "");
    const norm = normalizeWord(core);
    if (!norm) continue;
    const start = m.index + lead;
    tokens.push({ norm, start, end: start + core.length, accented: isAccented(core), number: !/[\p{L}\p{M}@$*#\p{Extended_Pictographic}]/u.test(core) });
  }
  return tokens;
}

function joinSpacedLetters(tokens: Token[]): Token[] {
  const out: Token[] = [];
  let run: Token[] = [];
  const flush = () => {
    if (run.length >= 3 && !run.every((t) => t.number)) out.push({ norm: run.map((t) => t.norm).join(""), start: run[0]!.start, end: run[run.length - 1]!.end });
    run = [];
  };
  for (const t of tokens) {
    if (t.norm.length === 1) run.push(t);
    else flush();
  }
  flush();
  return out;
}

function joinShortWords(tokens: Token[]): Token[] {
  const out: Token[] = [];
  for (let i = 0; i < tokens.length; i++) {
    for (let n = 2; n <= 4 && i + n <= tokens.length; n++) {
      const run = tokens.slice(i, i + n);
      if (run.some((t) => t.norm.length > 3) || run.every((t) => t.norm.length === 1)) break;
      if (run.every((t) => t.number)) continue;
      out.push({ norm: run.map((t) => t.norm).join(""), start: run[0]!.start, end: run[n - 1]!.end });
    }
  }
  return out;
}

const SPACELESS: Language[] = ["zh", "ja", "th"];
const IGNORED = /[\s\p{P}\p{S}\p{Cf}]/u;

function compact(text: string) {
  let chars = "";
  const at: number[] = [];
  let i = 0;
  for (const c of text) {
    const n = c.normalize("NFKC").toLowerCase();
    if (!IGNORED.test(c)) {
      chars += n;
      for (let k = 0; k < n.length; k++) at.push(i);
    }
    i += c.length;
  }
  return { chars, at };
}

function readable(norm: string) {
  const hidden = norm.split(WILDCARD).length - 1;
  return hidden === 0 || (norm.length - hidden >= 2 && hidden <= norm.length - hidden);
}

const MAX_PHRASE = 5;

export function createFilter(options: Options = {}) {
  const extra = (options.add ?? []).map((a): Entry => (typeof a === "string" ? { word: a, language: "tl", category: "insult" } : a));
  const rules = [...defaultWords, ...extra]
    .filter((e) => !options.languages || options.languages.includes(e.language))
    .filter((e) => !options.categories || options.categories.includes(e.category))
    .map(toRule);
  const script = scriptWords
    .filter((e) => !options.languages || options.languages.includes(e.language))
    .filter((e) => !options.categories || options.categories.includes(e.category));
  const single = rules.filter((r) => !r.phrase);
  const anySingle = new RegExp(single.map((r) => `(?:${r.pattern.source})`).join("|") || "(?!)");
  const phrases = rules.filter((r) => r.phrase);
  const anyPhrase = new RegExp(phrases.map((r) => `(?:${r.pattern.source})`).join("|") || "(?!)");
  const allowed = new Set([...safe, ...(options.allow ?? [])].map(normalizeWord));

  function check(text: string): Result {
    const tokens = tokenize(text);
    const found: Match[] = [];
    const add = (rule: Rule, start: number, end: number) =>
      found.push({ word: rule.word, language: rule.language, category: rule.category, text: text.slice(start, end), start, end });

    for (const t of [...tokens, ...joinSpacedLetters(tokens), ...joinShortWords(tokens)]) {
      if (t.number || allowed.has(t.norm) || !readable(t.norm) || !anySingle.test(t.norm)) continue;
      const rule = single.find((r) => !(t.accented && r.short) && r.pattern.test(t.norm));
      if (rule) add(rule, t.start, t.end);
    }
    for (let i = 0; i < tokens.length; i++) {
      for (let n = 2; n <= MAX_PHRASE && i + n <= tokens.length; n++) {
        const run = tokens.slice(i, i + n);
        const joined = run.map((t) => t.norm).join(" ");
        if (allowed.has(joined) || !anyPhrase.test(joined)) continue;
        const rule = phrases.find((r) => r.pattern.test(joined));
        if (rule) add(rule, run[0]!.start, run[n - 1]!.end);
      }
    }
    if (script.length && /[^\u0000-\u024f]/.test(text)) {
      const { chars, at } = compact(text);
      for (const e of script) {
        const word = e.word.normalize("NFKC").toLowerCase().replace(/\s/g, "");
        for (let from = chars.indexOf(word); from !== -1; from = chars.indexOf(word, from + 1)) {
          const startsWord = from === 0 || IGNORED.test(text[at[from]! - 1] ?? " ");
          if (!SPACELESS.includes(e.language) && !startsWord) continue;
          const start = at[from]!;
          const last = at[from + word.length - 1]!;
          const end = last + (text.codePointAt(last)! > 0xffff ? 2 : 1);
          found.push({ word: e.word, language: e.language, category: e.category, text: text.slice(start, end), start, end });
        }
      }
    }
    const matches = dropInside(found);
    return { clean: matches.length === 0, matches };
  }

  function censor(text: string, { mask = "*", keepFirst = false }: CensorOptions = {}): string {
    let out = "";
    let at = 0;
    for (const m of check(text).matches) {
      const hidden = m.text.replace(/\S/g, (c, i: number) => (keepFirst && i === 0 ? c : mask));
      out += text.slice(at, m.start) + hidden;
      at = m.end;
    }
    return out + text.slice(at);
  }

  return {
    check,
    censor,
    isClean: (text: string) => check(text).clean,
  };
}

function dropInside(matches: Match[]): Match[] {
  const sorted = [...matches].sort((a, b) => a.start - b.start || b.end - a.end);
  const out: Match[] = [];
  for (const m of sorted) {
    const last = out[out.length - 1];
    if (last && m.start >= last.start && m.end <= last.end) continue;
    out.push(m);
  }
  return out;
}
