# bantay

[![npm](https://img.shields.io/npm/v/bantay)](https://www.npmjs.com/package/bantay) [![size](https://img.shields.io/bundlephobia/minzip/bantay)](https://bundlephobia.com/package/bantay) [![license](https://img.shields.io/npm/l/bantay)](LICENSE)

**[Try it in your browser →](https://iancarlogv21.github.io/bantay/)**

A profanity filter for apps with Filipino users, and for apps used anywhere. bantay checks text that people type, such as chat messages, comments, usernames and reviews, and finds offensive words in Tagalog, Cebuano and eight more Philippine languages, plus 17 languages from around the world. You can add words in any other language too.

People rarely type bad words plainly. bantay reads past the usual tricks: numbers and symbols in place of letters, dots and spaces between letters, stretched letters, spelling swaps common in Filipino typing, look-alike letters from other alphabets, and hidden characters. It is just as careful about what it leaves alone, so everyday words that contain a bad word inside them are not flagged.

- No dependencies, about 14 kB
- Reports each word found, where it is, its language and its category
- Also finds phone numbers and email addresses
- Runs in the browser, Node.js, Bun, Deno and React Native
- Written in TypeScript, ships ESM and CommonJS

## Install

```sh
npm install bantay
```

Or with another package manager:

```sh
yarn add bantay
pnpm add bantay
bun add bantay
deno add npm:bantay
```

Import it in your code:

```ts
import { isClean, censor, check } from "bantay";   // ESM / TypeScript
const { isClean, censor, check } = require("bantay"); // CommonJS
```

Without a build step, load it in the browser from a CDN:

```html
<script type="module">
  import { isClean } from "https://cdn.jsdelivr.net/npm/bantay/+esm";
  console.log(isClean("Magandang umaga!")); // true
</script>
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

## Where to use it

bantay is a library, not a service. You add it to your own website, app or bot, and it checks text that users write before other people see it.

| Kind of app | What it checks | Example |
|---|---|---|
| Online store or marketplace | product reviews and listings | "Gago seller, scam!" is held for review before it goes live |
| Chat or messaging app | messages | "putangina mo" is shown as "\*\*\*\*\*\*\*\*\* mo" |
| Community, forum or social app | posts and comments | an abusive comment is flagged for a moderator |
| Online game | usernames and in-game chat | the username "B0b0Ka" is rejected at sign-up |
| School platform or LMS | discussion boards | insults on a class board are blocked before they are posted |
| Delivery, ride or booking app | chat between customers and riders or hosts | abusive messages are blocked, and so are phone numbers like 0917 123 4567, keeping the conversation in the app |
| Chat bot | messages in a server or group | the bot warns or mutes members who curse |
| AI assistant | prompts from users | abusive input is answered with a fixed reply and never sent to the model, which also saves API cost |

What happens after a match is your decision: reject the text, mask the words, ask the user to edit it, or send it to a moderator.

```ts
// a form or API route
if (!isClean(body.username)) {
  return Response.json({ error: "Pick another name." }, { status: 400 });
}

// a chat message: mask instead of blocking
const shown = censor(message);

// a review: save it but hold it for a moderator
const { matches } = check(review);
const status = matches.some(m => m.category === "slur" || m.category === "threat")
  ? "hidden"
  : matches.length ? "review" : "live";
```

Run it on the server for anything that matters. A check in the browser is fine for quick feedback while typing, but people can skip it.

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

| Philippines | | World | |
|---|---|---|---|
| `tl` | Tagalog / Filipino | `en` | English |
| `ceb` | Bisaya / Cebuano | `es` | Spanish |
| `ilo` | Ilocano | `pt` | Portuguese |
| `pam` | Kapampangan | `fr` | French |
| `hil` | Hiligaynon / Ilonggo | `it` | Italian |
| `bik` | Bikol | `de` | German |
| `cbk` | Chavacano | `nl` | Dutch |
| `pag` | Pangasinan | `id` | Indonesian / Malay |
| `war` | Waray | `hi` | Hindi (romanized) |
| `tsg` | Tausug | `tr` | Turkish |
| | | `vi` | Vietnamese |
| | | `zh` | Chinese, characters and pinyin |
| | | `ja` | Japanese |
| | | `ko` | Korean, Hangul and romanized |
| | | `th` | Thai |
| | | `ar` | Arabic |
| | | `ru` | Russian |

| Categories | |
|---|---|
| `swear` | cursing: tangina, puta, yawa, fuck |
| `insult` | name-calling: gago, bobo, tanga, buang |
| `sexual` | sexual words and body parts |
| `slur` | slurs against a group of people |
| `threat` | threats and telling someone to die |

### Languages that are not on the list

More than 170 languages are spoken in the Philippines, and most have no published list of offensive words, so bantay does not guess. Two things help with the rest:

- Every message is checked against all the lists at once. Neighboring languages share many words, so `yawa` or `puta` is caught in a Masbatenyo or Kinaray-a message too.
- You can add words in any language. Use its [ISO 639-3 code](https://iso639-3.sil.org/code_tables/639/data), and the same clean-up applies: number swaps, stretched letters, and the -ka and -mo endings.

```ts
const filter = createFilter({
  add: [{ word: "=yourword", language: "mrw", category: "insult" }], // Maranao
});

filter.check("y0urword").matches[0].language; // "mrw"
```

Tagalog, Cebuano and English have the longest lists. The other Philippine languages are shorter, and Waray only has a first entry.

## How words are written

The list is in [`src/words.ts`](src/words.ts). An entry is matched one of three ways:

| Entry | Matches | Example |
|---|---|---|
| `putang` | the word and longer forms of it | putangina, putangena |
| `=gago` | only the whole word, also with -ka, -mo, -kayo, -nyo, -ng | gago, gagoka, gagong |
| `*kantot` | anywhere, even inside another word | kinantotan |

Short words that are part of everyday ones are always `=`, so `=gaga` never catches "gagawin". Phrases are written with spaces (`=hayop ka`) and matched across words. The -ka, -mo endings only apply to Philippine languages.

Before matching, each word is cleaned up:

- lowercased, accents dropped, and full-width or styled letters (`ＧＡＧＯ`, `𝐠𝐚𝐠𝐨`) read as plain ones
- numbers and symbols that stand for letters are read as letters: `4` a, `0` o, `1` i, `3` e, `6` g, `@` a, `$` s
- Cyrillic and Greek look-alikes mixed into a Latin word are read as Latin (`gаgo` with a Cyrillic а)
- invisible characters are dropped; `*`, `#` and emoji count as one hidden letter
- dots and dashes inside a word are dropped (`p.u.t.a`), and long repeats are cut short
- letters typed apart are joined (`p u t a`), and so are short pieces of a word (`pu ta`, `ga go ka`)

Philippine words also match common spelling swaps: o and u (`pota`, `puta`), e and i, k and c (`cantot`), and ph for p or f (`phuta`). A word ending in `!` in the list is kept strict, for words where a swap would hit a clean one (`=pekpek!` must not catch "pikpik").

Words in Chinese, Japanese and Thai are found anywhere in the text, even with spaces or symbols between the characters (`傻 逼`). Korean, Arabic and Russian words are found at the start of a word.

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

Some words are bad in one language and clean in another. These are flagged by default; allow them if your users need them:

- `tanga` is a thong in Portuguese
- `gaga` also catches Lady Gaga
- `suso` is a snail in Tagalog
- `puke` is to vomit in English

A word list can't read intent. "Gago" between friends and "gago" in an argument look the same, and new spellings keep coming. Use this as a first check, let people report what it misses, and add words with `add`.

## Contributing

Missing a word, or flagging one that is fine? Open an issue or a pull request with the word, the language, and an example sentence. For a word that is fine, add the sentence to `test/clean.test.ts`. Native speakers of the regional languages are especially welcome: Waray, Bikol and Tausug need more words, and Maranao, Maguindanao and others are not covered yet.

```sh
npm install
npm run check   # types, tests and build
```

## License

MIT
