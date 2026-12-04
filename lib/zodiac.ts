import { BURCLAR, aci, uyumPuani, type Burc, type Aci, type UyumPuani } from '@/lib/burclar'

/*
  English zodiac compatibility (/en/zodiac-compatibility). Same signs, same angles and the same
  scores as the Turkish pages (lib/burclar.ts); only the words are English. Turkish pair page
  /burc-uyumu/koc-akrep <-> English /en/zodiac-compatibility/aries-scorpio (hreflang).
*/

export type Sign = {
  tr: Burc; slug: string; name: string; dates: string; element: 'fire' | 'earth' | 'air' | 'water'
  modality: 'cardinal' | 'fixed' | 'mutable'; ruler: string; traits: string; inLove: string; weakness: string
}

const EN: Record<string, Omit<Sign, 'tr' | 'element' | 'modality'>> = {
  koc: { slug: 'aries', name: 'Aries', dates: 'March 21 - April 19', ruler: 'Mars', traits: 'bold, impulsive and competitive',
    inLove: 'Aries is the one who makes the first move; it brings excitement, honesty and passion to a relationship.', weakness: 'impatience and a temper that flares fast' },
  boga: { slug: 'taurus', name: 'Taurus', dates: 'April 20 - May 20', ruler: 'Venus', traits: 'loyal, patient and pleasure-loving',
    inLove: 'Taurus moves slowly but surely; once it trusts you, it is deeply loyal, affectionate and generous.', weakness: 'stubbornness and resistance to change' },
  ikizler: { slug: 'gemini', name: 'Gemini', dates: 'May 21 - June 20', ruler: 'Mercury', traits: 'curious, talkative and witty',
    inLove: 'Gemini looks for a meeting of minds first; good conversation, humour and surprises keep it interested.', weakness: 'indecision and getting bored quickly' },
  yengec: { slug: 'cancer', name: 'Cancer', dates: 'June 21 - July 22', ruler: 'the Moon', traits: 'emotional, protective and family-minded',
    inLove: 'Cancer builds a home in love; it protects and nurtures its partner and brings deep emotional security.', weakness: 'touchiness and retreating into its shell' },
  aslan: { slug: 'leo', name: 'Leo', dates: 'July 23 - August 22', ruler: 'the Sun', traits: 'generous, proud and charismatic',
    inLove: 'Leo is generous and romantic; it treats its partner like royalty and expects admiration and loyalty in return.', weakness: 'pride and the need for attention' },
  basak: { slug: 'virgo', name: 'Virgo', dates: 'August 23 - September 22', ruler: 'Mercury', traits: 'meticulous, hard-working and helpful',
    inLove: 'Virgo shows love through small, thoughtful acts; its care is practical and its commitment quiet but real.', weakness: 'a critical streak and overthinking' },
  terazi: { slug: 'libra', name: 'Libra', dates: 'September 23 - October 22', ruler: 'Venus', traits: 'graceful, diplomatic and harmony-seeking',
    inLove: 'Libra seeks balance and elegance; romantic gestures, kindness and a sense of fairness make it a lovely partner.', weakness: 'indecision and avoiding conflict' },
  akrep: { slug: 'scorpio', name: 'Scorpio', dates: 'October 23 - November 21', ruler: 'Pluto and Mars', traits: 'passionate, mysterious and determined',
    inLove: 'Scorpio never loves halfway; it forms an intense, loyal bond and expects the same honesty back.', weakness: 'jealousy and finding it hard to forgive' },
  yay: { slug: 'sagittarius', name: 'Sagittarius', dates: 'November 22 - December 21', ruler: 'Jupiter', traits: 'free-spirited, optimistic and adventurous',
    inLove: 'Sagittarius wants a travel companion; its cheerfulness, honesty and appetite for discovery keep things moving.', weakness: 'love of freedom and fear of being tied down' },
  oglak: { slug: 'capricorn', name: 'Capricorn', dates: 'December 22 - January 19', ruler: 'Saturn', traits: 'disciplined, ambitious and responsible',
    inLove: 'Capricorn is cautious at first, but once committed it thinks long term; reliable, steady and protective.', weakness: 'difficulty showing feelings and burying itself in work' },
  kova: { slug: 'aquarius', name: 'Aquarius', dates: 'January 20 - February 18', ruler: 'Uranus and Saturn', traits: 'original, independent and inventive',
    inLove: 'Aquarius becomes a friend first; it stays loyal to someone who respects its freedom and shares its ideas.', weakness: 'seeming distant and dodging emotional talks' },
  balik: { slug: 'pisces', name: 'Pisces', dates: 'February 19 - March 20', ruler: 'Neptune and Jupiter', traits: 'sensitive, dreamy and compassionate',
    inLove: 'Pisces is romantic and selfless; it reads its partner intuitively and brings a poetic depth to love.', weakness: 'escaping reality and struggling to set boundaries' },
}
const EL = { 'ateş': 'fire', toprak: 'earth', hava: 'air', su: 'water' } as const
const MOD = { 'öncü': 'cardinal', sabit: 'fixed', 'değişken': 'mutable' } as const

