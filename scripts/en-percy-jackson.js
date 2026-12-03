// Godly parent testi güçlendirme + iki yeni Percy Jackson testi (3 Aralık 2026).
//
// Neden: /en/quiz/godly-parent-quiz-which-greek-god-is-your-parent Search Console'da 35 sorguda
// 9-15. sırada ("greek god parent quiz" 12.1, "which godly parent do i have" 8.9). Keyword Planner (ABD):
//   godly parent quiz 1K-10K, greek god parent quiz 1K-10K, which greek god would be your parent 1K-10K,
//   percy jackson godly parent quiz 1K-10K, which percy jackson character are you 1K-10K, percy jackson quiz 1K-10K.
// Rakipler: proprofs, doquizzes, quizolimpiano, beano, d23, sporcle gibi test siteleri.
//
// 1) godly parent: quiz-replace ile 8 → 11 sonuç (Ares, Demeter, Dionysus eklendi), her sonuçta Camp Half-Blood
//    kulübe numarası ve mitolojideki gerçek çocukları. Adres, id ve çözülme sayısı korunuyor.
// 2) Which Percy Jackson Character Are You? (kişilik, 8 sonuç)
// 3) Percy Jackson Quiz: How Well Do You Know the Books? (bilgi, 15 soru, ilk seri: The Lightning Thief - The Last Olympian)
//
// Kulübe numaraları: 1 Zeus, 2 Hera, 3 Poseidon, 4 Demeter, 5 Ares, 6 Athena, 7 Apollo, 8 Artemis,
// 9 Hephaestus, 10 Aphrodite, 11 Hermes, 12 Dionysus, 13 Hades (The Last Olympian sonrası eklenen kulübeler).
//
// node scripts/en-percy-jackson.js -> en-percy-jackson-replace.json (godly parent) + en-percy-jackson-yeni.json (2 yeni test)

const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })
const S = (text, hint, explanation, opts, d) => ({ text, hint, explanation, options: opts.map((t, i) => ({ text: t, is_correct: i === d })) })

/* 1 ─ Godly parent (mevcut test, replace) ─────────────────────────────
   11 sonuç; 8 soru 4 şıklı + 4 soru 3 şıklı = 44 şık, her sonuç 4 kez. */
