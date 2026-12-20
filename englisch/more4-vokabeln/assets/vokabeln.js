/* vokabeln.js – Vokabeln und Lückentexte zu MORE! 4 (Ausgabe 2026), Unit 2 und Unit 7.
   UMD: window.Vokabeln im Browser, module.exports in Node.
   Wörter und Übersetzungen folgen der Wordlist im Student's Book (S. 142–176);
   die Lückentexte sind eigene Texte, in denen jedes Wort genau einmal vorkommt.
   Test: node tools/check-engine.js */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Vokabeln = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- Wortliste: "englisch|deutsch|Übung" ---------- */
  const RAW = {
    2: `AI (artificial intelligence)|KI (künstliche Intelligenz)|1
attention|Aufmerksamkeit; Achtung|1
CCTV footage|Aufnahmen der Überwachungskameras|1
chief inspector|Hauptkommissar/in|1
course|Kurs|1
cyber scam|Internetbetrug|1
data (pl)|Daten|1
fraud|Betrug|1
management|Verwaltung|1
particular|bestimmt, speziell; besonders|1
qualification|Qualifikation|1
recent|neuester/neueste/neuestes|1
regularly|regelmäßig|1
routine|Routine|1
scam|Betrug|1
specialised|spezialisiert|1
sum|Summe|1
theft|Diebstahl|1
to analyse|analysieren, auswerten|1
to commit a crime|eine Straftat begehen|1
to give out|ausgeben|1
to need to|müssen|1
to warn sb. about sth.|jdn. vor etw. warnen|1
financial|finanziell|2
gang|Bande|3
jewellery|Schmuck|3
jewels|Juwelen|3
reaction|Reaktion|3
to break into|einbrechen|3
to confirm|bestätigen|3
valuables (pl)|Wertgegenstände|3
bracelet|Armband|4
civilian|zivil|4
video call|Videoanruf|4
suspicious|verdächtig|5
banking details|Bankdaten|8
ending|Ende|8
technological|technologisch|8
to confess|gestehen, beichten|8
to give away|hergeben, weggeben|8
undercover|geheim|8
purpose|Absicht, Zweck, Ziel|9
to inform|informieren, mitteilen|9
account|Konto|10
common|häufig; gewöhnlich|10
guess|Vermutung|10
invisible|unsichtbar|10
malware|Schadsoftware|10
random|beliebig, wahllos|10
access|Zugriff|11
ever-growing|ständig wachsend|11
head of security|Sicherheitschef/in|11
loved one|Nahestehender/Nahestehende|11
lowercase|kleingeschrieben|11
to access|einsteigen; zugreifen|11
to consist of|sich aus etw. zusammensetzen|11
to keep in contact|in Kontakt bleiben|11
weapon|Waffe|11
witness|Zeuge/Zeugin|11
zero|null|11
advantage|Vorteil|12
application|Anwendung; Bewerbung|12
criminology|Kriminalwissenschaft|12
focus|Schwerpunkt, Fokus|12
instinct|Instinkt|12
New Year's Eve|Silvesterabend|12
police department|Polizeibehörde|12
policing|Überwachung; Vorgehen|12
precision|Genauigkeit, Präzision|12
predictive|voraussagend|12
shooting|Schießerei|12
speaker|Sprecher/in|12
to look into|nachforschen|12
to predict|voraussagen|12
to reduce|reduzieren, verringern|12
to stand for|für etw. stehen; etw. bedeuten|12
trillion|Billion|12
violence|Gewalt|12
to arrest|verhaften|13
bar|Riegel; Stange|14
brain|Gehirn|16
chilli pepper|Chilischote|16
in addition|außerdem, des Weiteren|16
in total|insgesamt|16
outcome|Auswirkung, Resultat|16
pattern|Muster|16
spicy|scharf|16
tiring|ermüdend, anstrengend|16
to boil|kochen, sieden|16
to engage|fesseln; beschäftigen; engagieren|16
to manipulate|beeinflussen, manipulieren|16
to surprise|überraschen|16
total|insgesamt, völlig; Gesamtbetrag|16
unexpected|unerwartet|16
content|Inhalt|17
imagination|Vorstellungskraft, Einbildung|17
mix|Kombination, Mischung|18`,
    7: `cheque|Scheck|3
contestant|Kandidat/in; Wettkämpfer/in|3
envelope|Briefumschlag, Kuvert|3
ancestor|Vorfahre/Vorfahrin|4
cruise|Kreuzfahrt|4
excess weight|Übergewicht (beim Reisen)|4
forbidden|verboten|4
gear|Getriebe|4
goanna|Waran|4
gorgeous|umwerfend, wunderschön|4
harbour|Hafen|4
headlight|Scheinwerfer|4
recognition|Anerkennung, Bestätigung|4
riverbank|Flussufer|4
sun protection cream|Sonnenschutz|4
to drag|schleppen, zerren|4
to fly off|wegfliegen, abfliegen|4
to go down|untergehen|4
trail|Pfad, Spur|4
tree bark|Baumrinde|4
violent|heftig; gewaltvoll|4
bandage|Verband|7
founder|Gründer/in|7
isolated|abgelegen, abgeschieden|7
settlement|Ansiedlung|7
caller|Anrufer/in|8
consultation|Beratung; Rücksprache|8
detailed|detailliert, genau|8
drugs (pl)|Medikamente|8
farm|Bauernhof|8
humour|Humor|8
medical service|Sanitätsdienst|8
pill|Tablette|8
reverend|Pastor/in; Geistlicher/Geistliche|8
telehealth|Telemedizin|8
burn|Verbrennung|9
challenging|herausfordernd|9
difficulty|Schwierigkeit|9
for instance|zum Beispiel|9
noisy|laut, geräuschvoll|9
priority|Priorität|9
specialist|Spezialist/in|9
to take an interest in sth.|sich für etw. interessieren|9
turbulence|Unruhe, Turbulenz|9
worth|wert|9
exact|genau, exakt|10
kangaroo|Känguru|10
roughly|ungefähr|10
appearance|Erscheinen; Aussehen|12
koala|Koalabär|12
habitat|Lebensraum|13
to control|kontrollieren; steuern|13
general|allgemein|14
remote|abgelegen|14
Aboriginal|Ureinwohner/in Australiens|TT
skiing|Skifahren|TT
to watch out for|sich vor jdm./etw. hüten|TT
unique|einzigartig|TT
wool|Wolle|TT
schedule|Zeitplan|G
structure|Struktur|G
enormous|riesig, enorm|WB
landscape|Landschaft|WB
outback|Outback (Hinterland Australiens)|WB`
  };
  /* ref: Nummer der Übung im Student's Book, TT = Teen Talk, G = Grammar,
     WB = Wort aus der Vokabelübung im Workbook (S. 52), steht in der Wordlist bei einem früheren Band. */
  const VOCAB = [];
  for (const unit of [2, 7]) for (const line of RAW[unit].split('\n')) {
    const [en, de, ref] = line.split('|');
    VOCAB.push({ en, de, unit, ref });
  }
  const BY_EN = Object.create(null);
  for (const v of VOCAB) BY_EN[v.en] = v;
  /* Kurzform fürs Nachschlagen: "to analyse" → "analyse", "data (pl)" → "data" */
  const bare = en => en.replace(/^to /, '').replace(/ \(pl\)$/, '').replace(/ sb\.| sth\./g, '').replace(/ \(.*\)$/, '').trim();
  const BY_BARE = Object.create(null);
  for (const v of VOCAB) if (!(bare(v.en) in BY_BARE) || !/^to /.test(v.en)) BY_BARE[bare(v.en)] = v;

  /* ---------- Lückentexte ----------
     {Antwort}                 Antwort = Wort der Liste (oder dessen Kurzform)
     {Antwort|Listenwort}      gebeugte Form → Eintrag in der Liste
     {Antwort|Listenwort|a/b}  zusätzlich erlaubte Schreibweisen */
  const TEXTS = [
    { id: 'T1', unit: 2, slug: 'the-phone-call', title: 'The phone call', de: 'Ein Betrüger am Telefon gibt sich als Polizist aus.',
      body: `Phone {scams|scam} are getting cleverer and cleverer. Last month, an old lady in our street became a victim. A man phoned her and said he was a police officer. He {warned|to warn sb. about sth.} her about a {gang} of thieves in the area. “They have already {broken into|to break into} three houses in your street,” he said. “Your {valuables|valuables (pl)} are not safe at home.” Mrs Turner was frightened. She kept a large {sum} of money in a drawer and a box full of {jewellery||jewelry}: rings, necklaces and a gold {bracelet} from her grandmother, decorated with small green {jewels}. The man said that an officer in {civilian} clothes would collect everything and keep it safe. To make her trust him, he even made a {video call||videocall} and showed her a police badge. Mrs Turner didn’t find anything {suspicious}. An hour later, she {gave away|to give away} everything she owned to a friendly young woman at the door. When her daughter heard the story, her {reaction} was: “Mum, call the real police!” The police could only {confirm|to confirm} what the daughter feared: it was a case of {fraud}, and the money was gone.` },
    { id: 'T2', unit: 2, slug: 'the-cybercrime-team', title: 'The cybercrime team', de: 'Eine Hauptkommissarin erzählt von ihrer Arbeit.',
      body: `{Chief Inspector|chief inspector} Dana Clarke leads a team of police officers who are {specialised||specialized} in cybercrime. “People who {commit|to commit a crime} crimes online are often hard to find,” she says. To join her team, you need a special {qualification}: every officer has done a two-year {course} in computer science. Their daily {routine} is not like in the films. They spend hours in front of screens and {analyse|to analyse|analyze} huge amounts of {data|data (pl)}. Today, {AI|AI (artificial intelligence)|artificial intelligence} helps them: a computer program can watch hours of {CCTV footage} from shops and stations in a few minutes. In {recent} years, the {theft} of passwords has become a big problem. Dana’s team {regularly} visits schools to talk about it. “We pay {particular} {attention} to young people,” she explains, “because they spend so much time online.” Dana loves her job, but not the paperwork: “The {management} wants a report about everything!”` },
    { id: 'T3', unit: 2, slug: 'safe-online', title: 'How to stay safe online', de: 'Sieben Regeln gegen Betrug im Internet.',
      body: `Every day, thousands of people become victims of {cyber scams|cyber scam}. Here is how you can protect yourself. First, never {give out|to give out} your {banking details} in an email. A real bank will never ask for them. Second, be careful with links: one click can put {malware} on your computer. It is {invisible}, so you don’t notice it, but it can read everything you type. Third, choose a strong password for every {account}. A good password should {consist of|to consist of} at least twelve {random} characters: capital and {lowercase||lower case} letters, numbers and symbols. The most {common} password in the world is still “123456”, and a hacker needs only one {guess} to find it! With your password, criminals can {access|to access} your photos, your messages and your money. Social media is great if you want to {keep in contact|to keep in contact} with friends and {loved ones|loved one}, but don’t share your address or phone number. The {purpose} of these rules is simple: the chance of becoming a victim will never be {zero}, but you can make it much smaller. And if something strange happens, {inform|to inform} your parents or a teacher at once.` },
    { id: 'T4', unit: 2, slug: 'caught', title: 'Caught!', de: 'Ein Bankraub ganz ohne Waffe – und eine Ermittlerin.',
      body: `It was {New Year’s Eve|New Year's Eve}, and everybody at Sterling Bank was at the office party. Only Mr Webb, the {head of security}, was still watching his screens. Just before midnight, he noticed that somebody had got {access} to the bank’s computer system. Nobody had broken a window, and nobody carried a {weapon}. This robber only needed a laptop. The bank was in big {financial} trouble: two million pounds were gone. Detective Lee was asked to {look into|to look into} the case. “With the {ever-growing} number of online crimes, we see this more and more often,” she said. “Banks {need to|to need to} spend much more money on {technological} protection.” There was only one {witness}: a cleaner who had seen a young man with a laptop in the car park. For three weeks, Lee worked {undercover} as a new bank clerk. She found out that the thief was Mr Webb’s own assistant. When the police came to {arrest|to arrest} him, he was sitting in a café, eating a chocolate {bar}. He {confessed|to confess} everything at once. And the {ending} of the story? He now teaches computer classes – in prison.` },
    { id: 'T5', unit: 2, slug: 'predictive-policing', title: 'Can a computer stop crime?', de: 'Ein Vortrag über Polizeiarbeit mit Vorhersage-Programmen.',
      body: `At a conference, the first {speaker} was Professor Hall, who teaches {criminology} at the university. Her talk was about “{predictive} police work”. “Can a computer {predict|to predict} where the next crime will happen?” she asked. “Many people think so. A new {application} collects information about the crimes of the past and shows on a map where and when {violence} is likely. In my city, the {police department} has used such a program for two years. Officers are sent to dangerous streets before anything happens. The {focus} is on serious crimes, like a {shooting} between two gangs.” Then she explained the name of the program: “CAP {stands for|to stand for} Crime Analysis Program. Its biggest {advantage} is {precision}: the computer works with more than a {trillion} pieces of information, and it never gets tired.” But can it really {reduce|to reduce} crime? The professor wasn’t sure. “Modern {policing} needs both,” she said, “the computer’s numbers and a good officer’s {instinct}.”` },
    { id: 'T6', unit: 2, slug: 'my-crime-story', title: 'My crime story', de: 'Eine Schülerin schreibt eine Kriminalgeschichte.',
      body: `Our English teacher wanted us to write a crime story. “Use your {imagination},” she said, “and {surprise|to surprise} your readers!” Writing it was more {tiring} than I had thought. {In total|in total}, it took me four hours. Here is the {content} of my story: A famous cook loves {spicy} food. Every evening, he {boils|to boil} a big pot of soup with ten red {chilli peppers|chilli pepper|chili peppers}. One night, a hacker {manipulates|to manipulate} the cook’s {brain} with a secret machine, and suddenly the cook can’t taste anything. He is in {total} panic! {In addition|in addition}, the hacker wants a million dollars. A young detective notices a {pattern}: the hacker always attacks on Mondays. So she waits for him … I won’t tell you the {outcome}, but it is really {unexpected}. My teacher liked the {mix} of crime and comedy. “A good story must {engage|to engage} the reader from the first line,” she said, “and yours does!”` },
    { id: 'T7', unit: 7, slug: 'flying-doctors', title: 'Doctors with wings', de: 'Wie die Flying Doctors im Outback helfen.',
      body: `The Royal Flying Doctor Service is famous all over Australia. Its {founder} was a {reverend}, John Flynn. He wanted to help the people living in the {outback}. Many of them lived in {isolated} places, and in some areas there were only two or three small {settlements|settlement}. The distances were {enormous}: the nearest doctor was often hundreds of kilometres away. So Flynn had the idea of a {medical service} that comes by plane. Today, it often starts with a phone call. The {caller} describes the problem, and a doctor gives a first {consultation} by phone or video. This is called {telehealth}. Imagine a child on a sheep {farm} who has touched a hot oven. The doctor explains how to cool the {burn} and which {bandage} to put on it. Every family has a box with first aid materials and {drugs|drugs (pl)}, and the doctor tells them exactly which {pill} to take. If it is serious, a plane picks up the patient and takes them to a {specialist} in the city.` },
    { id: 'T8', unit: 7, slug: 'a-doctors-day', title: 'A flying doctor’s day', de: 'Interview mit einer Ärztin der Flying Doctors.',
      body: `Dr Amy Brown has worked as a flying doctor for ten years. “It is a {challenging} job,” she says. “There is no fixed {schedule}, and my days have no clear {structure}. I never know what will happen. The planes are small and {noisy}, and when there is {turbulence}, it is hard to help a patient. Another {difficulty} is that I can’t be an expert on everything. I’m a {general} doctor, so I must know a little about every illness. Some farms are so {remote} that we fly for {roughly} two hours. I can’t tell you the {exact} time, because it depends on the wind. Before we land, I ask the family for a {detailed} description of the problem. The patient’s safety is always my first {priority}.” Does she ever want to stop? “No. The work is hard, but it is {worth} it. You need a good sense of {humour||humor}, of course. Last week, {for instance}, I had to chase a sheep off the runway before we could take off! And I’m happy that more and more young doctors {take an interest|to take an interest in sth.} in this work.”` },
    { id: 'T9', unit: 7, slug: 'postcard-from-australia', title: 'A postcard from Australia', de: 'Emma schreibt ihrer Oma von der Reise.',
      body: `Dear Grandma, greetings from Australia! Our trip started badly: at the airport, Dad had to pay extra for {excess weight} because his suitcase was too heavy. He had to {drag|to drag} it all the way to the desk! But Sydney is wonderful. Yesterday we went on a {cruise} around the {harbour||harbor} and saw the Opera House from the water. The view was {gorgeous}! Then we rented an old car and drove into the outback. On the second day, there was a {violent} storm, and after that something was wrong with the {gear}. The car made terrible noises! We stopped near a river and walked along a narrow {trail} down to the {riverbank||river bank}. Swimming was {forbidden} there because of the crocodiles. A big lizard, a {goanna}, was sitting on a tree. It looked exactly like the {tree bark}, so I almost didn’t see it. A colourful bird sat next to it, but it {flew off|to fly off} when I took out my camera. We stayed until the sun {went down|to go down}. On the way back it was already dark, and we saw three kangaroos in the light of our {headlights|headlight}. Don’t worry, I use {sun protection cream} every day. Love, Emma` },
    { id: 'T10', unit: 7, slug: 'quiz-show', title: 'The Australia quiz', de: 'Eine Quizshow über Australien, seine Tiere und Menschen.',
      body: `Welcome to “Down Under”, the quiz show about Australia! Tonight’s {contestant} is Ben from Vienna. If he answers all the questions, he wins a {cheque} for 5,000 dollars. The questions are in a golden {envelope}. Here is what Ben knows: Australia’s {landscape} is very varied. There is red desert, rainforest and even mountains with snow, where people go {skiing} in winter. Many animals are {unique}: they live nowhere else in the world. The {kangaroo} carries its baby in a pouch. The {koala} sleeps for most of the day. Because of its {appearance}, many people call it a bear, but it isn’t one. Its {habitat}, the eucalyptus forest, is getting smaller, so koalas need protection. Australia also has more sheep than people and sells {wool} to the whole world. At the beach, swimmers must {watch out for|to watch out for} sharks and jellyfish. The first Australians were the {Aboriginal} people. Their {ancestors|ancestor} came to the continent tens of thousands of years ago. For a long time they had no rights, and they are still fighting for {recognition}. Ben stays calm, {controls|to control} his nerves – and wins!` }
  ];

  /* ---------- Normalisieren und Vergleichen ---------- */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/[-\u2010-\u2015]/g, ' ')
      .replace(/[.,;:!?"\u201c\u201d]+$/g, '').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 3;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  /* answers: erlaubte Schreibweisen. → {ok} | {ok:false, close} | {invalid} */
  function compare(answers, input) {
    const x = norm(input);
    if (!x) return { ok: false, invalid: true };
    const list = answers.map(norm);
    if (list.includes(x)) return { ok: true };
    const x2 = x.replace(/^to /, '');
    if (list.some(a => a.replace(/^to /, '') === x2)) return { ok: true };
    const close = list.some(a => lev(a, x) <= (a.length >= 8 ? 2 : 1));
    return { ok: false, close };
  }

  /* ---------- Text zerlegen ---------- */
  function lookup(key) {
    const v = BY_EN[key] || BY_BARE[key] || BY_EN['to ' + key];
    if (!v) throw new Error('Wort nicht in der Liste: ' + key);
    return v;
  }
  function parse(text) {
    const parts = [], gaps = [];
    const re = /\{([^}]*)\}/g;
    let last = 0, m;
    while ((m = re.exec(text.body))) {
      if (m.index > last) parts.push(text.body.slice(last, m.index));
      const [answer, key, alt] = m[1].split('|');
      const v = lookup(key || answer);
      const keep = /^[A-Z]/.test(bare(v.en));
      const gap = {
        i: gaps.length, answer, lemma: v.en, de: v.de,
        answers: [answer].concat(alt ? alt.split('/') : []),
        bank: keep ? answer : answer.toLowerCase(),
        inflected: norm(answer) !== norm(bare(v.en)) && norm(answer) !== norm(v.en)
      };
      gaps.push(gap); parts.push(gap);
      last = m.index + m[0].length;
    }
    if (last < text.body.length) parts.push(text.body.slice(last));
    return { parts, gaps };
  }
  const CACHE = Object.create(null);
  const parsed = id => CACHE[id] || (CACHE[id] = parse(text(id)));
  function text(id) {
    const t = TEXTS.find(x => x.id === id);
    if (!t) throw new Error('Unbekannter Text: ' + id);
    return t;
  }
  /* Wortkasten in fester, gemischter Reihenfolge */
  function bank(id, seed) {
    const r = rng(seed || 1000 + TEXTS.indexOf(text(id)));
    return shuffle(parsed(id).gaps.map(g => g.bank), r);
  }
  /* Satz rund um eine Lücke, als Text mit ____ */
  function sentence(id, i) {
    const p = parsed(id);
    let s = '';
    for (const part of p.parts) s += typeof part === 'string' ? part : (part.i === i ? '\u0001' : part.answer);
    const sents = s.match(/[^.!?…]+(?:[.!?…]+[”"’]?|$)\s*/g) || [s];
    const hit = sents.find(x => x.includes('\u0001')) || s;
    return hit.trim().replace(/^[”"]\s*/, '').replace('\u0001', '_____');
  }

  /* ---------- Zufall ---------- */
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    const f = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = arr => arr[Math.floor(f() * arr.length)];
    return f;
  }
  function shuffle(arr, r) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ---------- Einzelaufgaben (Trainer) ---------- */
  const pool = spec => VOCAB.filter(v => (!spec.unit || v.unit === spec.unit) && (!spec.words || spec.words.includes(v.en)));
  /* Was beim Übersetzen als richtig gilt: Listenform, Kurzform, ausgeschriebenes sb./sth.,
     der Kern vor dem Platzhalter ("warn") und Wörter mit derselben Übersetzung (scam/fraud). */
  function accepted(v) {
    const out = [];
    for (const w of VOCAB.filter(o => o.de === v.de)) {
      out.push(w.en, bare(w.en), w.en.replace(/sb\./g, 'somebody').replace(/sth\./g, 'something'));
      if (/ sb\.| sth\./.test(w.en)) out.push(w.en.split(/ sb\.| sth\./)[0], w.en.replace(/ sb\.| sth\./g, '').replace(/ (in|about|for|of)$/, ''));
      const paren = /^(.*) \((.*)\)$/.exec(w.en);
      if (paren && paren[2] !== 'pl') out.push(paren[2], paren[1] + ' ' + paren[2]);
    }
    return Array.from(new Set(out));
  }
  const GEN = {
    /* Deutsch → Englisch tippen */
    de2en(spec, r) {
      const v = r.pick(pool(spec));
      return { kind: 'de2en', lemma: v.en, unit: v.unit,
        prompt: 'Wie heißt das auf Englisch? <b>' + v.de + '</b>' + (/^to /.test(v.en) ? ' <span class="muted">(Verb)</span>' : ''),
        answers: accepted(v),
        solution: '<b>' + v.en + '</b> – ' + v.de };
    },
    /* Ein Satz aus einem Lückentext, ohne Wortkasten */
    luecke(spec, r) {
      const all = [];
      for (const t of TEXTS) if (!spec.unit || t.unit === spec.unit)
        for (const g of parsed(t.id).gaps) if (!spec.words || spec.words.includes(g.lemma)) all.push([t, g]);
      const [t, g] = r.pick(all);
      return { kind: 'luecke', lemma: g.lemma, unit: t.unit, text: t.id,
        prompt: sentence(t.id, g.i) + ' <span class="muted">(' + g.de + ')</span>',
        answers: g.answers, solution: '<b>' + g.answer + '</b> – ' + g.lemma + ' = ' + g.de };
    },
    /* Englisch → richtige deutsche Bedeutung wählen */
    en2de(spec, r) {
      const v = r.pick(pool(spec));
      const others = shuffle(VOCAB.filter(o => o.de !== v.de && o.unit === v.unit), r).slice(0, 3).map(o => o.de);
      return { kind: 'en2de', lemma: v.en, unit: v.unit,
        prompt: 'Was bedeutet <b>' + v.en + '</b>?',
        choices: shuffle(others.concat(v.de), r), correct: v.de, answers: [v.de],
        solution: '<b>' + v.en + '</b> – ' + v.de };
    }
  };
  function make(spec, r) {
    const fn = GEN[spec.kind];
    if (!fn) throw new Error('Unbekannte Aufgabenart: ' + spec.kind);
    return fn(spec, r);
  }
  function check(task, input) {
    if (task.choices) return { ok: input === task.correct };
    return compare(task.answers, input);
  }

  return { VOCAB, TEXTS, text, parse, parsed, bank, sentence, bare, norm, compare, rng, shuffle, GEN, make, check, accepted };
});
