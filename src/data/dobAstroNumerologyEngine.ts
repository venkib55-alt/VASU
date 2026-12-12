// Authentic Vedic Jyotisha DOB Future Guidance, Vimshottari Mahadasha,
// Chaldean/Vedic Numerology (Anka Shastra), and 12-Rasi Ratna Shastra Gemstone Engine.
// All planetary longitudes use Lahiri Chitrapaksha Ayanamsa geocentric calculations.

import {
  computeDailyPanchangam,
  RASI_PROFILES,
  type RasiId,
  type RasiProfile,
} from './panchangamEngine';
import {
  computeKundaliProfile,
  findBirthCityById,
  type ComputedKundaliProfile,
} from './kundaliMatchingEngine';

// ============================================================================
// 1. RATNA SHASTRA — AUTHENTIC BEST-SUIT GEMSTONE GUIDE FOR ALL 12 RASIS
// ============================================================================

export interface RasiGemstoneGuide {
  rasiId: RasiId;
  primaryGem: string;
  hindiName: string;
  sanskritName: string;
  rulingGraha: string;
  swatchPrimary: string;
  swatchSecondary: string;
  recommendedWeight: string;
  idealMetal: string;
  wearingFinger: string;
  auspiciousDayAndTime: string;
  energizationMantra: string;
  mantraSanskrit: string;
  traditionalBenefits: string[];
  uparatnaSubstitutes: string[];
  avoidGems: string[];
  cautionNote: string;
  requiresTrialCheck: boolean;
}