const godly = {
  slug: 'godly-parent-quiz-which-greek-god-is-your-parent',
  title: 'Godly Parent Quiz: Which Greek God Is Your Parent?',
  description: 'Which Greek god would be your parent if you were a demigod? This godly parent quiz matches you with one of 11 gods, from Zeus and Poseidon to Hades, Athena, Ares and Dionysus, and tells you which Camp Half-Blood cabin you would sleep in.',
  questions: [
    K('Where do you feel most at home?', [['High up: rooftops, mountains, planes', 'zeu'], ['Near water, any water', 'pos'], ['Somewhere quiet and dark: a cellar, a cave, an empty museum', 'had'], ['A library with a good table', 'ath']]),
    K('At school you were...', [['The one in the school play or the band', 'apo'], ['The one running side hustles and passing notes', 'her'], ['The one everyone had a crush on', 'aph'], ['The one who built the robot for the science fair', 'hep']]),
    K('A storm hits. What do you do?', [['Go outside and dare it to do its worst', 'are'], ['Check on the garden and bring everyone inside', 'dem'], ['Throw a storm party, obviously', 'dio'], ['Feel weirdly energised', 'zeu']]),
    K('A friend is in trouble. Your first move?', [['Drop everything. I would choose a friend over the whole world', 'pos'], ['Show up quietly and stay as long as it takes', 'had'], ['Make a plan with three backups', 'ath'], ['Talk to them until they laugh again', 'apo']]),
    K('Your friends describe you as...', [['The fastest talker in any room', 'her'], ['Charming, and more dangerous than you look', 'aph'], ['A quiet genius with grease on your hands', 'hep'], ['Competitive, blunt and brave', 'are']]),
    K('Your fatal flaw?', [['Being overprotective of the people I love', 'dem'], ['I cannot take anything seriously', 'dio'], ['Pride', 'zeu'], ['Loyalty, even when it is a bad idea', 'pos']]),
    K('A mysterious gift arrives from your godly parent. It is...', [['A helmet that makes you invisible', 'had'], ['An owl-shaped pen that never runs out', 'ath'], ['A golden bow that never misses', 'apo'], ['A pair of winged sneakers', 'her']]),
    K('Your summer job?', [['Stylist or matchmaker', 'aph'], ['Fixing bikes and old radios', 'hep'], ['Self-defence instructor', 'are'], ['A stall at the farmers\' market', 'dem']]),
    K('Pick an animal companion.', [['A leopard', 'dio'], ['An eagle', 'zeu'], ['A horse', 'pos']]),
    K('Capture the flag. Your role?', [['Scout. Nobody sees me coming', 'had'], ['Strategist', 'ath'], ['Archer and medic', 'apo']]),
    K('Perfect evening?', [['A road trip with no fixed destination', 'her'], ['A candlelit dinner', 'aph'], ['Tinkering in the workshop until midnight', 'hep']]),
    K('What do you value most?', [['Courage', 'are'], ['Growing and taking care of things', 'dem'], ['Joy and freedom', 'dio']]),
  ],
  outcomes: [
    { key: 'zeu', title: 'Child of Zeus', color: '#3b4a6b', description: 'Your parent is the king of the gods, lord of the sky and thunder. You are bold, proud and born to lead, with a flair for the dramatic. People either follow you or argue with you, rarely anything in between. In Greek myth Zeus fathered more heroes than any other god, including Heracles and Perseus. At Camp Half-Blood you would sleep in Cabin 1. Symbols: the thunderbolt and the eagle.' },
    { key: 'pos', title: 'Child of Poseidon', color: '#2d5f80', description: 'Your parent rules the sea, earthquakes and horses. You are easygoing and loyal, with a deep current of feeling underneath and a temper like a sudden storm, and you feel most alive near water. In some versions of the myth the hero Theseus was Poseidon\'s son. At Camp Half-Blood you would sleep in Cabin 3, the cabin of Percy Jackson himself. Symbols: the trident and the horse.' },
    { key: 'had', title: 'Child of Hades', color: '#2b2633', description: 'Your parent rules the underworld. You are quiet, intense and often misunderstood, but fiercely loyal once someone earns your trust. Hades was not evil in Greek myth: he was the stern, fair keeper of the dead, and he has almost no children in the ancient stories, which makes you very rare. At Camp Half-Blood you would sleep in Cabin 13. Symbols: the helm of darkness and Cerberus.' },
    { key: 'ath', title: 'Child of Athena', color: '#5b6b4a', description: 'Your parent is the goddess of wisdom, crafts and battle strategy. You are clever, curious and always three moves ahead, and you love a plan almost as much as being right. Athena guided heroes such as Odysseus and Perseus with advice rather than muscle. At Camp Half-Blood you would sleep in Cabin 6, with Annabeth Chase. Symbol: the owl.' },
    { key: 'apo', title: 'Child of Apollo', color: '#c49a2a', description: 'Your parent is the god of music, poetry, prophecy, light and healing. You are creative, sunny and talented at more than one thing, with a small weakness for applause. In myth Apollo\'s son Asclepius became the greatest healer of all, and some versions make Orpheus his son too. At Camp Half-Blood you would sleep in Cabin 7. Symbols: the lyre, the bow and the laurel wreath.' },
    { key: 'her', title: 'Child of Hermes', color: '#3f7f8c', description: 'Your parent is the messenger of the gods and the patron of travellers, merchants and thieves. You are fast, funny, restless and very persuasive. Hermes invented the lyre on the day he was born and stole Apollo\'s cattle the same evening. At Camp Half-Blood you would sleep in Cabin 11, the busiest cabin of all. Symbols: winged sandals and the caduceus.' },
    { key: 'aph', title: 'Child of Aphrodite', color: '#b5576b', description: 'Your parent is the goddess of love and beauty. You are charming, warm and far stronger than people assume, and you read hearts better than anyone. Aphrodite\'s son Aeneas escaped burning Troy and, in Virgil\'s epic, became the ancestor of the Romans. At Camp Half-Blood you would sleep in Cabin 10. Symbols: the dove, the rose and the scallop shell.' },
    { key: 'hep', title: 'Child of Hephaestus', color: '#7a4b2a', description: 'Your parent is the god of the forge, fire and craftsmanship. You are practical, inventive and happiest building something with your hands. You may be quiet in a crowd, but your work speaks loudly. Hephaestus made Achilles\' shield and the armour of the gods. At Camp Half-Blood you would sleep in Cabin 9, home to the camp\'s best builders and its forge. Symbols: the hammer and the anvil.' },
    { key: 'are', title: 'Child of Ares', color: '#8b2635', description: 'Your parent is the god of war. You are brave, competitive and blunt, and you never back down from a challenge, though learning when to stop is your lifelong project. In myth Ares fathered Phobos and Deimos (Fear and Terror) and the Amazon queen Hippolyta. At Camp Half-Blood you would sleep in Cabin 5, with Clarisse La Rue. Symbols: the spear and the boar.' },
    { key: 'dem', title: 'Child of Demeter', color: '#6b7a3a', description: 'Your parent is the goddess of the harvest and the growing earth. You are patient, nurturing and quietly stubborn, and plants seem to grow just because you look at them. Demeter\'s most famous child is Persephone, whose time in the underworld explains the seasons. At Camp Half-Blood you would sleep in Cabin 4. Symbols: wheat and the cornucopia.' },
    { key: 'dio', title: 'Child of Dionysus', color: '#6b2f4f', description: 'Your parent is the god of wine, theatre and celebration. You are free-spirited, creative and the reason every gathering becomes a good story. Greek theatre itself was born at festivals for Dionysus in Athens. In the Percy Jackson books he is Mr. D, the grumpy camp director. At Camp Half-Blood you would sleep in Cabin 12. Symbols: the grapevine, the leopard and the thyrsus.' },
  ],
}

