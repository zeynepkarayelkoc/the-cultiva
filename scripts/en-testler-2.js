// İngilizce testler, 2. dalga (Kasım 2026). Hedef: ABD'de 1K-100K aylık aramalı, rakibi zayıf sorgular.
// node scripts/en-testler-2.js  -> dengeyi kontrol eder ve scripts/en-testler-2.json yazar.
// JSON, thecultiva.com/admin açıkken /api/quiz-import'a gönderilir.

const K = (text, pairs, hint = '') => ({ text, hint, options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })
const S = (text, hint, explanation, opts, d) => ({ text, hint, explanation, options: opts.map((t, i) => ({ text: t, is_correct: i === d })) })

const TESTLER = [
/* 1 ─ what animal am i / spirit animal quiz (10K-100K) */
{ title: 'What Animal Am I? Spirit Animal Quiz', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'What animal am I? Twelve quick questions about how you live, love and handle a bad day reveal your spirit animal: wolf, owl, fox, dolphin, bear, eagle, cat or deer.',
  questions: [
    K('It is Friday night. Where are you?', [['Dinner with my inner circle, the same people as always', 'wolf'], ['A loud party where I know half the room', 'dol'], ['Home alone, blanket on, my own playlist', 'cat'], ['Somewhere new that someone mentioned in passing', 'fox']]),
    K('A problem lands on your desk. What do you do?', [['Research it until I understand the whole thing', 'owl'], ['Step back and look at the bigger picture', 'eag'], ['Deal with it calmly, one piece at a time', 'bear'], ['Find a clever shortcut nobody else saw', 'fox']]),
    K('Your friends would call you...', [['The gentle one', 'deer'], ['The loyal one', 'wolf'], ['The fun one', 'dol'], ['The ambitious one', 'eag']]),
    K('Pick a landscape.', [['A deep pine forest', 'bear'], ['A warm, open sea', 'dol'], ['A mountain peak above the clouds', 'eag'], ['A misty meadow at dawn', 'deer']]),
    K('There is tension in the group. You...', [['Walk away. It is not worth my energy', 'cat'], ['Defend my people, whatever it takes', 'wolf'], ['Try to calm everyone down', 'deer'], ['Ask questions until the real issue is clear', 'owl']]),
    K('Choose a superpower.', [['Seeing clearly in the dark', 'owl'], ['Talking my way out of anything', 'fox'], ['A pack that always has my back', 'wolf'], ['Strength that never runs out', 'bear']]),
    K('How do you recharge?', [['A long nap in a sunny spot', 'cat'], ['A walk in nature, alone', 'deer'], ['Swimming, dancing, moving', 'dol'], ['A good book, late into the night', 'owl']]),
    K('What annoys you most?', [['Disloyalty', 'wolf'], ['Small thinking', 'eag'], ['Boring rules', 'fox'], ['Being told what to do', 'cat']]),
    K('Your role in a group project?', [['The leader', 'eag'], ['The researcher', 'owl'], ['The one who keeps spirits up', 'dol'], ['The one who actually finishes it', 'bear']]),
    K('Your ideal home?', [['A cabin with a fireplace', 'bear'], ['A small flat in a lively city', 'fox'], ['Beautiful, quiet and all mine', 'cat'], ['A cottage with a garden', 'deer']]),
    K('What do people get wrong about you?', [['They think I am not serious', 'fox'], ['They think I am cold', 'cat'], ['They think I am hard to get close to', 'wolf'], ['They think I never get sad', 'dol']]),
    K('Pick a motto.', [['Be kind. It costs nothing', 'deer'], ['Know before you speak', 'owl'], ['Slow and steady', 'bear'], ['Aim higher', 'eag']]),
  ],
  outcomes: [
    { key: 'wolf', title: 'The Wolf', color: '#5b6770', description: 'Loyal, protective and happiest with your pack. You do not open up to everyone, but once someone is yours, you would walk through fire for them. In many traditions the wolf stands for loyalty, family and instinct, which sounds about right.' },
    { key: 'owl', title: 'The Owl', color: '#6b5a3e', description: 'Observant, curious and wiser than you let on. You notice what others miss and you would rather understand than guess. The owl was the bird of Athena, Greek goddess of wisdom, and it has stood for knowledge ever since.' },
    { key: 'fox', title: 'The Fox', color: '#b5562a', description: 'Quick, witty and impossible to box in. You always find another way round, and life is rarely dull with you in it. From Aesop to Japanese folklore, the fox is the clever one who survives on charm and brains.' },
    { key: 'dol', title: 'The Dolphin', color: '#2f7b94', description: 'Playful, social and full of energy. You bring people together and you make hard days lighter for everyone around you. Dolphins are famously social animals, and so are you.' },
    { key: 'bear', title: 'The Bear', color: '#7a4b2a', description: 'Calm, strong and steady. You do not rush, but you always get there, and people feel safe around you. In many cultures the bear stands for strength, patience and healing.' },
    { key: 'eag', title: 'The Eagle', color: '#8b6b1f', description: 'Ambitious, focused and always looking at the bigger picture. You set high goals and you usually reach them. The eagle was the bird of Zeus, and it has been a symbol of vision and power for thousands of years.' },
    { key: 'cat', title: 'The Cat', color: '#4a3b55', description: 'Independent, elegant and very much your own person. You love deeply but on your own terms, and you guard your peace. The ancient Egyptians honoured cats through the goddess Bastet, which you probably think is only fair.' },
    { key: 'deer', title: 'The Deer', color: '#8a7a55', description: 'Gentle, sensitive and quietly intuitive. You feel things deeply and you notice when someone is not OK. The deer is often a symbol of gentleness and grace, and of the strength that comes with them.' },
  ] },

/* 2 ─ color personality test (10K-100K) */
{ title: 'Color Personality Test: What Color Is Your Personality?', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'A free color personality test in ten questions. Find out whether your personality is red, blue, yellow, green, purple or orange, and what that color says about you.',
  questions: [
    K('How does your morning start?', [['Up early, to-do list done by nine', 'red'], ['Slow coffee and replying to friends', 'blue'], ['Music on, already chatting to someone', 'yel'], ['I check the plan, then I start', 'grn']]),
    K('Friends come to you for...', [['Strange, brilliant ideas', 'pur'], ['Spontaneous plans', 'ora'], ['A shoulder to lean on', 'blue'], ['Honest, sensible advice', 'grn']]),
    K('Weekend trip with friends. You...', [['Go with no plan at all', 'ora'], ['Organise the whole thing', 'red'], ['Pick somewhere nobody else would think of', 'pur'], ['Go wherever the group goes', 'yel']]),
    K('Under stress you...', [['Get a little bossy', 'red'], ['Worry about everyone', 'blue'], ['Go quiet and analyse', 'grn'], ['Disappear into my own head', 'pur']]),
    K('Your dream job?', [['Something with people every day', 'yel'], ['Running the place', 'red'], ['Making art or inventing things', 'pur'], ['Anything with travel and adrenaline', 'ora']]),
    K('Your biggest strength?', [['Reliability', 'grn'], ['Empathy', 'blue'], ['Optimism', 'yel'], ['Courage', 'ora']]),
    K('Pick a film for tonight.', [['Something strange and arty', 'pur'], ['A clever documentary', 'grn'], ['A tense thriller', 'red'], ['One that makes me cry', 'blue']]),
    K('In a disagreement you...', [['Want to win', 'red'], ['Crack a joke', 'yel'], ['Look at the facts', 'grn'], ['Make sure nobody gets hurt', 'blue']]),
    K('What does your room look like?', [['Full of objects with stories', 'pur'], ['Tidy, everything in its place', 'grn'], ['Half-unpacked. I am rarely home', 'ora'], ['Bright, with photos everywhere', 'yel']]),
    K('Which compliment do you love most?', [['You are so kind', 'blue'], ['You are so brave', 'ora'], ['You are one of a kind', 'pur'], ['You light up a room', 'yel']]),
  ],
  outcomes: [
    { key: 'red', title: 'Red', color: '#b3262e', description: 'Driven, decisive and direct. You like to lead, you hate wasting time and you get things done. Red is the color of energy and action. Just remember that not every conversation has to be won.' },
    { key: 'blue', title: 'Blue', color: '#2d5b8c', description: 'Warm, loyal and deeply empathetic. You are the friend people call at 2am. Blue is linked with calm and trust, and that is exactly what you give the people around you. Save a little of that care for yourself.' },
    { key: 'yel', title: 'Yellow', color: '#c99a16', description: 'Bright, social and optimistic. You make friends in queues and you can lift a whole room. Yellow is the color of sunlight and joy. On hard days, let others cheer you up for a change.' },
    { key: 'grn', title: 'Green', color: '#3f7a4a', description: 'Calm, thoughtful and reliable. You weigh the facts, you keep your word and you rarely panic. Green stands for balance and growth. People trust your judgement, often more than you realise.' },
    { key: 'pur', title: 'Purple', color: '#5c3d7a', description: 'Creative, imaginative and a little mysterious. You see connections nobody else sees. For centuries purple dye was so costly it was reserved for emperors and kings, so it has always meant something rare. Like you.' },
    { key: 'ora', title: 'Orange', color: '#d0662a', description: 'Adventurous, spontaneous and brave. You say yes first and figure it out later, and you collect stories wherever you go. Orange is the color of warmth and enthusiasm. Life with you is never boring.' },
  ] },

/* 3 ─ color analysis quiz / what is my color season (10K-100K) */
{ title: 'What Is My Color Season? Color Analysis Quiz', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'What is my color season? This color analysis quiz looks at your undertone, contrast, hair and eyes to find whether you are a Spring, Summer, Autumn or Winter, with the colors that suit you best.',
  questions: [
    K('Look at the veins on your inner wrist in daylight. What do you see?', [['Mostly green, and my skin looks peachy or golden', 'spr'], ['Green or olive, and my skin has a warm, golden depth', 'aut'], ['Blue or purple, and my skin looks rosy or soft pink', 'sum'], ['Clearly blue, and my skin looks cool, either very fair or very deep', 'win']], 'Use natural light, not a lamp'),
    K('Which jewellery looks best on you?', [['Light, shiny yellow gold or rose gold', 'spr'], ['Antique gold, brass or bronze', 'aut'], ['Soft silver and pearls', 'sum'], ['Bright silver, platinum, crisp diamonds', 'win']]),
    K('What happens in the sun?', [['I freckle easily and turn a light golden colour', 'spr'], ['I tan easily to a deep golden brown', 'aut'], ['I turn pink first, then maybe a light tan', 'sum'], ['I burn fast, or I simply get deeper without turning golden', 'win']]),
    K('Your natural hair colour (or the one you had as a child)?', [['Golden blonde, strawberry blonde or light warm brown', 'spr'], ['Auburn, copper or rich chestnut', 'aut'], ['Ash blonde or soft, cool light brown', 'sum'], ['Very dark brown or black', 'win']]),
    K('Your eyes are...', [['Clear and bright: light blue, green or golden hazel', 'spr'], ['Warm and deep: amber, hazel or brown with gold flecks', 'aut'], ['Soft and muted: grey-blue, grey-green or soft hazel', 'sum'], ['Striking: very dark brown, icy blue or a vivid colour', 'win']]),
    K('How much contrast is there between your hair, skin and eyes?', [['Medium, fresh and bright', 'spr'], ['Medium to deep, rich and warm', 'aut'], ['Low. Everything blends softly', 'sum'], ['High. Strong, dramatic contrast', 'win']]),
    K('Which colours get you the most compliments?', [['Coral, peach, warm turquoise', 'spr'], ['Olive, rust, mustard', 'aut'], ['Dusty rose, lavender, powder blue', 'sum'], ['Black, emerald, royal blue, pure white', 'win']]),
    K('Pure white or cream next to your face?', [['Warm ivory looks fresher on me', 'spr'], ['Cream or oatmeal, definitely', 'aut'], ['Soft off-white', 'sum'], ['Crisp, bright white', 'win']]),
    K('How does black look on you?', [['Too heavy. It washes me out', 'spr'], ['Fine, but chocolate brown looks better', 'aut'], ['Harsh. Navy or charcoal are kinder', 'sum'], ['Great. Sharp and elegant', 'win']]),
    K('Pick a lipstick.', [['Warm coral pink', 'spr'], ['Brick or terracotta', 'aut'], ['Soft rose or muted berry', 'sum'], ['True blue-red or fuchsia', 'win']]),
  ],
  outcomes: [
    { key: 'spr', title: 'Spring', color: '#e07a5f', description: 'Warm, light and bright. Your colouring has a golden glow and looks best in clear, fresh colours: coral, peach, warm turquoise, light camel and golden yellow. Swap black for navy or warm brown, and pick ivory over stark white. This is a quick guide, so check in daylight or try a professional draping session to confirm.' },
    { key: 'sum', title: 'Summer', color: '#8e9cc0', description: 'Cool, soft and gentle. Your colouring is delicate and blends easily, so muted cool shades flatter you most: dusty rose, lavender, powder blue, soft grey and sea green. Very bright or very dark colours can overpower you. This is a quick guide, so check in daylight or try a professional draping session to confirm.' },
    { key: 'aut', title: 'Autumn', color: '#a0522d', description: 'Warm, rich and deep. Your colouring has golden depth and glows in earthy shades: olive, rust, mustard, camel, forest green and chocolate brown. Antique gold is your metal. Icy pastels and stark white tend to drain you. This is a quick guide, so check in daylight or try a professional draping session to confirm.' },
    { key: 'win', title: 'Winter', color: '#22324a', description: 'Cool, clear and high-contrast. You can wear what overwhelms everyone else: black, pure white, true red, emerald, royal blue and icy pastels. Silver is your metal. Dusty, muted shades can make you look tired. This is a quick guide, so check in daylight or try a professional draping session to confirm.' },
  ] },

/* 4 ─ which greek god are you (1K-10K) */
{ title: 'Which Greek God Are You? Greek Mythology Personality Quiz', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'Which Greek god are you: Zeus, Athena, Apollo, Aphrodite, Hermes, Artemis, Poseidon or Dionysus? Twelve questions, plus the famous artwork that captures your Olympian best.',
  questions: [
    K('In a group of friends, you are...', [['The one who makes the final call', 'zeu'], ['The one who knows everyone', 'her'], ['The reason it turned into a party', 'dio'], ['The one who leaves early for a sunrise hike', 'art']]),
    K('Your weapon of choice?', [['A well-built argument', 'ath'], ['A temper like a storm', 'pos'], ['Perfect aim', 'apo'], ['Charm', 'aph']]),
    K('Where do you feel most yourself?', [['On a cliff above the sea', 'pos'], ['In a forest with no paths', 'art'], ['On the top floor, with a view of everything', 'zeu'], ['In a vineyard at harvest time', 'dio']]),
    K('Be honest: your biggest flaw?', [['I think the rules are for other people', 'zeu'], ['I am a little vain', 'aph'], ['I hold grudges', 'pos'], ['I cannot resist a little mischief', 'her']]),
    K('Your hidden talent?', [['Music and poetry', 'apo'], ['Strategy and craft', 'ath'], ['Talking anyone into anything', 'her'], ['Doing it all alone, and doing it well', 'art']]),
    K('Your perfect weekend?', [['The theatre, then a very long dinner', 'dio'], ['Getting ready is half the fun', 'aph'], ['A museum and a bookshop', 'ath'], ['Sailing or a long swim', 'pos']]),
    K('Pick a sacred animal.', [['An eagle', 'zeu'], ['An owl', 'ath'], ['A deer', 'art'], ['A dove', 'aph']]),
    K('Your love life is...', [['Complicated, but beautiful', 'aph'], ['Plenty of admirers, few happy endings', 'apo'], ['Let us not talk about it', 'zeu'], ['Happily my own', 'art']]),
    K('When you are angry, you...', [['Shake everything up, then calm down', 'pos'], ['Turn it into a story at dinner', 'dio'], ['Write a song about it', 'apo'], ['Plan quietly', 'ath']]),
    K('You would rather be...', [['Fast', 'her'], ['Powerful', 'zeu'], ['Free', 'dio'], ['Brilliant', 'apo']]),
    K('Pick a job.', [['Architect or lawyer', 'ath'], ['Diplomat or startup founder', 'her'], ['Designer or stylist', 'aph'], ['Ship captain or marine biologist', 'pos']]),
    K('Choose a motto.', [['Know thyself', 'apo'], ['Life is a festival', 'dio'], ['There is always a way', 'her'], ['I do not need anyone\'s permission', 'art']]),
  ],
  outcomes: [
    { key: 'zeu', title: 'Zeus', color: '#3b4a6b', description: 'King of the gods, ruler of the sky. You are a natural leader with big presence and bigger plans. People listen when you speak, though you are not always great at listening back. In art: Phidias\' gold-and-ivory statue of Zeus at Olympia was one of the Seven Wonders of the Ancient World. It is lost, but its fame never faded.' },
    { key: 'ath', title: 'Athena', color: '#5b6b4a', description: 'Goddess of wisdom, strategy and craft. You think before you act and you usually win because of it. You love learning and you respect people who do things properly. In art: the Parthenon in Athens was built in her honour, and her owl appeared on the city\'s silver coins.' },
    { key: 'apo', title: 'Apollo', color: '#c49a2a', description: 'God of music, poetry, light and prophecy. You are talented, a bit of a perfectionist and very hard to ignore. "Know thyself" was said to be carved at his temple in Delphi. In art: the Apollo Belvedere in the Vatican Museums, and Bernini\'s Apollo and Daphne in Rome\'s Galleria Borghese.' },
    { key: 'aph', title: 'Aphrodite', color: '#b5576b', description: 'Goddess of love and beauty. You are charming, warm and you know exactly how to make an entrance. You believe life should be beautiful, and you make it so. In art: Botticelli\'s The Birth of Venus in the Uffizi, and the Venus de Milo in the Louvre.' },
    { key: 'her', title: 'Hermes', color: '#3f7f8c', description: 'Messenger of the gods, patron of travellers, merchants and tricksters. You are quick, witty and you can talk your way into (and out of) anything. In art: the marble Hermes and the Infant Dionysus at the Archaeological Museum of Olympia, traditionally attributed to Praxiteles.' },
    { key: 'art', title: 'Artemis', color: '#4f6b5a', description: 'Goddess of the hunt, the wild and the moon. You are independent, fiercely protective of your freedom and happiest outdoors. You do not need anyone\'s approval. In art: the Diana of Versailles in the Louvre, striding forward with a deer at her side.' },
    { key: 'pos', title: 'Poseidon', color: '#2d5f80', description: 'God of the sea, earthquakes and horses. You are passionate and powerful, calm on the surface with real depth underneath, and storms when crossed. In art: the bronze god from Cape Artemision in Athens\' National Archaeological Museum. Scholars still argue whether he is Zeus or Poseidon.' },
    { key: 'dio', title: 'Dionysus', color: '#6b2f4f', description: 'God of wine, theatre and celebration. You are free-spirited, creative and the reason every gathering becomes a good story. Greek theatre was born at his festivals in Athens. In art: Caravaggio\'s Bacchus in the Uffizi and Titian\'s Bacchus and Ariadne in London\'s National Gallery.' },
  ] },

/* 5 ─ godly parent quiz (1K-10K) */
{ title: 'Godly Parent Quiz: Which Greek God Is Your Parent?', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'If you were a demigod, who would your godly parent be? Take this godly parent quiz to find out whether you are a child of Zeus, Poseidon, Hades, Athena, Apollo, Hermes, Aphrodite or Hephaestus.',
  questions: [
    K('Where do you feel most at home?', [['Near water, any water', 'pos'], ['Somewhere quiet and dark: a cellar, a cave, an empty library', 'had'], ['High up: rooftops, mountains, planes', 'zeu'], ['A workshop or a garage', 'hep']]),
    K('At school you were...', [['The one with every answer', 'ath'], ['The one passing notes and running side hustles', 'her'], ['The one in the school play', 'apo'], ['The one everyone had a crush on', 'aph']]),
    K('A storm hits. How do you feel?', [['Weirdly energised', 'zeu'], ['I want to go and watch the waves', 'pos'], ['I light a candle and enjoy the dark', 'had'], ['I just wait for the sun to come back', 'apo']]),
    K('Something breaks. You...', [['Take it apart to see how it works', 'hep'], ['Read the manual and make a plan', 'ath'], ['Trade it for something better', 'her'], ['Make it look nice and hope for the best', 'aph']]),
    K('Your friends describe you as...', [['Intense, loyal and hard to read', 'had'], ['A born leader, a little dramatic', 'zeu'], ['Talented and slightly vain', 'apo'], ['Relaxed, until you are not', 'pos']]),
    K('Your fatal flaw?', [['Falling for the wrong people', 'aph'], ['Needing to be right', 'ath'], ['Shy around new people', 'hep'], ['I can never sit still', 'her']]),
    K('A mysterious gift arrives from your parent. It is...', [['A ring that crackles with static', 'zeu'], ['A shell that hums like the sea', 'pos'], ['A helmet that makes you invisible', 'had'], ['A pair of winged sneakers', 'her']]),
    K('Your summer job?', [['Lifeguard or music teacher', 'apo'], ['Fixing bikes', 'hep'], ['Bike courier', 'her'], ['Tutoring', 'ath']]),
    K('Pick an animal companion.', [['An owl', 'ath'], ['A dove', 'aph'], ['A horse', 'pos'], ['A raven', 'apo']]),
    K('Capture the flag. Your role?', [['Commander', 'zeu'], ['Strategist', 'ath'], ['Flag thief', 'her'], ['I build the traps', 'hep']]),
    K('Perfect evening?', [['Candlelit dinner date', 'aph'], ['Open-mic night', 'apo'], ['A ghost-story walk', 'had'], ['Bonfire on the beach', 'pos']]),
    K('What do you value most?', [['Loyalty and keeping promises', 'had'], ['Things that are made well', 'hep'], ['Love', 'aph'], ['Respect', 'zeu']]),
  ],
  outcomes: [
    { key: 'zeu', title: 'Child of Zeus', color: '#3b4a6b', description: 'Your parent is the king of the gods. You are bold, proud and born to lead, and you have a flair for the dramatic. People either follow you or argue with you, rarely anything in between. Your symbols: the thunderbolt and the eagle.' },
    { key: 'pos', title: 'Child of Poseidon', color: '#2d5f80', description: 'Your parent rules the sea. You are easygoing and loyal, with a deep current of feeling underneath and a temper like a sudden storm. You feel most alive near water. In myth Poseidon gave the world the horse, so you might be good with those too.' },
    { key: 'had', title: 'Child of Hades', color: '#2b2633', description: 'Your parent rules the underworld. You are quiet, intense and misunderstood, but fiercely loyal once someone earns your trust. Despite his reputation, Hades was not evil in Greek myth: he was the stern keeper of the dead and its riches. His helmet of invisibility was legendary.' },
    { key: 'ath', title: 'Child of Athena', color: '#5b6b4a', description: 'Your parent is the goddess of wisdom and strategy. You are clever, curious and always three moves ahead. You love a plan, a library and being right, not necessarily in that order. Your symbol: the owl.' },
    { key: 'apo', title: 'Child of Apollo', color: '#c49a2a', description: 'Your parent is the god of music, poetry, light and healing. You are creative, sunny and talented at more than one thing, with a slight weakness for applause. Your symbols: the lyre, the bow and the laurel wreath.' },
    { key: 'her', title: 'Child of Hermes', color: '#3f7f8c', description: 'Your parent is the messenger of the gods and patron of travellers and tricksters. You are fast, funny, restless and very persuasive. If something needs to be found, delivered or negotiated, you are the one to call. Your symbols: winged sandals and the caduceus.' },
    { key: 'aph', title: 'Child of Aphrodite', color: '#b5576b', description: 'Your parent is the goddess of love and beauty. You are charming, warm and much stronger than people assume. You understand people\'s hearts better than anyone. Your symbols: the dove, the rose and the scallop shell.' },
    { key: 'hep', title: 'Child of Hephaestus', color: '#7a4b2a', description: 'Your parent is the god of the forge, fire and craftsmanship. You are practical, inventive and happiest building something with your hands. You may be quiet in a crowd, but your work speaks loudly. Your symbols: the hammer and the anvil.' },
  ] },

/* 6 ─ what mythical creature am i (1K-10K) */
{ title: 'What Mythical Creature Am I? Personality Quiz', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'What mythical creature am I? Answer twelve questions to find out if you are a phoenix, dragon, unicorn, mermaid, griffin, pegasus, sphinx or kitsune, and where your creature comes from.',
  questions: [
    K('Your favourite time of day?', [['Sunrise', 'pho'], ['Dusk', 'kit'], ['A moonlit night by the sea', 'mer'], ['Midnight', 'dra']]),
    K('People see you as...', [['Pure-hearted and kind', 'uni'], ['Mysterious', 'sph'], ['Protective', 'gri'], ['A free spirit', 'peg']]),
    K('What do you collect?', [['Anything valuable', 'dra'], ['Shells and sea glass', 'mer'], ['Riddles and trivia', 'sph'], ['Candles and anything that glows', 'pho']]),
    K('After a big setback you...', [['Rise again, stronger than before', 'pho'], ['Get furious, then get even', 'dra'], ['Outsmart the problem', 'kit'], ['Stay hopeful', 'uni']]),
    K('Pick a home.', [['An underwater palace', 'mer'], ['A house in the clouds', 'peg'], ['A castle tower', 'gri'], ['A shrine deep in the forest', 'kit']]),
    K('Choose a power.', [['Flight', 'peg'], ['Shapeshifting', 'kit'], ['Knowing every answer', 'sph'], ['Coming back from anything', 'pho']]),
    K('As a friend you are...', [['Fiercely loyal', 'gri'], ['The one who makes everyone feel safe', 'uni'], ['Enchanting', 'mer'], ['Intimidating at first', 'dra']]),
    K('Your weakness?', [['I trust too easily', 'uni'], ['I cannot stay in one place', 'peg'], ['I can be possessive', 'dra'], ['I long for what I cannot have', 'mer']]),
    K('Pick a colour.', [['Fiery orange', 'pho'], ['Desert gold', 'sph'], ['Royal blue', 'gri'], ['Pearl white', 'uni']]),
    K('Your role in a story?', [['The guardian', 'gri'], ['The trickster', 'kit'], ['The keeper of the riddle', 'sph'], ['The hero\'s loyal companion', 'peg']]),
    K('Your element?', [['Fire', 'dra'], ['Water', 'mer'], ['Air', 'peg'], ['Sunlight', 'pho']]),
    K('Pick a motto.', [['Never show all your tails', 'kit'], ['Answer me this', 'sph'], ['Stay gentle, stay wild', 'uni'], ['Guard what matters', 'gri']]),
  ],
  outcomes: [
    { key: 'pho', title: 'The Phoenix', color: '#c4501f', description: 'Resilient, warm and impossible to keep down. Whatever life throws at you, you rise again, often brighter than before. The phoenix appears in ancient Greek writing, including Herodotus, as a sacred bird linked with the sun and renewal.' },
    { key: 'dra', title: 'The Dragon', color: '#6b1f2a', description: 'Powerful, passionate and protective of what is yours. You can seem intimidating, but the people inside your circle know your loyalty. Dragons appear in myths across the world, from the treasure-guarding beasts of European legend to the wise, rain-bringing dragons of China.' },
    { key: 'uni', title: 'The Unicorn', color: '#9a8fb8', description: 'Kind, hopeful and rare. You see the best in people and you make others feel safe. In medieval Europe the unicorn was a symbol of purity, and the famous Unicorn Tapestries at The Met Cloisters in New York are still among the most beautiful images of it.' },
    { key: 'mer', title: 'The Mermaid', color: '#2f7b7a', description: 'Dreamy, magnetic and emotional. You feel things deeply and people are drawn to you without knowing why. Mermaid legends are found in many sea-faring cultures, and painters such as John William Waterhouse loved the subject.' },
    { key: 'gri', title: 'The Griffin', color: '#8b6b1f', description: 'Brave, loyal and a born protector. Part eagle, part lion, you combine sharp vision with real strength. In ancient Greek accounts griffins guarded gold in the far north, and they later became a favourite of heraldry and medieval art.' },
    { key: 'peg', title: 'The Pegasus', color: '#5d7fa3', description: 'Free-spirited, inspiring and always moving. You need open sky and you bring out the hero in others. In Greek myth the winged horse Pegasus sprang from Medusa when Perseus cut off her head, and later carried the hero Bellerophon.' },
    { key: 'sph', title: 'The Sphinx', color: '#a3824a', description: 'Wise, enigmatic and very hard to fool. You ask the questions others are afraid to ask. The Greek Sphinx challenged travellers to Thebes with a riddle until Oedipus solved it, a scene Ingres painted in a famous canvas now in the Louvre.' },
    { key: 'kit', title: 'The Kitsune', color: '#c46a2a', description: 'Clever, playful and full of surprises. You adapt to any situation and you are never quite what people expect. In Japanese folklore the kitsune is a magical fox that grows more tails as it gains age and wisdom, up to nine.' },
  ] },

/* 7 ─ what fruit am i quiz (1K-10K) */
{ title: 'What Fruit Am I? Fun Personality Quiz', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'What fruit am I? Twelve light-hearted questions decide if you are a strawberry, lemon, mango, apple, pomegranate, peach, cherry or blueberry, and what that says about your personality.',
  questions: [
    K('How are your mornings?', [['Up, sharp and ready', 'lem'], ['Slow and soft', 'pea'], ['Already planning my next holiday', 'man'], ['Same routine, every day', 'app']]),
    K('In your friend group you are...', [['The sweet one', 'str'], ['The deep one', 'pom'], ['The flirt', 'che'], ['The quiet one with surprising depths', 'blu']]),
    K('Pick a holiday.', [['A tropical beach', 'man'], ['An orchard in the countryside', 'pea'], ['An ancient city full of history', 'pom'], ['A lemon grove on the Amalfi Coast', 'lem']]),
    K('Your texting style?', [['Emojis and hearts everywhere', 'che'], ['Short and sometimes too honest', 'lem'], ['A long, thoughtful paragraph', 'blu'], ['Giggly voice notes', 'str']]),
    K('Your best quality?', [['Reliability', 'app'], ['Complexity', 'pom'], ['Generosity', 'man'], ['Calm', 'blu']]),
    K('At a party you are...', [['First on the dance floor', 'che'], ['The one who baked for everyone', 'str'], ['The one who remembers every name', 'app'], ['Chatting quietly in the garden', 'pea']]),
    K('Your wardrobe is mostly...', [['Deep red and burgundy', 'pom'], ['Navy and denim', 'blu'], ['Neutrals with one bright yellow piece', 'lem'], ['Tropical prints', 'man']]),
    K('Your flaw?', [['Too eager to please', 'str'], ['A little dramatic', 'che'], ['A bit predictable', 'app'], ['A sharp tongue', 'lem']]),
    K('Pick a soundtrack.', [['Soft acoustic', 'pea'], ['Summer hits', 'man'], ['A big pop anthem', 'che'], ['Opera. I have an old soul', 'pom']]),
    K('Your comfort plan?', [['Pancakes on a rainy day', 'blu'], ['Grandma\'s apple pie', 'app'], ['A film I have seen twenty times', 'str'], ['A nap in the sun', 'pea']]),
    K('Choose a superpower.', [['Saying what nobody else dares to', 'lem'], ['Seeing the hidden meaning in everything', 'pom'], ['Making anyone feel like they are on holiday', 'man'], ['Remembering everything', 'blu']]),
    K('Pick a motto.', [['Keep it simple', 'app'], ['Life is short', 'che'], ['Be sweet anyway', 'str'], ['Everything in its season', 'pea']]),
  ],
  outcomes: [
    { key: 'str', title: 'Strawberry', color: '#c7334a', description: 'Sweet, warm and loved by everyone. You are the friend who remembers birthdays and brings snacks. Just do not forget that your needs matter too. In old paintings the strawberry was often a symbol of goodness and purity.' },
    { key: 'lem', title: 'Lemon', color: '#d4b419', description: 'Bright, sharp and refreshingly honest. You say what you mean and you make everything a little more interesting. Some people find you too much at first; the right ones love you for it.' },
    { key: 'man', title: 'Mango', color: '#e08a1e', description: 'Sunny, generous and impossible not to like. You bring holiday energy everywhere you go and you share everything you have. Life is better with you in the room.' },
    { key: 'app', title: 'Apple', color: '#7a9a2f', description: 'Classic, dependable and quietly brilliant. You are the friend everyone relies on. You may not chase attention, but there is a reason the apple appears in so many myths and paintings: it never goes out of style.' },
    { key: 'pom', title: 'Pomegranate', color: '#8b1e3f', description: 'Deep, complex and full of hidden layers. People need time to know you, and it is worth it. In art the pomegranate is one of the richest symbols there is: Persephone\'s seeds, fertility, rebirth and the Resurrection.' },
    { key: 'pea', title: 'Peach', color: '#e8967a', description: 'Soft, gentle and easygoing. You take life at your own pace and people relax around you. In Chinese tradition the peach is a symbol of long life, which suits your calm.' },
    { key: 'che', title: 'Cherry', color: '#9e1b32', description: 'Playful, flirty and full of fun. You love a party, a crush and a little drama. Life is short and you plan to enjoy every bit of it.' },
    { key: 'blu', title: 'Blueberry', color: '#3b4f8c', description: 'Quiet, thoughtful and much deeper than you look. You are a great listener, you notice everything and your friends trust you completely.' },
  ] },

/* 8 ─ what dog breed am i (1K-10K) */
{ title: 'What Dog Breed Am I? Personality Quiz', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'What dog breed am I? Answer twelve questions about your energy, habits and friendships to find out if you are a golden retriever, border collie, French bulldog, husky, dachshund, poodle, beagle or greyhound.',
  questions: [
    K('Your ideal Saturday?', [['Saying yes to every plan', 'gol'], ['Finishing a project', 'bor'], ['The sofa, all day', 'fre'], ['A long run outdoors', 'hus']]),
    K('Your friends say you are...', [['Small but fierce', 'dac'], ['Smart and stylish', 'poo'], ['Nosy, in the best way', 'bea'], ['Calm, until suddenly you are not', 'gre']]),
    K('Your work style?', [['Do it now, do it perfectly', 'bor'], ['Sprint, then rest', 'gre'], ['Minimum effort, maximum charm', 'fre'], ['I learn fast and get bored fast', 'poo']]),
    K('Socially you are...', [['Everyone\'s best friend', 'gol'], ['Loud and very talkative', 'hus'], ['Loyal to a chosen few', 'dac'], ['I follow whatever conversation smells interesting', 'bea']]),
    K('Favourite weather?', [['Snow', 'hus'], ['Mild and sunny', 'gre'], ['Anything, as long as my friends are there', 'gol'], ['Whatever it is, I am indoors', 'fre']]),
    K('Your flaw?', [['I follow my nose into trouble', 'bea'], ['I cannot relax', 'bor'], ['I am stubborn', 'hus'], ['I can be a little bossy', 'dac']]),
    K('Pick a hobby.', [['Dance or performing', 'poo'], ['Food tours', 'bea'], ['Napping, with the odd burst of sport', 'gre'], ['Puzzles and strategy games', 'bor']]),
    K('Your dream home?', [['A small city flat', 'fre'], ['A cabin in the snow', 'hus'], ['An elegant apartment', 'poo'], ['A house with a garden full of people', 'gol']]),
    K('In love you are...', [['Devoted to one person', 'dac'], ['Affectionate with everyone', 'gol'], ['Gentle and quiet', 'gre'], ['Led by my heart (and my nose)', 'bea']]),
    K('When stressed you...', [['Take a nap', 'fre'], ['Work even harder', 'bor'], ['Vent, loudly', 'hus'], ['Reorganise my wardrobe', 'poo']]),
    K('Favourite food?', [['Anything and everything', 'bea'], ['Whatever I was told not to touch', 'dac'], ['Whatever you are sharing', 'gol'], ['Something light and healthy', 'gre']]),
    K('Pick a motto.', [['Clever is the new cute', 'poo'], ['Why walk when you can be carried?', 'fre'], ['Size is a state of mind', 'dac'], ['Rest is for later', 'bor']]),
  ],
  outcomes: [
    { key: 'gol', title: 'Golden Retriever', color: '#c9932e', description: 'Friendly, optimistic and everyone\'s favourite person. You make strangers feel like old friends and you assume the best in everyone. Golden retrievers were bred in Scotland in the 1800s to retrieve game, and they still love a job and a crowd.' },
    { key: 'bor', title: 'Border Collie', color: '#2f2f35', description: 'Brilliant, driven and always busy. You need a goal and you hate sitting still. Border collies are often ranked as the most intelligent dog breed, and they were bred to herd sheep on the border between England and Scotland.' },
    { key: 'fre', title: 'French Bulldog', color: '#8a7a6a', description: 'Charming, funny and proudly low-maintenance. You do not do more than you need to, but everyone adores you anyway. French bulldogs have become one of the most popular breeds in the United States.' },
    { key: 'hus', title: 'Siberian Husky', color: '#5a7189', description: 'Energetic, independent and very vocal. You have stamina for days and a mind of your own. Huskies were bred by the Chukchi people of Siberia to pull sleds over long distances, which explains a lot.' },
    { key: 'dac', title: 'Dachshund', color: '#7a3f1f', description: 'Small, brave and fiercely loyal. You know exactly what you want, and you are not afraid to say so. The name means "badger dog" in German, because they were bred to hunt badgers. Confidence was never the problem.' },
    { key: 'poo', title: 'Poodle', color: '#6b5a7a', description: 'Clever, elegant and quick to learn. People underestimate you because you look good, which is their mistake. Poodles were originally bred in Germany as water dogs, and the fancy haircut started as a practical one.' },
    { key: 'bea', title: 'Beagle', color: '#a36a35', description: 'Curious, cheerful and always following something interesting. You are great company and you never miss a snack or a piece of gossip. Beagles are scent hounds with one of the best noses in the dog world.' },
    { key: 'gre', title: 'Greyhound', color: '#7d8590', description: 'Calm, gentle and surprisingly fast when it counts. You love comfort and quiet, but you can sprint when you need to. Greyhounds are one of the fastest dog breeds, and also famous for napping most of the day.' },
  ] },

/* 9 ─ archetype quiz (1K-10K) */
{ title: 'Archetype Quiz: Which of the 12 Archetypes Are You?', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'Which of the 12 archetypes are you? This archetype quiz is based on Carl Jung\'s idea of universal characters: the Innocent, Sage, Explorer, Rebel, Magician, Hero, Lover, Jester, Everyman, Caregiver, Ruler or Creator.',
  questions: [], // aşağıda üretiliyor
  outcomes: [
    { key: 'inn', title: 'The Innocent', color: '#9bb7c9', description: 'Optimistic, honest and hopeful. You believe things can be simple and good, and you bring that feeling to everyone around you. Your challenge: not everyone plays fair, and that is OK to admit. In stories: the fairy-tale heroine who trusts the world.' },
    { key: 'sag', title: 'The Sage', color: '#5b6b4a', description: 'Wise, curious and truth-seeking. You want to understand how things really work, and you would rather be right than popular. Your challenge: thinking can become a way of not acting. In stories: Socrates, Merlin, every mentor who knows a little more.' },
    { key: 'exp', title: 'The Explorer', color: '#4f7a5a', description: 'Independent, restless and adventurous. You need freedom, new places and new ideas, and routine makes you itch. Your challenge: you can run from things as well as towards them. In stories: Odysseus on his long way home.' },
    { key: 'out', title: 'The Rebel', color: '#6b1f2a', description: 'Bold, unconventional and allergic to pointless rules. You see what is broken and you want to change it. Your challenge: not every fight is worth it. In stories: Robin Hood, Prometheus stealing fire for humanity.' },
    { key: 'mag', title: 'The Magician', color: '#4a3b6b', description: 'Visionary, intuitive and transformative. You make things happen that others thought impossible, and you see how everything connects. Your challenge: keep your feet on the ground. In stories: the wizard or the inventor who changes the world.' },
    { key: 'her', title: 'The Hero', color: '#8b2635', description: 'Brave, determined and driven to prove yourself. You rise to challenges and you protect people who cannot protect themselves. Your challenge: you do not have to win every battle. In stories: Heracles and his twelve labours.' },
    { key: 'lov', title: 'The Lover', color: '#b5576b', description: 'Passionate, warm and devoted. You live for connection, beauty and deep relationships. Your challenge: do not lose yourself in other people. In stories: Romeo and Juliet, and every great romance since.' },
    { key: 'jes', title: 'The Jester', color: '#c99a16', description: 'Funny, spontaneous and light-hearted. You turn awkward moments into laughter and you remind everyone not to take life too seriously. Your challenge: jokes can hide real feelings. In stories: Shakespeare\'s wise fools, who often see the truth first.' },
    { key: 'eve', title: 'The Everyman', color: '#7d7264', description: 'Down to earth, friendly and dependable. You value belonging, fairness and real people over status. Your challenge: you can blend in so well that your own voice gets lost. In stories: the ordinary person swept into an extraordinary adventure.' },
    { key: 'car', title: 'The Caregiver', color: '#3f7f8c', description: 'Generous, compassionate and protective. You look after people instinctively, often before they ask. Your challenge: you are allowed to need help too. In stories: Demeter searching the world for her daughter.' },
    { key: 'rul', title: 'The Ruler', color: '#3b4a6b', description: 'Responsible, organised and a natural leader. You bring order to chaos and people trust you to take charge. Your challenge: control is not the same as safety. In stories: King Arthur and his Round Table.' },
    { key: 'cre', title: 'The Creator', color: '#b5734a', description: 'Imaginative, original and always making something. You want to build things that last, and you see possibilities everywhere. Your challenge: perfectionism. In stories: Daedalus, the master craftsman who built the Labyrinth and the wings.' },
  ] },

/* 10 ─ greek mythology quiz (bilgi, 1K-10K) */
{ title: 'Greek Mythology Quiz: How Well Do You Know the Myths?', lang: 'en', type: 'bilgi', category: 'sanat', published: true,
  description: 'A Greek mythology quiz with twelve questions on gods, heroes and monsters, from Pandora\'s jar to the Minotaur. Each answer comes with the story and the art behind it.',
  questions: [
    S('Who opened the jar, often called a box, that released evils into the world?', 'Her name means "all gifts"', 'Pandora. In Hesiod it is a large jar (pithos); the word "box" comes from a Renaissance mistranslation by Erasmus. Only hope stayed inside.', ['Psyche', 'Pandora', 'Penelope', 'Persephone'], 1),
    S('Which hero cut off the head of Medusa?', 'He used a mirrored shield', 'Perseus. Cellini\'s bronze Perseus with the Head of Medusa still stands in Florence\'s Loggia dei Lanzi.', ['Theseus', 'Jason', 'Perseus', 'Heracles'], 2),
    S('What did Persephone eat in the underworld that bound her to return every year?', 'Red, and full of seeds', 'Pomegranate seeds. That is why painters such as Rossetti put a pomegranate in her hand.', ['Pomegranate seeds', 'Figs', 'Grapes', 'A golden apple'], 0),
    S('Who flew too close to the sun on wings of feathers and wax?', 'His father was the inventor', 'Icarus, son of Daedalus. The wax melted and he fell into the sea. The painting Landscape with the Fall of Icarus, long attributed to Bruegel, hides him as a tiny pair of legs in the water.', ['Phaethon', 'Bellerophon', 'Orion', 'Icarus'], 3),
    S('Which god was the messenger of the gods, with winged sandals?', 'Also the god of travellers and thieves', 'Hermes. The Romans called him Mercury.', ['Hermes', 'Apollo', 'Ares', 'Hephaestus'], 0),
    S('How many labours did Heracles perform?', 'More than ten', 'Twelve, starting with the Nemean lion. They began as ten; two were added because Eurystheus refused to count them.', ['Seven', 'Ten', 'Twelve', 'Nine'], 2),
    S('On which island was the Labyrinth of the Minotaur?', 'King Minos ruled there', 'Crete. Theseus killed the Minotaur and found his way out with Ariadne\'s thread.', ['Rhodes', 'Crete', 'Cyprus', 'Delos'], 1),
    S('Which nymph turned into a laurel tree to escape Apollo?', 'Bernini carved the moment in marble', 'Daphne. Bernini\'s Apollo and Daphne in the Galleria Borghese shows bark and leaves spreading over her as he catches her.', ['Echo', 'Callisto', 'Io', 'Daphne'], 3),
    S('Which Titan stole fire from the gods and gave it to humans?', 'His name means "forethought"', 'Prometheus. As punishment Zeus chained him to a rock where an eagle ate his liver every day.', ['Prometheus', 'Atlas', 'Kronos', 'Hyperion'], 0),
    S('What was the name of the three-headed dog that guarded the underworld?', 'Heracles dragged him out as his last labour', 'Cerberus, the guard dog of Hades.', ['Orthrus', 'Cerberus', 'Ladon', 'Argos'], 1),
    S('According to Hesiod, Aphrodite was born from...', 'Think of Botticelli', 'The foam of the sea. Botticelli\'s The Birth of Venus shows her arriving on the shore in a scallop shell.', ['The head of Zeus', 'A golden egg', 'The foam of the sea', 'A lightning bolt'], 2),
    S('Which goddess was born fully armed from the head of Zeus?', 'Athens is named after her', 'Athena. Hephaestus is often said to have split Zeus\'s head open with an axe to let her out.', ['Artemis', 'Hera', 'Nike', 'Athena'], 3),
  ],
  outcomes: [
    { min_correct: 11, title: 'Olympian', color: '#8b2635', description: 'You know your myths inside out. Homer would be proud, and so would every Renaissance painter who borrowed these stories.' },
    { min_correct: 8, title: 'Demigod', color: '#b5734a', description: 'Very impressive. You know the big stories and plenty of the details. A few more museum visits and you will be on Olympus.' },
    { min_correct: 5, title: 'Hero in Training', color: '#9a6b1f', description: 'A good start. You know the famous names; now it is time for the stories behind them. Our art guides are a great place to begin.' },
    { min_correct: 0, title: 'Mortal', color: '#7d7264', description: 'The gods are still a mystery to you, but that is the fun part. Start with the Birth of Venus and work your way up.' },
  ] },
]