export const RASI_GEMSTONE_GUIDES: Record<RasiId, RasiGemstoneGuide> = {
  mesha: {
    rasiId: 'mesha',
    primaryGem: 'Red Coral',
    hindiName: 'Moonga (मूंगा)',
    sanskritName: 'Pravala Ratna (प्रवाल)',
    rulingGraha: 'Mangala (Mars)',
    swatchPrimary: '#C83E2B',
    swatchSecondary: '#E77B5B',
    recommendedWeight: '5 to 7 Ratti (approx. 4.5–6.5 Carats, natural untreated Italian or Japanese coral)',
    idealMetal: 'Gold or Copper',
    wearingFinger: 'Ring finger (Anamika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Tuesday morning within 1 hour after sunrise (Mangala Hora)',
    energizationMantra: 'Om Kram Kreem Kraum Sah Bhaumaya Namah (108 times)',
    mantraSanskrit: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    traditionalBenefits: [
      'Strengthens natural courage, physical stamina, and decisive leadership',
      'Helps overcome hesitation, delays in property matters, and low vitality',
      'Channels fiery Martian ambition into disciplined, righteous action',
    ],
    uparatnaSubstitutes: ['Red Carnelian (Hakik)', 'Red Jasper', 'Bloodstone'],
    avoidGems: ['Emerald (Panna — Mercury is enemy to Mars)', 'Blue Sapphire (Neelam — unless specifically prescribed)'],
    cautionNote:
      'Choose naturally colored, unbleached organic coral. Avoid wearing if Mars is afflicted in the 6th, 8th, or 12th house without a full birth-chart review.',
    requiresTrialCheck: false,
  },
  vrishabha: {
    rasiId: 'vrishabha',
    primaryGem: 'Diamond or White Sapphire',
    hindiName: 'Heera / Safed Pukhraj (हीरा / सफेद पुखराज)',
    sanskritName: 'Vajra / Shweta Pushyaraga (वज्र)',
    rulingGraha: 'Shukra (Venus)',
    swatchPrimary: '#E8EEF5',
    swatchSecondary: '#B8C7D9',
    recommendedWeight: 'Diamond: 0.5–1.0 Carat · White Sapphire / Fire Opal: 4–6 Ratti',
    idealMetal: 'Platinum, White Gold, or Silver',
    wearingFinger: 'Middle finger or Ring finger of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Friday morning during Shukra Hora',
    energizationMantra: 'Om Dram Dreem Draum Sah Shukraya Namah (108 times)',
    mantraSanskrit: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    traditionalBenefits: [
      'Supports artistic refinement, material comfort, and gracious speech',
      'Nurtures harmony in marriage, partnerships, and creative enterprises',
      'Enhances emotional poise and steady financial abundance',
    ],
    uparatnaSubstitutes: ['Natural Australian Fire Opal', 'White Zircon (Jarkan)', 'Clear Quartz (Sphatika)'],
    avoidGems: ['Ruby (Manikya — Sun is enemy to Venus)', 'Yellow Sapphire (Pukhraj — Jupiter is functionally challenging for Taurus)'],
    cautionNote:
      'Natural Fire Opal or White Sapphire offers an accessible, authentic Shukra alternative to Diamond. Always verify IGI/GIA certification.',
    requiresTrialCheck: false,
  },
  mithuna: {
    rasiId: 'mithuna',
    primaryGem: 'Natural Emerald',
    hindiName: 'Panna (पन्ना)',
    sanskritName: 'Marakata Ratna (मरकत)',
    rulingGraha: 'Budha (Mercury)',
    swatchPrimary: '#157A4B',
    swatchSecondary: '#46B37C',
    recommendedWeight: '4 to 6 Ratti (approx. 3.5–5.5 Carats, Zambian or Colombian natural emerald)',
    idealMetal: 'Gold or Silver',
    wearingFinger: 'Little finger (Kanishthika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Wednesday morning within 2 hours of sunrise (Budha Hora)',
    energizationMantra: 'Om Bram Breem Braum Sah Budhaya Namah (108 times)',
    mantraSanskrit: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    traditionalBenefits: [
      'Sharpens intellect, articulate communication, and analytical clarity',
      'Supports business growth, writing, finance, technology, and higher studies',
      'Calms nervous restlessness and overthinking',
    ],
    uparatnaSubstitutes: ['Peridot', 'Green Tourmaline', 'Green Onyx (natural)'],
    avoidGems: ['Red Coral (Moonga)', 'Pearl (Moti — Mercury views Moon as unfriendly)'],
    cautionNote:
      'Natural emeralds commonly have subtle internal inclusions (jardin); avoid heavily glass-filled or dyed stones sold as untreated Panna.',
    requiresTrialCheck: false,
  },
  karka: {
    rasiId: 'karka',
    primaryGem: 'Natural Pearl',
    hindiName: 'Moti (मोती)',
    sanskritName: 'Mukta Ratna (मुक्ता)',
    rulingGraha: 'Chandra (Moon)',
    swatchPrimary: '#F3EFE6',
    swatchSecondary: '#D6CEBE',
    recommendedWeight: '5 to 7 Ratti (approx. 4.5–6.5 Carats, natural Basra or South Sea / cultured unbleached pearl)',
    idealMetal: 'Pure Silver',
    wearingFinger: 'Little finger (Kanishthika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Monday morning (Chandra Hora) or Purnima morning',
    energizationMantra: 'Om Shram Shreem Shraum Sah Chandraya Namah (108 times)',
    mantraSanskrit: 'ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः',
    traditionalBenefits: [
      'Soothes emotional sensitivity, anxiety, and restless sleep',
      'Deepens intuition, compassion, and peaceful domestic harmony',
      'Strengthens mental balance during challenging lunar transits',
    ],
    uparatnaSubstitutes: ['Natural Rainbow Moonstone (Chandrakanta Mani)'],
    avoidGems: ['Hessonite (Gomed)', 'Cat’s Eye (Lehsunia)', 'Blue Sapphire (Neelam — Saturn opposes Moon)'],
    cautionNote:
      'Pearl is among the gentlest Vedic gemstones; ensure the pearl is organic and unbleached rather than plastic or shell-coated imitation.',
    requiresTrialCheck: false,
  },
  simha: {
    rasiId: 'simha',
    primaryGem: 'Natural Ruby',
    hindiName: 'Manikya / Manik (माणिक्य)',
    sanskritName: 'Manikya Ratna (माणिक्य)',
    rulingGraha: 'Surya (Sun)',
    swatchPrimary: '#9E1B32',
    swatchSecondary: '#D6455D',
    recommendedWeight: '3 to 5 Ratti (approx. 3–4.5 Carats, untreated Burmese or Mozambique ruby)',
    idealMetal: 'Gold (22K or 18K) or Copper',
    wearingFinger: 'Ring finger (Anamika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Sunday morning during sunrise (Surya Hora)',
    energizationMantra: 'Om Hram Hreem Hraum Sah Suryaya Namah (108 times)',
    mantraSanskrit: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    traditionalBenefits: [
      'Enhances confidence, noble authority, and clarity of life purpose',
      'Supports vitality, heart warmth, and recognition in leadership or public service',
      'Dispels self-doubt and strengthens fatherly/ancestral blessings',
    ],
    uparatnaSubstitutes: ['Red Spinel (Laal Suryakant)', 'Red Garnet (Tamra)', 'Sunstone'],
    avoidGems: ['Blue Sapphire (Neelam)', 'Diamond (Heera)', 'Hessonite (Gomed)'],
    cautionNote:
      'Avoid lead-glass-filled rubies which are fragile and treated; natural Red Spinel is a respected classical Uparatna if untreated Ruby is costly.',
    requiresTrialCheck: false,
  },
  kanya: {
    rasiId: 'kanya',
    primaryGem: 'Natural Emerald',
    hindiName: 'Panna (पन्ना)',
    sanskritName: 'Marakata Ratna (मरकत)',
    rulingGraha: 'Budha (Mercury)',
    swatchPrimary: '#1B6B46',
    swatchSecondary: '#4DA678',
    recommendedWeight: '4 to 6 Ratti (approx. 3.5–5.5 Carats)',
    idealMetal: 'Gold or Silver',
    wearingFinger: 'Little finger (Kanishthika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Wednesday morning (Budha Hora)',
    energizationMantra: 'Om Bram Breem Braum Sah Budhaya Namah (108 times)',
    mantraSanskrit: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    traditionalBenefits: [
      'Amplifies precision, practical intelligence, and problem-solving skill',
      'Supports accounting, healthcare, research, writing, and methodical enterprise',
      'Brings calm focus and eases perfectionist stress',
    ],
    uparatnaSubstitutes: ['Peridot', 'Green Tourmaline', 'Tsavorite Garnet'],
    avoidGems: ['Red Coral (Moonga)', 'Ruby (Manikya — unless Sun is specifically benefic in natal chart)'],
    cautionNote:
      'Request an independent gemological lab certificate confirming natural beryl (emerald) with minimal or no oil/resin treatment.',
    requiresTrialCheck: false,
  },
  tula: {
    rasiId: 'tula',
    primaryGem: 'Diamond or Natural Opal',
    hindiName: 'Heera / Opal (हीरा / ओपल)',
    sanskritName: 'Vajra / Upala Ratna (वज्र / उपल)',
    rulingGraha: 'Shukra (Venus)',
    swatchPrimary: '#E2E9F2',
    swatchSecondary: '#C4B5A0',
    recommendedWeight: 'Diamond: 0.5–1.0 Carat · Natural Opal / White Sapphire: 5–7 Ratti',
    idealMetal: 'Silver, Platinum, or White Gold',
    wearingFinger: 'Ring finger or Index/Middle finger of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Friday morning (Shukra Hora)',
    energizationMantra: 'Om Dram Dreem Draum Sah Shukraya Namah (108 times)',
    mantraSanskrit: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    traditionalBenefits: [
      'Harmonizes diplomacy, refined taste, and balanced decision-making',
      'Attracts gracious partnerships, artistic success, and financial equilibrium',
      'Supports emotional grace and inner serenity',
    ],
    uparatnaSubstitutes: ['White Sapphire (Safed Pukhraj)', 'White Zircon', 'Natural Clear Quartz'],
    avoidGems: ['Ruby (Manikya)', 'Red Coral (Moonga)', 'Yellow Sapphire (Pukhraj — Jupiter rules 3rd & 6th for Libra)'],
    cautionNote:
      'For Libra Lagna/Rasi, Venus is the primary Lagna Lord; ensure natural Opal is kept away from harsh chemicals and ultrasonic cleaners.',
    requiresTrialCheck: false,
  },
  vrishchika: {
    rasiId: 'vrishchika',
    primaryGem: 'Red Coral',
    hindiName: 'Moonga (मूंगा)',
    sanskritName: 'Pravala Ratna (प्रवाल)',
    rulingGraha: 'Mangala (Mars)',
    swatchPrimary: '#B83324',
    swatchSecondary: '#DF6C52',
    recommendedWeight: '5 to 7 Ratti (approx. 4.5–6.5 Carats)',
    idealMetal: 'Gold or Copper',
    wearingFinger: 'Ring finger (Anamika) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Tuesday morning after sunrise (Mangala Hora)',
    energizationMantra: 'Om Kram Kreem Kraum Sah Bhaumaya Namah (108 times)',
    mantraSanskrit: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    traditionalBenefits: [
      'Channels deep emotional intensity into fearless resilience and transformation',
      'Protects vitality, research mastery, and decisive protection of family',
      'Encourages patience and clarity under pressure',
    ],
    uparatnaSubstitutes: ['Red Carnelian', 'Red Jasper', 'Bloodstone'],
    avoidGems: ['Emerald (Panna)', 'Diamond (Heera)', 'Blue Sapphire (Neelam)'],
    cautionNote:
      'Pair Red Coral with peaceful Hanuman or Subrahmanya prayer so Martian drive stays compassionate and balanced.',
    requiresTrialCheck: false,
  },
  dhanu: {
    rasiId: 'dhanu',
    primaryGem: 'Yellow Sapphire',
    hindiName: 'Pukhraj (पुखराज)',
    sanskritName: 'Pushyaraga Ratna (पुष्यराग)',
    rulingGraha: 'Brihaspati (Jupiter)',
    swatchPrimary: '#D99B16',
    swatchSecondary: '#F2C94C',
    recommendedWeight: '4 to 6 Ratti (approx. 3.5–5.5 Carats, unheated Ceylon / Sri Lankan yellow sapphire)',
    idealMetal: 'Gold (or Panchdhatu)',
    wearingFinger: 'Index finger (Tarjani) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Thursday morning within 1 hour of sunrise (Guru Hora)',
    energizationMantra: 'Om Gram Greem Graum Sah Gurave Namah (108 times)',
    mantraSanskrit: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    traditionalBenefits: [
      'Cultivates higher wisdom, ethical judgment, and spiritual expansion',
      'Blesses education, mentorship, dharmic prosperity, and family harmony',
      'Strengthens optimism and long-term fortune (Bhagya)',
    ],
    uparatnaSubstitutes: ['Natural Golden Citrine (Sunela)', 'Yellow Topaz', 'Yellow Tourmaline'],
    avoidGems: ['Diamond (Heera)', 'Emerald (Panna)', 'Blue Sapphire (Neelam)'],
    cautionNote:
      'Always ask for lab confirmation that the Yellow Sapphire is unheated and free from beryllium diffusion treatment.',
    requiresTrialCheck: false,
  },
  makara: {
    rasiId: 'makara',
    primaryGem: 'Blue Sapphire (After Trial Only)',
    hindiName: 'Neelam (नीलम)',
    sanskritName: 'Indranila Ratna (इन्द्रनील)',
    rulingGraha: 'Shani (Saturn)',
    swatchPrimary: '#1D3E8A',
    swatchSecondary: '#4B74C8',
    recommendedWeight: '4 to 5 Ratti (approx. 3.5–4.5 Carats, natural unheated Ceylon blue sapphire)',
    idealMetal: 'Silver, Panchdhatu, or White Gold',
    wearingFinger: 'Middle finger (Madhyama) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Saturday evening or morning Shani Hora (only after astrological trial)',
    energizationMantra: 'Om Pram Preem Praum Sah Shanaishcharaya Namah (108 times)',
    mantraSanskrit: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    traditionalBenefits: [
      'Supports disciplined perseverance, structural career mastery, and focus',
      'Helps steady long-term ambitions and karmic patience when Saturn is benefic',
      'Tradition holds it acts swiftly when suited to the full natal chart',
    ],
    uparatnaSubstitutes: ['Amethyst (Jamunia — gentle & safe)', 'Iolite (Neeli / Kaka Nili)', 'Lapis Lazuli'],
    avoidGems: ['Ruby (Manikya)', 'Pearl (Moti)', 'Red Coral (Moonga)'],
    cautionNote:
      'IMPORTANT SHASTRA CAUTION: Never wear Blue Sapphire (Neelam) directly based on Rasi alone. Always consult a qualified Jyotishi to inspect Saturn’s placement in your full natal chart, and keep it in a 3-to-7-day trial wrap first. Gentle Amethyst (Jamunia) is a safe everyday substitute.',
    requiresTrialCheck: true,
  },
  kumbha: {
    rasiId: 'kumbha',
    primaryGem: 'Blue Sapphire (After Trial Only)',
    hindiName: 'Neelam (नीलम)',
    sanskritName: 'Indranila Ratna (इन्द्रनील)',
    rulingGraha: 'Shani (Saturn)',
    swatchPrimary: '#193778',
    swatchSecondary: '#3E6BC0',
    recommendedWeight: '4 to 5 Ratti (approx. 3.5–4.5 Carats, natural unheated Ceylon blue sapphire)',
    idealMetal: 'Silver, Panchdhatu, or Platinum',
    wearingFinger: 'Middle finger (Madhyama) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Saturday morning or evening Shani Hora (only after trial)',
    energizationMantra: 'Om Pram Preem Praum Sah Shanaishcharaya Namah (108 times)',
    mantraSanskrit: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    traditionalBenefits: [
      'Grounds visionary humanitarian ideas into consistent real-world results',
      'Supports technical innovation, discipline, and steady financial resilience',
      'Encourages calm objectivity during major life transitions',
    ],
    uparatnaSubstitutes: ['Amethyst (Jamunia — gentle & safe)', 'Iolite (Neeli)', 'Blue Spinel'],
    avoidGems: ['Ruby (Manikya)', 'Pearl (Moti)', 'Red Coral (Moonga)'],
    cautionNote:
      'IMPORTANT SHASTRA CAUTION: Blue Sapphire is a high-intensity gemstone—always verify Saturn’s house & Dasha with an experienced astrologer and perform a brief trial before permanent setting. Amethyst (Jamunia) is a safe, gentle alternative.',
    requiresTrialCheck: true,
  },
  meena: {
    rasiId: 'meena',
    primaryGem: 'Yellow Sapphire',
    hindiName: 'Pukhraj (पुखराज)',
    sanskritName: 'Pushyaraga Ratna (पुष्यराग)',
    rulingGraha: 'Brihaspati (Jupiter)',
    swatchPrimary: '#CE9114',
    swatchSecondary: '#F1C232',
    recommendedWeight: '4 to 6 Ratti (approx. 3.5–5.5 Carats, natural unheated Ceylon yellow sapphire)',
    idealMetal: 'Gold (or Panchdhatu)',
    wearingFinger: 'Index finger (Tarjani) of the right hand',
    auspiciousDayAndTime: 'Shukla Paksha Thursday morning within 1 hour of sunrise (Guru Hora)',
    energizationMantra: 'Om Gram Greem Graum Sah Gurave Namah (108 times)',
    mantraSanskrit: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    traditionalBenefits: [
      'Deepens spiritual intuition, compassion, and wise decision-making',
      'Attracts supportive mentors, creative clarity, and peaceful prosperity',
      'Balances sensitivity with grounded dharmic confidence',
    ],
    uparatnaSubstitutes: ['Natural Citrine (Sunela)', 'Yellow Topaz', 'Yellow Beryl (Heliodor)'],
    avoidGems: ['Diamond (Heera)', 'Blue Sapphire (Neelam)', 'Emerald (Panna — unless Mercury is strong)'],
    cautionNote:
      'Verify natural corundum (Yellow Sapphire) via GIA/IGI/GII lab certificate rather than heat-treated synthetic yellow quartz.',
    requiresTrialCheck: false,
  },
};