export const SIGNS: Sign[] = BURCLAR.map(b => ({ ...EN[b.slug], tr: b, element: EL[b.element], modality: MOD[b.nitelik] }))
export const signBySlug = (s: string) => SIGNS.find(x => x.slug === s) ?? null
export const signOf = (b: Burc) => SIGNS.find(x => x.tr === b)!
const idx = (s: Sign) => SIGNS.indexOf(s)

export const pairSlug = (a: Sign, b: Sign) => (idx(a) <= idx(b) ? `${a.slug}-${b.slug}` : `${b.slug}-${a.slug}`)
export function parsePair(s: string): [Sign, Sign] | null {
  const p = s.split('-'); if (p.length !== 2) return null
  const a = signBySlug(p[0]), b = signBySlug(p[1]); return a && b ? [a, b] : null
}
export const ALL_PAIRS: [Sign, Sign][] = SIGNS.flatMap((a, i) => SIGNS.slice(i).map(b => [a, b] as [Sign, Sign]))
export const scores = (a: Sign, b: Sign): UyumPuani => uyumPuani(a.tr, b.tr)

export function label(p: number) {
  if (p >= 88) return 'Highly compatible'
  if (p >= 75) return 'Compatible'
  if (p >= 60) return 'Balanced, takes work'
  return 'Challenging but rewarding'
}

const ANGLE: Record<Aci, (a: Sign, b: Sign) => string> = {
  ayni: a => `Two ${a.name}s together are like looking into a mirror. You enjoy the same things and get annoyed by the same things, which feels wonderfully easy at first. The catch is that you also share the same weaknesses, and nobody balances the other out.`,
  komsu: (a, b) => `${a.name} and ${b.name} sit side by side on the zodiac wheel, yet they see the world from very different places. Each knows something the other has not learned yet, so this relationship is often about learning from each other.`,
  altmislik: (a, b) => `${a.name} and ${b.name} form a sextile, one of astrology's friendly aspects. Their elements feed each other: one brings the spark or the idea, the other helps it grow. They get along easily and simply enjoy each other's company.`,
  kare: (a, b) => `${a.name} and ${b.name} form a square, the aspect astrologers associate with the most friction. Both are strong characters, but their needs pull in different directions. It is not an easy match, yet with effort it can be one of the most growth-filled.`,
  ucgen: (a, b) => `${a.name} and ${b.name} are both ${a.element} signs, which makes them a trine, traditionally the most harmonious aspect. You understand each other without explanations and move at a similar rhythm. The only risk is getting too comfortable.`,
  yuzellilik: (a, b) => `${a.name} and ${b.name} form a quincunx, an odd aspect that is neither harmonious nor opposed. You have little in common, which can create real curiosity and attraction. This match asks both of you to bend your habits a little.`,
  karsit: (a, b) => `${a.name} and ${b.name} sit opposite each other on the zodiac wheel, and opposites attract: each sees in the other what it lacks. The pull between them is strong. When they find balance they complete each other beautifully; when they do not, the tug of war never ends.`,
}
const ELEMENT: Record<string, string> = {
  'fire-fire': 'Two fire signs never let the room go cold: passion, excitement and adventure are guaranteed. But both like to lead, so arguments about who is right can flare up quickly.',
  'air-fire': 'Air feeds fire: the air sign\'s ideas and humour meet the fire sign\'s courage, and the pair builds a lively, social and fun life together.',
  'earth-fire': 'Fire moves fast, earth moves slowly. Fire brings excitement, earth brings a steady routine. The difference either completes them or keeps testing their patience.',
  'fire-water': 'Fire and water attract strongly but balance with difficulty: the fire sign\'s bluntness can hurt the water sign, and the water sign\'s moods can dampen the fire.',
  'earth-earth': 'Two earth signs build a relationship on trust, stability and shared goals. Planning a home and a future comes naturally; what they may lack is a little spontaneity.',
  'earth-water': 'Water nourishes earth, and earth gives water a shape. The water sign\'s emotional depth and the earth sign\'s reliability make a warm, protective and lasting bond.',
  'air-earth': 'Earth thinks in concrete terms, air in abstractions. Air wants ideas and change, earth wants security. Once they learn each other\'s language, they make an interesting partnership.',
  'air-air': 'Two air signs never run out of things to say. Ideas, friends and freedom fuel this relationship; emotional depth sometimes stays in the background.',
  'air-water': 'Air thinks with logic, water with feelings. Air may find water too emotional and water may find air too distant, but each can teach the other what it is missing.',
  'water-water': 'Two water signs understand each other without words. They form an intuitive, caring and deep bond, and they ride the emotional waves together.',
}
const MODALITY: Record<string, string> = {
  'cardinal-cardinal': 'You are both cardinal signs: you like to start things, decide and lead. Two captains on one ship need to agree on who steers.',
  'cardinal-fixed': 'The cardinal sign starts things and the fixed sign sustains them. One brings new ideas, the other makes them last; with the right division of roles, you are a strong team.',
  'cardinal-mutable': 'The cardinal sign sets the direction and the mutable sign adapts. That flexibility makes life easier, as long as the mutable partner does not keep putting its own wishes last.',
  'fixed-fixed': 'You are both fixed signs: loyal, determined and stubborn. Once committed you do not let go easily, but when you disagree, neither of you backs down.',
  'fixed-mutable': 'The fixed sign brings stability, the mutable sign flexibility. One lays the foundation, the other brings movement to it.',
  'mutable-mutable': 'You are both mutable signs: adaptable, easy-going and open to new things. Life flows along; just make sure one of you is willing to say "let\'s decide".',
}
const ADVICE: Record<Aci, string> = {
  ayni: 'Instead of mirroring each other, cultivate a few separate interests; bringing something new into the relationship keeps you both lively.',
  komsu: 'Treat your differences as a chance to learn rather than something to criticise. What comes easily to one of you is the other\'s growth area.',
  altmislik: 'Your harmony is natural; protect it with shared plans and small rituals. Trying new things together strengthens the bond.',
  kare: 'Focus on agreeing rather than winning. Talk less about who is right and more about what each of you needs.',
  ucgen: 'When everything flows this easily, do not take the relationship for granted; keep surprising each other.',
  yuzellilik: 'Approach each other\'s world with curiosity and make small compromises; a shared hobby or routine fills the gap.',
  karsit: 'Take turns stepping into each other\'s world: sometimes spend time in theirs, sometimes in yours.',
}
const key = (x: string, y: string, order: string[]) => [x, y].sort((p, q) => order.indexOf(p) - order.indexOf(q)).join('-')