/* 2 ─ Which Percy Jackson Character Are You? ─────────────────────────
   8 sonuç, 12 soru × 4 şık = 48, her sonuç 6 kez (kalıp 0-3, 4-7 tekrar). */
const karakter = { title: 'Which Percy Jackson Character Are You?', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'Which Percy Jackson character are you: Percy, Annabeth, Grover, Thalia, Nico, Luke, Clarisse or Rachel? Twelve questions to find your match at Camp Half-Blood, with the myth behind each character.',
  questions: [
    K('It is your first day at Camp Half-Blood. What do you do?', [['Get into trouble before lunch, by accident', 'per'], ['Read the map and learn every shortcut', 'ann'], ['Head straight for the strawberry fields and the woods', 'gro'], ['Find the archery range and show everyone how it is done', 'tha']]),
    K('Your friends know you as...', [['The loner who shows up when it counts', 'nic'], ['The charming one with a lot going on inside', 'luk'], ['The tough one. Nobody messes with your friends', 'cla'], ['The one who sees what others miss', 'rac']]),
    K('Your fatal flaw?', [['I would save a friend over the whole world', 'per'], ['Pride. I always think I know best', 'ann'], ['I panic first and think second', 'gro'], ['I refuse to be told what to do', 'tha']]),
    K('Pick a weapon.', [['A sword made of Stygian iron', 'nic'], ['A sword with an old grudge', 'luk'], ['An electric spear', 'cla'], ['A blue plastic hairbrush. Trust me', 'rac']]),
    K('A prophecy names you. Your reaction?', [['Shrug, then go anyway', 'per'], ['Analyse every line until it makes sense', 'ann'], ['Freak out, then go anyway because your friends need you', 'gro'], ['Remind everyone you have faced worse', 'tha']]),
    K('Where would you rather spend a summer?', [['Somewhere nobody can find me', 'nic'], ['On the road, far from the people who let me down', 'luk'], ['At the arena, training', 'cla'], ['Painting somewhere with a view', 'rac']]),
    K('Pick a superpower.', [['Breathing underwater', 'per'], ['Invisibility', 'ann'], ['Talking to animals', 'gro'], ['Summoning lightning', 'tha']]),
    K('Your idea of a great snack?', [['A Happy Meal, eaten alone', 'nic'], ['Whatever I can grab between missions', 'luk'], ['Protein, then more protein', 'cla'], ['Something from a fancy family dinner I escaped', 'rac']]),
    K('How do you handle authority?', [['Badly, but with good intentions', 'per'], ['I respect it when it makes sense', 'ann'], ['I follow the rules and worry about them', 'gro'], ['I left home to get away from it', 'tha']]),
    K('What scares you most?', [['Being alone forever', 'nic'], ['Being forgotten by the people who should care', 'luk'], ['Looking weak in front of anyone', 'cla'], ['A future I can see but cannot change', 'rac']]),
    K('Your favourite colour?', [['Blue. Even my food is blue', 'per'], ['Grey, like a clever owl', 'ann'], ['Green, obviously', 'gro'], ['Black, with silver details', 'tha']]),
    K('Your role in a team?', [['The one who knows things about the dead', 'nic'], ['The natural leader nobody can quite read', 'luk'], ['The first one into the fight', 'cla'], ['The guide nobody expected', 'rac']]),
  ],
  outcomes: [
    { key: 'per', title: 'Percy Jackson', color: '#2d5f80', description: 'Brave, sarcastic and loyal to the bone. You get into trouble without trying, but you always do the right thing in the end, and you would cross the underworld for a friend. Like Percy, son of Poseidon, your fatal flaw is personal loyalty. His name comes from Perseus, one of the few Greek heroes who had a happy ending.' },
    { key: 'ann', title: 'Annabeth Chase', color: '#5b6b4a', description: 'Clever, driven and always three steps ahead. You love architecture, plans and being right, and you have a strategy for everything, even your feelings. Like Annabeth, daughter of Athena, your weak spot is hubris: thinking you can handle everything alone. Her invisibility cap is one of the best magic items in the series.' },
    { key: 'gro', title: 'Grover Underwood', color: '#6b7a3a', description: 'Kind, anxious and braver than you think. You care about nature, animals and your friends, and you show up for them even when every part of you wants to run. Grover is a satyr, the half-goat nature spirits who followed Dionysus and Pan in Greek myth, and he spends the series searching for the lost god Pan.' },
    { key: 'tha', title: 'Thalia Grace', color: '#3b4a6b', description: 'Fierce, independent and a little punk rock. You do not take orders easily, you protect the people you choose, and you have a temper with real voltage. Thalia, daughter of Zeus, spent years as a pine tree guarding the camp border, then joined the Hunters of Artemis. Her secret: she is afraid of heights.' },
    { key: 'nic', title: 'Nico di Angelo', color: '#2b2633', description: 'Quiet, intense and much more loyal than people realise. You have been through more than you let on, and you prefer shadows to spotlights. Nico, son of Hades, starts as a kid obsessed with a mythology card game and becomes one of the most powerful demigods in the series.' },
    { key: 'luk', title: 'Luke Castellan', color: '#3f7f8c', description: 'Charismatic, talented and complicated. You are a natural leader with a real grievance, and you feel deeply when people let you down. Luke, son of Hermes, is the series\' most tragic character: a hero who chose the wrong side, then found his way back when it mattered most.' },
    { key: 'cla', title: 'Clarisse La Rue', color: '#8b2635', description: 'Tough, competitive and fiercely protective. You hate looking weak, but underneath the armour you have a strong sense of honour and a soft spot you would never admit to. Clarisse, daughter of Ares, leads her cabin with an electric spear and turns out to be one of camp\'s greatest heroes.' },
    { key: 'rac', title: 'Rachel Elizabeth Dare', color: '#c49a2a', description: 'Creative, unconventional and clear-sighted. You see through illusions that fool everyone else and you are happiest with a paintbrush in your hand. Rachel is a mortal who can see through the Mist, and she becomes the new Oracle of Delphi, a role first held in myth by Apollo\'s priestesses at his temple.' },
  ] }