export const GEMSTONE_AUTHENTICITY_CHECKLIST: string[] = [
  'Always ask for an independent gemological lab certificate (GIA, IGI, GII, or Govt. Gem Testing Lab) confirming natural, untreated origin.',
  'Rasi-based gemstone suggestions reflect your Moon Sign lord; for high-value stones (especially Blue Sapphire / Neelam, Hessonite / Gomed, or Cat’s Eye), have a qualified Jyotishi verify your full Lagna chart first.',
  'Never fall for fear-based claims promising miraculous overnight wealth or warning of curses unless you purchase an overpriced stone. Genuine Vedic Jyotisha always emphasizes mantra, ethical conduct (Dharma), and charity (Danam) above any material gem.',
  'Affordable natural Uparatnas (such as Amethyst, Citrine, Peridot, Carnelian, or Moonstone) are authentically recognized in classical Ratna Shastra.',
];

// ============================================================================
// 2. VEDIC & CHALDEAN NUMEROLOGY ENGINE (ANKA SHASTRA)
// ============================================================================

export interface NumerologyNumberProfile {
  number: number; // 1..9
  graha: string;
  sanskritGraha: string;
  archetype: string;
  coreStrengths: string[];
  growthAreas: string[];
  careerSuitability: string;
  relationshipsStyle: string;
  luckyDays: string;
  luckyColors: string;
  friendlyNumbers: number[];
  cautiousNumbers: number[];
  presidingDeity: string;
  mantra: string;
  personalYearTheme: string;
  personalYearAdvice: string;
}

export const NUMEROLOGY_PROFILES: Record<number, NumerologyNumberProfile> = {
  1: {
    number: 1,
    graha: 'Surya (Sun)',
    sanskritGraha: 'सूर्य (अंक १)',
    archetype: 'The Pioneer & Self-Reliant Leader',
    coreStrengths: ['Independent initiative', 'Natural leadership & clarity', 'Courage to start original paths'],
    growthAreas: ['Listening patiently before deciding', 'Balancing pride with quiet humility'],
    careerSuitability: 'Leadership, entrepreneurship, administration, architecture, independent consulting, public service.',
    relationshipsStyle: 'Loyal, protective, and warm-hearted; flourishes with a partner who values mutual respect and open honesty.',
    luckyDays: 'Sunday & Monday',
    luckyColors: 'Golden Yellow, Copper & Warm Saffron',
    friendlyNumbers: [1, 2, 3, 5, 9],
    cautiousNumbers: [6, 8],
    presidingDeity: 'Lord Surya Narayana & Sri Rama',
    mantra: 'Om Ghrini Suryaya Namah',
    personalYearTheme: 'Fresh Beginnings & Self-Renewal',
    personalYearAdvice:
      'An ideal 12-month cycle to launch new skills, take courageous personal ownership, and plant long-term seeds with clarity.',
  },
  2: {
    number: 2,
    graha: 'Chandra (Moon)',
    sanskritGraha: 'चन्द्र (अंक २)',
    archetype: 'The Harmonizer & Intuitive Counselor',
    coreStrengths: ['Deep empathy & diplomacy', 'Creative imagination & artistry', 'Ability to unite people peacefully'],
    growthAreas: ['Building steady self-confidence', 'Avoiding overthinking others’ moods'],
    careerSuitability: 'Counseling, healthcare, diplomacy, design, hospitality, music, education, and collaborative teamwork.',
    relationshipsStyle: 'Tender, devoted, and emotionally attentive; thrives in calm, reassuring, and sincere home environments.',
    luckyDays: 'Monday & Thursday',
    luckyColors: 'Pearl White, Cream & Soft Sea Green',
    friendlyNumbers: [1, 2, 3, 5],
    cautiousNumbers: [4, 8, 9],
    presidingDeity: 'Lord Shiva & Goddess Parvati',
    mantra: 'Om Som Somaya Namah',
    personalYearTheme: 'Patience, Partnerships & Emotional Wisdom',
    personalYearAdvice:
      'Progress flows through cooperation, quiet persistence, and nurturing relationships rather than forcing hurried outcomes.',
  },
  3: {
    number: 3,
    graha: 'Brihaspati (Jupiter)',
    sanskritGraha: 'गुरु / बृहस्पति (अंक ३)',
    archetype: 'The Teacher, Wise Advisor & Creator',
    coreStrengths: ['Broad wisdom & optimism', 'Expressive speech & teaching gift', 'Strong ethical compass'],
    growthAreas: ['Focusing energy on one project at a time', 'Guarding against overpromising'],
    careerSuitability: 'Teaching, law, advisory, writing, finance, spiritual leadership, media, and creative arts.',
    relationshipsStyle: 'Generous, encouraging, and family-oriented; cherishes intellectual warmth and shared values.',
    luckyDays: 'Thursday & Tuesday',
    luckyColors: 'Turmeric Yellow, Saffron Gold & Warm Violet',
    friendlyNumbers: [1, 2, 3, 9],
    cautiousNumbers: [5, 6],
    presidingDeity: 'Lord Dakshinamurthy & Sri Maha Vishnu',
    mantra: 'Om Gram Greem Graum Sah Gurave Namah',
    personalYearTheme: 'Expansion, Learning & Creative Expression',
    personalYearAdvice:
      'A joyful year for study, networking, mentoring, and expressing your ideas clearly while keeping budgets grounded.',
  },
  4: {
    number: 4,
    graha: 'Rahu (North Node)',
    sanskritGraha: 'राहु (अंक ४)',
    archetype: 'The Practical Builder & Unconventional Innovator',
    coreStrengths: ['Methodical discipline & endurance', 'Original outside-the-box thinking', 'Reliability under pressure'],
    growthAreas: ['Staying flexible during sudden changes', 'Releasing unnecessary rigidity or worry'],
    careerSuitability: 'Engineering, technology, research, project management, operations, real estate, and analytical crafts.',
    relationshipsStyle: 'Steadfast and deeply dependable once trust is built; benefits from expressing warmth aloud rather than only through duty.',
    luckyDays: 'Saturday & Wednesday',
    luckyColors: 'Electric Blue, Slate Grey & Earthy Khaki',
    friendlyNumbers: [1, 5, 6, 7],
    cautiousNumbers: [2, 8, 9],
    presidingDeity: 'Goddess Durga & Lord Bhairava',
    mantra: 'Om Dum Durgayai Namah',
    personalYearTheme: 'Structure, Foundations & Disciplined Work',
    personalYearAdvice:
      'Invest in health routines, financial clarity, skill mastery, and organized systems—what you build carefully now lasts for years.',
  },
  5: {
    number: 5,
    graha: 'Budha (Mercury)',
    sanskritGraha: 'बुध (अंक ५)',
    archetype: 'The Communicator, Strategist & Explorer',
    coreStrengths: ['Quick intellect & adaptability', 'Persuasive communication & commerce', 'Youthful curiosity'],
    growthAreas: ['Practicing deep patience before pivoting', 'Maintaining restful sleep and grounding routines'],
    careerSuitability: 'Business, trade, technology, journalism, marketing, travel, finance, and multi-disciplinary roles.',
    relationshipsStyle: 'Lively, witty, and affectionate; flourishes when there is open dialogue, humor, and room to grow together.',
    luckyDays: 'Wednesday & Friday',
    luckyColors: 'Emerald Green, Light Khaki & White',
    friendlyNumbers: [1, 2, 5, 6],
    cautiousNumbers: [3, 9],
    presidingDeity: 'Lord Maha Vishnu & Lord Ganesha',
    mantra: 'Om Namo Bhagavate Vasudevaya',
    personalYearTheme: 'Change, Mobility & Fresh Opportunities',
    personalYearAdvice:
      'Embrace thoughtful pivots, travel, skill upgrades, and new collaborations—while avoiding impulsive financial risks.',
  },
  6: {
    number: 6,
    graha: 'Shukra (Venus)',
    sanskritGraha: 'शुक्र (अंक ६)',
    archetype: 'The Nurturer, Aesthetic Creator & Steward',
    coreStrengths: ['Grace, warmth & artistic sensibility', 'Devotion to family & community welfare', 'Magnetic diplomacy'],
    growthAreas: ['Setting healthy personal boundaries', 'Avoiding over-spending on luxury or people-pleasing'],
    careerSuitability: 'Design, architecture, hospitality, wellness, music, education, finance, and family enterprises.',
    relationshipsStyle: 'Deeply romantic, caring, and home-loving; thrives when appreciation and kindness are reciprocated.',
    luckyDays: 'Friday & Wednesday',
    luckyColors: 'Ivory White, Soft Rose & Pastel Blue',
    friendlyNumbers: [4, 5, 6, 8],
    cautiousNumbers: [1, 3],
    presidingDeity: 'Goddess Mahalakshmi & Goddess Saraswati',
    mantra: 'Om Shreem Mahalakshmyai Namah',
    personalYearTheme: 'Home, Family Harmony & Responsibility',
    personalYearAdvice:
      'Focus on family bonds, beautifying your home, steady service, and fulfilling commitments with warmth and balance.',
  },
  7: {
    number: 7,
    graha: 'Ketu (South Node)',
    sanskritGraha: 'केतु (अंक ७)',
    archetype: 'The Seeker, Philosopher & Deep Researcher',
    coreStrengths: ['Keen spiritual intuition & insight', 'Independent analytical depth', 'Inner poise & originality'],
    growthAreas: ['Sharing inner feelings with trusted loved ones', 'Grounding insights into practical daily steps'],
    careerSuitability: 'Research, science, software architecture, spirituality, writing, healing arts, and specialized consulting.',
    relationshipsStyle: 'Quietly profound and sincere; values authenticity, personal space, and soul-level understanding over surface chatter.',
    luckyDays: 'Monday & Thursday',
    luckyColors: 'Soft Cream, Pale Yellow & Misty Green',
    friendlyNumbers: [1, 4, 5, 6],
    cautiousNumbers: [2, 8, 9],
    presidingDeity: 'Lord Ganesha & Lord Matsya / Shiva',
    mantra: 'Om Gam Ganapataye Namah',
    personalYearTheme: 'Reflection, Mastery & Inner Clarity',
    personalYearAdvice:
      'A powerful year for research, spiritual sadhana, refining specialized expertise, and stepping back to gain deep perspective.',
  },
  8: {
    number: 8,
    graha: 'Shani (Saturn)',
    sanskritGraha: 'शनि (अंक ८)',
    archetype: 'The Karmic Master, Executive & Endurance Builder',
    coreStrengths: ['Unshakable perseverance & integrity', 'Executive organization & long-term wealth vision', 'Deep sense of justice'],
    growthAreas: ['Softening self-criticism & allowing joy', 'Cultivating patience during slow early phases'],
    careerSuitability: 'Law, executive management, banking, infrastructure, manufacturing, governance, and long-horizon entrepreneurship.',
    relationshipsStyle: 'Intensely loyal and protective beneath a reserved exterior; deepens gracefully over time through steady trust.',
    luckyDays: 'Saturday & Friday',
    luckyColors: 'Deep Indigo, Dark Blue & Charcoal Grey',
    friendlyNumbers: [4, 5, 6, 8],
    cautiousNumbers: [1, 2, 9],
    presidingDeity: 'Lord Hanuman, Lord Shiva & Lord Shani',
    mantra: 'Om Sham Shanaischaraya Namah',
    personalYearTheme: 'Harvest, Authority & Karmic Rewards',
    personalYearAdvice:
      'Past disciplined effort ripens into tangible career and financial milestones; lead with fairness, ethics, and transparent stewardship.',
  },
  9: {
    number: 9,
    graha: 'Mangala (Mars)',
    sanskritGraha: 'मङ्गल (अंक ९)',
    archetype: 'The Humanitarian, Courageous Protector & Finisher',
    coreStrengths: ['Fearless determination & compassion', 'Generous spirit & service mindset', 'Resilience through challenges'],
    growthAreas: ['Tempering impatience into calm strategy', 'Letting go of old grievances gracefully'],
    careerSuitability: 'Medicine, defense/public safety, athletics, social leadership, engineering, law, and humanitarian causes.',
    relationshipsStyle: 'Passionate, wholehearted, and fiercely devoted; flourishes with mutual honesty and calm conflict resolution.',
    luckyDays: 'Tuesday & Thursday',
    luckyColors: 'Vermilion Red, Coral & Warm Maroon',
    friendlyNumbers: [1, 3, 9],
    cautiousNumbers: [2, 4, 5, 8],
    presidingDeity: 'Lord Hanuman & Lord Subrahmanya',
    mantra: 'Om Hanumate Namah',
    personalYearTheme: 'Completion, Service & Graceful Closure',
    personalYearAdvice:
      'Conclude unfinished chapters, clear clutter or outdated commitments, practice generosity, and prepare space for your next 9-year cycle.',
  },
};

