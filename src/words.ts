// "word" matches as a prefix, "=word" only whole (plus -ka/-mo/-ng), "*word" anywhere.
// A trailing "!" keeps the spelling strict: no o/u, e/i or k/c swaps.

export type KnownLanguage =
  | "tl" | "ceb" | "ilo" | "pam" | "hil" | "bik" | "cbk" | "war" | "pag" | "tsg"
  | "en" | "es" | "pt" | "fr" | "it" | "de" | "nl" | "id" | "hi" | "tr" | "vi" | "zh" | "ja" | "ko" | "th" | "ar" | "ru";

// Any other code works too, for words added with the `add` option.
export type Language = KnownLanguage | (string & {});

const WORLD: Language[] = ["en", "es", "pt", "fr", "it", "de", "nl", "id", "hi", "tr", "vi", "zh", "ja", "ko", "th", "ar", "ru"];

// Codes outside the list get the Philippine spelling rules.
export const isPhilippine = (language: Language) => !WORLD.includes(language);
export type Category = "swear" | "insult" | "sexual" | "slur" | "threat";

export interface Entry {
  word: string;
  language: Language;
  category: Category;
}

const groups: [Language, Category, string[]][] = [
  ["en", "swear", [
    "fuck", "fck", "=fuk", "=fuks", "fvck", "motherfuck", "*fuck", "phuck", "=phuk", "=fuq", "=fcuk", "=fker", "=fkn", "=motherfucka",
    "=shit", "=shits", "=shitty", "=shithead", "=shite", "=sht", "bullshit", "dipshit", "horseshit",
    "=wtf", "=stfu", "=gtfo", "=omfg", "=ffs", "=bollocks",
  ]],
  ["en", "insult", [
    "bitch", "*bitch", "biatch", "=btch", "=biotch", "=ass", "asshole", "*asshole", "=arse", "arsehole", "asswipe", "asshat", "=fatass",
    "dumbass", "jackass", "bastard", "=dick", "=dicks", "dickhead", "=dck", "douchebag", "=prick", "=twat", "wanker", "cunt",
    "=idiot", "=idiots", "=moron", "=morons", "=imbecile", "=retarded", "=loser", "=incel",
    "=youre stupid", "=you are stupid", "=ur stupid", "=youre ugly", "=you are ugly", "=ur ugly",
  ]],
  ["en", "sexual", [
    "pussy", "=pusy", "=cock", "=cocks", "cocksuck", "slut", "whore", "*whore", "=thot", "=skank", "=hooker", "=hookers",
    "prostitut", "porn", "=pornhub", "=xxx", "=sex", "=sexy", "=nude", "=nudes", "=nudez", "horny", "=boob", "=boobs", "=tits",
    "=titties", "=penis", "=vagina", "=dildo", "=cum", "=cumming", "cumshot", "=anal", "jerkoff", "blowjob", "handjob", "=milf", "=milfs", "hentai",
    "masturbat", "orgasm", "=clit", "=clitoris", "=vulva", "=ballsack", "=nutsack", "=scrotum", "=testicle", "=testicles", "=jizz",
    "=sperm", "ejaculat", "=erection", "=boner", "threesome", "gangbang", "bukkake", "creampie", "deepthroat", "footjob",
    "rimjob", "=fap", "=fapping", "onlyfans", "xvideos", "=xnxx", "xhamster", "redtube", "youporn", "brazzers", "=nsfw", "=bdsm",
    "=bondage", "=fetish", "=kinky", "=stripper", "striptease", "=topless", "upskirt", "camgirl", "=sexting", "=suck my", "=send nudes",
    "=rape", "=raped", "rapist", "=molest", "=molested", "=molester", "=molesting", "pedophil", "paedophil", "incest", "bestiality",
  ]],
  ["en", "slur", [
    "nigga", "nigger", "=nigg", "=niggs", "faggot", "=fag", "=fags", "=chink", "=chinks", "=gook", "=spic", "=kike",
    "=tranny", "=dyke", "=coon", "=beaner", "wetback", "raghead",
  ]],
  ["en", "threat", [
    "=kys", "=kill yourself", "=kill urself", "=kill your self", "=go die", "=i will kill you", "=ill kill you", "=neck yourself",
    "=hang yourself",
  ]],
  ["tl", "swear", [
    "putang", "=puta", "=putah", "=pota", "=potah", "=puta ka", "=amputa", "=putragis", "*tangina!", "=tanginamo", "=tanginamoka",
    "=tanginang", "=tang ina", "=taena", "=tangena", "=tngina", "=tngnamo", "=tangna", "=tangnang", "=tngna", "=tngnmo", "=ptngina",
    "ptangina", "=ptang ina", "=ptng ina", "potangina", "=inamo", "*kingina!", "=kinginamo", "*kinangina", "*pukingina",
    "*pukinangina", "=puking ina", "bwakanang", "buwakanang", "=pakyu", "=fakyu", "=pakyo", "=pkyu", "=pakshet", "=pakingshet",
    "=pakshit", "=paksyet", "=syet", "punyeta", "=nyeta", "=nyetang", "=punyemas", "=leche ka", "=lecheng", "=lintik ka",
    "=lintik na", "=lintek", "=bwisit ka", "=buwisit ka", "=pesteng", "=peste ka", "hinayupak", "=tae!", "=walanghiya",
    "=walang hiya ka",
  ]],
  ["tl", "insult", [
    "=gago", "=gaga", "=gagu", "=gagong", "=ggo", "=ogag", "kagaguhan", "=ginagago", "=gaguhan", "=ulol", "=olol", "=ulul",
    "=bobo", "=bobong", "=bbo", "=bobita", "=bobito", "=boplaks", "=bopols", "=bopol", "kabobohan", "=tanga", "=tangang",
    "=tnga", "katangahan", "=tatanga tanga", "=engot", "kupal", "tarantado", "tarantada", "katarantaduhan", "bugok", "=bogok",
    "=gunggong", "=ungas", "siraulo", "=sira ulo", "=sira ang ulo", "=abnoy", "=shunga", "=hangal", "=inutil", "=hudas",
    "=demonyo ka", "=hayop ka", "=hayup ka", "=bonak", "=tongak!", "=tukmol", "=ulaga", "=kumag", "=mangmang", "=ungog", "=timang!",
    "=baliw ka", "=sinto sinto", "=sintu sinto", "=hampas lupa", "=patay gutom", "=pangit mo", "=panget mo",
    "=ang pangit ng mukha mo", "=ang panget ng mukha mo", "=baboy ka", "=unggoy ka", "=bastos ka", "=kadiri ka", "=epal ka",
    "=wala kang kwenta", "=wala kang silbi", "=wala kang utak", "=walang utak", "=stupid ka", "=ugly ka",
  ]],
  ["tl", "sexual", [
    "pokpok!", "=burikat", "malandi", "haliparot", "=landi mo", "=kaladkarin", "kantot", "kantut", "*kantot", "*kantut",
    "=kantutan", "kinantot", "kinantut", "kinakantot", "nakikipagkantutan", "=hindot", "*hindot", "=iyot", "=iyutan", "=jakol",
    "=jakulan", "=jakolin", "=jakulin", "nagjajakol", "nagjakol", "=salsal", "=nagsasalsal", "=magsalsal", "=chupa", "=tsupa",
    "=chupain", "=tsupain", "=chumupa", "=tsumupa", "=brotsa", "=brotsahin", "=jugjug", "=jugjugan", "=torjak", "=chukchakan",
    "=laspag", "=nilaspag", "manyak", "=minanyak", "=libog", "malibog", "kalibugan", "=libugan", "=malibugan", "=tite!",
    "=titi!", "=titing", "=etits", "=burat", "=tarugo", "=etneb", "=uten", "=bayag", "=betlog", "=puke!", "=puki!", "=pekpek!", "=kiki!",
    "=kepyas", "=kipay", "=bilat", "=tinggil", "=suso!", "=utong", "=tamod", "=bulbul", "=bolbol", "=pwet", "=puwet", "=hubadera",
    "=maghubad ka", "=hubad ka", "=gahasa", "ginahasa", "gahasain",
  ]],
  ["tl", "threat", [
    "=mamatay ka", "=mamatay ka na", "=mamatay ka na sana", "=magpakamatay ka", "=magpakamatay ka na", "=patayin kita",
    "=papatayin kita", "=sasaksakin kita",
  ]],
  ["ceb", "swear", [
    "=yawa", "=yawaa", "=yawaon", "=pisting yawa", "=pisti!", "=giatay", "=giatay ka", "=atay ka", "=animal ka", "=animala",
    "=bilatsina", "=bilat sa",
  ]],
  ["ceb", "insult", ["=buang ka", "=boang!", "=amaw", "=bugo ka", "=bogo ka", "=bayot"]],
  ["ceb", "sexual", ["=bilatan", "=oten", "=otin", "=lubot", "=iyuta", "=iyoton", "=iyuton", "=kaiyot", "=pisot"]],
  ["ceb", "sexual", ["=puday", "=iyotan"]],
  ["ceb", "swear", [
    "=yawa ka", "=patayng yawa", "=letseng yawa", "=nagkayawa yawa", "=bilat ina mo", "=bilat sa imong ina", "=bilat sa iyang ina",
    "=bilatnanay", "=inatay", "=puta imo inahan", "=puta imong inahan",
  ]],
  ["ceb", "insult", [
    "=buang kaayo", "=boang kaayo", "=danghag", "=piskat", "=irumbuang", "=bahog tiktik", "=bahog utin", "=bahog bilat", "=bahog buto",
    "=baga kag nawng", "=bahu kag baba", "=bahu kag ilok", "=bahu kag lubot",
  ]],
  ["ceb", "sexual", ["=lulu nimo", "=lusu nimo", "=luslos nimo", "=mantsupaay", "=pamayot"]],
  ["ceb", "slur", ["=muklo", "=bisayawa"]],
  ["ceb", "threat", ["=lipakan ka unta"]],
  ["ilo", "swear", [
    "=ukinam", "=ukinnam", "=ukininam", "=ukinana", "=okinam", "=okinnam", "=okininam", "=okinana", "=ukinayo", "=ukinnayo",
  ]],
  ["ilo", "swear", ["=uki ni ina", "=uki ni inam", "=ukin ina", "=ukina!", "=ukinna!", "=iyot ni ina", "=ukis ti saba"]],
  ["ilo", "insult", ["=bagtit", "=nagbagtit", "=kabagtit", "=murtit", "=mauyong", "=ammangaw", "=tabbed ka"]],
  ["pam", "swear", ["=taksiapu", "=taksyapu", "=taksiyapu"]],
  ["pam", "insult", ["=murit!", "=muret!", "=murit ka", "=mulala ka", "=mulala"]],
  ["hil", "swear", ["=yudiputa", "=yodiputa", "=yudipota", "=yodipota", "=yudeputa"]],
  ["hil", "insult", ["=gaga ka", "=tonto!", "=tonta!"]],
  ["bik", "swear", ["=buray ni ina mo"]],
  ["bik", "insult", ["=dangag", "=patal"]],
  ["bik", "sexual", ["=buray", "=utin"]],
  ["war", "insult", ["=lurong!", "=lurong ka"]],
  ["pag", "swear", [
    "=baoninam", "=baoninam animal", "=baukitim", "=baom!", "=baom ya abuti", "=baom ya abuti buti", "=anac na lasi", "=anak na lasi",
  ]],
  ["pag", "insult", [
    "=agka ambaing", "=agca ambaing", "=angapoy baing mo", "=anggapoy baing mo", "=makapal so lupam", "=ayep ka", "=asagapet ka",
    "=magantil", "=atapis!",
  ]],
  ["pag", "sexual", ["=uten mo", "=uten mon alusi", "=paltak mo", "=paltakmo"]],
  ["pag", "threat", ["=naragas ka la", "=nakirmatan ka kumon"]],
  ["tsg", "insult", ["=dupang!", "=baisan kaw"]],
  ["tsg", "sexual", ["=jiyubul", "=nagkangug", "=nag iyut", "=naglalasi"]],
  ["tsg", "threat", ["=miyatay kaw", "=nasalak kaw", "=nabugtang kaw", "=nalaglag kaw"]],
  ["cbk", "swear", ["=ijo de puta", "carajo", "caraho"]],
  ["cbk", "insult", ["=kabron", "=pendeho"]],

  ["es", "swear", [
    "=hijo de puta", "=hijoputa", "=hijueputa", "=mierda", "=joder", "=jodete", "chingad", "=chinga", "=chingar",
    "=chingate", "=malparido", "=malparida", "=me cago en", "=cojones",
  ]],
  ["es", "insult", ["=pendejo", "=pendeja", "=cabron", "=cabrona", "=gilipollas", "=culero", "=culera", "=imbecil", "=estupido"]],
  ["es", "sexual", ["=verga", "=putas", "=chupamela", "=mamada", "=follar"]],
  ["es", "slur", ["=maricon", "=marica", "=sudaca"]],
  ["pt", "swear", ["=caralho", "=porra", "=foda", "=foder", "=fodase", "=foda se", "=merda", "=filho da puta", "=puta que pariu"]],
  ["pt", "insult", ["=arrombado", "=arrombada", "=otario", "=babaca", "=desgracado", "=desgracada", "=vagabunda"]],
  ["pt", "sexual", ["=buceta", "=boceta", "=piroca", "=punheta"]],
  ["pt", "slur", ["=viado", "=sapatao"]],
  ["fr", "swear", ["=merde", "=putain", "=nique ta mere", "=ntm", "=fils de pute"]],
  ["fr", "insult", ["=connard", "=connasse", "=salope", "=encule", "=enculer", "=abruti", "=pute"]],
  ["it", "swear", ["=cazzo", "=vaffanculo", "=fanculo", "=porca puttana", "=porco dio", "=minchia"]],
  ["it", "insult", ["=stronzo", "=stronza", "=coglione", "=puttana", "=troia", "=bastardo"]],
  ["de", "swear", ["=scheise", "=scheis", "=verdammt", "=fick dich", "=verpiss dich"]],
  ["de", "insult", ["=arschloch", "=wichser", "=hurensohn", "=schlampe", "=missgeburt", "=hure", "=fotze", "=spast"]],
  ["de", "sexual", ["=ficken", "=fick"]],
  ["nl", "swear", ["=godverdomme", "=godverdomse", "=klote", "=kut"]],
  ["nl", "insult", ["=klootzak", "=hoer", "=kutwijf", "=mongool"]],
  ["id", "swear", ["=bangsat", "=jancok", "=jancuk", "=jancik", "=keparat", "=bajingan"]],
  ["id", "insult", ["=goblok", "=tolol", "=bego", "=pukimak", "=puki mak", "=sundal", "=lonte"]],
  ["id", "sexual", ["=kontol", "=memek", "=ngentot", "=entot", "=ngewe", "=pepek"]],
  ["hi", "swear", ["=madarchod", "=maderchod", "=behenchod", "=bhenchod", "=benchod", "=bhosdike", "=bhosdika", "=bhosdi"]],
  ["hi", "insult", ["=chutiya", "=chutiye", "=chutia", "=gandu", "=harami", "=haramzada", "=kamina", "=kamine"]],
  ["hi", "sexual", ["=lawda", "=chutiya ka"]],
  ["tr", "swear", ["=amk", "=aminakoyim", "=amina koyim", "=siktir", "=sikerim", "=sikeyim", "=orospu cocugu"]],
  ["tr", "insult", ["=orospu", "=yarrak", "=pezevenk", "=gerizekali"]],
  ["vi", "swear", ["=du ma", "=dit me", "=du me", "=dit con me", "=vai lon", "=cho de"]],
  ["zh", "swear", ["=caonima", "=cao ni ma", "=tamade", "=ta ma de"]],
  ["zh", "insult", ["=shabi", "=sha bi"]],
  ["ko", "swear", ["=ssibal", "=sibal", "=shibal", "=ssibal nom"]],
  ["ko", "insult", ["=gaesaekki", "=gaesekki", "=byungsin", "=byeongsin", "=jiral"]],
  ["ja", "sexual", ["=chinko", "=manko"]],
];

