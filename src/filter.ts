import { WILDCARD, normalizeWord } from "./normalize";
import { words as defaultWords, type Category, type Entry, type Language } from "./words";

export interface Options {
  /** Only these languages (default: all). */
  languages?: Language[];
  /** Only these kinds of words (default: all). */
  categories?: Category[];
  /** Words never to flag, written plainly ("suso" if your app talks about snails). */
  allow?: string[];
  /** More words, written like the built-in list ("=bwiset", "kupal"). */
  add?: (string | Entry)[];
}

export interface Match {
  /** The entry that matched, as written in the list ("=gago", "putang"). */
  word: string;
  language: Language;
  category: Category;
  /** The text as typed ("G4G0KA"). */
  text: string;
  /** Where it is in the original text: text.slice(start, end). */
  start: number;
  end: number;
}

export interface Result {
  clean: boolean;
  matches: Match[];
}

// Tagalog endings people glue to a word: "gagoka", "bobomo", "tangang"
const ENDINGS = "(?:ka|mo|kayo|nyo|niyo|ng)?";
const escape = (c: string) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Each letter may repeat ("gaggo") or be hidden behind a "*" ("g*go")
const letters = (w: string) => [...w].map((c) => (c === " " ? " " : `(?:${escape(c)}|${WILDCARD})+`)).join("");

interface Rule extends Entry {
  pattern: RegExp;
  phrase: boolean;
}

function toRule(entry: Entry): Rule {
  const anywhere = entry.word.startsWith("*");
  const exact = entry.word.startsWith("=");
  const plain = anywhere || exact ? entry.word.slice(1) : entry.word;
  const body = letters(plain);
  const pattern = anywhere ? new RegExp(body) : exact ? new RegExp(`^${body}${ENDINGS}$`) : new RegExp(`^${body}`);
  return { ...entry, pattern, phrase: plain.includes(" ") };
}

interface Token {
  norm: string;
  start: number;
  end: number;
}

// Punctuation around a word is not part of it ("gago!", "(puta)"); "$" and "@" can be letters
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
    tokens.push({ norm, start, end: start + core.length });
  }
  return tokens;
}

/** Single letters typed apart ("p u t a") become one word again. */
function joinSpacedLetters(tokens: Token[]): Token[] {
  const out: Token[] = [];
  let run: Token[] = [];
  const flush = () => {
    if (run.length >= 3) out.push({ norm: run.map((t) => t.norm).join(""), start: run[0]!.start, end: run[run.length - 1]!.end });
    run = [];
  };
  for (const t of tokens) {
    if (t.norm.length === 1) run.push(t);
    else flush();
  }
  flush();
  return out;
}

/** A word mostly made of "*" is not judged: "***" could be anything. */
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
  const single = rules.filter((r) => !r.phrase);
  const phrases = rules.filter((r) => r.phrase);
  const allowed = new Set((options.allow ?? []).map(normalizeWord));

  function check(text: string): Result {
    const tokens = tokenize(text);
    const found: Match[] = [];
    const add = (rule: Rule, start: number, end: number) =>
      found.push({ word: rule.word, language: rule.language, category: rule.category, text: text.slice(start, end), start, end });

    for (const t of [...tokens, ...joinSpacedLetters(tokens)]) {
      if (allowed.has(t.norm) || !readable(t.norm)) continue;
      const rule = single.find((r) => r.pattern.test(t.norm));
      if (rule) add(rule, t.start, t.end);
    }
    for (let i = 0; i < tokens.length; i++) {
      for (let n = 2; n <= MAX_PHRASE && i + n <= tokens.length; n++) {
        const run = tokens.slice(i, i + n);
        const joined = run.map((t) => t.norm).join(" ");
        if (allowed.has(joined)) continue;
        const rule = phrases.find((r) => r.pattern.test(joined));
        if (rule) add(rule, run[0]!.start, run[n - 1]!.end);
      }
    }
    const matches = dropInside(found);
    return { clean: matches.length === 0, matches };
  }

  return {
    check,
    isClean: (text: string) => check(text).clean,
  };
}

/** One match per place: a longer match wins over the ones inside it. */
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