// Authentic Classical Chaldean Letter-to-Number Table (1–8; 9 is considered sacred and not assigned to letters)
const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

function reduceToSingleDigit(n: number): number {
  let v = Math.abs(Math.floor(n));
  while (v > 9) {
    let s = 0;
    while (v > 0) {
      s += v % 10;
      v = Math.floor(v / 10);
    }
    v = s;
  }
  return v === 0 ? 9 : v;
}

function sumDigitsOnce(n: number): number {
  return String(Math.abs(Math.floor(n)))
    .split('')
    .reduce((acc, ch) => acc + (Number(ch) || 0), 0);
}

export interface NumerologyReport {
  dob: string;
  fullName: string;
  mulank: number; // Psychic / Birth Day number (1..9)
  mulankRawDay: number;
  bhagyank: number; // Destiny / Life Path number (1..9)
  bhagyankCompound: number;
  masterNumberNote: string | null;
  personalYear: number;
  nextPersonalYear: number;
  currentYear: number;
  chaldeanNameTotal: number | null;
  chaldeanNameNumber: number | null;
  mulankProfile: NumerologyNumberProfile;
  bhagyankProfile: NumerologyNumberProfile;
  personalYearProfile: NumerologyNumberProfile;
  nameProfile: NumerologyNumberProfile | null;
  synergyLabel: 'Harmonious Synergy' | 'Balanced Growth' | 'Dynamic Contrast';
  synergyInsight: string;
  loShuCounts: Record<number, number>; // counts of digits 1..9 in DOB
  loShuPlanes: Array<{ name: string; digits: number[]; presentCount: number; insight: string }>;
}

