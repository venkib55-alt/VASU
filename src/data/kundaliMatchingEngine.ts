// Authentic Vedic Jyotisha Kundali Matching Engine
// Complete Ashta Koota (36 Gunas), Sidereal (Lahiri) Planetary Calculator,
// Manglik (Kuja) Dosha, Nadi & Bhakoot Dosha Exceptions, Rajju & Vedha Checks, and Remedies.

import { RASI_PROFILES, type RasiId, type RasiProfile } from './panchangamEngine';
import {
  BIRTH_CITY_PRESETS,
  findBirthCityById,
  type BirthCityPreset,
} from './indianBirthPlaces';

export { BIRTH_CITY_PRESETS, findBirthCityById, type BirthCityPreset };

export type GrahaLord =
  | 'Surya'
  | 'Chandra'
  | 'Mangala'
  | 'Budha'
  | 'Guru'
  | 'Shukra'
  | 'Shani';

export type VarnaType = 'Brahmin' | 'Kshatriya' | 'Vaishya' | 'Shudra';
export type VashyaType =
  | 'Chatushpada'
  | 'Manava'
  | 'Jalachara'
  | 'Vanachara'
  | 'Keeta';
export type GanaType = 'Deva' | 'Manushya' | 'Rakshasa';
export type NadiType = 'Adi (Vata)' | 'Madhya (Pitta)' | 'Antya (Kapha)';
export type RajjuType = 'Pada' | 'Kati' | 'Udara' | 'Kantha' | 'Shiro';

export type YoniAnimal =
  | 'Ashwa'
  | 'Gaja'
  | 'Mesha'
  | 'Sarpa'
  | 'Shwan'
  | 'Marjara'
  | 'Mushaka'
  | 'Gau'
  | 'Mahisha'
  | 'Vyaghra'
  | 'Mriga'
  | 'Vanara'
  | 'Nakula'
  | 'Simha';

export interface NakshatraMeta {
  index: number; // 0..26
  name: string;
  sanskrit: string;
  lord: string;
  deity: string;
  gana: GanaType;
  yoni: YoniAnimal;
  yoniGender: 'Male' | 'Female';
  nadi: NadiType;
  rajju: RajjuType;
  rasiIndices: number[]; // Rashis spanned by this Nakshatra (0..11)
  vedhaPair: number; // 0..26 or -1 if none
}

// Birth city presets (all 28 Indian states, 8 UTs & global cities) are imported and re-exported from ./indianBirthPlaces.ts

export const NAKSHATRA_LIST: NakshatraMeta[] = [
  { index: 0, name: 'Ashwini', sanskrit: 'अश्विनी', lord: 'Ketu', deity: 'Ashwini Kumaras', gana: 'Deva', yoni: 'Ashwa', yoniGender: 'Male', nadi: 'Adi (Vata)', rajju: 'Pada', rasiIndices: [0], vedhaPair: 17 },
  { index: 1, name: 'Bharani', sanskrit: 'भरणी', lord: 'Shukra', deity: 'Yama Dharma', gana: 'Manushya', yoni: 'Gaja', yoniGender: 'Male', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [0], vedhaPair: 16 },
  { index: 2, name: 'Krittika', sanskrit: 'कृत्तिका', lord: 'Surya', deity: 'Agni Deva', gana: 'Rakshasa', yoni: 'Mesha', yoniGender: 'Female', nadi: 'Antya (Kapha)', rajju: 'Udara', rasiIndices: [0, 1], vedhaPair: 15 },
  { index: 3, name: 'Rohini', sanskrit: 'रोहिणी', lord: 'Chandra', deity: 'Prajapati Brahma', gana: 'Manushya', yoni: 'Sarpa', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Kantha', rasiIndices: [1], vedhaPair: 14 },
  { index: 4, name: 'Mrigashira', sanskrit: 'मृगशीर्ष', lord: 'Mangala', deity: 'Soma (Chandra)', gana: 'Deva', yoni: 'Sarpa', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Shiro', rasiIndices: [1, 2], vedhaPair: 22 },
  { index: 5, name: 'Ardra', sanskrit: 'आर्द्रा', lord: 'Rahu', deity: 'Rudra (Shiva)', gana: 'Manushya', yoni: 'Shwan', yoniGender: 'Female', nadi: 'Adi (Vata)', rajju: 'Kantha', rasiIndices: [2], vedhaPair: 21 },
  { index: 6, name: 'Punarvasu', sanskrit: 'पुनर्वसु', lord: 'Guru', deity: 'Aditi Devi', gana: 'Deva', yoni: 'Marjara', yoniGender: 'Female', nadi: 'Adi (Vata)', rajju: 'Udara', rasiIndices: [2, 3], vedhaPair: 20 },
  { index: 7, name: 'Pushya', sanskrit: 'पुष्य', lord: 'Shani', deity: 'Brihaspati', gana: 'Deva', yoni: 'Mesha', yoniGender: 'Male', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [3], vedhaPair: 19 },
  { index: 8, name: 'Ashlesha', sanskrit: 'आश्लेषा', lord: 'Budha', deity: 'Sarpa Devatas', gana: 'Rakshasa', yoni: 'Marjara', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Pada', rasiIndices: [3], vedhaPair: 18 },
  { index: 9, name: 'Magha', sanskrit: 'मघा', lord: 'Ketu', deity: 'Pitris', gana: 'Rakshasa', yoni: 'Mushaka', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Pada', rasiIndices: [4], vedhaPair: 26 },
  { index: 10, name: 'Purva Phalguni', sanskrit: 'पूर्वफाल्गुनी', lord: 'Shukra', deity: 'Bhaga', gana: 'Manushya', yoni: 'Mushaka', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [4], vedhaPair: 25 },
  { index: 11, name: 'Uttara Phalguni', sanskrit: 'उत्तरफाल्गुनी', lord: 'Surya', deity: 'Aryaman', gana: 'Manushya', yoni: 'Gau', yoniGender: 'Male', nadi: 'Adi (Vata)', rajju: 'Udara', rasiIndices: [4, 5], vedhaPair: 24 },
  { index: 12, name: 'Hasta', sanskrit: 'हस्त', lord: 'Chandra', deity: 'Savitr (Surya)', gana: 'Deva', yoni: 'Mahisha', yoniGender: 'Female', nadi: 'Adi (Vata)', rajju: 'Kantha', rasiIndices: [5], vedhaPair: 23 },
  { index: 13, name: 'Chitra', sanskrit: 'चित्रा', lord: 'Mangala', deity: 'Tvashtar', gana: 'Rakshasa', yoni: 'Vyaghra', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Shiro', rasiIndices: [5, 6], vedhaPair: 4 },
  { index: 14, name: 'Swati', sanskrit: 'स्वाति', lord: 'Rahu', deity: 'Vayu Deva', gana: 'Deva', yoni: 'Mahisha', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Kantha', rasiIndices: [6], vedhaPair: 3 },
  { index: 15, name: 'Vishakha', sanskrit: 'विशाखा', lord: 'Guru', deity: 'Indra & Agni', gana: 'Rakshasa', yoni: 'Vyaghra', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Udara', rasiIndices: [6, 7], vedhaPair: 2 },
  { index: 16, name: 'Anuradha', sanskrit: 'अनुराधा', lord: 'Shani', deity: 'Mitra', gana: 'Deva', yoni: 'Mriga', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [7], vedhaPair: 1 },
  { index: 17, name: 'Jyeshtha', sanskrit: 'ज्येष्ठा', lord: 'Budha', deity: 'Indra', gana: 'Rakshasa', yoni: 'Mriga', yoniGender: 'Male', nadi: 'Adi (Vata)', rajju: 'Pada', rasiIndices: [7], vedhaPair: 0 },
  { index: 18, name: 'Mula', sanskrit: 'मूल', lord: 'Ketu', deity: 'Nirrti', gana: 'Rakshasa', yoni: 'Shwan', yoniGender: 'Male', nadi: 'Adi (Vata)', rajju: 'Pada', rasiIndices: [8], vedhaPair: 8 },
  { index: 19, name: 'Purva Ashadha', sanskrit: 'पूर्वाषाढा', lord: 'Shukra', deity: 'Apas (Water)', gana: 'Manushya', yoni: 'Vanara', yoniGender: 'Male', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [8], vedhaPair: 7 },
  { index: 20, name: 'Uttara Ashadha', sanskrit: 'उत्तराषाढा', lord: 'Surya', deity: 'Vishvedevas', gana: 'Manushya', yoni: 'Nakula', yoniGender: 'Male', nadi: 'Antya (Kapha)', rajju: 'Udara', rasiIndices: [8, 9], vedhaPair: 6 },
  { index: 21, name: 'Shravana', sanskrit: 'श्रवण', lord: 'Chandra', deity: 'Lord Maha Vishnu', gana: 'Deva', yoni: 'Vanara', yoniGender: 'Female', nadi: 'Antya (Kapha)', rajju: 'Kantha', rasiIndices: [9], vedhaPair: 5 },
  { index: 22, name: 'Dhanishta', sanskrit: 'धनिष्ठा', lord: 'Mangala', deity: 'Ashta Vasus', gana: 'Rakshasa', yoni: 'Simha', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Shiro', rasiIndices: [9, 10], vedhaPair: 13 },
  { index: 23, name: 'Shatabhisha', sanskrit: 'शतभिषा', lord: 'Rahu', deity: 'Varuna Deva', gana: 'Rakshasa', yoni: 'Ashwa', yoniGender: 'Female', nadi: 'Adi (Vata)', rajju: 'Kantha', rasiIndices: [10], vedhaPair: 12 },
  { index: 24, name: 'Purva Bhadrapada', sanskrit: 'पूर्वभाद्रपदा', lord: 'Guru', deity: 'Aja Ekapada', gana: 'Manushya', yoni: 'Simha', yoniGender: 'Male', nadi: 'Adi (Vata)', rajju: 'Udara', rasiIndices: [10, 11], vedhaPair: 11 },
  { index: 25, name: 'Uttara Bhadrapada', sanskrit: 'उत्तरभाद्रपदा', lord: 'Shani', deity: 'Ahir Budhnya', gana: 'Manushya', yoni: 'Gau', yoniGender: 'Female', nadi: 'Madhya (Pitta)', rajju: 'Kati', rasiIndices: [11], vedhaPair: 10 },
  { index: 26, name: 'Revati', sanskrit: 'रेवती', lord: 'Budha', deity: 'Pushan', gana: 'Deva', yoni: 'Gaja', yoniGender: 'Female', nadi: 'Antya (Kapha)', rajju: 'Pada', rasiIndices: [11], vedhaPair: 9 },
];

const RASI_LORD_BY_INDEX: GrahaLord[] = [
  'Mangala', // 0 Mesha
  'Shukra',  // 1 Vrishabha
  'Budha',   // 2 Mithuna
  'Chandra', // 3 Karka
  'Surya',   // 4 Simha
  'Budha',   // 5 Kanya
  'Shukra',  // 6 Tula
  'Mangala', // 7 Vrishchika
  'Guru',    // 8 Dhanu
  'Shani',   // 9 Makara
  'Shani',   // 10 Kumbha
  'Guru',    // 11 Meena
];

const RASI_VARNA_BY_INDEX: VarnaType[] = [
  'Kshatriya', // Mesha
  'Vaishya',   // Vrishabha
  'Shudra',    // Mithuna
  'Brahmin',   // Karka
  'Kshatriya', // Simha
  'Vaishya',   // Kanya
  'Shudra',    // Tula
  'Brahmin',   // Vrishchika
  'Kshatriya', // Dhanu
  'Vaishya',   // Makara
  'Shudra',    // Kumbha
  'Brahmin',   // Meena
];

const VARNA_RANK: Record<VarnaType, number> = {
  Brahmin: 4,
  Kshatriya: 3,
  Vaishya: 2,
  Shudra: 1,
};

function getVashyaType(rasiIndex: number, degreeInRasi = 15): VashyaType {
  switch (rasiIndex) {
    case 0: // Mesha
    case 1: // Vrishabha
      return 'Chatushpada';
    case 2: // Mithuna
    case 5: // Kanya
    case 6: // Tula
    case 10: // Kumbha
      return 'Manava';
    case 3: // Karka
    case 11: // Meena
      return 'Jalachara';
    case 4: // Simha
      return 'Vanachara';
    case 7: // Vrishchika
      return 'Keeta';
    case 8: // Dhanu (first half Manava, second half Chatushpada)
      return degreeInRasi < 15 ? 'Manava' : 'Chatushpada';
    case 9: // Makara (first half Chatushpada, second half Jalachara)
      return degreeInRasi < 15 ? 'Chatushpada' : 'Jalachara';
    default:
      return 'Manava';
  }
}

// Classical Vashya Koota 5x5 matrix (max 2 points)
const VASHYA_ORDER: VashyaType[] = ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'];
const VASHYA_MATRIX: number[][] = [
  // Chat, Mana, Jala, Vana, Keet
  [2, 1, 1, 0.5, 1], // Chatushpada
  [1, 2, 0.5, 0, 1], // Manava
  [1, 0.5, 2, 1, 1], // Jalachara
  [0, 0, 1, 2, 0],   // Vanachara
  [1, 1, 1, 0, 2],   // Keeta
];

// Classical 14x14 Yoni Koota compatibility matrix (max 4 points)
const YONI_ORDER: YoniAnimal[] = [
  'Ashwa', 'Gaja', 'Mesha', 'Sarpa', 'Shwan', 'Marjara', 'Mushaka',
  'Gau', 'Mahisha', 'Vyaghra', 'Mriga', 'Vanara', 'Nakula', 'Simha',
];

const YONI_MATRIX: number[][] = [
  // As Ga Me Sa Sh Ma Mu Gu Mh Vy Mr Va Na Si
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1], // Ashwa (enemy: Mahisha)
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], // Gaja (enemy: Simha)
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1], // Mesha (enemy: Vanara)
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], // Sarpa (enemy: Nakula)
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], // Shwan (enemy: Mriga)
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1], // Marjara (enemy: Mushaka)
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], // Mushaka (enemy: Marjara)
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], // Gau (enemy: Vyaghra)
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], // Mahisha (enemy: Ashwa)
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], // Vyaghra (enemy: Gau)
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], // Mriga (enemy: Shwan)
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2], // Vanara (enemy: Mesha)
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], // Nakula (enemy: Sarpa)
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4], // Simha (enemy: Gaja)
];