/* Arketip sorularını üret: 12 soru x 6 şık, her arketip tam 6 kez, gruplar dönerek değişiyor */
const AK = ['inn', 'sag', 'exp', 'out', 'mag', 'her', 'lov', 'jes', 'eve', 'car', 'rul', 'cre']
const ARK_SORULAR = [
  ['What do you want most out of life?', { inn: 'To be happy and keep things simple', sag: 'To understand how the world really works', exp: 'To see as much of it as possible', out: 'To change what is broken', mag: 'To make something extraordinary happen', her: 'To prove what I am capable of' }],
  ['Pick a weekend.', { cre: 'Painting, writing or building something', inn: 'A picnic with old friends', sag: 'A lecture, then a long walk to think it over', exp: 'A last-minute train to somewhere new', out: 'A protest, a gig or a rule to break', mag: 'A workshop where I learn a strange new skill' }],
  ['What is your biggest fear?', { rul: 'Chaos', cre: 'Being ordinary', inn: 'Losing my faith in people', sag: 'Being fooled', exp: 'Feeling trapped', out: 'Being powerless' }],
  ['In a group project you...', { car: 'Make sure everyone is OK', rul: 'Set the deadlines', cre: 'Design the part everyone remembers', inn: 'Keep the mood positive', sag: 'Do the research', exp: 'Push for the unexpected idea' }],
  ['Which compliment means the most to you?', { eve: 'You are so down to earth', car: 'You always look after people', rul: 'You are a natural leader', cre: 'You are so original', inn: 'You are a breath of fresh air', sag: 'You are so wise' }],
  ['What is your weakness?', { jes: 'I cannot take anything seriously', eve: 'I blend in too much', car: 'I forget about myself', rul: 'I need to be in control', cre: 'Perfectionism', inn: 'I can be naive' }],
  ['Pick a film genre.', { lov: 'Romance', jes: 'Comedy', eve: 'A slice-of-life drama', car: 'A feel-good family film', rul: 'A political drama', cre: 'Animation or arthouse' }],
  ['How do you handle a crisis?', { her: 'Step up and fight it', lov: 'Hold the people I love close', jes: 'Crack a joke to break the tension', eve: 'Roll up my sleeves with everyone else', car: 'Make tea and look after the wounded', rul: 'Take charge and give everyone a role' }],
  ['Choose a superpower.', { mag: 'Turning one thing into another', her: 'Unbreakable strength', lov: 'Making anyone fall in love', jes: 'Making anyone laugh', eve: 'Fitting in anywhere', car: 'Healing' }],
  ['What annoys you most?', { out: 'Pointless rules', mag: 'People who say it is impossible', her: 'Cowardice', lov: 'Coldness', jes: 'Boredom', eve: 'Snobs' }],
  ['Pick a dream job.', { exp: 'Travel writer', out: 'Activist or disruptive founder', mag: 'Scientist or inventor', her: 'Firefighter or surgeon', lov: 'Chef or perfumer', jes: 'Comedian' }],
  ['Choose a motto.', { sag: 'The truth will set you free', exp: 'Do not fence me in', out: 'Rules are made to be broken', mag: 'Make it happen', her: 'Where there is a will, there is a way', lov: 'Follow your heart' }],
]
// Şık sırasını sabit ama karışık yap (her soruda farklı dönüş)
const ark = TESTLER.find(t => t.title.startsWith('Archetype'))
ark.questions = ARK_SORULAR.map(([text, map], qi) => {
  const pairs = Object.entries(map).map(([k, t]) => [t, k])
  const r = qi % pairs.length
  return K(text, [...pairs.slice(r), ...pairs.slice(0, r)])
})

// Renk mevsimi testinde şıklar hep aynı sırada yazıldı; desen belli olmasın diye döndür
const mevsim = TESTLER.find(t => t.title.startsWith('What Is My Color Season'))
mevsim.questions.forEach((q, qi) => { const r = (qi * 3) % 4; q.options = [...q.options.slice(r), ...q.options.slice(0, r)] })

/* ---- kontrol ---- */
let hata = 0
for (const t of TESTLER) {
  if (t.type === 'kisilik') {
    const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
    for (const q of t.questions) for (const o of q.options) {
      if (!(o.outcome_key in say)) { console.log('TANIMSIZ', t.title, o.outcome_key); hata++ }
      else say[o.outcome_key]++
    }
    console.log(t.title, JSON.stringify(say))
  } else {
    const d = t.questions.map(q => q.options.findIndex(o => o.is_correct))
    console.log(t.title, 'doğru şıklar:', d.join(''))
  }
  if (/—/.test(JSON.stringify(t))) { console.log('EM DASH', t.title); hata++ }
}
if (!hata) require('fs').writeFileSync(__dirname + '/en-testler-2.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA: ' + hata : 'tamam, ' + TESTLER.length + ' test')