export function computeNumerologyReport(
  dob: string,
  fullName = '',
  referenceDate = new Date()
): NumerologyReport {
  const [yStr, mStr, dStr] = (dob || '1995-08-15').split('-');
  const year = Math.max(1900, Math.min(2099, Number(yStr) || 1995));
  const month = Math.max(1, Math.min(12, Number(mStr) || 8));
  const day = Math.max(1, Math.min(31, Number(dStr) || 15));

  const mulank = reduceToSingleDigit(day);

  // Bhagyank: sum every digit of DD + MM + YYYY
  const digitString = `${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`;
  const rawDobSum = digitString.split('').reduce((acc, ch) => acc + (Number(ch) || 0), 0);
  const bhagyank = reduceToSingleDigit(rawDobSum);

  let masterNumberNote: string | null = null;
  if (rawDobSum === 11 || rawDobSum === 29 || rawDobSum === 38) {
    const intermediate = rawDobSum === 11 ? 11 : sumDigitsOnce(rawDobSum);
    if (intermediate === 11) {
      masterNumberNote = 'Carries Master Number 11 resonance (heightened intuition, inspiration & spiritual sensitivity alongside Number 2).';
    }
  } else if (rawDobSum === 22) {
    masterNumberNote = 'Carries Master Number 22 resonance (visionary master-builder potential alongside Number 4).';
  } else if (rawDobSum === 33) {
    masterNumberNote = 'Carries Master Number 33 resonance (compassionate master-teacher potential alongside Number 6).';
  }

  // Personal Year for referenceDate's calendar year
  const currentYear = referenceDate.getFullYear();
  const personalYear = reduceToSingleDigit(
    sumDigitsOnce(day) + sumDigitsOnce(month) + sumDigitsOnce(currentYear)
  );
  const nextPersonalYear = reduceToSingleDigit(
    sumDigitsOnce(day) + sumDigitsOnce(month) + sumDigitsOnce(currentYear + 1)
  );

  // Chaldean Name Number (only Latin A–Z letters)
  const cleanName = fullName.trim();
  const latinLetters = cleanName.toUpperCase().replace(/[^A-Z]/g, '');
  let chaldeanNameTotal: number | null = null;
  let chaldeanNameNumber: number | null = null;
  if (latinLetters.length > 0) {
    let total = 0;
    for (const ch of latinLetters) {
      total += CHALDEAN_MAP[ch] || 0;
    }
    chaldeanNameTotal = total;
    chaldeanNameNumber = reduceToSingleDigit(total);
  }

  const mulankProfile = NUMEROLOGY_PROFILES[mulank];
  const bhagyankProfile = NUMEROLOGY_PROFILES[bhagyank];
  const personalYearProfile = NUMEROLOGY_PROFILES[personalYear];
  const nameProfile = chaldeanNameNumber ? NUMEROLOGY_PROFILES[chaldeanNameNumber] : null;

  // Mulank-Bhagyank Synergy
  let synergyLabel: NumerologyReport['synergyLabel'] = 'Balanced Growth';
  let synergyInsight = '';
  if (mulank === bhagyank) {
    synergyLabel = 'Harmonious Synergy';
    synergyInsight = `Your inner nature (Mulank ${mulank}) and outer life path (Bhagyank ${bhagyank}) share the same planetary frequency (${mulankProfile.graha}), giving unmistakable clarity of purpose and authentic self-alignment.`;
  } else if (
    mulankProfile.friendlyNumbers.includes(bhagyank) ||
    bhagyankProfile.friendlyNumbers.includes(mulank)
  ) {
    synergyLabel = 'Harmonious Synergy';
    synergyInsight = `Mulank ${mulank} (${mulankProfile.graha}) and Bhagyank ${bhagyank} (${bhagyankProfile.graha}) cooperate naturally—your instincts support the opportunities life brings across your career and relationships.`;
  } else if (
    mulankProfile.cautiousNumbers.includes(bhagyank) &&
    bhagyankProfile.cautiousNumbers.includes(mulank)
  ) {
    synergyLabel = 'Dynamic Contrast';
    synergyInsight = `Mulank ${mulank} (${mulankProfile.graha}) and Bhagyank ${bhagyank} (${bhagyankProfile.graha}) carry contrasting energies—this builds remarkable resilience and maturity when you intentionally balance instinct with patience.`;
  } else {
    synergyLabel = 'Balanced Growth';
    synergyInsight = `Mulank ${mulank} (${mulankProfile.graha}) shapes your personal temperament while Bhagyank ${bhagyank} (${bhagyankProfile.graha}) guides your broader destiny—combining both traits brings well-rounded progress.`;
  }

  // Lo Shu / Vedic Ank Grid counts (1..9 from full DOB digits)
  const loShuCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const ch of digitString) {
    const n = Number(ch);
    if (n >= 1 && n <= 9) loShuCounts[n] += 1;
  }

  const countPresent = (digits: number[]) =>
    digits.filter((d) => loShuCounts[d] > 0).length;

  const loShuPlanes = [
    {
      name: 'Mental Plane (4 · 9 · 2)',
      digits: [4, 9, 2],
      presentCount: countPresent([4, 9, 2]),
      insight:
        countPresent([4, 9, 2]) === 3
          ? 'Complete Mental Plane — strong memory, structured thought, and intuitive clarity.'
          : 'Develop quiet daily journaling or meditation to strengthen memory and mental calm.',
    },
    {
      name: 'Emotional Plane (3 · 5 · 7)',
      digits: [3, 5, 7],
      presentCount: countPresent([3, 5, 7]),
      insight:
        countPresent([3, 5, 7]) === 3
          ? 'Complete Emotional Plane — warm heart, balanced empathy, and spiritual wisdom.'
          : 'Balance analytical work with heartfelt family time, music, and bhakti.',
    },
    {
      name: 'Practical Plane (8 · 1 · 6)',
      digits: [8, 1, 6],
      presentCount: countPresent([8, 1, 6]),
      insight:
        countPresent([8, 1, 6]) === 3
          ? 'Complete Practical Plane — strong execution, material grounding, and reliability.'
          : 'Pair big ideas with concrete weekly checklists and steady financial planning.',
    },
  ];

  return {
    dob: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    fullName: cleanName,
    mulank,
    mulankRawDay: day,
    bhagyank,
    bhagyankCompound: rawDobSum,
    masterNumberNote,
    personalYear,
    nextPersonalYear,
    currentYear,
    chaldeanNameTotal,
    chaldeanNameNumber,
    mulankProfile,
    bhagyankProfile,
    personalYearProfile,
    nameProfile,
    synergyLabel,
    synergyInsight,
    loShuCounts,
    loShuPlanes,
  };
}

// ============================================================================
// 3. DOB-BASED FUTURE PREDICTION, VIMSHOTTARI MAHADASHA & LIFE GUIDANCE
// ============================================================================

export interface VimshottariPeriod {
  lord: string;
  sanskritLord: string;
  years: number;
  startYear: number;
  endYear: number;
  isCurrent: boolean;
  theme: string;
}

const VIMSHOTTARI_SEQUENCE: Array<{
  lord: string;
  sanskritLord: string;
  years: number;
  theme: string;
}> = [
  { lord: 'Ketu', sanskritLord: 'केतु', years: 7, theme: 'Spiritual inquiry, inner detachment, specialized mastery & karmic clarity' },
  { lord: 'Shukra (Venus)', sanskritLord: 'शुक्र', years: 20, theme: 'Relationships, creative flourishing, comfort, arts & material grace' },
  { lord: 'Surya (Sun)', sanskritLord: 'सूर्य', years: 6, theme: 'Leadership, self-confidence, recognition, authority & clarity of purpose' },
  { lord: 'Chandra (Moon)', sanskritLord: 'चन्द्र', years: 10, theme: 'Emotional depth, home peace, family care, public goodwill & intuition' },
  { lord: 'Mangala (Mars)', sanskritLord: 'मङ्गल', years: 7, theme: 'Courage, bold action, land/property effort, energy & decisive breakthroughs' },
  { lord: 'Rahu', sanskritLord: 'राहु', years: 18, theme: 'Ambition, global/unconventional horizons, rapid learning & bold reinvention' },
  { lord: 'Brihaspati (Jupiter)', sanskritLord: 'गुरु', years: 16, theme: 'Wisdom, education, dharmic expansion, mentors, family blessings & prosperity' },
  { lord: 'Shani (Saturn)', sanskritLord: 'शनि', years: 19, theme: 'Structured career building, endurance, justice, discipline & lasting wealth' },
  { lord: 'Budha (Mercury)', sanskritLord: 'बुध', years: 17, theme: 'Intellect, commerce, communication, writing, technology & smart networking' },
];

export interface DobFutureReport {
  dob: string;
  birthTimeProvided: boolean;
  birthTime: string;
  cityLabel: string;
  profile: ComputedKundaliProfile;
  birthSamvatsara: string;
  birthTithi: string;
  birthVara: string;
  lagnaRasi: RasiProfile;
  sunRasi: RasiProfile;
  dashaTimeline: VimshottariPeriod[];
  currentMahadasha: VimshottariPeriod;
  currentAntardashaLord: string;
  jupiterTransitHouse: number;
  saturnTransitHouse: number;
  jupiterTransitSign: RasiProfile;
  saturnTransitSign: RasiProfile;
  sadeSatiStatus: string;
  numerology: NumerologyReport;
  gemstone: RasiGemstoneGuide;
  outlookHeadline: string;
  outlookSummary: string;
  careerSuggestion: string;
  financeSuggestion: string;
  relationshipSuggestion: string;
  healthSuggestion: string;
  spiritualPractice: string;
}

function getHouseRelative(planetRasiIdx: number, fromRasiIdx: number): number {
  return ((planetRasiIdx - fromRasiIdx + 12) % 12) + 1;
}

