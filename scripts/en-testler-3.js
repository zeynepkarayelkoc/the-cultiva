// İngilizce testler, 3. dalga (Kasım 2026): Hogwarts house + Lord of the Rings karakter testi.
// Resmi olmayan hayran testleri; görsel yok, kitaplardan alıntı yok.
// node scripts/en-testler-3.js -> en-testler-3.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

const TESTLER = [
{ title: 'Which Hogwarts House Am I? Sorting Quiz', lang: 'en', type: 'kisilik', category: 'sinema', published: true,
  description: 'Which Hogwarts house am I: Gryffindor, Hufflepuff, Ravenclaw or Slytherin? Twelve everyday questions sort you into your house. An unofficial fan quiz, not affiliated with Warner Bros. or Wizarding World.',
  questions: [
    K('It is your first day somewhere new. You...', [['Introduce yourself to everyone', 'gry'], ['Find the person sitting alone and say hi', 'huf'], ['Quietly figure out how everything works', 'rav'], ['Work out who is worth knowing', 'sly']]),
    K('Pick a quality you admire most.', [['Loyalty', 'huf'], ['Curiosity', 'rav'], ['Ambition', 'sly'], ['Courage', 'gry']]),
    K('You find a locked door in an old castle. You...', [['Try to open it right now', 'gry'], ['Look for clues about what is behind it', 'rav'], ['Check nobody is watching, then find the key', 'sly'], ['Go and get your friends first', 'huf']]),
    K('Your friends rely on you for...', [['A clever solution', 'rav'], ['A plan that actually works', 'sly'], ['Standing up for them', 'gry'], ['Always being there', 'huf']]),
    K('Which subject would you love?', [['Herbology', 'huf'], ['Defence Against the Dark Arts', 'gry'], ['Potions', 'sly'], ['Charms', 'rav']]),
    K('What would hurt your pride most?', [['Being called a coward', 'gry'], ['Being called ordinary', 'sly'], ['Being called selfish', 'huf'], ['Being called stupid', 'rav']]),
    K('Pick a weekend.', [['A long day of reading', 'rav'], ['An adventure with a little danger', 'gry'], ['Cooking for friends', 'huf'], ['Networking at an exclusive event', 'sly']]),
    K('In a group project you...', [['Make sure everyone does their part fairly', 'huf'], ['Take the lead', 'sly'], ['Do the research nobody else wants to do', 'rav'], ['Volunteer for the scary presentation', 'gry']]),
    K('Pick an element.', [['Fire', 'gry'], ['Earth', 'huf'], ['Air', 'rav'], ['Water', 'sly']]),
    K('You see someone cheating in an exam. You...', [['Call it out on the spot', 'gry'], ['Keep the information. It might be useful', 'sly'], ['Tell them quietly afterwards that it is not fair', 'huf'], ['Wonder why the exam was so easy to cheat on', 'rav']]),
    K('Your dream future?', [['Discovering something no one knew', 'rav'], ['Power and influence', 'sly'], ['A warm home full of friends', 'huf'], ['A life full of adventures', 'gry']]),
    K('How do you want to be remembered?', [['As kind', 'huf'], ['As brave', 'gry'], ['As brilliant', 'rav'], ['As great', 'sly']]),
  ],
  outcomes: [
    { key: 'gry', title: 'Gryffindor', color: '#7f1d1d', description: 'Brave, daring and quick to act. You stand up for what is right, even when it is scary, and you would rather try and fail than never try. Your challenge: think before you leap, at least sometimes. Colours: scarlet and gold. Element: fire.' },
    { key: 'huf', title: 'Hufflepuff', color: '#a16207', description: 'Loyal, kind and hard-working. You value fairness, you look after people and you never give up on a friend. Hufflepuffs are often underestimated, which is a mistake. Colours: yellow and black. Element: earth.' },
    { key: 'rav', title: 'Ravenclaw', color: '#1e3a8a', description: 'Curious, clever and creative. You love ideas, puzzles and learning for its own sake, and you are not afraid to be a little different. Your challenge: life is not only in your head. Colours: blue and bronze. Element: air.' },
    { key: 'sly', title: 'Slytherin', color: '#14532d', description: 'Ambitious, resourceful and determined. You know what you want and you have a plan to get it. Slytherins get a bad reputation, but loyalty to your own and a talent for leadership are real strengths. Colours: green and silver. Element: water.' },
  ] },

{ title: 'Which Lord of the Rings Character Are You?', lang: 'en', type: 'kisilik', category: 'sinema', published: true,
  description: 'Which Lord of the Rings character are you: Frodo, Sam, Gandalf, Aragorn, Legolas, Gimli, Galadriel or Eowyn? Twelve questions to find your place in Middle-earth. An unofficial fan quiz.',
  questions: [
    K('Your ideal home?', [['A cosy hole in a green hill', 'sam'], ['Wherever the road takes me', 'gan'], ['A forest of ancient trees', 'leg'], ['Deep halls of stone', 'gim']]),
    K('Your friends see you as...', [['The one carrying a burden nobody else could', 'fro'], ['The wise one', 'gan'], ['The leader they would follow anywhere', 'ara'], ['The one nobody can tell what to do', 'eow']]),
    K('Pick a weapon (or tool).', [['A bow', 'leg'], ['An axe', 'gim'], ['A sword passed down through generations', 'ara'], ['A garden spade', 'sam']]),
    K('Your biggest strength?', [['Patience', 'gan'], ['Endurance', 'fro'], ['Wisdom', 'gal'], ['Courage', 'eow']]),
    K('A long journey is ahead. You feel...', [['Afraid, but I will go anyway', 'fro'], ['Excited, I was born for this', 'leg'], ['Calm. I have seen many journeys', 'gal'], ['Ready to prove everyone wrong', 'eow']]),
    K('Your flaw?', [['I carry too much alone', 'fro'], ['I can be stubborn and proud', 'gim'], ['I doubt whether I am good enough to lead', 'ara'], ['I am easily tempted by power', 'gal']]),
    K('Pick a meal.', [['Second breakfast', 'sam'], ['A hearty roast and a pint', 'gim'], ['Elven bread on the road', 'leg'], ['Whatever we can find. There is no time', 'ara']]),
    K('In a crisis you...', [['Know exactly what to do, but keep it to yourself until the right moment', 'gan'], ['Step forward and lead', 'ara'], ['Ride into battle against all advice', 'eow'], ['Never leave your friend\'s side', 'sam']]),
    K('What do you value most?', [['Home', 'fro'], ['Friendship across differences', 'gim'], ['Freedom to choose my own path', 'eow'], ['Seeing far ahead', 'gal']]),
    K('People are surprised that you...', [['Are much braver than you look', 'fro'], ['Have a sense of humour', 'gan'], ['Are gentle', 'gim'], ['Notice everything', 'leg']]),
    K('Pick a place in Middle-earth.', [['The Shire', 'sam'], ['Rivendell', 'gan'], ['Lothlorien', 'gal'], ['Rohan', 'eow']]),
    K('Your motto?', [['Even the smallest person can change the future', 'gal'], ['A friend in need is a friend indeed', 'sam'], ['Hope is worth fighting for', 'ara'], ['Stay sharp, stay light', 'leg']]),
  ],
  outcomes: [
    { key: 'fro', title: 'Frodo Baggins', color: '#3f6b4a', description: 'Quiet, gentle and far stronger than anyone expects. You take on burdens others would refuse, and you keep going long after most people would stop. Just remember you do not have to carry everything alone.' },
    { key: 'sam', title: 'Samwise Gamgee', color: '#7a5a2a', description: 'Loyal, warm and endlessly dependable. You are the friend who shows up, stays and carries the other person when they cannot go on. Many readers think you are the real hero of the story, and they may be right.' },
    { key: 'gan', title: 'Gandalf', color: '#6b6b70', description: 'Wise, patient and a little mysterious. You see the bigger picture, you give the right advice at the right moment and you have a sharp sense of humour. You arrive precisely when you mean to.' },
    { key: 'ara', title: 'Aragorn', color: '#3b4a5b', description: 'A reluctant but natural leader. You are humble, brave and you put others first. You may doubt yourself, but when it matters, people follow you without question.' },
    { key: 'leg', title: 'Legolas', color: '#5a7a3a', description: 'Graceful, sharp-eyed and light on your feet. You notice details everyone else misses and you stay calm when things get wild. Your friendship with someone completely different from you is one of your best stories.' },
    { key: 'gim', title: 'Gimli', color: '#8b4a2a', description: 'Proud, funny and fiercely loyal. You can be stubborn and loud, but your heart is enormous, and once you call someone a friend, it is for life.' },
    { key: 'gal', title: 'Galadriel', color: '#b5a46a', description: 'Wise, powerful and deeply perceptive. You see into people and into the future, and you know the hardest test is resisting the power you could have. People find you both inspiring and a little intimidating.' },
    { key: 'eow', title: 'Eowyn', color: '#8b6b3a', description: 'Brave, independent and tired of being told to wait. You fight for your own path and you surprise everyone who underestimated you. Your courage is not loud, it is unstoppable.' },
  ] },
]

let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say))
}
if (!hata) require('fs').writeFileSync(__dirname + '/en-testler-3.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