// Words in other scripts are matched as written, without the Latin clean-up above.
const scriptGroups: [Language, Category, string[]][] = [
  ["zh", "swear", ["操你妈", "操你媽", "肏你妈", "他妈的", "他媽的", "日你妈", "草泥马"]],
  ["zh", "insult", ["傻逼", "傻屄", "傻b", "王八蛋", "混蛋", "贱人", "賤人", "婊子", "狗屎", "白痴", "脑残", "腦殘"]],
  ["zh", "sexual", ["鸡巴", "雞巴", "屄", "肏"]],
  ["zh", "threat", ["去死吧", "你去死"]],
  ["ja", "insult", ["くそったれ", "クソ野郎", "ばかやろう", "バカヤロウ", "馬鹿野郎", "きもい", "キモい", "ブス"]],
  ["ja", "sexual", ["ちんこ", "チンコ", "まんこ", "マンコ", "ちんぽ", "チンポ"]],
  ["ja", "threat", ["死ね", "殺すぞ", "ころすぞ"]],
  ["ko", "swear", ["씨발", "시발", "씨팔", "ㅅㅂ", "ㅆㅂ", "좆", "존나", "졸라", "지랄", "염병"]],
  ["ko", "insult", ["개새끼", "개새기", "새끼야", "병신", "ㅂㅅ", "미친놈", "미친년", "닥쳐", "꺼져"]],
  ["th", "swear", ["เหี้ย", "สัส", "แม่ง", "เย็ดแม่", "ไอ้สัตว์", "อีดอก"]],
  ["th", "sexual", ["ควย", "เย็ด"]],
  ["ar", "swear", ["كس امك", "كسمك", "يلعن", "عرص", "شرموطة", "شرموط", "منيوك", "ابن الكلب", "ابن الشرموطة"]],
  ["ar", "sexual", ["زبي", "طيز", "انيكك", "نيك امك"]],
  ["ru", "swear", ["блять", "блядь", "бля", "пиздец", "нахуй", "нахер", "ебать", "ёб", "еба", "ебан", "хуй", "хуя", "хуе"]],
  ["ru", "insult", ["сука", "суки", "мудак", "мудило", "пидор", "пидорас", "долбоёб", "долбоеб", "уёбок", "уебок", "шлюха", "гандон"]],
  ["ru", "sexual", ["пизда", "пизду", "хер", "залупа"]],
];

export const scriptWords: Entry[] = scriptGroups.flatMap(([language, category, list]) =>
  list.map((word) => ({ word, language, category }))
);

export const words: Entry[] = groups.flatMap(([language, category, list]) =>
  list.map((word) => ({ word, language, category }))
);

export const safe = [
  "bubo", "bubong", "puto", "kunti", "konti", "tai", "tangga", "bayuot", "unggas", "tonggak", "gagang", "kicking", "kantutay", "pussycat", "pussycats", "poke", "pokes", "poked", "poking",
];