export function computeDobFutureReport(params: {
  dob: string;
  birthTime?: string;
  cityId?: string;
  fullName?: string;
  referenceDate?: Date;
}): DobFutureReport {
  const refDate = params.referenceDate || new Date();
  const safeDob = params.dob || '1995-08-15';
  const birthTimeProvided = Boolean(params.birthTime && params.birthTime.trim().length > 0);
  const safeBirthTime = birthTimeProvided ? params.birthTime!.trim() : '12:00';
  const city = findBirthCityById(params.cityId);

  const profile = computeKundaliProfile({
    name: params.fullName?.trim() || 'Devotee',
    mode: 'birth',
    birthDate: safeDob,
    birthTime: safeBirthTime,
    cityId: city.id,
    directRasiIndex: 0,
    directNakshatraIndex: 0,
    directPada: 1,
  });

  // Birth Panchangam details (Samvatsara, Tithi, Vara)
  const [yStr, mStr, dStr] = safeDob.split('-');
  const birthYear = Math.max(1900, Math.min(2099, Number(yStr) || 1995));
  const birthMonth = Math.max(1, Math.min(12, Number(mStr) || 8));
  const birthDay = Math.max(1, Math.min(31, Number(dStr) || 15));
  const birthDateObj = new Date(birthYear, birthMonth - 1, birthDay, 12, 0, 0);
  const birthPanchang = computeDailyPanchangam(birthDateObj);

  // Exact Vimshottari Mahadasha balance from birth Moon's longitude within its Nakshatra
  const nakSpan = 360 / 27;
  const rawNak = profile.moonSiderealDeg / nakSpan;
  const nakIdx = Math.floor(rawNak) % 27;
  const fracElapsed = rawNak - Math.floor(rawNak);
  const fracRemaining = Math.max(0.01, 1 - fracElapsed);
  const startSeqIdx = nakIdx % 9; // 0=Ashwini(Ketu), 1=Bharani(Shukra), ..., 8=Ashlesha(Budha)

  const birthDecimalYear = birthYear + (birthMonth - 1) / 12 + (birthDay - 1) / 365.25;
  const nowDecimalYear =
    refDate.getFullYear() + refDate.getMonth() / 12 + (refDate.getDate() - 1) / 365.25;

  const dashaTimeline: VimshottariPeriod[] = [];
  let cursorYear = birthDecimalYear;

  for (let i = 0; i < 9; i++) {
    const seq = VIMSHOTTARI_SEQUENCE[(startSeqIdx + i) % 9];
    const duration = i === 0 ? seq.years * fracRemaining : seq.years;
    const startYear = cursorYear;
    const endYear = cursorYear + duration;
    const isCurrent = nowDecimalYear >= startYear && nowDecimalYear < endYear;
    dashaTimeline.push({
      lord: seq.lord,
      sanskritLord: seq.sanskritLord,
      years: Number(duration.toFixed(1)),
      startYear: Math.round(startYear),
      endYear: Math.round(endYear),
      isCurrent,
      theme: seq.theme,
    });
    cursorYear = endYear;
  }

  // Fallback if age > 100 or future DOB
  const currentMahadasha =
    dashaTimeline.find((d) => d.isCurrent) ||
    (nowDecimalYear < birthDecimalYear ? dashaTimeline[0] : dashaTimeline[dashaTimeline.length - 1]);

  // Compute approximate current Antardasha (Bhukti) inside current Mahadasha
  const currentMahaIdx = VIMSHOTTARI_SEQUENCE.findIndex((s) => s.lord === currentMahadasha.lord);
  const fullMahaYears = VIMSHOTTARI_SEQUENCE[Math.max(0, currentMahaIdx)].years;
  const mahaStartApprox = currentMahadasha.endYear - fullMahaYears;
  let bhuktiCursor = mahaStartApprox;
  let currentAntardashaLord = currentMahadasha.lord;
  for (let j = 0; j < 9; j++) {
    const subSeq = VIMSHOTTARI_SEQUENCE[(Math.max(0, currentMahaIdx) + j) % 9];
    const subDuration = (fullMahaYears * subSeq.years) / 120;
    if (nowDecimalYear >= bhuktiCursor && nowDecimalYear < bhuktiCursor + subDuration) {
      currentAntardashaLord = subSeq.lord;
      break;
    }
    bhuktiCursor += subDuration;
  }

  // Real current geocentric sidereal transits for referenceDate
  const todayIso = `${refDate.getFullYear()}-${String(refDate.getMonth() + 1).padStart(2, '0')}-${String(refDate.getDate()).padStart(2, '0')}`;
  const currentSky = computeKundaliProfile({
    name: 'Transit',
    mode: 'birth',
    birthDate: todayIso,
    birthTime: '12:00',
    cityId: city.id,
    directRasiIndex: 0,
    directNakshatraIndex: 0,
    directPada: 1,
  });

  const jupiterTransitHouse = getHouseRelative(currentSky.jupiterRasiIndex, profile.moonRasiIndex);
  const saturnTransitHouse = getHouseRelative(currentSky.saturnRasiIndex, profile.moonRasiIndex);
  const jupiterTransitSign = RASI_PROFILES[currentSky.jupiterRasiIndex];
  const saturnTransitSign = RASI_PROFILES[currentSky.saturnRasiIndex];

  let sadeSatiStatus = 'Clear of Shani Sade Sati & Dhaiya — steady karmic ground for advancement.';
  if (saturnTransitHouse === 12) {
    sadeSatiStatus = 'Rising Phase of Shani Sade Sati (12th from Moon) — focus on structured finances, patience, and spiritual grounding.';
  } else if (saturnTransitHouse === 1) {
    sadeSatiStatus = 'Peak Phase of Shani Sade Sati (Janma Shani, 1st from Moon) — a transformative period rewarding discipline, humility, and health care.';
  } else if (saturnTransitHouse === 2) {
    sadeSatiStatus = 'Setting Phase of Shani Sade Sati (2nd from Moon) — gradual relief arrives; speak gently and conserve savings.';
  } else if (saturnTransitHouse === 4) {
    sadeSatiStatus = 'Ardhashtama Shani / Dhaiya (4th from Moon) — prioritize domestic serenity, mother’s well-being, and calm pacing.';
  } else if (saturnTransitHouse === 8) {
    sadeSatiStatus = 'Ashtama Shani / Dhaiya (8th from Moon) — avoid risky shortcuts; lean on steady work, Hanuman worship, and preventive rest.';
  }

  const numerology = computeNumerologyReport(safeDob, params.fullName || '', refDate);
  const gemstone = RASI_GEMSTONE_GUIDES[profile.rasi.id];

  const guruAuspicious = [2, 5, 7, 9, 11].includes(jupiterTransitHouse);
  const shaniSupportive = [3, 6, 11].includes(saturnTransitHouse);

  const outlookHeadline = guruAuspicious
    ? `Supportive Growth Cycle · Guru in House ${jupiterTransitHouse} & ${currentMahadasha.lord} Mahadasha`
    : shaniSupportive
      ? `Disciplined Breakthrough Cycle · Shani in House ${saturnTransitHouse} & ${currentMahadasha.lord} Mahadasha`
      : `Mindful Foundation & Refinement Cycle · ${currentMahadasha.lord} Mahadasha (Personal Year ${numerology.personalYear})`;

  const outlookSummary = `Born under ${profile.rasi.name} (${profile.rasi.englishName}) Rasi and ${profile.nakshatra.name} Nakshatra (Pada ${profile.pada}), you are presently walking through ${currentMahadasha.lord} Mahadasha (${currentMahadasha.startYear}–${currentMahadasha.endYear}) with ${currentAntardashaLord} Antardasha. In ${refDate.getFullYear()}, Jupiter transits ${jupiterTransitSign.name} (${jupiterTransitHouse}th from your Moon) and Saturn transits ${saturnTransitSign.name} (${saturnTransitHouse}th from your Moon), blending with Personal Year ${numerology.personalYear} (${numerology.personalYearProfile.personalYearTheme}).`;

  const careerSuggestion = guruAuspicious
    ? `Jupiter’s benefic ${jupiterTransitHouse}th-house transit opens constructive doors for promotions, skill certification, and mentorship. Align with your ${currentMahadasha.lord} period and Mulank ${numerology.mulank} (${numerology.mulankProfile.archetype}) strengths: focus on ${numerology.mulankProfile.careerSuitability.toLowerCase()} Document achievements clearly and seek guidance from experienced elders.`
    : `Treat the next 12 months as a high-value preparation and skill-deepening phase. Your ${currentMahadasha.lord} Mahadasha rewards consistent execution over sudden leaps. Strengthen core craft, avoid impulsive job changes without written clarity, and use Personal Year ${numerology.personalYear} energy: ${numerology.personalYearProfile.personalYearAdvice}`;

  const financeSuggestion = shaniSupportive || guruAuspicious
    ? `Financial momentum looks constructive when paired with disciplined budgeting. Prioritize long-term, transparent savings and clear small liabilities before making major purchases. Avoid speculative schemes; steady effort guided by ${profile.rasi.rulingGraha} brings durable prosperity.`
    : `Adopt a conservative, protective financial approach during this transit window. Maintain an emergency reserve, read contracts twice before signing, and steer clear of high-interest debt or unverified investments. Gradual, methodical savings outperform quick promises.`;

  const relationshipSuggestion = [5, 7, 9, 11].includes(jupiterTransitHouse)
    ? `Warmth and mutual understanding deepen in family and close partnerships. Single natives may encounter meaningful, values-aligned prospects through family or respected circles. Honor your ${numerology.bhagyankProfile.graha} life path by listening with presence and gratitude.`
    : `Relationships benefit most from patient communication and gentle emotional steadiness. Avoid reacting during temporary stress; carve out unhurried weekly time with family and elders. Small acts of appreciation dissolve misunderstandings swiftly.`;

  const healthSuggestion = `As a ${profile.rasi.element} sign native governed by ${profile.rasi.rulingGraha}, anchor your daily vitality in regular sleep hours, warm freshly cooked sattvic meals, and 15 minutes of morning sunlight or Pranayama (Anulom Vilom). ${
    saturnTransitHouse === 1 || saturnTransitHouse === 8
      ? 'With Saturn’s current transit, protect joints, posture, and stress recovery with gentle stretching and consistent hydration.'
      : 'Maintain steady daily movement and hydrate well—preventive rhythm keeps energy resilient all year.'
  }`;

  const spiritualPractice = `Honor ${profile.rasi.deity} and recite "${profile.rasi.mantra}" (11 or 108 times) on ${numerology.mulankProfile.luckyDays}. During ${currentMahadasha.lord} Mahadasha, pair daily prayer with practical Seva (feeding the needy, respecting elders, or supporting education) for genuine lasting peace.`;

  return {
    dob: safeDob,
    birthTimeProvided,
    birthTime: safeBirthTime,
    cityLabel: city.label,
    profile,
    birthSamvatsara: birthPanchang.samvatsara,
    birthTithi: `${birthPanchang.paksha} ${birthPanchang.tithiName}`,
    birthVara: `${birthPanchang.vara.sanskritName} (${birthPanchang.vara.englishName})`,
    lagnaRasi: RASI_PROFILES[profile.lagnaRasiIndex],
    sunRasi: RASI_PROFILES[profile.sunRasiIndex],
    dashaTimeline,
    currentMahadasha,
    currentAntardashaLord,
    jupiterTransitHouse,
    saturnTransitHouse,
    jupiterTransitSign,
    saturnTransitSign,
    sadeSatiStatus,
    numerology,
    gemstone,
    outlookHeadline,
    outlookSummary,
    careerSuggestion,
    financeSuggestion,
    relationshipSuggestion,
    healthSuggestion,
    spiritualPractice,
  };
}

