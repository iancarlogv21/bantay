# bantay

Profanity filter made in the Philippines, for apps used anywhere. It knows Tagalog and six more Philippine languages, seventeen languages from around the world, and the ways people type around filters: `g4go`, `p.a.k@n.t.0.t`, `pu ta`, `ph0ta`, `cantot`, `gaaagooo`, `tanginamo`, letters swapped for look-alikes from other alphabets, invisible characters and emoji.

It is just as careful about what it leaves alone. "Gagawin", "bubong", "pukpok", "puto", "class", "keinginan", "merdeka" and "Phuket" are not flagged. Every word in the list has been run against word lists of English, Tagalog, Spanish, Portuguese, French, Italian, German, Dutch, Indonesian, Malay, Russian, Korean, Chinese, Thai, Arabic, Turkish and Vietnamese, and the tests hold it to that.

- No dependencies, small enough for the browser
- Tells you where each word is, what language it is in and what kind it is
- Works in the browser, Node, Bun, Deno and React Native
- Typed, ESM and CommonJS

## Where to use it

Anywhere people type text that other people will read:

- **Chat and comments**: group chats, livestream chat, comment sections, forums
- **Names**: usernames, display names, team or guild names, pet names in a game
- **Marketplaces**: product titles, listings, reviews and seller messages
- **School and work apps**: class boards, LMS discussions, feedback forms, HR surveys
- **Games**: in-game chat, lobby names, custom text on items
- **Bots**: Discord, Messenger or Telegram bots that warn or mute people
- **Before AI**: check what users send to a chatbot, and what it sends back
- **Moderation queues**: flag posts for a person to review instead of deleting them

Chat and marketplace apps can also stop people from moving the deal off the app by finding phone numbers and emails (see [Phone numbers and emails](#phone-numbers-and-emails)).

What you do with a match is up to you: block the message, mask the words, ask the user to edit it, or send it to a moderator.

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

| Philippines | | World | |
|---|---|---|---|
| `tl` | Tagalog / Filipino | `en` | English |
| `ceb` | Bisaya / Cebuano | `es` | Spanish |
| `ilo` | Ilocano | `pt` | Portuguese |
| `pam` | Kapampangan | `fr` | French |
| `hil` | Hiligaynon / Ilonggo | `it` | Italian |
| `bik` | Bikol | `de` | German |
| `cbk` | Chavacano | `nl` | Dutch |
| | | `id` | Indonesian / Malay |
| | | `hi` | Hindi (romanized) |
| | | `tr` | Turkish |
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

Missing a word, or flagging one that is fine? Open an issue or a pull request with the word, the language, and an example sentence. For a word that is fine, add the sentence to `test/clean.test.ts`. Native speakers of the regional languages are especially welcome: Waray, Pangasinan, Maranao, Tausug and others are not covered yet.

```sh
npm install
npm run check   # types, tests and build
```

## License

MIT