// Classical Vedic Naisargika Graha Maitri (Planetary Friendship)
type PlanetRelation = 'friend' | 'neutral' | 'enemy';
const PLANET_FRIENDS: Record<GrahaLord, { friends: GrahaLord[]; enemies: GrahaLord[] }> = {
  Surya: { friends: ['Chandra', 'Mangala', 'Guru'], enemies: ['Shukra', 'Shani'] },
  Chandra: { friends: ['Surya', 'Budha'], enemies: [] },
  Mangala: { friends: ['Surya', 'Chandra', 'Guru'], enemies: ['Budha'] },
  Budha: { friends: ['Surya', 'Shukra'], enemies: ['Chandra'] },
  Guru: { friends: ['Surya', 'Chandra', 'Mangala'], enemies: ['Budha', 'Shukra'] },
  Shukra: { friends: ['Budha', 'Shani'], enemies: ['Surya', 'Chandra'] },
  Shani: { friends: ['Budha', 'Shukra'], enemies: ['Surya', 'Chandra', 'Mangala'] },
};

function getPlanetRelation(a: GrahaLord, b: GrahaLord): PlanetRelation {
  if (a === b) return 'friend';
  if (PLANET_FRIENDS[a].friends.includes(b)) return 'friend';
  if (PLANET_FRIENDS[a].enemies.includes(b)) return 'enemy';
  return 'neutral';
}

function scoreGrahaMaitri(brideLord: GrahaLord, groomLord: GrahaLord): number {
  if (brideLord === groomLord) return 5;
  const r1 = getPlanetRelation(brideLord, groomLord);
  const r2 = getPlanetRelation(groomLord, brideLord);
  if (r1 === 'friend' && r2 === 'friend') return 5;
  if ((r1 === 'friend' && r2 === 'neutral') || (r1 === 'neutral' && r2 === 'friend')) return 4;
  if (r1 === 'neutral' && r2 === 'neutral') return 3;
  if ((r1 === 'friend' && r2 === 'enemy') || (r1 === 'enemy' && r2 === 'friend')) return 1;
  if ((r1 === 'neutral' && r2 === 'enemy') || (r1 === 'enemy' && r2 === 'neutral')) return 0.5;
  return 0;
}

// Classical Gana Koota matrix (max 6 points)
// Rows: Groom Gana, Cols: Bride Gana
function scoreGana(groomGana: GanaType, brideGana: GanaType): number {
  if (groomGana === brideGana) return 6;
  if (groomGana === 'Deva' && brideGana === 'Manushya') return 6;
  if (groomGana === 'Manushya' && brideGana === 'Deva') return 5;
  if (groomGana === 'Deva' && brideGana === 'Rakshasa') return 1;
  if (groomGana === 'Rakshasa' && brideGana === 'Deva') return 0;
  if (groomGana === 'Manushya' && brideGana === 'Rakshasa') return 0;
  if (groomGana === 'Rakshasa' && brideGana === 'Manushya') return 0;
  return 0;
}

export interface PersonBirthInput {
  name: string;
  mode: 'birth' | 'direct';
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  cityId: string;
  customLat?: number;
  customLon?: number;
  customTzOffsetHours?: number;
  directRasiIndex: number; // 0..11
  directNakshatraIndex: number; // 0..26
  directPada: number; // 1..4
}

export interface PlanetaryPositionDetail {
  id: 'Lg' | 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';
  name: string;
  sanskrit: string;
  siderealDeg: number;
  rasiIndex: number;
  rasiName: string;
  degreeInRasi: string;
  nakshatraName: string;
  pada: number;
  navamshaRasiIndex: number;
  navamshaRasiName: string;
}