// ============================================================================
// 5. BIRTH RASI & NAKSHATRA CALCULATOR + PERSONALIZED DAILY PLANETARY GUIDANCE
// ============================================================================

export type AuspiciousStrength = 'Highly Auspicious' | 'Auspicious' | 'Balanced' | 'Mindful / Caution';

export interface TaraBalaResult {
  index: number; // 1..9
  name: string;
  sanskrit: string;
  strength: AuspiciousStrength;
  summary: string;
}

export interface ChandraBalaResult {
  transitHouse: number; // 1..12 from Janma Rasi
  transitMoonRasi: RasiProfile;
  strength: AuspiciousStrength;
  isChandrashtama: boolean;
  summary: string;
}

export interface DailyBirthAuspiciousReport {
  birthDate: string;
  birthTime: string;
  locationLabel: string;
  lat: number;
  lon: number;
  tzOffsetHours: number;
  profile: ComputedKundaliProfile;
  lagnaRasi: RasiProfile;
  sunRasi: RasiProfile;
  moonDegInRasi: string;
  gemstone: RasiGemstoneGuide;
  natalPlanets: Array<{
    graha: string;
    sanskrit: string;
    rasi: RasiProfile;
    houseFromLagna: number;
  }>;
  targetDateLabel: string;
  transitMoonNakshatra: string;
  taraBala: TaraBalaResult;
  chandraBala: ChandraBalaResult;
  jupiterTransitHouse: number;
  jupiterTransitSign: RasiProfile;
  saturnTransitHouse: number;
  saturnTransitSign: RasiProfile;
  overallStrength: AuspiciousStrength;
  overallHeadline: string;
  bestActivitiesToday: string[];
  mindfulCautionsToday: string[];
  auspiciousWindows: {
    brahmaMuhurta: string;
    abhijitMuhurta: string;
    amritKalam: string;
    rahuKalam: string;
    yamaganda: string;
    tithi: string;
    vara: string;
  };
  auspiciousDirection: string;
  dailySankalpaMantra: string;
}

const TARA_BALA_TABLE: Array<{
  name: string;
  sanskrit: string;
  strength: AuspiciousStrength;
  summary: string;
}> = [
  {
    name: 'Janma Tara (1st)',
    sanskrit: 'जन्म तारा',
    strength: 'Balanced',
    summary: 'Moon transits your birth star trine. Excellent for prayer, self-reflection, and personal vows; avoid overexertion or hasty confrontation.',
  },
  {
    name: 'Sampat Tara (2nd)',
    sanskrit: 'सम्पत् तारा',
    strength: 'Highly Auspicious',
    summary: 'Star of prosperity and abundance. Highly supportive for financial decisions, launching work, business talks, and auspicious purchases.',
  },
  {
    name: 'Vipat Tara (3rd)',
    sanskrit: 'विपत् तारा',
    strength: 'Mindful / Caution',
    summary: 'Calls for careful pacing and double-checking details. Stick to routine responsibilities, drive unhurriedly, and defer risky commitments.',
  },
  {
    name: 'Kshema Tara (4th)',
    sanskrit: 'क्षेम तारा',
    strength: 'Highly Auspicious',
    summary: 'Star of well-being, safety, and peace. Ideal for family gatherings, travel, health initiatives, property matters, and peaceful negotiations.',
  },
  {
    name: 'Pratyak Tara (5th)',
    sanskrit: 'प्रत्यक् तारा',
    strength: 'Mindful / Caution',
    summary: 'Minor delays or differing opinions may arise. Practice patience, speak gently, and focus on clearing pending tasks rather than starting disputes.',
  },
  {
    name: 'Sadhana Tara (6th)',
    sanskrit: 'साधन तारा',
    strength: 'Highly Auspicious',
    summary: 'Star of accomplishment and fulfillment. Strongly supports exams, interviews, focused study, spiritual sadhana, and completing major milestones.',
  },
  {
    name: 'Naidhana Tara (7th)',
    sanskrit: 'नैधन तारा',
    strength: 'Mindful / Caution',
    summary: 'Low-momentum star best reserved for rest, mantra japa, meditation, and quiet review. Postpone major inaugurations or speculative risks.',
  },
  {
    name: 'Mitra Tara (8th)',
    sanskrit: 'मित्र तारा',
    strength: 'Auspicious',
    summary: 'Star of friendship and cooperation. Warmly favors teamwork, mentoring, client outreach, social harmony, and strengthening close bonds.',
  },
  {
    name: 'Ati-Mitra Tara (9th)',
    sanskrit: 'अतिमित्र तारा',
    strength: 'Highly Auspicious',
    summary: 'Supreme ally star. Brings smooth support from elders, guides, and colleagues—wonderful for auspicious beginnings, charity, and sacred rituals.',
  },
];

const AUSPICIOUS_DIRECTION_BY_DAY: string[] = [
  'East & North (Sunday · Surya Vara)',
  'North & West (Monday · Soma Vara)',
  'South & East (Tuesday · Mangala Vara)',
  'North & East (Wednesday · Budha Vara)',
  'North-East & East (Thursday · Guru Vara)',
  'South-East & West (Friday · Shukra Vara)',
  'West & South (Saturday · Shani Vara)',
];

function formatDegMinInRasi(siderealDeg: number): string {
  const within = ((siderealDeg % 30) + 30) % 30;
  const deg = Math.floor(within);
  const min = Math.floor((within - deg) * 60);
  return `${deg}° ${String(min).padStart(2, '0')}′`;
}