/* 3 ─ Percy Jackson Quiz (bilgi) ─ doğru şık konumları karışık */
const bilgi = { title: 'Percy Jackson Quiz: How Well Do You Know the Books?', lang: 'en', type: 'bilgi', category: 'sanat', published: true,
  description: 'A Percy Jackson quiz with 15 questions on the original five books, from The Lightning Thief to The Last Olympian. Each answer comes with the Greek myth behind it.',
  questions: [
    S('What is the name of Percy\'s sword?', 'It turns into a ballpoint pen', 'Riptide, Anaklusmos in Greek. It returns to Percy\'s pocket whenever he loses it.', ['Backbiter', 'Riptide', 'Maelstrom', 'Tidebreaker'], 1),
    S('What was stolen from Zeus in The Lightning Thief?', 'It is in the title', 'His master bolt, the most powerful weapon of the gods. In Greek myth the Cyclopes forged Zeus\'s thunderbolts.', ['His crown', 'His master bolt', 'His eagle', 'His throne'], 1),
    S('Who actually stole it?', 'A son of Hermes, god of thieves', 'Luke Castellan. In myth Hermes stole Apollo\'s cattle on the day he was born, so thieving runs in the family.', ['Ares', 'Clarisse', 'Luke Castellan', 'Kronos himself'], 2),
    S('Who is the activities director and trainer at Camp Half-Blood?', 'Half man, half horse', 'Chiron the centaur. In Greek myth he trained Achilles, Jason and Asclepius.', ['Chiron', 'Argus', 'Mr. D', 'Pan'], 0),
    S('Mr. D, the camp director, is which god?', 'God of wine, banned from drinking it', 'Dionysus. Zeus sent him to run the camp as a punishment, and he is only allowed Diet Coke.', ['Hermes', 'Hephaestus', 'Dionysus', 'Apollo'], 2),
    S('What kind of creature is Grover?', 'Half goat', 'A satyr. In Greek myth satyrs were nature spirits who followed Dionysus and Pan.', ['A faun', 'A centaur', 'A dryad', 'A satyr'], 3),
    S('What does Annabeth\'s Yankees cap do?', 'A gift from her mother', 'It makes her invisible. In myth a helm of invisibility belonged to Hades and was lent to Perseus.', ['Makes her invisible', 'Lets her fly', 'Reads minds', 'Stops arrows'], 0),
    S('What happened to Thalia before the series begins?', 'Look at the camp border', 'Zeus turned her into a pine tree to save her life, and the tree protected the camp\'s magical border.', ['She was frozen in ice', 'She was turned into a pine tree', 'She was trapped in the Labyrinth', 'She lost her memory'], 1),
    S('Where is the entrance to the Underworld in The Lightning Thief?', 'A recording studio on the West Coast', 'Los Angeles, inside DOA Recording Studios, run by Charon.', ['New York', 'Las Vegas', 'Los Angeles', 'Seattle'], 2),
    S('What do Percy and his friends search for in The Sea of Monsters?', 'Jason and the Argonauts went after it too', 'The Golden Fleece, to heal Thalia\'s tree. In myth Jason sailed on the Argo to find it in Colchis.', ['The Golden Fleece', 'The Golden Apple', 'Pandora\'s jar', 'Achilles\' shield'], 0),
    S('Who is Tyson?', 'He is very good with a forge', 'Percy\'s half-brother, a Cyclops and son of Poseidon. Polyphemus, the Cyclops Odysseus blinded, was also Poseidon\'s son.', ['A satyr', 'A Laistrygonian giant', 'Percy\'s half-brother, a Cyclops', 'A son of Hephaestus'], 2),
    S('Who designed the Labyrinth in The Battle of the Labyrinth?', 'He also built wings of wax', 'Daedalus, who in myth built the Labyrinth for King Minos to hold the Minotaur.', ['Icarus', 'Daedalus', 'Hephaestus', 'Theseus'], 1),
    S('Which Titan is trying to rise again across the series?', 'Lord of time', 'Kronos, father of the first Olympians, who in myth swallowed his children until Zeus overthrew him.', ['Atlas', 'Hyperion', 'Prometheus', 'Kronos'], 3),
    S('Who is Nico di Angelo\'s father?', 'Lord of the dead', 'Hades. Nico and his sister Bianca were hidden for decades in the Lotus Hotel in Las Vegas.', ['Hades', 'Hermes', 'Ares', 'Hypnos'], 0),
    S('Who becomes the new Oracle at the end of The Last Olympian?', 'A mortal who can see through the Mist', 'Rachel Elizabeth Dare. The original Oracle of Delphi was the Pythia, priestess of Apollo.', ['Annabeth Chase', 'Thalia Grace', 'Silena Beauregard', 'Rachel Elizabeth Dare'], 3),
  ],
  outcomes: [
    { min_correct: 14, title: 'Child of the Prophecy', color: '#2d5f80', description: 'Flawless, or close to it. You know the books and the myths behind them. Chiron would put you in charge of the next quest.' },
    { min_correct: 10, title: 'Camp Counsellor', color: '#5b6b4a', description: 'Very impressive. You know the big moments and plenty of the details. A reread of The Battle of the Labyrinth and you will be unstoppable.' },
    { min_correct: 6, title: 'Demigod in Training', color: '#c49a2a', description: 'A solid start. You remember the quests; now dig into the gods and monsters behind them. Our Greek mythology quiz is a good next step.' },
    { min_correct: 0, title: 'Unclaimed', color: '#7d7264', description: 'The Mist got to you. Time to start again with The Lightning Thief, and maybe find out who your godly parent is while you wait.' },
  ] }

// Denge kontrolü
let hata = 0
for (const t of [godly, karakter]) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say))
}
const dogruYeri = bilgi.questions.map(q => q.options.findIndex(o => o.is_correct))
console.log('bilgi doğru şık konumları', dogruYeri.join(''), 'adet', bilgi.questions.length)
const hepsi = JSON.stringify([godly, karakter, bilgi])
if (/—/.test(hepsi)) { hata++; console.log('EMDASH') }
if (!hata) {
  require('fs').writeFileSync(__dirname + '/en-percy-jackson-replace.json', JSON.stringify(godly))
  require('fs').writeFileSync(__dirname + '/en-percy-jackson-yeni.json', JSON.stringify([karakter, bilgi]))
}
console.log(hata ? 'HATA' : 'tamam')
