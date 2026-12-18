// The word list. How an entry is written decides how it matches:
//   "putang"   a root: also catches its longer forms ("putangina", "putangena")
//   "=gago"    exact: only the word itself, or with a Tagalog ending stuck on ("gagoka", "gagomo").
//              Short and risky words are exact, so "gaga" never blocks "gagawin"
//   "*kantot"  anywhere: even glued inside another word ("whatthefuck", "kinantotan")
// Spaces are for phrases ("=hayop ka"); a phrase is matched across words.

export type Language = "en" | "tl" | "ceb" | "ilo" | "pam";
export type Category = "swear" | "insult" | "sexual" | "slur" | "threat";

export interface Entry {
  word: string;
  language: Language;
  category: Category;
}

const groups: [Language, Category, string[]][] = [
  // ---------- English ----------
  ["en", "swear", [
    "fuck", "fck", "fuk", "fvck", "motherfuck", "*fuck", "phuck", "=phuk", "=fuq", "=fcuk", "=fker", "=fkn", "=mf", "=mofo",
    "=shit", "=shits", "=shitty", "=shithead", "=shite", "=sht", "bullshit", "dipshit", "horseshit",
    "=wtf", "=stfu", "=gtfo", "=omfg", "=ffs", "=bollocks",
  ]],
  ["en", "insult", [
    "bitch", "*bitch", "biatch", "=btch", "=biotch", "=ass", "asshole", "*asshole", "=arse", "arsehole", "asswipe", "asshat", "=fatass",
    "dumbass", "jackass", "bastard", "=dick", "=dicks", "dickhead", "=dik", "=dck", "douche", "=prick", "=twat", "wanker", "cunt",
    "=idiot", "=idiots", "=moron", "=morons", "=imbecile", "retard", "=loser", "=incel",
    "=youre stupid", "=you are stupid", "=ur stupid", "=youre ugly", "=you are ugly", "=ur ugly",
  ]],
  ["en", "sexual", [
    "pussy", "=pusy", "=cock", "=cocks", "cocksuck", "slut", "whore", "*whore", "=hoe", "=hoes", "=thot", "=skank", "=hooker", "=hookers",
    "prostitut", "porn", "=pornhub", "=xxx", "=sex", "=sexy", "=nude", "=nudes", "=nudez", "horny", "=boob", "=boobs", "=tits",
    "=titties", "=penis", "=vagina", "=dildo", "=cum", "=cumming", "cumshot", "=anal", "jerkoff", "blowjob", "handjob", "milf", "hentai",
    "masturbat", "orgasm", "=clit", "=clitoris", "=vulva", "=ballsack", "=nutsack", "=scrotum", "=testicle", "=testicles", "=jizz",
    "=semen", "=sperm", "ejaculat", "=erection", "=boner", "threesome", "gangbang", "bukkake", "creampie", "deepthroat", "footjob",
    "rimjob", "=fap", "=fapping", "onlyfans", "xvideos", "=xnxx", "xhamster", "redtube", "youporn", "brazzers", "=nsfw", "=bdsm",
    "=bondage", "=fetish", "=kinky", "=stripper", "striptease", "=topless", "upskirt", "camgirl", "=sexting", "=suck my", "=send nudes",
    "=rape", "=raped", "rapist", "molest", "pedophil", "paedophil", "=pedo", "=pedos", "incest", "bestiality",
  ]],
  ["en", "slur", [
    "nigga", "nigger", "=nigg", "=niggs", "=negro", "faggot", "=fag", "=fags", "=chink", "=chinks", "=gook", "=spic", "=kike",
    "=tranny", "=dyke", "=coon", "=beaner", "wetback", "raghead",
  ]],
  ["en", "threat", [
    "=kys", "=kill yourself", "=kill urself", "=kill your self", "=go die", "=i will kill you", "=ill kill you", "=neck yourself",
    "=hang yourself",
  ]],

  // ---------- Tagalog / Filipino ----------
  ["tl", "swear", [
    "putang", "=puta", "=putah", "=pota", "=potah", "=puta ka", "=amputa", "=putragis", "*tangina", "=tanginamo", "=tanginamoka",
    "=tanginang", "=tang ina", "=taena", "=tangena", "=tngina", "=tngnamo", "=tangna", "=tangnang", "=tngna", "=tngnmo", "=ptngina",
    "ptangina", "=ptang ina", "=ptng ina", "potangina", "=inamo", "*kingina", "=kinginamo", "*kinangina", "*pukingina",
    "*pukinangina", "=puking ina", "bwakanang", "buwakanang", "=pakyu", "=fakyu", "=pakyo", "=pkyu", "=pakshet", "=pakingshet",
    "=pakshit", "=paksyet", "=syet", "punyeta", "=nyeta", "=nyetang", "=punyemas", "=leche ka", "=lecheng", "=lintik ka",
    "=lintik na", "=lintek", "=bwisit ka", "=buwisit ka", "=pesteng", "=peste ka", "hinayupak", "=tae", "=walanghiya",
    "=walang hiya ka",
  ]],
  ["tl", "insult", [
    "=gago", "=gaga", "=gagu", "=gagong", "=ggo", "=ogag", "kagaguhan", "=ginagago", "=gaguhan", "=ulol", "=olol", "=ulul",
    "=bobo", "=boba", "=bobong", "=bbo", "=bobita", "=bobito", "=boplaks", "=bopols", "=bopol", "kabobohan", "=tanga", "=tangang",
    "=tnga", "katangahan", "=tatanga tanga", "=engot", "kupal", "tarantado", "tarantada", "katarantaduhan", "bugok", "=bogok",
    "gunggong", "=ungas", "siraulo", "=sira ulo", "=sira ang ulo", "=abnoy", "=shunga", "=hangal", "=inutil", "=hudas",
    "=demonyo ka", "=hayop ka", "=hayup ka", "=bonak", "=tongak", "=tukmol", "=ulaga", "=kumag", "=mangmang", "=ungog", "=timang",
    "=baliw ka", "=sinto sinto", "=sintu sinto", "=hampas lupa", "=patay gutom", "=pangit mo", "=panget mo",
    "=ang pangit ng mukha mo", "=ang panget ng mukha mo", "=baboy ka", "=unggoy ka", "=bastos ka", "=kadiri ka", "=epal ka",
    "=wala kang kwenta", "=wala kang silbi", "=wala kang utak", "=walang utak", "=stupid ka", "=ugly ka",
  ]],
  ["tl", "sexual", [
    "pokpok", "*pokpok", "=burikat", "malandi", "haliparot", "=landi mo", "=kaladkarin", "kantot", "kantut", "*kantot", "*kantut",
    "=kantutan", "kinantot", "kinantut", "kinakantot", "nakikipagkantutan", "=hindot", "*hindot", "=iyot", "=iyutan", "=jakol",
    "=jakulan", "=jakolin", "=jakulin", "nagjajakol", "nagjakol", "=salsal", "=nagsasalsal", "=magsalsal", "=chupa", "=tsupa",
    "=chupain", "=tsupain", "=chumupa", "=tsumupa", "=brotsa", "=brotsahin", "=jugjug", "=jugjugan", "=torjak", "=chukchakan",
    "=laspag", "=nilaspag", "manyak", "=minanyak", "=libog", "malibog", "*libog", "kalibugan", "=libugan", "=malibugan", "=tite",
    "=titi", "=titing", "=etits", "=burat", "=tarugo", "=etneb", "=uten", "=bayag", "=betlog", "=puke", "=puki", "=pekpek", "=kiki",
    "=kepyas", "=kipay", "=bilat", "=tinggil", "=suso", "=utong", "=tamod", "=bulbul", "=bolbol", "=pwet", "=puwet", "=hubadera",
    "=maghubad ka", "=hubad ka", "=gahasa", "ginahasa", "gahasain",
  ]],
  ["tl", "threat", [
    "=mamatay ka", "=mamatay ka na", "=mamatay ka na sana", "=magpakamatay ka", "=magpakamatay ka na", "=patayin kita",
    "=papatayin kita", "=sasaksakin kita",
  ]],

  // ---------- Bisaya / Cebuano ----------
  ["ceb", "swear", [
    "=yawa", "=yawaa", "=yawaon", "=pisting yawa", "=pisti", "=piste", "=giatay", "=giatay ka", "=atay ka", "=animal ka", "=animala",
    "=bilatsina", "=bilat sa",
  ]],
  ["ceb", "insult", ["=buang", "=boang", "=amaw", "=bugo ka", "=bogo ka", "=bayot"]],
  ["ceb", "sexual", ["=bilatan", "=oten", "=otin", "=lubot", "=iyuta", "=iyoton", "=iyuton", "=kaiyot", "=pisot"]],

  // ---------- Ilocano ----------
  ["ilo", "swear", ["=ukinam", "=ukinnam", "=ukininam", "=ukinana", "=okinam", "=okinnam", "=okininam", "=okinana"]],

  // ---------- Kapampangan ----------
  ["pam", "insult", ["=murit ka", "=mulala ka"]],
];

export const words: Entry[] = groups.flatMap(([language, category, list]) =>
  list.map((word) => ({ word, language, category }))
);