export function computeDailyBirthAuspiciousGuidance(params: {
  birthDate: string;
  birthTime: string;
  cityId: string;
  useCustomCoords?: boolean;
  customLat?: number;
  customLon?: number;
  customTzOffsetHours?: number;
  customLocationName?: string;
  targetDate?: Date;
}): DailyBirthAuspiciousReport {
  const safeBirthDate = params.birthDate || '1995-08-15';
  const safeBirthTime = params.birthTime?.trim() || '08:30';
  const presetCity = findBirthCityById(params.cityId);

  const useCustom =
    Boolean(params.useCustomCoords) &&
    typeof params.customLat === 'number' &&
    Number.isFinite(params.customLat) &&
    typeof params.customLon === 'number' &&
    Number.isFinite(params.customLon);

  const lat = useCustom ? params.customLat! : presetCity.lat;
  const lon = useCustom ? params.customLon! : presetCity.lon;
  const tzOffsetHours =
    useCustom &&
    typeof params.customTzOffsetHours === 'number' &&
    Number.isFinite(params.customTzOffsetHours)
      ? params.customTzOffsetHours
      : presetCity.tzOffsetHours;

  const locationLabel = useCustom
    ? params.customLocationName?.trim() ||
      `Custom Coordinates (${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'})`
    : presetCity.label;

  const profile = computeKundaliProfile({
    name: 'Devotee',
    mode: 'birth',
    birthDate: safeBirthDate,
    birthTime: safeBirthTime,
    cityId: presetCity.id,
    customLat: useCustom ? lat : undefined,
    customLon: useCustom ? lon : undefined,
    customTzOffsetHours: useCustom ? tzOffsetHours : undefined,
    directRasiIndex: 0,
    directNakshatraIndex: 0,
    directPada: 1,
  });

  const targetDate = params.targetDate || new Date();
  const targetIso = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-${String(targetDate.getDate()).padStart(2, '0')}`;

  const transitProfile = computeKundaliProfile({
    name: 'Transit',
    mode: 'birth',
    birthDate: targetIso,
    birthTime: '12:00',
    cityId: presetCity.id,
    customLat: useCustom ? lat : undefined,
    customLon: useCustom ? lon : undefined,
    customTzOffsetHours: useCustom ? tzOffsetHours : undefined,
    directRasiIndex: 0,
    directNakshatraIndex: 0,
    directPada: 1,
  });

  const panchang = computeDailyPanchangam(targetDate);

  // Authentic Tara Bala: count from Birth Nakshatra to Transit Nakshatra (1..27), mod 9
  const nakDiff = (transitProfile.nakshatra.index - profile.nakshatra.index + 27) % 27;
  const taraZeroIdx = nakDiff % 9;
  const taraMeta = TARA_BALA_TABLE[taraZeroIdx];
  const taraBala: TaraBalaResult = {
    index: taraZeroIdx + 1,
    name: taraMeta.name,
    sanskrit: taraMeta.sanskrit,
    strength: taraMeta.strength,
    summary: taraMeta.summary,
  };

  // Authentic Chandra Bala: house count from Janma Rasi to Transit Moon Rasi (1..12)
  const chandraHouse = ((transitProfile.moonRasiIndex - profile.moonRasiIndex + 12) % 12) + 1;
  const transitMoonRasi = RASI_PROFILES[transitProfile.moonRasiIndex];
  const isChandrashtama = chandraHouse === 8;
  let chandraStrength: AuspiciousStrength;
  let chandraSummary: string;
  if ([1, 3, 6, 7, 10, 11].includes(chandraHouse)) {
    chandraStrength = [3, 6, 10, 11].includes(chandraHouse)
      ? 'Highly Auspicious'
      : 'Auspicious';
    chandraSummary = `Moon transits your favorable ${chandraHouse}th house (${transitMoonRasi.name}) from Janma Rasi—supporting mental clarity, emotional poise, and smooth progress.`;
  } else if (isChandrashtama) {
    chandraStrength = 'Mindful / Caution';
    chandraSummary = `Chandrashtama (Moon in 8th house · ${transitMoonRasi.name} from Janma Rasi). Keep decisions gentle, avoid heated debates or hasty signing, and anchor the mind with Shiva or Vishnu mantra japa.`;
  } else if ([4, 12].includes(chandraHouse)) {
    chandraStrength = 'Mindful / Caution';
    chandraSummary = `Moon in your ${chandraHouse}th house (${transitMoonRasi.name}) favors quiet reflection, rest, charity, and completing internal work rather than forcing external outcomes.`;
  } else {
    chandraStrength = 'Balanced';
    chandraSummary = `Moon in your ${chandraHouse}th house (${transitMoonRasi.name}) provides steady, balanced energy for learning, family harmony, and methodical planning.`;
  }

  const chandraBala: ChandraBalaResult = {
    transitHouse: chandraHouse,
    transitMoonRasi,
    strength: chandraStrength,
    isChandrashtama,
    summary: chandraSummary,
  };

  const jupiterTransitHouse =
    ((transitProfile.jupiterRasiIndex - profile.moonRasiIndex + 12) % 12) + 1;
  const saturnTransitHouse =
    ((transitProfile.saturnRasiIndex - profile.moonRasiIndex + 12) % 12) + 1;
  const jupiterTransitSign = RASI_PROFILES[transitProfile.jupiterRasiIndex];
  const saturnTransitSign = RASI_PROFILES[transitProfile.saturnRasiIndex];

  // Overall composite daily strength
  const scoreMap: Record<AuspiciousStrength, number> = {
    'Highly Auspicious': 3,
    Auspicious: 2,
    Balanced: 1,
    'Mindful / Caution': 0,
  };
  const totalScore = scoreMap[taraBala.strength] + scoreMap[chandraBala.strength];
  let overallStrength: AuspiciousStrength;
  let overallHeadline: string;
  if (isChandrashtama) {
    overallStrength = 'Mindful / Caution';
    overallHeadline = `Chandrashtama Day · Prioritize Calm Routine, Devotion & Careful Pacing`;
  } else if (totalScore >= 5) {
    overallStrength = 'Highly Auspicious';
    overallHeadline = `${taraBala.name} + Shubha Chandra Bala · Prime Day for Auspicious Initiatives`;
  } else if (totalScore >= 3) {
    overallStrength = 'Auspicious';
    overallHeadline = `Supportive Planetary Alignment · Constructive Momentum for Work & Family`;
  } else if (totalScore >= 2) {
    overallStrength = 'Balanced';
    overallHeadline = `Balanced Transit Day · Steady Execution, Learning & Gratitude`;
  } else {
    overallStrength = 'Mindful / Caution';
    overallHeadline = `Reflective Transit Day · Focus on Spiritual Practice, Review & Measured Steps`;
  }

  const gemstone = RASI_GEMSTONE_GUIDES[profile.rasi.id];
  const lagnaRasi = RASI_PROFILES[profile.lagnaRasiIndex];
  const sunRasi = RASI_PROFILES[profile.sunRasiIndex];

  const houseFromLagna = (rasiIdx: number) =>
    ((rasiIdx - profile.lagnaRasiIndex + 12) % 12) + 1;

  const natalPlanets = [
    { graha: 'Surya (Sun)', sanskrit: 'सूर्य', rasi: RASI_PROFILES[profile.sunRasiIndex], houseFromLagna: houseFromLagna(profile.sunRasiIndex) },
    { graha: 'Chandra (Moon)', sanskrit: 'चन्द्र', rasi: RASI_PROFILES[profile.moonRasiIndex], houseFromLagna: houseFromLagna(profile.moonRasiIndex) },
    { graha: 'Mangala (Mars)', sanskrit: 'मङ्गल', rasi: RASI_PROFILES[profile.marsRasiIndex], houseFromLagna: houseFromLagna(profile.marsRasiIndex) },
    { graha: 'Budha (Mercury)', sanskrit: 'बुध', rasi: RASI_PROFILES[profile.mercuryRasiIndex], houseFromLagna: houseFromLagna(profile.mercuryRasiIndex) },
    { graha: 'Guru (Jupiter)', sanskrit: 'बृहस्पति', rasi: RASI_PROFILES[profile.jupiterRasiIndex], houseFromLagna: houseFromLagna(profile.jupiterRasiIndex) },
    { graha: 'Shukra (Venus)', sanskrit: 'शुक्र', rasi: RASI_PROFILES[profile.venusRasiIndex], houseFromLagna: houseFromLagna(profile.venusRasiIndex) },
    { graha: 'Shani (Saturn)', sanskrit: 'शनि', rasi: RASI_PROFILES[profile.saturnRasiIndex], houseFromLagna: houseFromLagna(profile.saturnRasiIndex) },
    { graha: 'Rahu', sanskrit: 'राहु', rasi: RASI_PROFILES[profile.rahuRasiIndex], houseFromLagna: houseFromLagna(profile.rahuRasiIndex) },
    { graha: 'Ketu', sanskrit: 'केतु', rasi: RASI_PROFILES[profile.ketuRasiIndex], houseFromLagna: houseFromLagna(profile.ketuRasiIndex) },
  ];

  const bestActivitiesToday: string[] = [];
  if (overallStrength === 'Highly Auspicious' || overallStrength === 'Auspicious') {
    bestActivitiesToday.push(
      `Initiate key professional tasks, agreements, or study goals during Abhijit Muhurta (${panchang.abhijitMuhurta}) or Amrit Kalam (${panchang.amritKalam}).`,
      `Honor your Janma Rasi ruler ${profile.rasi.rulingGraha} and presiding deity ${profile.rasi.deity} with 11 or 108 chants during Brahma Muhurta (${panchang.brahmaMuhurta}).`,
      `Leverage ${taraBala.name} for constructive outreach, family harmony, and disciplined financial planning.`
    );
  } else {
    bestActivitiesToday.push(
      `Dedicate quiet morning minutes (${panchang.brahmaMuhurta}) to 108-bead Japa Mala meditation and gratitude toward ${profile.rasi.deity}.`,
      `Complete pending work, organize documents, and review ongoing plans rather than rushing into brand-new commitments.`,
      `Practice Sattvic dining, calm listening with family, and gentle charitable Seva to harmonize ${profile.nakshatra.lord} and Chandra energies.`
    );
  }

  const mindfulCautionsToday: string[] = [
    `Avoid initiating important contracts, travel departures, or new ventures during Rahu Kalam (${panchang.vara.rahuKalam}) and Yamaganda (${panchang.vara.yamagandam}).`,
    isChandrashtama
      ? 'With Chandrashtama active today, pause before reacting emotionally, double-check travel/finances, and avoid unnecessary arguments.'
      : `Stay grounded during temporary stress—your ${profile.nakshatra.name} Nakshatra thrives on steady rhythm rather than hurried promises.`,
  ];

  const targetDateLabel = targetDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return {
    birthDate: safeBirthDate,
    birthTime: safeBirthTime,
    locationLabel,
    lat,
    lon,
    tzOffsetHours,
    profile,
    lagnaRasi,
    sunRasi,
    moonDegInRasi: formatDegMinInRasi(profile.moonSiderealDeg),
    gemstone,
    natalPlanets,
    targetDateLabel,
    transitMoonNakshatra: transitProfile.nakshatra.name,
    taraBala,
    chandraBala,
    jupiterTransitHouse,
    jupiterTransitSign,
    saturnTransitHouse,
    saturnTransitSign,
    overallStrength,
    overallHeadline,
    bestActivitiesToday,
    mindfulCautionsToday,
    auspiciousWindows: {
      brahmaMuhurta: panchang.brahmaMuhurta,
      abhijitMuhurta: panchang.abhijitMuhurta,
      amritKalam: panchang.amritKalam,
      rahuKalam: panchang.vara.rahuKalam,
      yamaganda: panchang.vara.yamagandam,
      tithi: `${panchang.paksha} ${panchang.tithiName}`,
      vara: `${panchang.vara.sanskritName} (${panchang.vara.englishName})`,
    },
    auspiciousDirection: AUSPICIOUS_DIRECTION_BY_DAY[targetDate.getDay()] || AUSPICIOUS_DIRECTION_BY_DAY[0],
    dailySankalpaMantra: profile.rasi.mantra,
  };
}

