/*
  English life path numbers: /en/life-path-number and /en/life-path-number/<1-9, 11, 22, 33>.
  Same calculation as lib/yasamYolu.ts (day, month and year reduced separately, master numbers kept).
*/
import { yasamYoluHesapla } from '@/lib/yasamYolu'

export type LifePath = {
  no: number; name: string; slug: string; keywords: string[]
  summary: string; love: string; career: string; strengths: string[]; challenges: string[]; compatible: number[]
}

export const LIFE_PATHS: LifePath[] = [
  { no: 1, name: 'The Leader', slug: '1', keywords: ['independence', 'initiative', 'willpower', 'courage'],
    summary: 'Life path 1 people are pioneers. They want to blaze their own trail, start things and lead rather than follow. Determined, brave and independent, they rarely rest until an idea they believe in becomes real.',
    love: 'In love, a 1 is passionate and protective but values freedom. They are drawn to partners who stand on their own two feet. Relationships flourish once they learn to share control.',
    career: 'Entrepreneurship, management, founding a business and any field that rewards innovation. Working under rigid rules wears a 1 out quickly.',
    strengths: ['Determination', 'Self-confidence', 'Original ideas', 'Leadership'], challenges: ['Stubbornness', 'Impatience', 'Difficulty asking for help'], compatible: [3, 5, 6] },
  { no: 2, name: 'The Peacemaker', slug: '2', keywords: ['harmony', 'diplomacy', 'sensitivity', 'cooperation'],
    summary: 'Life path 2 people are natural peacemakers. They bring people together, soften tension and sense what others feel with ease. They tend to shine behind the scenes rather than centre stage.',
    love: 'Romantic, loyal and caring. Harmony and closeness mean everything; they may put their own needs aside to avoid conflict. Learning to value themselves leads to their best relationships.',
    career: 'Counselling, psychology, HR, diplomacy, teaching, music and any role built on teamwork.',
    strengths: ['Empathy', 'Patience', 'Diplomacy', 'Loyalty'], challenges: ['Over-sensitivity', 'Indecision', 'Trouble saying no'], compatible: [4, 6, 8] },
  { no: 3, name: 'The Creative', slug: '3', keywords: ['expression', 'creativity', 'joy', 'communication'],
    summary: 'Life path 3 people are born to express themselves, whether by talking, writing, drawing or performing. Witty, social and optimistic, they light up any room they walk into.',
    love: 'Fun, flirtatious and romantic. Dull routines dim their spark; they want a partner to laugh and try new things with. Talking about deep feelings can sometimes be harder for them.',
    career: 'Art, writing, design, communications, advertising, acting, social media and teaching.',
    strengths: ['Creativity', 'Communication', 'Humour', 'Optimism'], challenges: ['Scattered energy', 'Superficiality', 'Sensitivity to criticism'], compatible: [1, 5, 7] },
  { no: 4, name: 'The Builder', slug: '4', keywords: ['order', 'hard work', 'stability', 'reliability'],
    summary: 'Life path 4 people build solid foundations. Disciplined, organised and hardworking, they keep their word. Rather than dreaming of shortcuts, they prefer building lasting things step by step.',
    love: 'A loyal, dependable and serious partner who shows love through actions more than words. They want a long, secure relationship; sudden changes unsettle them.',
    career: 'Engineering, architecture, finance, law, project management and any work that creates order.',
    strengths: ['Discipline', 'Honesty', 'Patience', 'Practicality'], challenges: ['Rigidity', 'Resistance to change', 'Overworking'], compatible: [2, 7, 8] },
  { no: 5, name: 'The Free Spirit', slug: '5', keywords: ['freedom', 'adventure', 'change', 'curiosity'],
    summary: 'Life path 5 people chase freedom. New places, new people and new experiences feed them. They adapt easily; change that scares others excites them.',
    love: 'Magnetic, adventurous and passionate. They are not afraid of commitment, but they are afraid of feeling caged. With a partner who gives them space and joins their adventures, they are very happy.',
    career: 'Travel, journalism, sales, marketing, tourism, entrepreneurship and anything far from routine.',
    strengths: ['Adaptability', 'Courage', 'Curiosity', 'Energy'], challenges: ['Restlessness', 'Fear of commitment', 'Excess'], compatible: [1, 3, 7] },
  { no: 6, name: 'The Nurturer', slug: '6', keywords: ['responsibility', 'love', 'family', 'care'],
    summary: 'Life path 6 people are protective and caring. They feel a strong responsibility toward family, friends and community and are happiest when helping others. Beauty, harmony and a warm home matter to them.',
    love: 'Loving, devoted and generous. Building a family and a lasting relationship is precious to them. They need to avoid smothering their partner and remember their own needs.',
    career: 'Healthcare, teaching, social work, counselling, interior design, cooking and any caring profession.',
    strengths: ['Compassion', 'Responsibility', 'Loyalty', 'An eye for beauty'], challenges: ['Over-giving', 'Controlling tendencies', 'Perfectionism'], compatible: [1, 2, 9] },
  { no: 7, name: 'The Seeker', slug: '7', keywords: ['wisdom', 'analysis', 'introspection', 'intuition'],
    summary: 'Life path 7 people are deep thinkers in search of truth. Curious, analytical and intuitive, they get bored by small talk. They need time alone to think and recharge.',
    love: 'They may seem selective or distant, but they bond deeply with someone they trust. They want an intellectual connection and a partner who respects their space.',
    career: 'Science, research, academia, software, philosophy, psychology, writing and specialist fields.',
    strengths: ['Analytical mind', 'Intuition', 'Depth', 'Independence'], challenges: ['Aloofness', 'Scepticism', 'Isolating themselves'], compatible: [3, 4, 5] },
  { no: 8, name: 'The Achiever', slug: '8', keywords: ['power', 'success', 'authority', 'abundance'],
    summary: 'Life path 8 people are ambitious and strong. They set goals, make plans and work hard for material success. Natural organisers with an air of authority, they are built to lead big projects.',
    love: 'Protective, generous and loyal, drawn to strong and confident partners. When they give their relationship the same attention they give their work, it becomes balanced and lasting.',
    career: 'Business, management, finance, law, real estate and large organisations.',
    strengths: ['Ambition', 'Leadership', 'Determination', 'Organisation'], challenges: ['Workaholism', 'Control', 'Materialism'], compatible: [2, 4, 6] },
  { no: 9, name: 'The Humanitarian', slug: '9', keywords: ['compassion', 'idealism', 'generosity', 'wisdom'],
    summary: 'Life path 9 people want to make the world a better place. Compassionate, generous and idealistic, they feel others\' pain as their own. As the last single digit, they carry a little of every number.',
    love: 'Romantic, understanding and giving, they long for a grand, soulful love. Letting go of past relationships and voicing their own needs are among their life lessons.',
    career: 'Art, non-profits, healthcare, education, law, international work and anything that touches people\'s lives.',
    strengths: ['Compassion', 'Generosity', 'Vision', 'Tolerance'], challenges: ['Self-sacrifice', 'Dwelling on the past', 'Disillusionment'], compatible: [3, 6, 9] },
  { no: 11, name: 'Master Number 11: The Intuitive', slug: '11', keywords: ['intuition', 'inspiration', 'insight', 'sensitivity'],
    summary: 'Life path 11 is one of the three master numbers. 11s have powerful intuition and a gift for inspiring others; they often see what others miss. They carry the sensitivity of the 2 in a more intense form, which makes them both highly gifted and highly sensitive.',
    love: 'They seek a deep, spiritual connection and sense their partner\'s feelings instantly, which makes them understanding but easily drained. They shine in a relationship where they feel safe.',
    career: 'Art, counselling, teaching, therapy, writing and inspiring or spiritual work.',
    strengths: ['Intuition', 'Inspiration', 'Creativity', 'Empathy'], challenges: ['Anxiety', 'Over-sensitivity', 'Self-doubt'], compatible: [2, 4, 22] },
  { no: 22, name: 'Master Number 22: The Master Builder', slug: '22', keywords: ['vision', 'building', 'power', 'practical idealism'],
    summary: 'Life path 22 is often called the most powerful number in numerology. 22s can turn big dreams into reality, combining the vision of 11 with the discipline of 4. They are dreamers and doers at once.',
    love: 'A reliable, loyal and supportive partner. Big goals can make them forget to make time for love; with someone who shares their vision, they form a formidable team.',
    career: 'Architecture, engineering, large-scale projects, non-profits, politics and building institutions.',
    strengths: ['Vision', 'Discipline', 'Leadership', 'Practical intelligence'], challenges: ['Pressure', 'Perfectionism', 'Burnout'], compatible: [4, 6, 11] },
  { no: 33, name: 'Master Number 33: The Master Teacher', slug: '33', keywords: ['compassion', 'healing', 'teaching', 'devotion'],
    summary: 'Life path 33 is a rare master number. 33s live the care of the 6 on a larger scale: they feel a strong pull to guide, heal and teach others. Love and service sit at the centre of their lives.',
    love: 'Deeply loving and selfless, they support their partner unconditionally. Learning to set boundaries and not neglect themselves is essential.',
    career: 'Teaching, healthcare, therapy, social work, the arts and any field that guides people.',
    strengths: ['Compassion', 'Wisdom', 'Devotion', 'Inspiring others'], challenges: ['Self-neglect', 'Over-responsibility', 'Perfectionism'], compatible: [6, 9, 22] },
]

export const pathBySlug = (slug: string) => LIFE_PATHS.find(p => p.slug === slug) ?? null

export function lifePath(iso: string) {
  const r = yasamYoluHesapla(iso)
  return { day: r.gun, month: r.ay, year: r.yil, yearDigits: r.yilToplam, steps: r.adimlar, path: LIFE_PATHS.find(p => p.no === r.sayi.no)! }
}
