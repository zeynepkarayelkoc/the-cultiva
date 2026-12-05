/*
  English overlay for the tema kartı pages: /en/tarot-birth-card and /en/tarot-birth-card/<slug>.
  Same numbers, same calculation and same images as lib/temaKarti.ts; each card is paired with its
  Turkish page via hreflang (/tema-karti/<no>-<kart>).
*/
import { KARTLAR, temaHesapla } from '@/lib/temaKarti'

export type BirthCard = {
  no: number; name: string; slug: string; trSlug: string; image: string
  keywords: string[]; personal: string; relationship: string; shadow: string; advice: string
}

type Metin = Omit<BirthCard, 'no' | 'name' | 'slug' | 'trSlug' | 'image'>

const EN: Record<number, Metin> = {
  0: { keywords: ['new beginnings', 'freedom', 'courage', 'curiosity'],
    personal: 'The Fool walks toward the edge of a cliff with a small bundle and a white rose. If The Fool is your birth card, you are not afraid to start over or step into the unknown. You follow curiosity more than plans, and you look at life as if seeing everything for the first time.',
    relationship: 'If your relationship card is The Fool, your bond is spontaneous, playful and adventurous. Trying new things together keeps you close. For the energy to last, it helps to talk now and then about where you are heading together.',
    shadow: 'Leaping without looking, avoiding responsibility, chasing new beginnings and never finishing anything.',
    advice: 'Keep your courage, but glance down once before you jump.' },
  1: { keywords: ['willpower', 'skill', 'focus', 'action'],
    personal: 'The Magician stands at a table with the symbols of all four suits: everything he needs is already there. If The Magician is your birth card, you are good at turning ideas into reality. You are persuasive, resourceful and determined; when you truly want something, you find a way.',
    relationship: 'If your relationship card is The Magician, there is strong chemistry between you and a shared urge to build something. One or both of you brings initiative. The bond stays strong when words and intentions are clear.',
    shadow: 'Using talent to manipulate, making promises you do not keep, style over substance.',
    advice: 'Your power shows up when you focus. Don\'t scatter it.' },
  2: { keywords: ['intuition', 'mystery', 'inner knowing', 'stillness'],
    personal: 'The High Priestess sits quietly between two pillars in front of a veil. If she is your birth card, your intuition is strong and you hear what people leave unsaid. You may seem calm and private on the outside while carrying a rich inner world.',
    relationship: 'If your relationship card is The High Priestess, you share a deep bond that often works without words. You can read each other with a glance. But if too much goes unsaid, distance can creep in; silence is not always agreement.',
    shadow: 'Hiding feelings, keeping people at arm\'s length, trying to solve everything alone.',
    advice: 'Trust your inner voice, and sometimes say it out loud.' },
  3: { keywords: ['abundance', 'nurturing', 'creativity', 'nature'],
    personal: 'The Empress sits on a comfortable throne in a field of ripening wheat. If she is your birth card, you are caring, creative and open to life\'s pleasures. You know how to help people grow and how to turn any place into a home.',
    relationship: 'If your relationship card is The Empress, your bond is warm, nurturing and oriented toward building a home. You feel safe and at ease together. The key is that care flows both ways, not always from the same person.',
    shadow: 'Over-giving, smothering the people you love, neglecting yourself.',
    advice: 'Nourish yourself as generously as you nourish others.' },
  4: { keywords: ['structure', 'responsibility', 'stability', 'leadership'],
    personal: 'The Emperor sits upright on a stone throne holding his sceptre. If he is your birth card, you build order, take responsibility and keep your word. Chaos drains you; you want a life that is planned, solid and dependable.',
    relationship: 'If your relationship card is The Emperor, your bond is built on trust and stability. Making shared plans and creating routines together suits you. The test of this relationship is keeping protectiveness from turning into control.',
    shadow: 'Rigidity, the need to control everything, leaving no room for feelings.',
    advice: 'Build solid ground, but leave yourself room to bend.' },
  5: { keywords: ['tradition', 'values', 'teaching', 'belonging'],
    personal: 'The Hierophant passes his knowledge on to two kneeling students. If he is your birth card, you live by your values and love to learn and teach. Tradition, family and community matter to you, and people often come to you for advice.',
    relationship: 'If your relationship card is The Hierophant, shared values sit at the heart of your bond. Family approval, commitment and building a life within a tradition are big themes. You may also need to write some rules of your own.',
    shadow: 'Blind rule-following, judging what is different, "this is how it\'s always done".',
    advice: 'Carry tradition forward, but never stop asking why.' },
  6: { keywords: ['choice', 'harmony', 'love', 'values'],
    personal: 'The Lovers shows two people standing beneath an angel. If this is your birth card, your life is shaped by important choices. You value relationships, harmony and the moment when your heart and your head finally agree.',
    relationship: 'If your relationship card is The Lovers, you share strong attraction and deep harmony. The card is also about conscious choice: choosing each other again every day is the essence of this bond.',
    shadow: 'Indecision, needing others\' approval, losing yourself in a relationship.',
    advice: 'Choose with your heart, then stand by your choice.' },
  7: { keywords: ['determination', 'goals', 'progress', 'victory'],
    personal: 'In The Chariot, a warrior drives forward pulled by two sphinxes. If this is your birth card, you are goal-driven, determined and competitive. Once you set your mind on something, obstacles don\'t stop you; you can steer even opposing forces in one direction.',
    relationship: 'If your relationship card is The Chariot, you are a couple on the move, chasing shared goals and motivating each other. When your directions differ, though, the question of who holds the reins can turn into a struggle.',
    shadow: 'Treating everything as a race, impatience, refusing to let go of control.',
    advice: 'Keep your eyes on the goal, but match the pace of the person beside you.' },
  8: { keywords: ['inner strength', 'patience', 'compassion', 'courage'],
    personal: 'In Strength, a woman closes a lion\'s jaws with a gentle touch rather than force. If this is your birth card, your power comes from patience rather than volume. You stay calm in hard moments and persuade people without breaking them.',
    relationship: 'If your relationship card is Strength, passion in your bond is guided by tenderness. You can get through hard times together. Patience and gentleness with each other are this relationship\'s greatest assets.',
    shadow: 'Enduring too much, swallowing anger, mistaking tolerance for strength.',
    advice: 'Gentleness is not weakness, but guard your boundaries.' },
  9: { keywords: ['introspection', 'wisdom', 'solitude', 'search'],
    personal: 'The Hermit stands alone on a mountaintop holding a lantern. If he is your birth card, you think deeply and find your own path. You prefer a few meaningful conversations to a crowd; time alone is a need, not a luxury.',
    relationship: 'If your relationship card is The Hermit, your bond is deep but needs space. The relationship grows when you respect each other\'s need for solitude, and that need should never be mistaken for rejection.',
    shadow: 'Isolating yourself, refusing help, using distance as armour.',
    advice: 'Use your lantern to light other people\'s way too.' },
  10: { keywords: ['cycles', 'change', 'timing', 'luck'],
    personal: 'The Wheel of Fortune is a great wheel turning in the sky. If it is your birth card, your life has its ups and downs, and you learn something at every turn. You adapt to change well and have a gift for catching the right moment.',
    relationship: 'If your relationship card is the Wheel of Fortune, your bond carries a strong "meant to be" feeling. You grow together in good times and trust the wheel to turn again in hard ones. Timing is everything here.',
    shadow: 'Blaming fate instead of taking responsibility, resisting change.',
    advice: 'The wheel turns. Turn with it instead of fighting it.' },
  11: { keywords: ['balance', 'honesty', 'fairness', 'accountability'],
    personal: 'Justice holds a sword in one hand and scales in the other. If this is your birth card, you care deeply about honesty and fairness. You weigh decisions carefully, own the consequences and cannot stay quiet in the face of injustice.',
    relationship: 'If your relationship card is Justice, your bond rests on equality and reciprocity. Promises are taken seriously and effort is expected from both sides. Wherever the balance slips, an honest conversation sets it right.',
    shadow: 'Being too judgmental, keeping score, putting logic above feelings.',
    advice: 'Keep the scales level, and put your heart on them too.' },
  12: { keywords: ['surrender', 'pause', 'new perspective', 'sacrifice'],
    personal: 'The Hanged Man hangs upside down from a tree, yet his face is serene. If he is your birth card, you see situations from an angle nobody else does. You don\'t rush, and you understand the value of waiting and letting go.',
    relationship: 'If your relationship card is The Hanged Man, waiting and sacrifice are themes in your bond. You know how to give things up for each other. To keep the relationship from hanging in limbo, say clearly what you are waiting for.',
    shadow: 'Getting stuck in indecision, playing the martyr, postponing action.',
    advice: 'Changing your point of view can change everything.' },
  13: { keywords: ['transformation', 'endings and beginnings', 'release', 'renewal'],
    personal: 'Despite its name, the Death card rarely means physical death in tarot; it stands for transformation. If it is your birth card, your life is shaped by big changes. Your ability to let go of what has ended and start again is stronger than most people\'s.',
    relationship: 'If your relationship card is Death, this bond is transforming you both. It does not mean the relationship will end; it means old habits and old versions of yourselves are ending. As long as you change together, you grow stronger.',
    shadow: 'Clinging to the past out of fear, or burning everything down.',
    advice: 'What ends makes room for what comes next.' },
  14: { keywords: ['moderation', 'harmony', 'patience', 'healing'],
    personal: 'In Temperance, an angel pours water between two cups without spilling a drop. If this is your birth card, you build harmony, find the middle ground and stay patient. You are skilled at blending opposites and calming tense rooms.',
    relationship: 'If your relationship card is Temperance, your differences complete each other and the bond is healing. You calm down in each other\'s company. This relationship reaches its best when it grows slowly, step by step.',
    shadow: 'Withdrawing to avoid conflict, keeping things so mild the passion fades.',
    advice: 'Balance is not standing still; it is constant small adjustments.' },
  15: { keywords: ['passion', 'desire', 'attachment', 'shadow'],
    personal: 'The Devil shows two chained figures, but their chains are loose: they could step out at any time. If this is your birth card, you have strong desires, passion and charisma. You know how to enjoy life; your challenge is sometimes knowing when to let go.',
    relationship: 'If your relationship card is The Devil, there is intense attraction and passion between you. That energy keeps things alive as long as it doesn\'t slide into jealousy or dependency. Giving each other space is the key to this bond.',
    shadow: 'Dependency, jealousy, staying stuck in an unhealthy loop.',
    advice: 'The chains are looser than you think. You can step out whenever you choose.' },
  16: { keywords: ['sudden change', 'upheaval', 'awakening', 'truth'],
    personal: 'In The Tower, lightning strikes the top of a tall tower. If this is your birth card, your life moves through sudden changes, and you come out of every shake-up stronger. Part of you tears down whatever is false so the truth can show.',
    relationship: 'If your relationship card is The Tower, your bond is shaking but illuminating. When illusions or expectations collapse, the real foundation underneath is revealed. Couples who face hard things together grow strong under this card.',
    shadow: 'Inflaming crises yourself, choosing destruction over change.',
    advice: 'What falls was never solid to begin with.' },
  17: { keywords: ['hope', 'inspiration', 'healing', 'optimism'],
    personal: 'In The Star, a woman pours water onto the land and into a pool beneath a starry sky. If this is your birth card, you are hopeful, inspiring and healing to be around. You see light even in dark times, and people feel better near you.',
    relationship: 'If your relationship card is The Star, you inspire and heal each other. You look to the future with hope. The light shines brightest when you accept each other as you are, without idealising.',
    shadow: 'Escaping into daydreams, being naive.',
    advice: 'Hope is a map. Walk toward it.' },
  18: { keywords: ['intuition', 'uncertainty', 'the subconscious', 'imagination'],
    personal: 'The Moon shows a path between two towers, with a dog and a wolf howling at the moon. If this is your birth card, you have a vivid imagination and strong intuition. You feel things deeply; sometimes the stories in your head speak louder than reality.',
    relationship: 'If your relationship card is The Moon, your bond is emotional, deep and a little mysterious. You understand each other intuitively, but misunderstandings come easily too. Trust built step by step through open communication makes this bond beautiful.',
    shadow: 'Anxiety, self-deception to avoid uncertainty, emotional swings.',
    advice: 'Most shadows disappear once you switch on the light.' },
  19: { keywords: ['joy', 'success', 'openness', 'vitality'],
    personal: 'The Sun shows a joyful child riding a white horse under a blazing sun. If this is your birth card, your energy is contagious and your optimism strong. You express yourself openly and brighten every room you walk into.',
    relationship: 'If your relationship card is The Sun, your bond is warm, transparent and happy. You enjoy being seen together and making the most of life. It is one of the most positive cards in the deck; protecting your joy is this relationship\'s job.',
    shadow: 'Seeing everything through rose-tinted glasses, ignoring problems, needing the spotlight.',
    advice: 'Share your light. It doesn\'t shrink, it multiplies.' },
  20: { keywords: ['awakening', 'calling', 'forgiveness', 'rebirth'],
    personal: 'In Judgement, an angel sounds a trumpet and people rise. If this is your birth card, you hear a strong inner calling at the turning points of your life. You know how to reckon with your past, learn from it and begin again.',
    relationship: 'If your relationship card is Judgement, facing the past and second chances are themes in your bond. When you know how to forgive, the relationship renews itself. It is a bond in which you wake each other up and grow together.',
    shadow: 'Constantly judging yourself or others, being unable to release the past.',
    advice: 'When the call comes, answer without delay.' },
  21: { keywords: ['completion', 'wholeness', 'achievement', 'journey'],
    personal: 'The World shows a figure dancing inside a laurel wreath: the last card of the Major Arcana, the journey complete. If this is your birth card, you finish what you start and feel at home in the wider world. You are curious about other cultures, places and people.',
    relationship: 'If your relationship card is The World, your bond feels mature and complete. Travelling, opening up to the world together and closing a big chapter side by side suit you.',
    shadow: 'Fear of finishing, or feeling empty once something ends.',
    advice: 'When one cycle closes, another begins. Keep dancing.' },
}

const slugOf = (en: string) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')

export const BIRTH_CARDS: BirthCard[] = KARTLAR.map(k => ({
  no: k.no, name: k.en, slug: slugOf(k.en), trSlug: k.slug, image: k.gorsel, ...EN[k.no],
}))

export const cardBySlug = (slug: string) => BIRTH_CARDS.find(c => c.slug === slug) ?? null
export const cardByTrSlug = (slug: string) => BIRTH_CARDS.find(c => c.trSlug === slug) ?? null

/** Same calculation as the Turkish page; also returns the soul card (single-digit reduction). */
export function birthCard(...dates: string[]) {
  const r = temaHesapla(...dates)
  let s = r.toplam
  while (s > 9) s = String(s).split('').reduce((t, c) => t + Number(c), 0)
  return { total: r.toplam, steps: r.adimlar, card: BIRTH_CARDS[r.kart.no], soul: BIRTH_CARDS[s] }
}
