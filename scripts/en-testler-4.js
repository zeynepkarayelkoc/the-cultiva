// İngilizce testler, 4. dalga (2 Aralık 2026): rakibi zayıf, sanat/mitoloji nişine uyan sorgular.
// node scripts/en-testler-4.js -> en-testler-4.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

const TESTLER = [
/* 1. which greek goddess are you (100-1K) + which goddess are you quiz (100-1K) */
{ title: 'Which Greek Goddess Are You?', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'Which Greek goddess are you: Athena, Aphrodite, Artemis, Hera, Demeter, Persephone, Hestia or Hecate? Twelve questions, plus the artwork that captures your goddess best.',
  questions: [
    K('Your friends come to you for...', [['A plan that works', 'ath'], ['Dating advice', 'aph'], ['An escape into nature', 'art'], ['Someone to take charge', 'her']]),
    K('Where would you spend a free afternoon?', [['A farmers\' market or a garden', 'dem'], ['A moody museum or an old cemetery garden', 'per'], ['At home, with tea and a candle', 'hes'], ['A strange little bookshop after dark', 'hec']]),
    K('What matters most to you?', [['Knowledge', 'ath'], ['Freedom', 'art'], ['Family', 'dem'], ['Peace at home', 'hes']]),
    K('Your style is...', [['Romantic and a little glamorous', 'aph'], ['Polished, classic, expensive-looking', 'her'], ['Dark florals, slightly gothic', 'per'], ['All black, silver rings', 'hec']]),
    K('Pick a symbol.', [['An owl', 'ath'], ['A rose', 'aph'], ['A sheaf of wheat', 'dem'], ['A pomegranate', 'per']]),
    K('Be honest: your flaw?', [['I push people away', 'art'], ['Jealousy', 'her'], ['I disappear into the background', 'hes'], ['I keep too many secrets', 'hec']]),
    K('In a crisis you...', [['Strategise', 'ath'], ['Take control', 'her'], ['Make sure everyone is fed', 'dem'], ['Already saw it coming', 'hec']]),
    K('Your ideal partner is...', [['Someone who adores me', 'aph'], ['Nobody, thanks', 'art'], ['Someone a little dangerous', 'per'], ['Someone kind and steady', 'hes']]),
    K('Pick a season.', [['Early autumn, back to school', 'ath'], ['Spring, when everything returns', 'per'], ['High summer, outdoors', 'art'], ['The longest nights of winter', 'hec']]),
    K('Choose a superpower.', [['Making anyone fall in love', 'aph'], ['Making anything grow', 'dem'], ['Commanding any room', 'her'], ['Making any place feel like home', 'hes']]),
    K('Friends describe you as...', [['The smartest person in the room', 'ath'], ['The warm one', 'hes'], ['The charming one', 'aph'], ['The mysterious one', 'hec']]),
    K('Pick a motto.', [['Don\'t fence me in', 'art'], ['Take care of your people', 'dem'], ['Loyalty above all', 'her'], ['Every ending is a beginning', 'per']]),
  ],
  outcomes: [
    { key: 'ath', title: 'Athena', color: '#5b6b4a', description: 'Goddess of wisdom, strategy and craft. You think before you act, you love learning and you usually win because you planned better. In art: the Parthenon in Athens was built in her honour, and her owl appeared on the city\'s silver coins.' },
    { key: 'aph', title: 'Aphrodite', color: '#b5576b', description: 'Goddess of love and beauty. You are charming, warm and you know how to make an entrance. Life, for you, should be beautiful. In art: Botticelli\'s The Birth of Venus in the Uffizi, and the Venus de Milo in the Louvre.' },
    { key: 'art', title: 'Artemis', color: '#4f6b5a', description: 'Goddess of the hunt, the wild and the moon. You are independent, protective of your freedom and happiest outdoors. You do not need anyone\'s permission. In art: the Diana of Versailles in the Louvre, striding forward with a deer at her side.' },
    { key: 'her', title: 'Hera', color: '#3b4a6b', description: 'Queen of the gods, goddess of marriage and loyalty. You are dignified, commanding and fiercely committed to the people you choose. People respect you, and they know not to cross you. In art: her sacred bird is the peacock; Rubens painted her setting the eyes of Argus into its tail.' },
    { key: 'dem', title: 'Demeter', color: '#a3824a', description: 'Goddess of the harvest and the earth. You are nurturing, generous and the one who makes sure everyone is fed. When you love someone, you would search the whole world for them. In myth her grief for her daughter Persephone created winter.' },
    { key: 'per', title: 'Persephone', color: '#6b1f3a', description: 'Queen of the underworld and goddess of spring. You live between two worlds: sweet and dark, gentle and powerful. People underestimate you at first, then discover a quiet strength. In art: Rossetti\'s Proserpine in Tate Britain, holding the pomegranate she has bitten.' },
    { key: 'hes', title: 'Hestia', color: '#c46a2a', description: 'Goddess of the hearth and home. You are calm, kind and the reason people feel safe. You do not chase attention, and you do not need to. Fittingly, Hestia is one of the least depicted gods in Greek art; she was honoured at every family hearth instead.' },
    { key: 'hec', title: 'Hecate', color: '#2b2633', description: 'Goddess of magic, crossroads and the night. You are intuitive, independent and a little mysterious, and you often see things coming before anyone else. In ancient art she was shown in triple form, facing three directions at once.' },
  ] },

/* 2. which egyptian god are you (100-1K) */
{ title: 'Which Egyptian God Are You?', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'Which Egyptian god are you: Ra, Isis, Osiris, Anubis, Thoth, Bastet, Horus or Hathor? Twelve questions reveal your ancient Egyptian deity and what it stood for.',
  questions: [
    K('Your role in your friend group?', [['The leader everyone orbits around', 'ra'], ['The protector who fixes everything', 'isi'], ['The calm one who has been through a lot', 'osi'], ['The one who handles the hard conversations', 'anu']]),
    K('Pick a hobby.', [['Reading, writing, learning languages', 'tho'], ['Lounging at home with a cat', 'bas'], ['Competitive sport', 'hor'], ['Music and dancing', 'hat']]),
    K('Your favourite time of day?', [['Noon, full sun', 'ra'], ['Late evening', 'osi'], ['Midnight, still studying', 'tho'], ['Dawn', 'hor']]),
    K('Choose an animal.', [['A kite (the bird)', 'isi'], ['A jackal', 'anu'], ['A cat', 'bas'], ['A cow', 'hat']]),
    K('Your greatest strength?', [['Confidence', 'ra'], ['Resourcefulness', 'isi'], ['Intelligence', 'tho'], ['Loyalty to home', 'bas']]),
    K('In a conflict you...', [['Forgive, eventually', 'osi'], ['Stay calm and fair', 'anu'], ['Fight to win', 'hor'], ['Turn it into a party', 'hat']]),
    K('Pick a job.', [['CEO', 'ra'], ['Surgeon', 'anu'], ['Librarian or scientist', 'tho'], ['Musician or event planner', 'hat']]),
    K('Your flaw?', [['I try to fix everyone', 'isi'], ['I am too trusting', 'osi'], ['I can be lazy and aloof', 'bas'], ['I hold grudges', 'hor']]),
    K('Your dream home?', [['A penthouse full of light', 'ra'], ['A cosy house with a garden and cats', 'bas'], ['A farm by a river', 'osi'], ['A place always full of friends', 'hat']]),
    K('Pick a motto.', [['Love is stronger than death', 'isi'], ['Write it down', 'tho'], ['Everyone is judged fairly in the end', 'anu'], ['Defend what is yours', 'hor']]),
    K('Pick a gift.', [['Gold', 'ra'], ['A sword', 'hor'], ['A protective amulet', 'isi'], ['A musical instrument', 'hat']]),
    K('How do you deal with change?', [['Rebuild and grow again', 'osi'], ['Research it first', 'tho'], ['Accept it calmly', 'anu'], ['Stay home until it passes', 'bas']]),
  ],
  outcomes: [
    { key: 'ra', title: 'Ra', color: '#c49a2a', description: 'God of the sun, king of the gods. You are confident, energetic and the centre of every room. In Egyptian belief Ra sailed across the sky in a boat each day and travelled through the underworld each night, reborn every morning. You, too, always come back.' },
    { key: 'isi', title: 'Isis', color: '#3b4f8c', description: 'Goddess of magic, motherhood and healing. You are devoted, clever and resourceful. In myth, when her husband Osiris was murdered and scattered, Isis searched Egypt to gather him and brought him back to life. Nobody gives up less easily than you.' },
    { key: 'osi', title: 'Osiris', color: '#3f6b4a', description: 'God of the afterlife, resurrection and the fertile Nile. You are calm, forgiving and you have a gift for starting again. He is often painted with green skin, the colour of new growth and rebirth.' },
    { key: 'anu', title: 'Anubis', color: '#2b2633', description: 'Jackal-headed god of embalming and guide of the dead. You are fair, steady and unafraid of difficult moments. In the famous "weighing of the heart" scenes, like the Papyrus of Ani in the British Museum, Anubis weighs the heart against the feather of truth.' },
    { key: 'tho', title: 'Thoth', color: '#5b6b7a', description: 'Ibis-headed god of writing, wisdom and knowledge. You are curious, precise and always learning. Egyptians credited Thoth with inventing writing, and in the weighing of the heart he stands by with his palette, recording the verdict.' },
    { key: 'bas', title: 'Bastet', color: '#8b6b3a', description: 'Cat goddess of the home, protection and joy. You are independent, affectionate on your own terms and fiercely protective of your space. Her cult centre at Bubastis was famous, and cats were mummified in her honour by the thousand.' },
    { key: 'hor', title: 'Horus', color: '#8b2635', description: 'Falcon-headed god of the sky and kingship. You are ambitious, brave and you defend what is yours. The Eye of Horus, or wedjat, was one of the most popular protective amulets in ancient Egypt.' },
    { key: 'hat', title: 'Hathor', color: '#b5576b', description: 'Goddess of love, music, dance and joy. You are warm, fun and the reason the party happens. She is often shown with cow horns and a sun disk, and her worshippers played the sistrum, a sacred rattle, in her honour.' },
  ] },

/* 3. what is my aesthetic quiz (1K-10K) */
{ title: 'What Is My Aesthetic? Aesthetic Quiz', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'What is my aesthetic? Twelve questions match you with dark academia, light academia, cottagecore, old money, minimalist, Y2K, boho or grunge, plus the painter whose work shares your vibe.',
  questions: [
    K('Pick a Saturday.', [['A rainy day in an old library', 'dar'], ['A sunny picnic with a book of poems', 'lig'], ['Baking bread and picking flowers', 'cot'], ['Tennis, then brunch at the club', 'old']]),
    K('Pick a room.', [['White walls, one plant, nothing else', 'min'], ['Butterfly clips, glitter, a pink chair', 'y2k'], ['Rattan, rugs and plants everywhere', 'boh'], ['Band posters and a record player', 'gru']]),
    K('Pick a drink.', [['Black coffee', 'dar'], ['Herbal tea from the garden', 'cot'], ['Sparkling water', 'min'], ['A chai latte', 'boh']]),
    K('Pick shoes.', [['Ballet flats', 'lig'], ['Classic leather loafers', 'old'], ['Platform sneakers', 'y2k'], ['Worn combat boots', 'gru']]),
    K('Pick a playlist.', [['Classical, in a minor key', 'dar'], ['Soft acoustic', 'lig'], ['Lo-fi beats', 'min'], ['Early-2000s pop', 'y2k']]),
    K('Pick a holiday.', [['A cottage in the countryside', 'cot'], ['A summer house on the coast', 'old'], ['A festival in the desert', 'boh'], ['A road trip with no plan', 'gru']]),
    K('Pick a colour palette.', [['Burgundy, brown, black', 'dar'], ['Navy, cream, camel', 'old'], ['White, grey, beige', 'min'], ['Black, plaid, faded denim', 'gru']]),
    K('Pick an accessory.', [['A pearl hair clip', 'lig'], ['A straw basket', 'cot'], ['Tinted sunglasses', 'y2k'], ['Stacked bracelets', 'boh']]),
    K('Pick a film night.', [['A moody boarding-school drama', 'dar'], ['A teen comedy from 2004', 'y2k'], ['A period romance in the English countryside', 'cot'], ['An indie film about a band', 'gru']]),
    K('Pick a book.', [['Romantic poetry', 'lig'], ['A book about owning less', 'min'], ['A biography of a great family', 'old'], ['A travel memoir', 'boh']]),
    K('Your photos look like...', [['Candlelit desks and old books', 'dar'], ['Sunsets and houseplants', 'boh'], ['Sunlit museum steps', 'lig'], ['Blurry concert shots', 'gru']]),
    K('Pick a motto.', [['Slow down and grow something', 'cot'], ['Less, but better', 'min'], ['Quality never goes out of style', 'old'], ['More sparkle, please', 'y2k']]),
  ],
  outcomes: [
    { key: 'dar', title: 'Dark Academia', color: '#4a2f25', description: 'Old libraries, tweed, candlelight and a slightly tragic poem. You love knowledge, history and a moody atmosphere. Your painter: Caravaggio or Rembrandt, all deep shadows and single shafts of light.' },
    { key: 'lig', title: 'Light Academia', color: '#c9b48a', description: 'Sunlit cafés, linen, poetry in the park and museum afternoons. You are curious and romantic, but you prefer the bright side of learning. Your painter: Vermeer, with soft daylight falling through a window.' },
    { key: 'cot', title: 'Cottagecore', color: '#6b8a3a', description: 'Wildflowers, sourdough, linen dresses and a slower life. You love nature, handmade things and simple pleasures. Your painter: John Constable, with his English meadows, rivers and hay carts.' },
    { key: 'old', title: 'Old Money', color: '#2d3a55', description: 'Quiet luxury: navy, cream, good tailoring and no logos. You value quality, tradition and understatement. Your painter: John Singer Sargent, master of the effortlessly elegant portrait.' },
    { key: 'min', title: 'Minimalist', color: '#9a9a9a', description: 'Clean lines, calm spaces and only what you truly need. You find peace in simplicity and hate clutter. Your painter: Piet Mondrian, who reduced painting to lines and blocks of colour.' },
    { key: 'y2k', title: 'Y2K', color: '#d14f9a', description: 'Glitter, butterfly clips, low-rise jeans and a pop soundtrack. You are playful, nostalgic and you never take fashion too seriously. Your painter: Andy Warhol, the king of bright, bold pop culture.' },
    { key: 'boh', title: 'Boho', color: '#b5734a', description: 'Earth tones, rattan, plants, layered jewellery and a free spirit. You love travel, craft and a little bit of mysticism. Your painter: Alphonse Mucha, with his flowing hair, flowers and ornament.' },
    { key: 'gru', title: 'Grunge', color: '#3a3a3a', description: 'Flannel, combat boots, loud music and zero interest in looking perfect. You are honest, creative and a little rebellious. Your painter: Jean-Michel Basquiat, raw, energetic and impossible to tame.' },
  ] },

/* 4. what color is your aura (1K-10K) */
{ title: 'What Color Is Your Aura? Aura Color Quiz', lang: 'en', type: 'kisilik', category: 'yasam', published: true,
  description: 'What color is your aura? Twelve questions about how you think, love and recharge reveal your aura color: red, orange, yellow, green, blue, indigo, violet or pink. Just for fun.',
  questions: [
    K('How do you start your day?', [['A workout', 'red'], ['With a brand-new plan', 'ora'], ['Music and a big smile', 'yel'], ['A walk outside', 'gre']]),
    K('Friends come to you for...', [['A real heart-to-heart', 'blu'], ['Your strangely accurate gut feelings', 'ind'], ['Big-picture ideas', 'vio'], ['Kindness and a hug', 'pin']]),
    K('Pick a superpower.', [['Super strength', 'red'], ['Making anyone laugh', 'yel'], ['Reading emotions', 'blu'], ['Seeing the future', 'vio']]),
    K('Pick a place.', [['A busy new city', 'ora'], ['A forest', 'gre'], ['A quiet observatory at night', 'ind'], ['A flower garden', 'pin']]),
    K('Under stress you...', [['Get angry, then act', 'red'], ['Take a risk', 'ora'], ['Talk it out', 'blu'], ['Withdraw and reflect', 'ind']]),
    K('Your ideal job?', [['Entertainer or teacher', 'yel'], ['Doctor or gardener', 'gre'], ['Artist or founder', 'vio'], ['Nurse or carer', 'pin']]),
    K('Your weakness?', [['Impatience', 'red'], ['Perfectionism', 'gre'], ['People-pleasing', 'blu'], ['Being too sensitive', 'pin']]),
    K('Pick a hobby.', [['Travel', 'ora'], ['Dancing', 'yel'], ['Journaling or stargazing', 'ind'], ['Painting', 'vio']]),
    K('Pick a playlist.', [['High-energy workout', 'red'], ['Ambient and dreamy', 'ind'], ['Feel-good pop', 'yel'], ['Love songs', 'pin']]),
    K('Your dream weekend?', [['Skydiving', 'ora'], ['A long call with an old friend', 'blu'], ['Hiking and cooking', 'gre'], ['A museum and big conversations', 'vio']]),
    K('Pick a motto.', [['Go hard or go home', 'red'], ['Dream bigger', 'vio'], ['Say yes', 'ora'], ['Love wins', 'pin']]),
    K('What do you notice first in a room?', [['Who is fun', 'yel'], ['Who is sad', 'blu'], ['The plants and the light', 'gre'], ['The atmosphere', 'ind']]),
  ],
  outcomes: [
    { key: 'red', title: 'Red Aura', color: '#b3262e', description: 'Energetic, passionate and action-driven. You are brave, physical and you get things moving. In aura lore, red is the colour of vitality and willpower. Just watch the temper.' },
    { key: 'ora', title: 'Orange Aura', color: '#d0662a', description: 'Adventurous, creative and always up for something new. You thrive on change, risk and new people. Orange is the colour of courage and enthusiasm.' },
    { key: 'yel', title: 'Yellow Aura', color: '#c99a16', description: 'Bright, playful and optimistic. You lift every room you walk into and you make people laugh. Yellow is the colour of joy and sunshine.' },
    { key: 'gre', title: 'Green Aura', color: '#3f7a4a', description: 'Grounded, caring and growth-oriented. You love nature, you look after people and you are always improving something. Green is the colour of healing and balance.' },
    { key: 'blu', title: 'Blue Aura', color: '#2d5b8c', description: 'Calm, empathetic and deeply loyal. People trust you with their feelings, and you are the friend who always picks up the phone. Blue is the colour of peace and honest communication.' },
    { key: 'ind', title: 'Indigo Aura', color: '#3b3f8c', description: 'Intuitive, thoughtful and a little mysterious. You sense things before others do and you need quiet time to recharge. Indigo is the colour of intuition and inner wisdom.' },
    { key: 'vio', title: 'Violet Aura', color: '#5c3d7a', description: 'Visionary, imaginative and drawn to big ideas. You think about the future, art and meaning. Violet has long been linked with creativity and spirituality.' },
    { key: 'pin', title: 'Pink Aura', color: '#c4648a', description: 'Gentle, loving and generous. You care deeply, you forgive easily and you make people feel safe. Pink is the colour of tenderness and compassion. (Aura colours are a fun tradition, not science; take this one with a smile.)' },
  ] },

/* 5. which famous painting are you (niş; sanat kümesini ve "meaning" yazılarını besler) */
{ title: 'Which Famous Painting Are You?', lang: 'en', type: 'kisilik', category: 'sanat', published: true,
  description: 'Which famous painting are you: the Mona Lisa, The Starry Night, The Scream, The Kiss, Girl with a Pearl Earring, The Birth of Venus, The Great Wave or The Creation of Adam? Twelve questions to find your masterpiece.',
  questions: [
    K('Your vibe at a party?', [['A mysterious smile, saying little', 'mon'], ['Outside, looking at the stars', 'sta'], ['Overwhelmed, need some air', 'scr'], ['Wrapped up with my person', 'kis']]),
    K('How do you make an entrance?', [['A quick glance over my shoulder', 'pea'], ['Grandly, as if I arrived from the sea', 'ven'], ['Loud and unstoppable', 'wav'], ['With one gesture that changes everything', 'ada']]),
    K('Pick a colour.', [['Soft olive and brown', 'mon'], ['Blood orange', 'scr'], ['Ultramarine and yellow', 'pea'], ['Prussian blue', 'wav']]),
    K('Pick a texture.', [['Thick paint you can almost touch', 'sta'], ['Gold leaf', 'kis'], ['A seashell', 'ven'], ['Old plaster on a high ceiling', 'ada']]),
    K('People say you are...', [['Hard to read', 'mon'], ['Dreamy', 'sta'], ['Intriguing', 'pea'], ['Graceful', 'ven']]),
    K('Your inner life is...', [['A little anxious, very honest', 'scr'], ['All about love', 'kis'], ['Powerful and restless', 'wav'], ['Full of purpose', 'ada']]),
    K('Pick a city.', [['Paris', 'mon'], ['Vienna', 'kis'], ['The Hague', 'pea'], ['Rome', 'ada']]),
    K('Pick a landscape.', [['A village under a night sky', 'sta'], ['A fjord at sunset', 'scr'], ['A beach at dawn', 'ven'], ['The open sea', 'wav']]),
    K('Your flaw?', [['I keep everyone guessing', 'mon'], ['A little vain', 'ven'], ['I overthink', 'scr'], ['I take everything too seriously', 'ada']]),
    K('Pick a night.', [['Stargazing', 'sta'], ['People-watching in a quiet café', 'pea'], ['A romantic date', 'kis'], ['Watching a storm from the shore', 'wav']]),
    K('Pick a motto.', [['Let them wonder', 'mon'], ['Ride the wave', 'wav'], ['Look up', 'sta'], ['Reach out', 'ada']]),
    K('What do you want from art?', [['The truth, even if it hurts', 'scr'], ['A moment of connection', 'pea'], ['Beauty', 'kis'], ['A little magic', 'ven']]),
  ],
  outcomes: [
    { key: 'mon', title: 'The Mona Lisa', color: '#6b5a3e', description: 'Leonardo da Vinci, Louvre, Paris. You are calm, private and impossible to read completely. People keep coming back to figure you out, and you like it that way. Leonardo blurred the corners of her smile so it seems to change as you look; you have the same effect.' },
    { key: 'sta', title: 'The Starry Night', color: '#2d4a7a', description: 'Vincent van Gogh, MoMA, New York. You are a dreamer with a restless, beautiful inner world. You notice what others walk past and you feel everything deeply. Van Gogh painted it from an asylum window and invented the sleeping village below.' },
    { key: 'scr', title: 'The Scream', color: '#c4501f', description: 'Edvard Munch, National Museum, Oslo. You are honest, sensitive and you feel the world loudly. In Munch\'s notes the figure is not screaming at all; it is covering its ears against the scream of nature. You hear what others ignore.' },
    { key: 'kis', title: 'The Kiss', color: '#c49a2a', description: 'Gustav Klimt, Belvedere, Vienna. You are romantic, devoted and you see love as something golden and rare. Klimt covered the couple in real gold leaf; you, too, make love feel like something precious.' },
    { key: 'pea', title: 'Girl with a Pearl Earring', color: '#2d5b8c', description: 'Johannes Vermeer, Mauritshuis, The Hague. You are intriguing, quietly magnetic and you connect with people in a single look. She is not a portrait of anyone in particular, and somehow that makes her everyone\'s.' },
    { key: 'ven', title: 'The Birth of Venus', color: '#b5576b', description: 'Sandro Botticelli, Uffizi, Florence. You are graceful, a little magical and you make an entrance. Botticelli stretched Venus\'s neck and shoulder on purpose so she would look like a vision rather than a woman; you have that otherworldly glow.' },
    { key: 'wav', title: 'The Great Wave', color: '#1f4f7a', description: 'Katsushika Hokusai, woodblock print. You are powerful, energetic and you do not do things by halves. Behind all that force, there is a still centre, like the tiny Mount Fuji that stays calm beneath the wave.' },
    { key: 'ada', title: 'The Creation of Adam', color: '#8b6b3a', description: 'Michelangelo, Sistine Chapel, Vatican. You are purposeful, intense and always reaching for something bigger. Michelangelo left a gap between the two fingers; your whole life is about crossing that last small distance.' },
  ] },
]

let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/en-testler-4.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