export interface NavamshaPositions {
  lagnaRasiIndex: number;
  sunRasiIndex: number;
  moonRasiIndex: number;
  marsRasiIndex: number;
  mercuryRasiIndex: number;
  jupiterRasiIndex: number;
  venusRasiIndex: number;
  saturnRasiIndex: number;
  rahuRasiIndex: number;
  ketuRasiIndex: number;
}

export interface DashaPoruthamItem {
  id: string;
  name: string;
  sanskrit: string;
  essential: boolean;
  status: 'Uttama' | 'Madhyama' | 'Attention';
  passed: boolean;
  detail: string;
}

export interface ComputedKundaliProfile {
  name: string;
  rasi: RasiProfile;
  rasiLord: GrahaLord;
  nakshatra: NakshatraMeta;
  pada: number;
  varna: VarnaType;
  vashya: VashyaType;
  gana: GanaType;
  yoni: YoniAnimal;
  yoniGender: 'Male' | 'Female';
  nadi: NadiType;
  rajju: RajjuType;
  lagnaRasiIndex: number;
  sunRasiIndex: number;
  moonRasiIndex: number;
  marsRasiIndex: number;
  mercuryRasiIndex: number;
  jupiterRasiIndex: number;
  venusRasiIndex: number;
  saturnRasiIndex: number;
  rahuRasiIndex: number;
  ketuRasiIndex: number;
  navamsha: NavamshaPositions;
  planetsTable: PlanetaryPositionDetail[];
  marsHouseFromLagna: number; // 1..12
  marsHouseFromMoon: number; // 1..12
  isManglik: boolean;
  effectiveManglik: boolean;
  manglikCancellationReasons: string[];
  manglikSeverity: 'None' | 'Cancelled' | 'Mild (Chandra)' | 'Full (Lagna & Moon)' | 'Present (Lagna)';
  moonSiderealDeg: number;
}

export interface KootaScoreItem {
  id: string;
  name: string;
  sanskrit: string;
  maxPoints: number;
  obtainedPoints: number;
  brideValue: string;
  groomValue: string;
  status: 'Excellent' | 'Good' | 'Average' | 'Dosha' | 'Cancelled';
  significance: string;
  insight: string;
}

export interface KundaliMatchReport {
  bride: ComputedKundaliProfile;
  groom: ComputedKundaliProfile;
  kootas: KootaScoreItem[];
  totalScore: number;
  maxScore: 36;
  percentage: number;
  verdictTitle: string;
  verdictBadge: 'Uttama (Excellent)' | 'Shreshtha (Very Good)' | 'Madhyama (Compatible)' | 'Needs Remedies';
  verdictSummary: string;
  manglikAnalysis: {
    brideManglik: boolean;
    groomManglik: boolean;
    brideEffectiveManglik: boolean;
    groomEffectiveManglik: boolean;
    cancelled: boolean;
    cancellationReasons: string[];
    statusLabel: string;
    detail: string;
  };
  nadiDosha: {
    present: boolean;
    cancelled: boolean;
    detail: string;
  };
  bhakootDosha: {
    present: boolean;
    cancelled: boolean;
    pairLabel: string;
    detail: string;
  };
  southIndianChecks: {
    rajjuMatch: boolean;
    rajjuDetail: string;
    vedhaClear: boolean;
    vedhaDetail: string;
    dashaPorutham: DashaPoruthamItem[];
    dashaPoruthamPassed: number;
    dashaPoruthamTotal: 10;
  };
  navamshaHarmony: {
    brideNavamshaLagna: string;
    groomNavamshaLagna: string;
    brideNavamshaMoon: string;
    groomNavamshaMoon: string;
    harmonyLabel: string;
    detail: string;
  };
  remedies: string[];
  auspiciousGuidance: string[];
}

// 108 Classical Vedic Nakshatra Pada Namakshar (Starting Name Syllables, 4 padas per Nakshatra)
export const NAKSHATRA_PADA_SYLLABLES: string[][] = [
  ['Chu', 'Che', 'Cho', 'La'],       // 0 Ashwini
  ['Li', 'Lu', 'Le', 'Lo'],          // 1 Bharani
  ['A', 'Ee', 'U', 'E'],             // 2 Krittika
  ['O', 'Va', 'Vi', 'Vu'],           // 3 Rohini
  ['Ve', 'Vo', 'Ka', 'Ki'],          // 4 Mrigashira
  ['Ku', 'Gha', 'Nga', 'Chha'],      // 5 Ardra
  ['Ke', 'Ko', 'Ha', 'Hi'],          // 6 Punarvasu
  ['Hu', 'He', 'Ho', 'Da'],          // 7 Pushya
  ['Di', 'Du', 'De', 'Do'],          // 8 Ashlesha
  ['Ma', 'Mi', 'Mu', 'Me'],          // 9 Magha
  ['Mo', 'Ta', 'Ti', 'Tu'],          // 10 Purva Phalguni
  ['Te', 'To', 'Pa', 'Pi'],          // 11 Uttara Phalguni
  ['Pu', 'Sha', 'Na', 'Tha'],        // 12 Hasta
  ['Pe', 'Po', 'Ra', 'Ri'],          // 13 Chitra
  ['Ru', 'Re', 'Ro', 'Taa'],         // 14 Swati
  ['Ti', 'Tu', 'Te', 'To'],          // 15 Vishakha
  ['Na', 'Ni', 'Nu', 'Ne'],          // 16 Anuradha
  ['No', 'Ya', 'Yi', 'Yu'],          // 17 Jyeshtha
  ['Ye', 'Yo', 'Bha', 'Bhi'],        // 18 Mula
  ['Bhu', 'Dha', 'Pha', 'Dha'],      // 19 Purva Ashadha
  ['Bhe', 'Bho', 'Ja', 'Ji'],        // 20 Uttara Ashadha
  ['Khi', 'Khu', 'Khe', 'Kho'],      // 21 Shravana
  ['Ga', 'Gi', 'Gu', 'Ge'],          // 22 Dhanishta
  ['Go', 'Sa', 'Si', 'Su'],          // 23 Shatabhisha
  ['Se', 'So', 'Da', 'Di'],          // 24 Purva Bhadrapada
  ['Du', 'Tha', 'Jha', 'Jna'],       // 25 Uttara Bhadrapada
  ['De', 'Do', 'Cha', 'Chi'],        // 26 Revati
];

export interface NamaksharMatch {
  nakshatraIndex: number;
  nakshatraName: string;
  pada: number;
  rasiIndex: number;
  rasiName: string;
  syllable: string;
}

