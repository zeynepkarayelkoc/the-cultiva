/*
  English tarot year card: /en/tarot-year-card, and a "year card" section on each /en/tarot-birth-card/<card> page.
  Same method as lib/yilKarti.ts (Mary K. Greer): birth month + birth day + the year, reduced to 22 or below.
*/
import { yilKartiHesapla } from '@/lib/yilKarti'
import { BIRTH_CARDS } from '@/lib/tarotBirthCard'

export const YEAR_TEXT: Record<number, string> = {
  0: 'A Fool year is a reset. It is a good time to step into something new: a city, a job, a hobby or a relationship. Instead of planning every detail, follow your curiosity; the best surprises this year may come from the moments you say "why not?".',
  1: 'A Magician year is a year of action. The idea that has been circling in your head for years finally has the energy behind it to become real. You have more resources than you think; the key is not to scatter your focus.',
  2: 'A High Priestess year asks you to slow down and listen to your intuition. It may be a year of quiet realisations rather than big moves. Reading, learning and paying attention to your dreams and inner voice will guide you well.',
  3: 'An Empress year is a year of growth and abundance. Creative work, home, relationships and self-care come to the front. It is a time to see seeds you planted earlier begin to bloom and to notice the beauty in everyday life.',
  4: 'An Emperor year is a year for building structure. Career, money, home or daily routine: it is a good time to put solid ground under one part of your life. Taking responsibility and moving forward with a plan pays off.',
  5: 'A Hierophant year is about learning and living by your values. Starting a course, learning from a mentor, strengthening family ties or making a commitment official may all be part of this year.',
  6: 'A Lovers year is a year of important choices. Relationships take centre stage: a new love, a deeper bond, or a decision in which your heart and head finally agree. You are asked to get clear on what you want and choose it.',
  7: 'A Chariot year is a year of momentum. Locking onto a goal, competing, moving house or travelling may be on the agenda. Your determination is enough to carry you past the obstacles.',
  8: 'A Strength year is about discovering your inner power. Patience and compassion are the keys. You will find you can handle a difficult situation with calm rather than force, and your confidence grows as a result.',
  9: 'A Hermit year is a year of inner journeys. It is a good time to step back from the crowd, think about what you really want and take stock of a chapter. Time alone this year is a gain, not a loss.',
  10: 'A Wheel of Fortune year is a year of change and opportunity. Unexpected doors may open and things can shift quickly. Catching the right moment, and turning with the wheel rather than against it, is the secret of this year.',
  11: 'A Justice year is a year of balance and accountability. Contracts, legal matters, rights and responsibilities may come up. Honest decisions bring fair results, and it is a good time to correct imbalances in your life.',
  12: 'A Hanged Man year is a pause and a change of perspective. Things may not move as fast as you want, but the waiting gives you a new point of view. Loosening your grip brings unexpected solutions.',
  13: 'A Death year is a year of transformation. It is a powerful time to leave behind a habit, a relationship or a routine that no longer serves you and make room for something new. Changes that look scary will leave you renewed by the end of the year.',
  14: 'A Temperance year is a year of harmony and healing. Moving away from extremes, finding the middle path and investing in your health and peace of mind all bring good results, especially if you go step by step.',
  15: 'A Devil year is a year of passion and confrontation. Desires and attractions may run strong. It is also a good year to face a habit or pattern that keeps you stuck and loosen its hold on you.',
  16: 'A Tower year is a year of upheaval and awakening. Something you thought was solid may shift, but the shake-up reveals the truth and leads you to build on firmer ground. Staying flexible is your greatest strength this year.',
  17: 'A Star year is a year of hope and inspiration. After a difficult period come healing, new dreams and optimism. Your creativity grows and people may look to you for inspiration. Take small but steady steps toward your dreams.',
  18: 'A Moon year is a year of intuition and uncertainty. Not everything will be clear; you may need to trust your instincts more than logic. Dreams, art and your inner world come forward. Look at the facts, not just your fears.',
  19: 'A Sun year is a year of joy and success. One of the brightest cards in the deck, it is a wonderful time to be seen, express yourself, celebrate and enjoy life. Your energy is high and the people around you feel it.',
  20: 'A Judgement year is a year of awakening and rebirth. It is a good time to face the past, forgive and answer an inner calling. A decision or dream you have been putting off may call you back this year.',
  21: 'A World year is a year of completion. It is a powerful time to close a long chapter, reach a goal and see your efforts rewarded. Travel and opening up to the wider world are also themes of this year.',
}

export function yearCard(month: number, day: number, year: number) {
  const r = yilKartiHesapla(month, day, year)
  return { total: r.toplam, steps: r.adimlar, card: BIRTH_CARDS[r.kart.no], text: YEAR_TEXT[r.kart.no] }
}