export function pairText(a: Sign, b: Sign) {
  const t = aci(a.tr, b.tr)
  const same = a === b
  const els = [a.element, b.element]
  const strengths: string[] = []
  const challenges: string[] = []
  if (a.element === b.element) strengths.push('Sharing an element, they naturally understand each other\'s rhythm.')
  if (t === 'altmislik' || t === 'ucgen') strengths.push('They get along easily; small disagreements get solved before they grow.')
  if (t === 'karsit') strengths.push('They complete each other, and the attraction between them is strong.')
  if (els.includes('air')) strengths.push('They talk things through; conversation is this pair\'s greatest strength.')
  if (els.includes('earth')) strengths.push('Shared goals and concrete plans give the relationship security.')
  if (els.includes('water')) strengths.push('Emotional depth and intuition bring warmth.')
  if (els.includes('fire')) strengths.push('Passion and excitement keep things from getting dull.')
  if (t === 'kare') challenges.push('Their needs pull in different directions; small issues can turn into power struggles.')
  if (t === 'yuzellilik') challenges.push('With little in common, understanding each other takes time.')
  if (t === 'karsit') challenges.push('The same differences that attract them can also cause conflict.')
  if (same || t === 'ucgen') challenges.push('Being alike, they share their weak spots too; neither balances the other.')
  if (a.modality === 'fixed' && b.modality === 'fixed') challenges.push('Both are stubborn; backing down does not come easily.')
  if (a.modality === 'cardinal' && b.modality === 'cardinal') challenges.push('Both like to lead; it needs to be clear who decides what.')
  challenges.push(same ? `The shared risk for two ${a.name}s: ${a.weakness}.` : `${a.name}'s ${a.weakness} and ${b.name}'s ${b.weakness} can strain the relationship.`)
  return {
    intro: ANGLE[t](a, b),
    element: ELEMENT[key(a.element, b.element, ['air', 'earth', 'fire', 'water'])] ?? ELEMENT[key(a.element, b.element, ['fire', 'earth', 'air', 'water'])],
    modality: MODALITY[key(a.modality, b.modality, ['cardinal', 'fixed', 'mutable'])],
    inLove: same ? [a.inLove] : [a.inLove, b.inLove],
    strengths: strengths.slice(0, 4), challenges: challenges.slice(0, 4), advice: ADVICE[t],
  }
}

export function signRanking(a: Sign) {
  return SIGNS.map(b => ({ b, p: scores(a, b) })).sort((x, y) => y.p.genel - x.p.genel || y.p.ask - x.p.ask)
}