/** Looks up Janma Nakshatra, Pada & Rasi from a person's starting name syllable (Namakshar). */
export function findNakshatraByName(nameOrSyllable: string): NamaksharMatch[] {
  const clean = nameOrSyllable.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return [];
  const exact: NamaksharMatch[] = [];
  const prefix: NamaksharMatch[] = [];
  for (let nIdx = 0; nIdx < NAKSHATRA_PADA_SYLLABLES.length; nIdx += 1) {
    const padas = NAKSHATRA_PADA_SYLLABLES[nIdx];
    for (let pIdx = 0; pIdx < 4; pIdx += 1) {
      const syl = padas[pIdx];
      const sylLower = syl.toLowerCase();
      const deg = nIdx * (360 / 27) + (pIdx + 0.5) * (360 / 108);
      const rasiIndex = Math.floor(deg / 30) % 12;
      const item: NamaksharMatch = {
        nakshatraIndex: nIdx,
        nakshatraName: NAKSHATRA_LIST[nIdx].name,
        pada: pIdx + 1,
        rasiIndex,
        rasiName: RASI_PROFILES[rasiIndex].name,
        syllable: syl,
      };
      if (clean.startsWith(sylLower) && sylLower.length >= 2) {
        exact.push(item);
      } else if (sylLower.startsWith(clean.slice(0, Math.min(3, clean.length)))) {
        prefix.push(item);
      }
    }
  }
  const combined = [...exact, ...prefix];
  const seen = new Set<string>();
  return combined
    .filter((m) => {
      const k = `${m.nakshatraIndex}-${m.pada}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 6);
}

/** Classical Parashara Navamsha (D9) sign index (0..11) from sidereal longitude */
export function computeNavamshaRasiIndex(siderealDeg: number): number {
  return Math.floor(norm360(siderealDeg) / (360 / 108)) % 12;
}

function formatDegreeInSign(siderealDeg: number): string {
  const inSign = norm360(siderealDeg) % 30;
  const deg = Math.floor(inSign);
  const min = Math.floor((inSign - deg) * 60);
  return `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'`;
}

function norm360(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function dateToJulianDay(year: number, month: number, day: number, utcHours: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHours / 24 +
    B -
    1524.5
  );
}

/**
 * Computes Lahiri sidereal longitudes for Sun, Moon, Mars, Mercury, Jupiter, Venus,
 * Saturn, Rahu, Ketu, and approximate Lagna from birth date, time & city coordinates.
 */
export function computeKundaliProfile(input: PersonBirthInput): ComputedKundaliProfile {
  const safeName = input.name.trim() || 'Devotee';

  // Parse birth date/time even for direct mode to provide planetary chart context
  const [yStr, mStr, dStr] = (input.birthDate || '1996-05-15').split('-');
  const [hStr, minStr] = (input.birthTime || '08:30').split(':');
  const year = Math.max(1900, Math.min(2099, Number(yStr) || 1996));
  const month = Math.max(1, Math.min(12, Number(mStr) || 5));
  const day = Math.max(1, Math.min(31, Number(dStr) || 15));
  const hour = Math.max(0, Math.min(23, Number(hStr) || 8));
  const minute = Math.max(0, Math.min(59, Number(minStr) || 30));

  const presetCity = findBirthCityById(input.cityId);
  const lat =
    typeof input.customLat === 'number' && Number.isFinite(input.customLat)
      ? Math.max(-89, Math.min(89, input.customLat))
      : presetCity.lat;
  const lon =
    typeof input.customLon === 'number' && Number.isFinite(input.customLon)
      ? Math.max(-180, Math.min(180, input.customLon))
      : presetCity.lon;
  const tzOffsetHours =
    typeof input.customTzOffsetHours === 'number' &&
    Number.isFinite(input.customTzOffsetHours)
      ? Math.max(-12, Math.min(14, input.customTzOffsetHours))
      : presetCity.tzOffsetHours;

  const localHours = hour + minute / 60;
  const utcHours = localHours - tzOffsetHours;
  const jd = dateToJulianDay(year, month, day, utcHours);
  const d = jd - 2451545.0; // Days since J2000.0
  const T = d / 36525.0;

  // Lahiri Ayanamsa (Chitrapaksha)
  const ayanamsa = 23.8547 + 1.396971 * T;

  // Tropical Sun Longitude
  const sunL0 = norm360(280.46646 + 0.98564736 * d);
  const sunM = norm360(357.52911 + 0.98560028 * d);
  const sunEq =
    1.914602 * Math.sin(toRad(sunM)) +
    0.019993 * Math.sin(toRad(2 * sunM)) +
    0.000289 * Math.sin(toRad(3 * sunM));
  const sunTropical = norm360(sunL0 + sunEq);
  const sunSidereal = norm360(sunTropical - ayanamsa);

  // Tropical Moon Longitude (with principal lunar perturbations)
  const moonL = norm360(218.3164477 + 13.17639648 * d);
  const moonD = norm360(297.8501921 + 12.19074912 * d);
  const moonM = norm360(134.9633964 + 13.06499295 * d);
  const moonF = norm360(93.272095 + 13.22935024 * d);
  const moonPerturb =
    6.288774 * Math.sin(toRad(moonM)) +
    1.274027 * Math.sin(toRad(2 * moonD - moonM)) +
    0.658314 * Math.sin(toRad(2 * moonD)) +
    0.213618 * Math.sin(toRad(2 * moonM)) -
    0.185116 * Math.sin(toRad(sunM)) -
    0.114332 * Math.sin(toRad(2 * moonF));
  const moonTropical = norm360(moonL + moonPerturb);
  const computedMoonSidereal = norm360(moonTropical - ayanamsa);

  // Geocentric Sidereal Mars (for Manglik / Kuja Dosha check)
  const earthHelio = norm360(sunTropical + 180);
  const marsM = norm360(19.373 + 0.52402068 * d);
  const marsHelio = norm360(
    355.433 + 0.52403295 * d + 10.691 * Math.sin(toRad(marsM)) + 0.623 * Math.sin(toRad(2 * marsM))
  );
  const rEarth = 1.0;
  const rMars = 1.5237 * (1 - 0.0934 * Math.cos(toRad(marsM)));
  const mx = rMars * Math.cos(toRad(marsHelio)) - rEarth * Math.cos(toRad(earthHelio));
  const my = rMars * Math.sin(toRad(marsHelio)) - rEarth * Math.sin(toRad(earthHelio));
  const marsTropical = norm360((Math.atan2(my, mx) * 180) / Math.PI);
  const marsSidereal = norm360(marsTropical - ayanamsa);

  // Geocentric Sidereal longitudes for Mercury, Venus, Jupiter, Saturn (heliocentric-to-geocentric conversion)
  const earthX = rEarth * Math.cos(toRad(earthHelio));
  const earthY = rEarth * Math.sin(toRad(earthHelio));

  const mercM = norm360(174.795 + 4.09233445 * d);
  const mercHelio = norm360(252.251 + 4.09233879 * d + 23.44 * Math.sin(toRad(mercM)) + 2.98 * Math.sin(toRad(2 * mercM)));
  const rMerc = 0.3871 * (1 - 0.2056 * Math.cos(toRad(mercM)));
  const mercTropical = norm360((Math.atan2(rMerc * Math.sin(toRad(mercHelio)) - earthY, rMerc * Math.cos(toRad(mercHelio)) - earthX) * 180) / Math.PI);
  const mercurySidereal = norm360(mercTropical - ayanamsa);

  const venM = norm360(50.416 + 1.60213034 * d);
  const venHelio = norm360(181.979 + 1.60213049 * d + 0.775 * Math.sin(toRad(venM)));
  const rVen = 0.7233 * (1 - 0.0068 * Math.cos(toRad(venM)));
  const venTropical = norm360((Math.atan2(rVen * Math.sin(toRad(venHelio)) - earthY, rVen * Math.cos(toRad(venHelio)) - earthX) * 180) / Math.PI);
  const venusSidereal = norm360(venTropical - ayanamsa);

  const jupiterM = norm360(20.02 + 0.08308529 * d);
  const jupHelio = norm360(34.351 + 0.08309121 * d + 5.555 * Math.sin(toRad(jupiterM)) + 0.168 * Math.sin(toRad(2 * jupiterM)));
  const rJup = 5.2026 * (1 - 0.0485 * Math.cos(toRad(jupiterM)));
  const jupTropical = norm360((Math.atan2(rJup * Math.sin(toRad(jupHelio)) - earthY, rJup * Math.cos(toRad(jupHelio)) - earthX) * 180) / Math.PI);
  const jupiterSidereal = norm360(jupTropical - ayanamsa);

  const saturnM = norm360(317.02 + 0.03344414 * d);
  const satHelio = norm360(50.077 + 0.03345965 * d + 6.406 * Math.sin(toRad(saturnM)) + 0.219 * Math.sin(toRad(2 * saturnM)));
  const rSat = 9.5549 * (1 - 0.0555 * Math.cos(toRad(saturnM)));
  const satTropical = norm360((Math.atan2(rSat * Math.sin(toRad(satHelio)) - earthY, rSat * Math.cos(toRad(satHelio)) - earthX) * 180) / Math.PI);
  const saturnSidereal = norm360(satTropical - ayanamsa);

  const rahuSidereal = norm360(125.04452 - 0.05295376 * d - ayanamsa);
  const ketuSidereal = norm360(rahuSidereal + 180);

  // Local Sidereal Time -> True Eastern Horizon Lagna / Ascendant (Meeus Astronomical Algorithms)
  const gmst = norm360(280.46061837 + 360.98564736629 * d);
  const lst = norm360(gmst + lon);
  const obl = toRad(23.4393 - 0.013 * T);
  const latRad = toRad(lat);
  const lstRad = toRad(lst);
  const ascY = Math.cos(lstRad);
  const ascX = -(Math.sin(lstRad) * Math.cos(obl) + Math.tan(latRad) * Math.sin(obl));
  const ascTropical = norm360((Math.atan2(ascY, ascX) * 180) / Math.PI);
  const lagnaSidereal = norm360(ascTropical - ayanamsa);

  let moonSiderealDeg = computedMoonSidereal;
  let moonRasiIndex = Math.floor(moonSiderealDeg / 30) % 12;
  let nakshatraIndex = Math.floor(moonSiderealDeg / (360 / 27)) % 27;
  let pada = (Math.floor(moonSiderealDeg / (360 / 108)) % 4) + 1;

  if (input.mode === 'direct') {
    nakshatraIndex = Math.max(0, Math.min(26, input.directNakshatraIndex));
    pada = Math.max(1, Math.min(4, input.directPada));
    const nakMeta = NAKSHATRA_LIST[nakshatraIndex];
    // Derive exact Moon degree from Nakshatra + Pada (each pada = 3°20')
    moonSiderealDeg = nakshatraIndex * (360 / 27) + (pada - 0.5) * (360 / 108);
    const derivedRasi = Math.floor(moonSiderealDeg / 30) % 12;
    moonRasiIndex = nakMeta.rasiIndices.includes(input.directRasiIndex)
      ? input.directRasiIndex
      : derivedRasi;
  }

  const rasi = RASI_PROFILES[moonRasiIndex];
  const rasiLord = RASI_LORD_BY_INDEX[moonRasiIndex];
  const nakshatra = NAKSHATRA_LIST[nakshatraIndex];
  const degreeInRasi = moonSiderealDeg % 30;
  const varna = RASI_VARNA_BY_INDEX[moonRasiIndex];
  const vashya = getVashyaType(moonRasiIndex, degreeInRasi);

  const lagnaRasiIndex = Math.floor(lagnaSidereal / 30) % 12;
  const sunRasiIndex = Math.floor(sunSidereal / 30) % 12;
  const marsRasiIndex = Math.floor(marsSidereal / 30) % 12;
  const mercuryRasiIndex = Math.floor(mercurySidereal / 30) % 12;
  const jupiterRasiIndex = Math.floor(jupiterSidereal / 30) % 12;
  const venusRasiIndex = Math.floor(venusSidereal / 30) % 12;
  const saturnRasiIndex = Math.floor(saturnSidereal / 30) % 12;
  const rahuRasiIndex = Math.floor(rahuSidereal / 30) % 12;
  const ketuRasiIndex = Math.floor(ketuSidereal / 30) % 12;

  const navamsha: NavamshaPositions = {
    lagnaRasiIndex: computeNavamshaRasiIndex(lagnaSidereal),
    sunRasiIndex: computeNavamshaRasiIndex(sunSidereal),
    moonRasiIndex: computeNavamshaRasiIndex(moonSiderealDeg),
    marsRasiIndex: computeNavamshaRasiIndex(marsSidereal),
    mercuryRasiIndex: computeNavamshaRasiIndex(mercurySidereal),
    jupiterRasiIndex: computeNavamshaRasiIndex(jupiterSidereal),
    venusRasiIndex: computeNavamshaRasiIndex(venusSidereal),
    saturnRasiIndex: computeNavamshaRasiIndex(saturnSidereal),
    rahuRasiIndex: computeNavamshaRasiIndex(rahuSidereal),
    ketuRasiIndex: computeNavamshaRasiIndex(ketuSidereal),
  };

  const makePlanetRow = (
    id: PlanetaryPositionDetail['id'],
    name: string,
    sanskrit: string,
    deg: number,
    rasiIdx: number,
    d9Idx: number
  ): PlanetaryPositionDetail => {
    const nIdx = Math.floor(norm360(deg) / (360 / 27)) % 27;
    const pNum = (Math.floor(norm360(deg) / (360 / 108)) % 4) + 1;
    return {
      id,
      name,
      sanskrit,
      siderealDeg: deg,
      rasiIndex: rasiIdx,
      rasiName: RASI_PROFILES[rasiIdx].name,
      degreeInRasi: formatDegreeInSign(deg),
      nakshatraName: NAKSHATRA_LIST[nIdx].name,
      pada: pNum,
      navamshaRasiIndex: d9Idx,
      navamshaRasiName: RASI_PROFILES[d9Idx].name,
    };
  };

  const planetsTable: PlanetaryPositionDetail[] = [
    makePlanetRow('Lg', 'Lagna (Asc)', 'लग्न', lagnaSidereal, lagnaRasiIndex, navamsha.lagnaRasiIndex),
    makePlanetRow('Su', 'Surya (Sun)', 'सूर्य', sunSidereal, sunRasiIndex, navamsha.sunRasiIndex),
    makePlanetRow('Mo', 'Chandra (Moon)', 'चन्द्र', moonSiderealDeg, moonRasiIndex, navamsha.moonRasiIndex),
    makePlanetRow('Ma', 'Mangala (Mars)', 'मङ्गल', marsSidereal, marsRasiIndex, navamsha.marsRasiIndex),
    makePlanetRow('Me', 'Budha (Mercury)', 'बुध', mercurySidereal, mercuryRasiIndex, navamsha.mercuryRasiIndex),
    makePlanetRow('Ju', 'Guru (Jupiter)', 'गुरु', jupiterSidereal, jupiterRasiIndex, navamsha.jupiterRasiIndex),
    makePlanetRow('Ve', 'Shukra (Venus)', 'शुक्र', venusSidereal, venusRasiIndex, navamsha.venusRasiIndex),
    makePlanetRow('Sa', 'Shani (Saturn)', 'शनि', saturnSidereal, saturnRasiIndex, navamsha.saturnRasiIndex),
    makePlanetRow('Ra', 'Rahu', 'राहु', rahuSidereal, rahuRasiIndex, navamsha.rahuRasiIndex),
    makePlanetRow('Ke', 'Ketu', 'केतु', ketuSidereal, ketuRasiIndex, navamsha.ketuRasiIndex),
  ];

  const marsHouseFromLagna = ((marsRasiIndex - lagnaRasiIndex + 12) % 12) + 1;
  const marsHouseFromMoon = ((marsRasiIndex - moonRasiIndex + 12) % 12) + 1;

  const MANGLIK_HOUSES = new Set([1, 2, 4, 7, 8, 12]);
  const lagnaManglik = MANGLIK_HOUSES.has(marsHouseFromLagna);
  const moonManglik = MANGLIK_HOUSES.has(marsHouseFromMoon);
  const isManglik = lagnaManglik || moonManglik;

  // Classical Parashara / Muhurta Chintamani Kuja Dosha Cancellation Rules
  const manglikCancellationReasons: string[] = [];
  if (isManglik) {
    if (marsRasiIndex === 0 || marsRasiIndex === 7) {
      manglikCancellationReasons.push(
        `Mars is in its own sign (${RASI_PROFILES[marsRasiIndex].name}), neutralizing Kuja Dosha.`
      );
    } else if (marsRasiIndex === 9) {
      manglikCancellationReasons.push(
        'Mars is exalted (Uchcha) in Makara Rasi, classically cancelling Kuja Dosha.'
      );
    }
    const jupToMarsHouse = ((marsRasiIndex - jupiterRasiIndex + 12) % 12) + 1;
    if (jupToMarsHouse === 1 || jupToMarsHouse === 5 || jupToMarsHouse === 7 || jupToMarsHouse === 9) {
      manglikCancellationReasons.push(
        jupToMarsHouse === 1
          ? 'Benefic Guru (Jupiter) is conjunct Mars, forming Guru-Mangala Yoga and soothing Kuja Dosha.'
          : `Benefic Guru (Jupiter) casts its auspicious ${jupToMarsHouse}th Drishti onto Mars, neutralizing Kuja Dosha.`
      );
    }
    if (
      (marsHouseFromLagna === 2 && (marsRasiIndex === 2 || marsRasiIndex === 5)) ||
      (marsHouseFromLagna === 12 && (marsRasiIndex === 1 || marsRasiIndex === 6)) ||
      (marsHouseFromLagna === 8 && (marsRasiIndex === 8 || marsRasiIndex === 11))
    ) {
      manglikCancellationReasons.push(
        `Mars in House ${marsHouseFromLagna} in ${RASI_PROFILES[marsRasiIndex].name} is a classical Muhurta Chintamani Kuja Dosha exception.`
      );
    }
  }

  const effectiveManglik = isManglik && manglikCancellationReasons.length === 0;

  let manglikSeverity: ComputedKundaliProfile['manglikSeverity'] = 'None';
  if (isManglik && !effectiveManglik) manglikSeverity = 'Cancelled';
  else if (lagnaManglik && moonManglik) manglikSeverity = 'Full (Lagna & Moon)';
  else if (lagnaManglik) manglikSeverity = 'Present (Lagna)';
  else if (moonManglik) manglikSeverity = 'Mild (Chandra)';

  return {
    name: safeName,
    rasi,
    rasiLord,
    nakshatra,
    pada,
    varna,
    vashya,
    gana: nakshatra.gana,
    yoni: nakshatra.yoni,
    yoniGender: nakshatra.yoniGender,
    nadi: nakshatra.nadi,
    rajju: nakshatra.rajju,
    lagnaRasiIndex,
    sunRasiIndex,
    moonRasiIndex,
    marsRasiIndex,
    mercuryRasiIndex,
    jupiterRasiIndex,
    venusRasiIndex,
    saturnRasiIndex,
    rahuRasiIndex,
    ketuRasiIndex,
    navamsha,
    planetsTable,
    marsHouseFromLagna,
    marsHouseFromMoon,
    isManglik,
    effectiveManglik,
    manglikCancellationReasons,
    manglikSeverity,
    moonSiderealDeg,
  };
}

export function computeKundaliMatch(
  brideInput: PersonBirthInput,
  groomInput: PersonBirthInput
): KundaliMatchReport {
  const bride = computeKundaliProfile(brideInput);
  const groom = computeKundaliProfile(groomInput);

  // 1. VARNA KOOTA (Max 1)
  const varnaScore = VARNA_RANK[groom.varna] >= VARNA_RANK[bride.varna] ? 1 : 0;

  // 2. VASHYA KOOTA (Max 2)
  const bVashyaIdx = VASHYA_ORDER.indexOf(bride.vashya);
  const gVashyaIdx = VASHYA_ORDER.indexOf(groom.vashya);
  const vashyaScore = VASHYA_MATRIX[gVashyaIdx][bVashyaIdx];

  // 3. TARA / DINA KOOTA (Max 3)
  // Count from Bride's Nakshatra to Groom's Nakshatra and vice versa, mod 9
  const taraNames = [
    'Janma',
    'Sampat',
    'Vipat',
    'Kshema',
    'Pratyak',
    'Sadhana',
    'Naidhana',
    'Mitra',
    'Parama Mitra',
  ];
  const badTaras = new Set([3, 5, 7]); // 1-based: Vipat(3), Pratyak(5), Naidhana(7)
  const bToG = (((groom.nakshatra.index - bride.nakshatra.index + 27) % 27) % 9) + 1;
  const gToB = (((bride.nakshatra.index - groom.nakshatra.index + 27) % 27) % 9) + 1;
  const bToGOk = !badTaras.has(bToG);
  const gToBOk = !badTaras.has(gToB);
  const taraScore = bToGOk && gToBOk ? 3 : bToGOk || gToBOk ? 1.5 : 0;

  // 4. YONI KOOTA (Max 4)
  const bYoniIdx = YONI_ORDER.indexOf(bride.yoni);
  const gYoniIdx = YONI_ORDER.indexOf(groom.yoni);
  const yoniScore = YONI_MATRIX[gYoniIdx][bYoniIdx];

  // 5. GRAHA MAITRI KOOTA (Max 5)
  const grahaMaitriScore = scoreGrahaMaitri(bride.rasiLord, groom.rasiLord);

  // 6. GANA KOOTA (Max 6)
  const ganaScore = scoreGana(groom.gana, bride.gana);

  // 7. BHAKOOT / RASI KOOTA (Max 7)
  const bToGRasi = ((groom.rasi.index - bride.rasi.index + 12) % 12) + 1;
  const gToBRasi = ((bride.rasi.index - groom.rasi.index + 12) % 12) + 1;
  const pairMin = Math.min(bToGRasi, gToBRasi);
  const pairMax = Math.max(bToGRasi, gToBRasi);
  const bhakootPairLabel = `${pairMin}/${pairMax}`;
  const isBhakootDoshaPair =
    (pairMin === 2 && pairMax === 12) ||
    (pairMin === 5 && pairMax === 9) ||
    (pairMin === 6 && pairMax === 8);

  const bhakootCancelled =
    isBhakootDoshaPair &&
    (bride.rasiLord === groom.rasiLord || grahaMaitriScore >= 4);

  const bhakootScore = !isBhakootDoshaPair ? 7 : 0;

  // 8. NADI KOOTA (Max 8)
  const sameNadi = bride.nadi === groom.nadi;
  // Classical Nadi Dosha cancellation exceptions:
  // (a) Same Rasi but different Nakshatra, OR (b) Same Nakshatra but different Pada
  const nadiCancelled =
    sameNadi &&
    ((bride.rasi.index === groom.rasi.index &&
      bride.nakshatra.index !== groom.nakshatra.index) ||
      (bride.nakshatra.index === groom.nakshatra.index &&
        bride.pada !== groom.pada));
  const nadiScore = !sameNadi ? 8 : 0;

  const kootas: KootaScoreItem[] = [
    {
      id: 'varna',
      name: 'Varna Koota',
      sanskrit: 'वर्ण कूट',
      maxPoints: 1,
      obtainedPoints: varnaScore,
      brideValue: bride.varna,
      groomValue: groom.varna,
      status: varnaScore === 1 ? 'Excellent' : 'Average',
      significance: 'Spiritual temperament, work ethic & mutual respect',
      insight:
        varnaScore === 1
          ? 'Harmonious spiritual outlook and balanced ego compatibility.'
          : 'Different temperamental priorities; mutual humility nurtures lasting peace.',
    },
    {
      id: 'vashya',
      name: 'Vashya Koota',
      sanskrit: 'वश्य कूट',
      maxPoints: 2,
      obtainedPoints: vashyaScore,
      brideValue: bride.vashya,
      groomValue: groom.vashya,
      status:
        vashyaScore >= 2 ? 'Excellent' : vashyaScore >= 1 ? 'Good' : 'Average',
      significance: 'Magnetic attraction, cooperation & affectionate bonding',
      insight:
        vashyaScore >= 1.5
          ? 'Natural warmth, emotional magnetism, and effortless teamwork.'
          : 'Steady understanding develops through open communication and patience.',
    },
    {
      id: 'tara',
      name: 'Tara (Dina) Koota',
      sanskrit: 'तारा / दिन कूट',
      maxPoints: 3,
      obtainedPoints: taraScore,
      brideValue: `${taraNames[bToG - 1]} (${bToG})`,
      groomValue: `${taraNames[gToB - 1]} (${gToB})`,
      status: taraScore === 3 ? 'Excellent' : taraScore >= 1.5 ? 'Good' : 'Dosha',
      significance: 'Birth-star fortune, health, longevity & shared prosperity',
      insight:
        taraScore === 3
          ? 'Both birth stars bless each other with fortune, health, and harmony.'
          : taraScore >= 1.5
            ? 'One-sided Tara strength supports overall stability and shared growth.'
            : 'Challenging Tara count; daily Gayatri or Ishta Devata prayer harmonizes destiny.',
    },
    {
      id: 'yoni',
      name: 'Yoni Koota',
      sanskrit: 'योनि कूट',
      maxPoints: 4,
      obtainedPoints: yoniScore,
      brideValue: `${bride.yoni} (${bride.yoniGender})`,
      groomValue: `${groom.yoni} (${groom.yoniGender})`,
      status:
        yoniScore >= 3
          ? 'Excellent'
          : yoniScore >= 2
            ? 'Good'
            : yoniScore >= 1
              ? 'Average'
              : 'Dosha',
      significance: 'Emotional intimacy, instinctual affection & deep bonding',
      insight:
        yoniScore >= 3
          ? 'Strong natural affinity, deep affection, and emotional closeness.'
          : yoniScore >= 2
            ? 'Comfortable and caring partnership with healthy emotional rapport.'
            : 'Contrasting instinctual styles; mindful empathy strengthens closeness.',
    },
    {
      id: 'graha-maitri',
      name: 'Graha Maitri (Rasyadhipati)',
      sanskrit: 'ग्रहमैत्री कूट',
      maxPoints: 5,
      obtainedPoints: grahaMaitriScore,
      brideValue: `${bride.rasiLord} (${bride.rasi.name})`,
      groomValue: `${groom.rasiLord} (${groom.rasi.name})`,
      status:
        grahaMaitriScore >= 4
          ? 'Excellent'
          : grahaMaitriScore >= 3
            ? 'Good'
            : grahaMaitriScore >= 1
              ? 'Average'
              : 'Dosha',
      significance: 'Mental wavelength, friendship, affection & family peace',
      insight:
        grahaMaitriScore >= 4
          ? 'Ruling Moon lords are deep friends—supporting lifelong companionship and wisdom.'
          : grahaMaitriScore >= 3
            ? 'Balanced mental harmony with respectful understanding.'
            : 'Ruling lords hold contrasting temperaments; shared spiritual rituals create unity.',
    },
    {
      id: 'gana',
      name: 'Gana Koota',
      sanskrit: 'गण कूट',
      maxPoints: 6,
      obtainedPoints: ganaScore,
      brideValue: bride.gana,
      groomValue: groom.gana,
      status:
        ganaScore >= 5 ? 'Excellent' : ganaScore >= 1 ? 'Average' : 'Dosha',
      significance: 'Core nature, daily lifestyle & spiritual alignment',
      insight:
        ganaScore >= 5
          ? 'Aligned core natures fostering peaceful household rhythm and joy.'
          : 'Distinct temperaments (Deva / Manushya / Rakshasa); strong Graha Maitri helps balance.',
    },
    {
      id: 'bhakoot',
      name: 'Bhakoot (Rasi) Koota',
      sanskrit: 'भकूट कूट',
      maxPoints: 7,
      obtainedPoints: bhakootScore,
      brideValue: `${bride.rasi.name} (${bride.rasi.englishName})`,
      groomValue: `${groom.rasi.name} (${groom.rasi.englishName})`,
      status: !isBhakootDoshaPair
        ? 'Excellent'
        : bhakootCancelled
          ? 'Cancelled'
          : 'Dosha',
      significance: 'Family growth, prosperity, emotional stability & longevity',
      insight: !isBhakootDoshaPair
        ? `Auspicious ${bhakootPairLabel} Rasi axis blessing prosperity and family harmony.`
        : bhakootCancelled
          ? `${bhakootPairLabel} Bhakoot Dosha is classically mitigated because the Rasi Lords (${bride.rasiLord} & ${groom.rasiLord}) share friendship.`
          : `${bhakootPairLabel} Bhakoot Dosha is present; Vedic Shanti prayers and planetary harmony checks are recommended.`,
    },
    {
      id: 'nadi',
      name: 'Nadi Koota',
      sanskrit: 'नाड़ी कूट',
      maxPoints: 8,
      obtainedPoints: nadiScore,
      brideValue: bride.nadi,
      groomValue: groom.nadi,
      status: !sameNadi ? 'Excellent' : nadiCancelled ? 'Cancelled' : 'Dosha',
      significance: 'Vitality, genetic balance, progeny & lifelong health',
      insight: !sameNadi
        ? 'Different Nadis ensure balanced pranic vitality and blessed progeny.'
        : nadiCancelled
          ? 'Same Nadi is classically mitigated by the Rasi/Nakshatra/Pada exception rule.'
          : 'Same Nadi indicates Nadi Dosha—traditional Nadi Shanti / Maha Mrityunjaya homa is advised.',
    },
  ];

  const totalScore = Math.round(
    kootas.reduce((acc, k) => acc + k.obtainedPoints, 0) * 10
  ) / 10;
  const percentage = Math.round((totalScore / 36) * 100);

  let verdictTitle = 'Auspicious & Harmonious Union';
  let verdictBadge: KundaliMatchReport['verdictBadge'] = 'Shreshtha (Very Good)';
  let verdictSummary = '';

  if (totalScore >= 28) {
    verdictTitle = 'Uttama Vivaha Yoga — Exceptional Match';
    verdictBadge = 'Uttama (Excellent)';
    verdictSummary =
      'An extraordinarily blessed Ashta Koota alignment across emotional, mental, spiritual, and family dimensions.';
  } else if (totalScore >= 24) {
    verdictTitle = 'Shreshtha Vivaha Yoga — Very Good Match';
    verdictBadge = 'Shreshtha (Very Good)';
    verdictSummary =
      'Strong overall Vedic compatibility supporting affectionate partnership, prosperity, and lasting household harmony.';
  } else if (totalScore >= 18) {
    verdictTitle = 'Madhyama Vivaha Yoga — Compatible Match';
    verdictBadge = 'Madhyama (Compatible)';
    verdictSummary =
      'Meets the traditional 18-Guna threshold for marriage. Review any specific doshas below and consider simple Vedic blessings.';
  } else {
    verdictTitle = 'Below 18 Gunas — Careful Consultation Advised';
    verdictBadge = 'Needs Remedies';
    verdictSummary =
      'The Ashta Koota score is below 18 out of 36. Consult a qualified Jyotisha scholar to evaluate full Navamsha charts and perform Shanti remedies.';
  }

  // Manglik / Kuja Dosha Synthesis with Classical Cancellation Rules
  const bothRawManglik = bride.isManglik && groom.isManglik;
  const bothEffectiveManglik = bride.effectiveManglik && groom.effectiveManglik;
  const neitherEffectiveManglik = !bride.effectiveManglik && !groom.effectiveManglik;
  const combinedCancellationReasons: string[] = [
    ...bride.manglikCancellationReasons.map((r) => `${bride.name}: ${r}`),
    ...groom.manglikCancellationReasons.map((r) => `${groom.name}: ${r}`),
  ];

  // Check Saturn/Rahu counter-balance in partner's 1/4/7/8/12 houses
  const COUNTER_HOUSES = new Set([1, 4, 7, 8, 12]);
  const hasCounterMalefic = (p: ComputedKundaliProfile): boolean => {
    const satH = ((p.saturnRasiIndex - p.lagnaRasiIndex + 12) % 12) + 1;
    const rahuH = ((p.rahuRasiIndex - p.lagnaRasiIndex + 12) % 12) + 1;
    return COUNTER_HOUSES.has(satH) || COUNTER_HOUSES.has(rahuH);
  };

  let partnerCounterBalance = false;
  if (bride.effectiveManglik && !groom.effectiveManglik && hasCounterMalefic(groom)) {
    partnerCounterBalance = true;
    combinedCancellationReasons.push(
      `Shani/Rahu placed in ${groom.name}'s 1/4/7/8/12 house counter-balances ${bride.name}'s Kuja placement.`
    );
  } else if (groom.effectiveManglik && !bride.effectiveManglik && hasCounterMalefic(bride)) {
    partnerCounterBalance = true;
    combinedCancellationReasons.push(
      `Shani/Rahu placed in ${bride.name}'s 1/4/7/8/12 house counter-balances ${groom.name}'s Kuja placement.`
    );
  }

  const manglikCancelled =
    bothEffectiveManglik ||
    bothRawManglik ||
    partnerCounterBalance ||
    ((bride.isManglik || groom.isManglik) && neitherEffectiveManglik);

  const singleSideUnmitigatedManglik =
    (bride.effectiveManglik !== groom.effectiveManglik) && !partnerCounterBalance;

  const manglikStatusLabel =
    !bride.isManglik && !groom.isManglik
      ? 'No Manglik Dosha (Clear)'
      : manglikCancelled
        ? 'Manglik Dosha Neutralized / Cancelled'
        : 'Single-Side Manglik Dosha Present';

  const manglikDetail =
    !bride.isManglik && !groom.isManglik
      ? `Mars sits in House ${bride.marsHouseFromLagna} (Lagna) for ${bride.name} and House ${groom.marsHouseFromLagna} (Lagna) for ${groom.name} — completely free from Kuja Dosha.`
      : manglikCancelled
        ? combinedCancellationReasons.length > 0
          ? `Classical Kuja Dosha cancellation applies: ${combinedCancellationReasons[0]}`
          : `Both ${bride.name} (Mars H${bride.marsHouseFromLagna}) and ${groom.name} (Mars H${groom.marsHouseFromLagna}) carry matching Kuja energy, neutralizing Manglik Dosha.`
        : `${bride.effectiveManglik ? bride.name : groom.name} shows unmitigated Manglik placement (Mars in House ${bride.effectiveManglik ? bride.marsHouseFromLagna : groom.marsHouseFromLagna} from Lagna / House ${bride.effectiveManglik ? bride.marsHouseFromMoon : groom.marsHouseFromMoon} from Moon). Perform Mangal Shanti or Hanuman Chalisa remedies before Vivaha.`;

  // South Indian Rajju & Vedha Checks
  const rajjuMatch = bride.rajju !== groom.rajju;
  const rajjuDetail = rajjuMatch
    ? `Different Rajju groups (${bride.rajju} & ${groom.rajju}) — auspicious Mangalya stability.`
    : `Same ${bride.rajju} Rajju group detected — traditional South Indian elders advise consulting full horoscopes and performing Mangalya Puja.`;

  const vedhaClear =
    bride.nakshatra.vedhaPair !== groom.nakshatra.index &&
    groom.nakshatra.vedhaPair !== bride.nakshatra.index;
  const vedhaDetail = vedhaClear
    ? `${bride.nakshatra.name} and ${groom.nakshatra.name} are completely free from Nakshatra Vedha obstruction.`
    : `Classical Vedha pair detected between ${bride.nakshatra.name} and ${groom.nakshatra.name}; Nakshatra Shanti is advised.`;

  // Complete 10-Point South Indian Dasha Porutham
  const nakCountBrideToGroom = ((groom.nakshatra.index - bride.nakshatra.index + 27) % 27) + 1;
  const mahendraSet = new Set([4, 7, 10, 13, 16, 19, 22, 25]);
  const mahendraOk = mahendraSet.has(nakCountBrideToGroom);
  const streeDeerghaUttama = nakCountBrideToGroom >= 13;
  const streeDeerghaMadhyama = nakCountBrideToGroom >= 9 && nakCountBrideToGroom < 13;

  const dashaPorutham: DashaPoruthamItem[] = [
    {
      id: 'dina',
      name: '1. Dina (Tara)',
      sanskrit: 'दिन पोरुत्तम्',
      essential: true,
      status: taraScore === 3 ? 'Uttama' : taraScore > 0 ? 'Madhyama' : 'Attention',
      passed: taraScore >= 1.5,
      detail: `Star count ${nakCountBrideToGroom} (${taraNames[bToG - 1]} Tara) — daily health & fortune.`,
    },
    {
      id: 'gana',
      name: '2. Gana',
      sanskrit: 'गण पोरुत्तम्',
      essential: true,
      status: ganaScore >= 5 ? 'Uttama' : ganaScore >= 1 ? 'Madhyama' : 'Attention',
      passed: ganaScore >= 5,
      detail: `${bride.gana} & ${groom.gana} temperament harmony.`,
    },
    {
      id: 'mahendra',
      name: '3. Mahendra',
      sanskrit: 'महेन्द्र पोरुत्तम्',
      essential: false,
      status: mahendraOk ? 'Uttama' : 'Attention',
      passed: mahendraOk,
      detail: mahendraOk
        ? `Nakshatra distance ${nakCountBrideToGroom} falls in Mahendra set — blesses progeny & prosperity.`
        : `Nakshatra distance ${nakCountBrideToGroom} (secondary check; offset when Dina & Rasi pass).`,
    },
    {
      id: 'stree-deergha',
      name: '4. Stree Deergha',
      sanskrit: 'स्त्री दीर्घ पोरुत्तम्',
      essential: false,
      status: streeDeerghaUttama ? 'Uttama' : streeDeerghaMadhyama ? 'Madhyama' : 'Attention',
      passed: streeDeerghaUttama || streeDeerghaMadhyama,
      detail: streeDeerghaUttama
        ? `Distance ${nakCountBrideToGroom} stars (>= 13) — Uttama auspiciousness for Bride's well-being.`
        : streeDeerghaMadhyama
          ? `Distance ${nakCountBrideToGroom} stars (9–12) — Madhyama acceptable prosperity.`
          : `Distance ${nakCountBrideToGroom} stars (< 9) — check Rasi & Guru Bala for balance.`,
    },
    {
      id: 'yoni',
      name: '5. Yoni',
      sanskrit: 'योनि पोरुत्तम्',
      essential: true,
      status: yoniScore >= 3 ? 'Uttama' : yoniScore >= 2 ? 'Madhyama' : 'Attention',
      passed: yoniScore >= 2,
      detail: `${bride.yoni} & ${groom.yoni} (${yoniScore}/4) — affection and natural bonding.`,
    },
    {
      id: 'rasi',
      name: '6. Rasi',
      sanskrit: 'राशि पोरुत्तम्',
      essential: true,
      status: !isBhakootDoshaPair ? 'Uttama' : bhakootCancelled ? 'Madhyama' : 'Attention',
      passed: !isBhakootDoshaPair || bhakootCancelled,
      detail: `${bhakootPairLabel} Rasi axis between ${bride.rasi.name} & ${groom.rasi.name}.`,
    },
    {
      id: 'rasyadhipati',
      name: '7. Rasyadhipati',
      sanskrit: 'राश्याधिपति पोरुत्तम्',
      essential: true,
      status: grahaMaitriScore >= 4 ? 'Uttama' : grahaMaitriScore >= 3 ? 'Madhyama' : 'Attention',
      passed: grahaMaitriScore >= 3,
      detail: `${bride.rasiLord} & ${groom.rasiLord} planetary friendship (${grahaMaitriScore}/5).`,
    },
    {
      id: 'vasya',
      name: '8. Vasya',
      sanskrit: 'वश्य पोरुत्तम्',
      essential: false,
      status: vashyaScore >= 1.5 ? 'Uttama' : vashyaScore >= 1 ? 'Madhyama' : 'Attention',
      passed: vashyaScore >= 1,
      detail: `${bride.vashya} & ${groom.vashya} mutual devotion (${vashyaScore}/2).`,
    },
    {
      id: 'rajju',
      name: '9. Rajju',
      sanskrit: 'रज्जु पोरुत्तम्',
      essential: true,
      status: rajjuMatch ? 'Uttama' : 'Attention',
      passed: rajjuMatch,
      detail: rajjuMatch
        ? `${bride.rajju} & ${groom.rajju} (Distinct) — strong Mangalya longevity.`
        : `Same ${bride.rajju} Rajju — important South Indian check requiring horoscopic review.`,
    },
    {
      id: 'vedha',
      name: '10. Vedha',
      sanskrit: 'वेध पोरुत्तम्',
      essential: true,
      status: vedhaClear ? 'Uttama' : 'Attention',
      passed: vedhaClear,
      detail: vedhaClear
        ? 'No Nakshatra Vedha obstruction.'
        : `Vedha pair (${bride.nakshatra.name} – ${groom.nakshatra.name}) detected.`,
    },
  ];
  const dashaPoruthamPassed = dashaPorutham.filter((p) => p.passed).length;

  // Navamsha (D9) Marital Harmony Summary
  const d9LagnaDist = ((groom.navamsha.lagnaRasiIndex - bride.navamsha.lagnaRasiIndex + 12) % 12) + 1;
  const d9LagnaLordA = RASI_LORD_BY_INDEX[bride.navamsha.lagnaRasiIndex];
  const d9LagnaLordB = RASI_LORD_BY_INDEX[groom.navamsha.lagnaRasiIndex];
  const d9LordScore = scoreGrahaMaitri(d9LagnaLordA, d9LagnaLordB);
  const d9AuspiciousAxis = new Set([1, 3, 5, 7, 9, 11]).has(d9LagnaDist);
  const navamshaHarmony = {
    brideNavamshaLagna: RASI_PROFILES[bride.navamsha.lagnaRasiIndex].name,
    groomNavamshaLagna: RASI_PROFILES[groom.navamsha.lagnaRasiIndex].name,
    brideNavamshaMoon: RASI_PROFILES[bride.navamsha.moonRasiIndex].name,
    groomNavamshaMoon: RASI_PROFILES[groom.navamsha.moonRasiIndex].name,
    harmonyLabel:
      d9AuspiciousAxis && d9LordScore >= 3
        ? 'Uttama D9 Dharma Alignment'
        : d9LordScore >= 3 || d9AuspiciousAxis
          ? 'Balanced Navamsha Synergy'
          : 'Requires Deep D9 Counsel',
    detail: `Navamsha (D9) Lagna Lords ${d9LagnaLordA} (${RASI_PROFILES[bride.navamsha.lagnaRasiIndex].name}) & ${d9LagnaLordB} (${RASI_PROFILES[groom.navamsha.lagnaRasiIndex].name}) stand in a ${d9LagnaDist}/${((14 - d9LagnaDist) % 12) || 12} axis with planetary friendship ${d9LordScore}/5 — reflecting deep inner marital dharma.`,
  };

  // Personalized Vedic Shanti Remedies
  const remedies: string[] = [];
  if (sameNadi && !nadiCancelled) {
    remedies.push(
      'Nadi Dosha Shanti: Recite Maha Mrityunjaya Mantra (108 times) and perform Swarna (gold), grain, and Vastra Dana on an auspicious Monday.'
    );
  }
  if (isBhakootDoshaPair && !bhakootCancelled) {
    remedies.push(
      `Bhakoot (${bhakootPairLabel}) Shanti: Offer prayers to Lord Shiva & Goddess Parvati (Uma Maheshwara Vratham) and chant Vishnu Sahasranama together.`
    );
  }
  if (singleSideUnmitigatedManglik) {
    remedies.push(
      'Manglik / Kuja Shanti: Recite Hanuman Chalisa or Subrahmanya Ashtakam on Tuesdays, offer red flowers, and perform Navagraha Mangala Shanti Puja.'
    );
  }
  if (!rajjuMatch || !vedhaClear) {
    remedies.push(
      'Nakshatra & Mangalya Shanti: Perform Satyanarayana Swamy Vratham and Gowri-Shankara archana prior to Vivaha Muhurta.'
    );
  }
  if (remedies.length === 0) {
    remedies.push(
      'Perform Ganapati Homam & Satyanarayana Swamy Vratham before Vivaha to invite auspiciousness, harmony, and lifelong blessings.'
    );
    remedies.push(
      'Chant "Om Namo Narayanaya" or "Om Namah Shivaya" together during morning sandhya to strengthen spiritual unity.'
    );
  }

  const auspiciousGuidance: string[] = [
    `Bride Janma Star: ${bride.nakshatra.name} (${bride.nakshatra.sanskrit}), Pada ${bride.pada} · ${bride.rasi.name} Rasi · Navamsha Lagna: ${navamshaHarmony.brideNavamshaLagna}`,
    `Groom Janma Star: ${groom.nakshatra.name} (${groom.nakshatra.sanskrit}), Pada ${groom.pada} · ${groom.rasi.name} Rasi · Navamsha Lagna: ${navamshaHarmony.groomNavamshaLagna}`,
    `South Indian Dasha Porutham: ${dashaPoruthamPassed} / 10 passed · Best Vivaha Days: Shukla Paksha Thursdays, Fridays, or Mondays avoiding Ashtami, Amavasya, and Rahu Kalam.`,
  ];

  return {
    bride,
    groom,
    kootas,
    totalScore,
    maxScore: 36,
    percentage,
    verdictTitle,
    verdictBadge,
    verdictSummary,
    manglikAnalysis: {
      brideManglik: bride.isManglik,
      groomManglik: groom.isManglik,
      brideEffectiveManglik: bride.effectiveManglik,
      groomEffectiveManglik: groom.effectiveManglik,
      cancelled: manglikCancelled,
      cancellationReasons: combinedCancellationReasons,
      statusLabel: manglikStatusLabel,
      detail: manglikDetail,
    },
    nadiDosha: {
      present: sameNadi,
      cancelled: nadiCancelled,
      detail: !sameNadi
        ? `Free from Nadi Dosha (${bride.nadi} & ${groom.nadi}).`
        : nadiCancelled
          ? `Same ${bride.nadi}, but classically cancelled by Rasi/Nakshatra/Pada exception.`
          : `Same ${bride.nadi} for both partners — Nadi Dosha is present.`,
    },
    bhakootDosha: {
      present: isBhakootDoshaPair,
      cancelled: bhakootCancelled,
      pairLabel: bhakootPairLabel,
      detail: !isBhakootDoshaPair
        ? `Auspicious ${bhakootPairLabel} Rasi placement — free from Bhakoot Dosha.`
        : bhakootCancelled
          ? `${bhakootPairLabel} axis mitigated by friendly Rasi Lords (${bride.rasiLord} & ${groom.rasiLord}).`
          : `${bhakootPairLabel} Bhakoot Dosha present between ${bride.rasi.name} and ${groom.rasi.name}.`,
    },
    southIndianChecks: {
      rajjuMatch,
      rajjuDetail,
      vedhaClear,
      vedhaDetail,
      dashaPorutham,
      dashaPoruthamPassed,
      dashaPoruthamTotal: 10,
    },
    navamshaHarmony,
    remedies,
    auspiciousGuidance,
  };
}
