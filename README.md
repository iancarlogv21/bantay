# bantay

Profanity filter for apps used by Filipinos. It knows Tagalog, Bisaya, Ilocano, Kapampangan and English, and the ways people type around filters: `g4go`, `p*ta`, `p u t a`, `gaaagooo`, `gagoka`, `tanginamo`.

It is just as careful about what it leaves alone. "Gagawin", "titingnan", "puto", "bobotante", "class" and "computation" are not flagged, and the tests hold it to that.

- No dependencies, 6 kB
- Tells you where each word is, what language it is in and what kind it is
- Works in the browser, Node, Bun, Deno and React Native
- Typed, ESM and CommonJS

## Install

```sh
npm install bantay
```

## Use

```ts
import { isClean, check, censor } from "bantay";

isClean("Gagawin ko bukas");      // true
isClean("g4go ka talaga");        // false

censor("Ang galing mo, gago!");   // "Ang galing mo, ****!"
censor("putangina", { keepFirst: true }); // "p********"

check("bobo mo, tangina").matches;
// [
//   { word: "=bobo", language: "tl", category: "insult", text: "bobo", start: 0, end: 4 },
//   { word: "*tangina", language: "tl", category: "swear", text: "tangina", start: 9, end: 16 }
// ]
```

`start` and `end` point into the text you passed, so you can underline or highlight the words yourself.

## Options

Every function takes the same options. If you check a lot of text, make the filter once:

```ts
import { createFilter } from "bantay";

const filter = createFilter({
  languages: ["tl", "ceb", "en"],          // default: all
  categories: ["swear", "insult", "slur"], // default: all
  allow: ["suso"],                         // words your app needs, e.g. "suso" (snail)
  add: ["=bwiset", "kupal"],               // more words, written like the list
});

filter.isClean(text);
filter.check(text);
filter.censor(text, { mask: "•" });
```

| Languages | |
|---|---|
| `tl` | Tagalog / Filipino |
| `ceb` | Bisaya / Cebuano |
| `ilo` | Ilocano |
| `pam` | Kapampangan |
| `en` | English |

| Categories | |
|---|---|
| `swear` | cursing: tangina, puta, yawa, fuck |
| `insult` | name-calling: gago, bobo, tanga, buang |
| `sexual` | sexual words and body parts |
| `slur` | slurs against a group of people |
| `threat` | threats and telling someone to die |

## How words are written

The list is in [`src/words.ts`](src/words.ts). An entry is matched one of three ways:

| Entry | Matches | Example |
|---|---|---|
| `putang` | the word and longer forms of it | putangina, putangena |
| `=gago` | only the whole word, also with -ka, -mo, -kayo, -nyo, -ng | gago, gagoka, gagong |
| `*kantot` | anywhere, even inside another word | kinantotan |

Short words that are part of everyday ones are always `=`, so `=gaga` never catches "gagawin". Phrases are written with spaces (`=hayop ka`) and matched across words.

Before matching, each word is lowercased, accents are dropped, numbers and symbols that stand for letters are read as letters (`4` → a, `0` → o, `@` → a, `$` → s), `*` and `#` count as one hidden letter, and long repeats are cut short.

## Phone numbers and emails

Chat apps often need to stop people from sharing contact details:

```ts
import { findContacts, hasContact } from "bantay";

hasContact("text me 0917 123 4567");  // true
findContacts("juan (at) gmail (dot) com");
// [{ kind: "email", text: "juan (at) gmail (dot) com", start: 0, end: 25 }]
```

It finds PH mobile numbers in any common format (`0917…`, `+63 917…`, with spaces or dashes) and emails, including ones spelled out with (at) and (dot).

## Limits

A word list can't read intent. "Gago" between friends and "gago" in an argument look the same, and new spellings keep coming. Use this as a first check, let people report what it misses, and add words with `add`.

## Contributing

Missing a word, or flagging one that is fine? Open an issue or a pull request with the word, the language, and an example sentence. For a word that is fine, add the sentence to `test/clean.test.ts`.

```sh
npm install
npm run check   # types, tests and build
```

## License

MIT
