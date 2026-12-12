// Authentic Vedic Sidereal (Lahiri Ayanamsa) Panchangam, Hindu Festival Calendar & 12-Rasi Phalalu Engine
import type { LanguageCode } from '../i18n/translations';

export type RasiId =
  | 'mesha'
  | 'vrishabha'
  | 'mithuna'
  | 'karka'
  | 'simha'
  | 'kanya'
  | 'tula'
  | 'vrishchika'
  | 'dhanu'
  | 'makara'
  | 'kumbha'
  | 'meena';

export interface RasiProfile {
  id: RasiId;
  index: number; // 0..11
  name: string;
  englishName: string;
  sanskrit: string;
  telugu: string;
  symbol: string;
  namaksharalu: string;
  rulingGraha: string;
  element: 'Agni (Fire)' | 'Prithvi (Earth)' | 'Vayu (Air)' | 'Jala (Water)';
  luckyColor: string;
  luckyNumber: string;
  deity: string;
  mantra: string;
}

export interface VaraInfo {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  sanskritName: string;
  englishName: string;
  devanagari: string;
  rulingGraha: string;
  deity: string;
  auspiciousColor: string;
  rahuKalam: string;
  yamagandam: string;
  gulikaKalam: string;
}

export interface DailyPanchangam {
  dateKey: string; // YYYY-MM-DD
  vara: VaraInfo;
  paksha: 'Shukla Paksha' | 'Krishna Paksha';
  tithiNumber: number; // 1..30
  tithiName: string;
  tithiSanskrit: string;
  tithiProgressPct: number;
  nakshatraIndex: number; // 0..26
  nakshatraName: string;
  nakshatraSanskrit: string;
  nakshatraPada: number; // 1..4
  nakshatraLord: string;
  nakshatraDeity: string;
  yogaName: string;
  yogaSanskrit: string;
  karanaName: string;
  masaName: string;
  samvatsara: string;
  chandraRasi: RasiProfile;
  suryaRasi: RasiProfile;
  sunrise: string;
  sunset: string;
  brahmaMuhurta: string;
  abhijitMuhurta: string;
  amritKalam: string;
  observances: string[];
}

export interface HinduFestival {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  sanskrit: string;
  tithiNote: string;
  deity: string;
  significance: string;
  major: boolean;
}

export type PhalaluHorizon = 'daily' | 'weekly' | 'monthly';

export interface RasiForecast {
  rasi: RasiProfile;
  horizon: PhalaluHorizon;
  transitHouse: number; // 1..12
  transitSummary: string;
  ratingLabel: string;
  overview: string;
  careerFinance: string;
  familyHealth: string;
  remedy: string;
}

export const RASI_PROFILES: RasiProfile[] = [
  {
    id: 'mesha',
    index: 0,
    name: 'Mesha',
    englishName: 'Aries',
    sanskrit: 'मेष राशि',
    telugu: 'మేష రాశి',
    symbol: '♈',
    namaksharalu: 'Chu, Che, Cho, La, Li, Lu, Le, Lo, A',
    rulingGraha: 'Mangala (Mars)',
    element: 'Agni (Fire)',
    luckyColor: 'Vermilion Saffron & Red',
    luckyNumber: '9',
    deity: 'Lord Subrahmanya & Hanuman',
    mantra: 'Om Hanumate Namah',
  },
  {
    id: 'vrishabha',
    index: 1,
    name: 'Vrishabha',
    englishName: 'Taurus',
    sanskrit: 'वृषभ राशि',
    telugu: 'వృషభ రాశి',
    symbol: '♉',
    namaksharalu: 'Ee, U, E, O, Va, Vi, Vu, Ve, Vo',
    rulingGraha: 'Shukra (Venus)',
    element: 'Prithvi (Earth)',
    luckyColor: 'Ivory White & Emerald',
    luckyNumber: '6',
    deity: 'Goddess Mahalakshmi',
    mantra: 'Om Shreem Mahalakshmyai Namah',
  },
  {
    id: 'mithuna',
    index: 2,
    name: 'Mithuna',
    englishName: 'Gemini',
    sanskrit: 'मिथुन राशि',
    telugu: 'మిథున రాశి',
    symbol: '♊',
    namaksharalu: 'Ka, Ki, Ku, Gha, Nga, Cha, Ke, Ko, Ha',
    rulingGraha: 'Budha (Mercury)',
    element: 'Vayu (Air)',
    luckyColor: 'Tulsi Green & Soft Yellow',
    luckyNumber: '5',
    deity: 'Lord Maha Vishnu',
    mantra: 'Om Namo Bhagavate Vasudevaya',
  },
  {
    id: 'karka',
    index: 3,
    name: 'Karka',
    englishName: 'Cancer',
    sanskrit: 'कर्क राशि',
    telugu: 'కర్కాటక రాశి',
    symbol: '♋',
    namaksharalu: 'Hi, Hu, He, Ho, Da, Di, Du, De, Do',
    rulingGraha: 'Chandra (Moon)',
    element: 'Jala (Water)',
    luckyColor: 'Pearl White & Silver',
    luckyNumber: '2',
    deity: 'Goddess Parvati & Lord Shiva',
    mantra: 'Om Namah Shivaya',
  },
  {
    id: 'simha',
    index: 4,
    name: 'Simha',
    englishName: 'Leo',
    sanskrit: 'सिंह राशि',
    telugu: 'సింహ రాశి',
    symbol: '♌',
    namaksharalu: 'Ma, Mi, Mu, Me, Mo, Ta, Ti, Tu, Te',
    rulingGraha: 'Surya (Sun)',
    element: 'Agni (Fire)',
    luckyColor: 'Marigold Gold & Copper',
    luckyNumber: '1',
    deity: 'Lord Surya Narayana & Sri Rama',
    mantra: 'Om Ghrini Suryaya Namah',
  },
  {
    id: 'kanya',
    index: 5,
    name: 'Kanya',
    englishName: 'Virgo',
    sanskrit: 'कन्या राशि',
    telugu: 'కన్యా రాశి',
    symbol: '♍',
    namaksharalu: 'To, Pa, Pi, Pu, Sha, Na, Tha, Pe, Po',
    rulingGraha: 'Budha (Mercury)',
    element: 'Prithvi (Earth)',
    luckyColor: 'Forest Green & Sandal',
    luckyNumber: '5',
    deity: 'Lord Narayana & Sri Venkateswara',
    mantra: 'Om Namo Narayanaya',
  },
  {
    id: 'tula',
    index: 6,
    name: 'Tula',
    englishName: 'Libra',
    sanskrit: 'तुला राशि',
    telugu: 'తులా రాశి',
    symbol: '♎',
    namaksharalu: 'Ra, Ri, Ru, Re, Ro, Ta, Ti, Tu, Te',
    rulingGraha: 'Shukra (Venus)',
    element: 'Vayu (Air)',
    luckyColor: 'Lotus Rose & Cream',
    luckyNumber: '6',
    deity: 'Goddess Durga & Mahalakshmi',
    mantra: 'Om Dum Durgayai Namah',
  },
  {
    id: 'vrishchika',
    index: 7,
    name: 'Vrishchika',
    englishName: 'Scorpio',
    sanskrit: 'वृश्चिक राशि',
    telugu: 'వృశ్చిక రాశి',
    symbol: '♏',
    namaksharalu: 'To, Na, Ni, Nu, Ne, No, Ya, Yi, Yu',
    rulingGraha: 'Mangala (Mars)',
    element: 'Jala (Water)',
    luckyColor: 'Kumkum Red & Ochre',
    luckyNumber: '9',
    deity: 'Lord Narasimha & Kartikeya',
    mantra: 'Om Saravanabhavaya Namah',
  },
  {
    id: 'dhanu',
    index: 8,
    name: 'Dhanu',
    englishName: 'Sagittarius',
    sanskrit: 'धनु राशि',
    telugu: 'ధనుస్సు రాశి',
    symbol: '♐',
    namaksharalu: 'Ye, Yo, Bha, Bhi, Bhu, Dha, Pha, Ddha, Bhe',
    rulingGraha: 'Brihaspati (Jupiter)',
    element: 'Agni (Fire)',
    luckyColor: 'Turmeric Yellow & Gold',
    luckyNumber: '3',
    deity: 'Lord Dakshinamurthy & Dattatreya',
    mantra: 'Om Gurave Namah',
  },
  {
    id: 'makara',
    index: 9,
    name: 'Makara',
    englishName: 'Capricorn',
    sanskrit: 'मकर राशि',
    telugu: 'మకర రాశి',
    symbol: '♑',
    namaksharalu: 'Bho, Ja, Ji, Khi, Khu, Khe, Kho, Ga, Gi',
    rulingGraha: 'Shani (Saturn)',
    element: 'Prithvi (Earth)',
    luckyColor: 'Deep Indigo & Charcoal',
    luckyNumber: '8',
    deity: 'Lord Shiva & Ayyappa',
    mantra: 'Om Sham Shanaischaraya Namah',
  },
  {
    id: 'kumbha',
    index: 10,
    name: 'Kumbha',
    englishName: 'Aquarius',
    sanskrit: 'कुम्भ राशि',
    telugu: 'కుంభ రాశి',
    symbol: '♒',
    namaksharalu: 'Gu, Ge, Go, Sa, Si, Su, Se, So, Da',
    rulingGraha: 'Shani (Saturn)',
    element: 'Vayu (Air)',
    luckyColor: 'Sapphire Blue & Teal',
    luckyNumber: '8',
    deity: 'Lord Kalabhairava & Hanuman',
    mantra: 'Om Namah Shivaya',
  },
  {
    id: 'meena',
    index: 11,
    name: 'Meena',
    englishName: 'Pisces',
    sanskrit: 'मीन राशि',
    telugu: 'మీన రాశి',
    symbol: '♓',
    namaksharalu: 'Di, Du, Tha, Jha, Jna, De, Do, Cha, Chi',
    rulingGraha: 'Brihaspati (Jupiter)',
    element: 'Jala (Water)',
    luckyColor: 'Saffron Gold & Ivory',
    luckyNumber: '3',
    deity: 'Sri Krishna & Saraswati',
    mantra: 'Om Kleem Krishnaya Namah',
  },
];

/** Authentic localized Rasi / Zodiac Sign names across all 14 supported site languages */
export const RASI_LOCALIZED_NAMES: Record<RasiId, Partial<Record<LanguageCode, string>>> = {
  mesha: {
    en: 'Aries',
    hi: 'मेष राशि',
    te: 'మేష రాశి',
    ta: 'மேஷம்',
    kn: 'ಮೇಷ ರಾಶಿ',
    ml: 'മേടം',
    mr: 'मेष रास',
    gu: 'મેષ રાશિ',
    bn: 'মেষ রাশি',
    pa: 'ਮੇਸ਼ ਰਾਸ਼ੀ',
    or: 'ମେଷ ରାଶି',
    as: 'মেষ ৰাশি',
    sa: 'मेष राशिः',
    ur: 'برج حمل',
  },
  vrishabha: {
    en: 'Taurus',
    hi: 'वृषभ राशि',
    te: 'వృషభ రాశి',
    ta: 'ரிஷபம்',
    kn: 'ವೃಷಭ ರಾಶಿ',
    ml: 'ഇടവം',
    mr: 'वृषभ रास',
    gu: 'વૃષભ રાશિ',
    bn: 'বৃষ রাশি',
    pa: 'ਵ੍ਰਿਸ਼ਭ ਰਾਸ਼ੀ',
    or: 'ବୃଷ ରାଶି',
    as: 'বৃষ ৰাশি',
    sa: 'वृषभ राशिः',
    ur: 'برج ثور',
  },
  mithuna: {
    en: 'Gemini',
    hi: 'मिथुन राशि',
    te: 'మిథున రాశి',
    ta: 'மிதுனம்',
    kn: 'ಮಿಥುನ ರಾಶಿ',
    ml: 'മിഥുനം',
    mr: 'मिथुन रास',
    gu: 'મિથુન રાશિ',
    bn: 'মিথুন রাশি',
    pa: 'ਮਿਥੁਨ ਰਾਸ਼ੀ',
    or: 'ମିଥୁନ ରାଶି',
    as: 'মিথুন ৰাশি',
    sa: 'मिथुन राशिः',
    ur: 'برج جوزا',
  },
  karka: {
    en: 'Cancer',
    hi: 'कर्क राशि',
    te: 'కర్కాటక రాశి',
    ta: 'கடகம்',
    kn: 'ಕರ್ಕಾಟಕ ರಾಶಿ',
    ml: 'കർക്കിടകം',
    mr: 'कर्क रास',
    gu: 'કર્ક રાશિ',
    bn: 'কর্কট রাশি',
    pa: 'ਕਰਕ ਰਾਸ਼ੀ',
    or: 'କର୍କଟ ରାଶି',
    as: 'কৰ্কট ৰাশি',
    sa: 'कर्क राशिः',
    ur: 'برج سرطان',
  },
  simha: {
    en: 'Leo',
    hi: 'सिंह राशि',
    te: 'సింహ రాశి',
    ta: 'சிம்மம்',
    kn: 'ಸಿಂಹ ರಾಶಿ',
    ml: 'ചിങ്ങം',
    mr: 'सिंह रास',
    gu: 'સિંહ રાશિ',
    bn: 'সিংহ রাশি',
    pa: 'ਸਿੰਘ ਰਾਸ਼ੀ',
    or: 'ସିଂହ ରାଶି',
    as: 'সিংহ ৰাশি',
    sa: 'सिंह राशिः',
    ur: 'برج اسد',
  },
  kanya: {
    en: 'Virgo',
    hi: 'कन्या राशि',
    te: 'కన్యా రాశి',
    ta: 'கன்னி',
    kn: 'ಕನ್ಯಾ ರಾಶಿ',
    ml: 'കന്നി',
    mr: 'कन्या रास',
    gu: 'કન્યા રાશિ',
    bn: 'কন্যা রাশি',
    pa: 'ਕੰਨਿਆ ਰਾਸ਼ੀ',
    or: 'କନ୍ୟା ରାଶି',
    as: 'কন্যা ৰাশি',
    sa: 'कन्या राशिः',
    ur: 'برج سنبلہ',
  },
  tula: {
    en: 'Libra',
    hi: 'तुला राशि',
    te: 'తులా రాశి',
    ta: 'துலாம்',
    kn: 'ತುಲಾ ರಾಶಿ',
    ml: 'തുലാം',
    mr: 'तूळ रास',
    gu: 'તુલા રાશિ',
    bn: 'তুলা রাশি',
    pa: 'ਤੁਲਾ ਰਾਸ਼ੀ',
    or: 'ତୁଳା ରାଶି',
    as: 'তুলা ৰাশি',
    sa: 'तुला राशिः',
    ur: 'برج میزان',
  },
  vrishchika: {
    en: 'Scorpio',
    hi: 'वृश्चिक राशि',
    te: 'వృశ్చిక రాశి',
    ta: 'விருச்சிகம்',
    kn: 'ವೃಶ್ಚಿಕ ರಾಶಿ',
    ml: 'വൃശ്ചികം',
    mr: 'वृश्चिक रास',
    gu: 'વૃશ્ચિક રાશિ',
    bn: 'বৃশ্চিক রাশি',
    pa: 'ਵ੍ਰਿਸ਼ਚਿਕ ਰਾਸ਼ੀ',
    or: 'ବିଛା ରାଶି',
    as: 'বৃশ্চিক ৰাশি',
    sa: 'वृश्चिक राशिः',
    ur: 'برج عقرب',
  },
  dhanu: {
    en: 'Sagittarius',
    hi: 'धनु राशि',
    te: 'ధనుస్సు రాశి',
    ta: 'தனுசு',
    kn: 'ಧನು ರಾಶಿ',
    ml: 'ധനു',
    mr: 'धनु रास',
    gu: 'ધનુ રાશિ',
    bn: 'ধনু রাশি',
    pa: 'ਧਨੁ ਰਾਸ਼ੀ',
    or: 'ଧନୁ ରାଶି',
    as: 'ধনু ৰাশি',
    sa: 'धनु राशिः',
    ur: 'برج قوس',
  },
  makara: {
    en: 'Capricorn',
    hi: 'मकर राशि',
    te: 'మకర రాశి',
    ta: 'மகரம்',
    kn: 'ಮಕರ ರಾಶಿ',
    ml: 'മകരം',
    mr: 'मकर रास',
    gu: 'મકર રાશિ',
    bn: 'মকর রাশি',
    pa: 'ਮਕਰ ਰਾਸ਼ੀ',
    or: 'ମକର ରାଶି',
    as: 'মকৰ ৰাশি',
    sa: 'मकर राशिः',
    ur: 'برج جدی',
  },
  kumbha: {
    en: 'Aquarius',
    hi: 'कुम्भ राशि',
    te: 'కుంభ రాశి',
    ta: 'கும்பம்',
    kn: 'ಕುಂಭ ರಾಶಿ',
    ml: 'കുംഭം',
    mr: 'कुंभ रास',
    gu: 'કુંભ રાશિ',
    bn: 'কুম্ভ রাশি',
    pa: 'ਕੁੰਭ ਰਾਸ਼ੀ',
    or: 'କୁମ୍ଭ ରାଶି',
    as: 'কুম্ভ ৰাশি',
    sa: 'कुम्भ राशिः',
    ur: 'برج دلو',
  },
  meena: {
    en: 'Pisces',
    hi: 'मीन राशि',
    te: 'మీన రాశి',
    ta: 'மீனம்',
    kn: 'ಮೀನ ರಾಶಿ',
    ml: 'മീനം',
    mr: 'मीन रास',
    gu: 'મીન રાશિ',
    bn: 'মীন রাশি',
    pa: 'ਮੀਨ ਰਾਸ਼ੀ',
    or: 'ମୀନ ରାଶି',
    as: 'মীন ৰাশি',
    sa: 'मीन राशिः',
    ur: 'برج حوت',
  },
};

export function getLocalizedRasiName(
  rasi: RasiProfile,
  language: LanguageCode
): string {
  return RASI_LOCALIZED_NAMES[rasi.id]?.[language] || rasi.englishName;
}

export const VARAS: VaraInfo[] = [
  {
    dayIndex: 0,
    sanskritName: 'Ravivara (Bhanuvara)',
    englishName: 'Sunday',
    devanagari: 'रविवार',
    rulingGraha: 'Surya (Sun)',
    deity: 'Lord Surya Narayana',
    auspiciousColor: 'Copper Red & Gold',
    rahuKalam: '04:30 PM – 06:00 PM',
    yamagandam: '12:00 PM – 01:30 PM',
    gulikaKalam: '03:00 PM – 04:30 PM',
  },
  {
    dayIndex: 1,
    sanskritName: 'Somavara (Induvara)',
    englishName: 'Monday',
    devanagari: 'सोमवार',
    rulingGraha: 'Chandra (Moon)',
    deity: 'Lord Shiva',
    auspiciousColor: 'Pure White & Pearl',
    rahuKalam: '07:30 AM – 09:00 AM',
    yamagandam: '10:30 AM – 12:00 PM',
    gulikaKalam: '01:30 PM – 03:00 PM',
  },
  {
    dayIndex: 2,
    sanskritName: 'Mangalavara (Bhaumavara)',
    englishName: 'Tuesday',
    devanagari: 'मंगलवार',
    rulingGraha: 'Mangala (Mars)',
    deity: 'Lord Hanuman & Subrahmanya',
    auspiciousColor: 'Sindoor Red & Saffron',
    rahuKalam: '03:00 PM – 04:30 PM',
    yamagandam: '09:00 AM – 10:30 AM',
    gulikaKalam: '12:00 PM – 01:30 PM',
  },
  {
    dayIndex: 3,
    sanskritName: 'Budhavara (Saumyavara)',
    englishName: 'Wednesday',
    devanagari: 'बुधवार',
    rulingGraha: 'Budha (Mercury)',
    deity: 'Lord Ganesha & Maha Vishnu',
    auspiciousColor: 'Tulsi Green',
    rahuKalam: '12:00 PM – 01:30 PM',
    yamagandam: '07:30 AM – 09:00 AM',
    gulikaKalam: '10:30 AM – 12:00 PM',
  },
  {
    dayIndex: 4,
    sanskritName: 'Guruvara (Brihaspativara)',
    englishName: 'Thursday',
    devanagari: 'गुरुवार',
    rulingGraha: 'Brihaspati (Jupiter)',
    deity: 'Lord Dakshinamurthy & Sai / Guru',
    auspiciousColor: 'Haldi Yellow & Gold',
    rahuKalam: '01:30 PM – 03:00 PM',
    yamagandam: '06:00 AM – 07:30 AM',
    gulikaKalam: '09:00 AM – 10:30 AM',
  },
  {
    dayIndex: 5,
    sanskritName: 'Shukravara (Bhriguvara)',
    englishName: 'Friday',
    devanagari: 'शुक्रवार',
    rulingGraha: 'Shukra (Venus)',
    deity: 'Goddess Mahalakshmi & Devi',
    auspiciousColor: 'Lotus Pink & Cream',
    rahuKalam: '10:30 AM – 12:00 PM',
    yamagandam: '03:00 PM – 04:30 PM',
    gulikaKalam: '07:30 AM – 09:00 AM',
  },
  {
    dayIndex: 6,
    sanskritName: 'Shanivara (Sthiravara)',
    englishName: 'Saturday',
    devanagari: 'शनिवार',
    rulingGraha: 'Shani (Saturn)',
    deity: 'Sri Venkateswara & Hanuman',
    auspiciousColor: 'Deep Indigo & Sesame Blue',
    rahuKalam: '09:00 AM – 10:30 AM',
    yamagandam: '01:30 PM – 03:00 PM',
    gulikaKalam: '06:00 AM – 07:30 AM',
  },
];

const TITHI_NAMES: Array<{ name: string; sanskrit: string }> = [
  { name: 'Pratipada', sanskrit: 'प्रतिपदा' },
  { name: 'Dwitiya', sanskrit: 'द्वितीया' },
  { name: 'Tritiya', sanskrit: 'तृतीया' },
  { name: 'Chaturthi', sanskrit: 'चतुर्थी' },
  { name: 'Panchami', sanskrit: 'पञ्चमी' },
  { name: 'Shashthi', sanskrit: 'षष्ठी' },
  { name: 'Saptami', sanskrit: 'सप्तमी' },
  { name: 'Ashtami', sanskrit: 'अष्टमी' },
  { name: 'Navami', sanskrit: 'नवमी' },
  { name: 'Dashami', sanskrit: 'दशमी' },
  { name: 'Ekadashi', sanskrit: 'एकादशी' },
  { name: 'Dwadashi', sanskrit: 'द्वादशी' },
  { name: 'Trayodashi', sanskrit: 'त्रयोदशी' },
  { name: 'Chaturdashi', sanskrit: 'चतुर्दशी' },
  { name: 'Purnima', sanskrit: 'पूर्णिमा' },
  { name: 'Pratipada', sanskrit: 'प्रतिपदा' },
  { name: 'Dwitiya', sanskrit: 'द्वितीया' },
  { name: 'Tritiya', sanskrit: 'तृतीया' },
  { name: 'Chaturthi', sanskrit: 'चतुर्थी' },
  { name: 'Panchami', sanskrit: 'पञ्चमी' },
  { name: 'Shashthi', sanskrit: 'षष्ठी' },
  { name: 'Saptami', sanskrit: 'सप्तमी' },
  { name: 'Ashtami', sanskrit: 'अष्टमी' },
  { name: 'Navami', sanskrit: 'नवमी' },
  { name: 'Dashami', sanskrit: 'दशमी' },
  { name: 'Ekadashi', sanskrit: 'एकादशी' },
  { name: 'Dwadashi', sanskrit: 'द्वादशी' },
  { name: 'Trayodashi', sanskrit: 'त्रयोदशी' },
  { name: 'Chaturdashi', sanskrit: 'चतुर्दशी' },
  { name: 'Amavasya', sanskrit: 'अमावस्या' },
];

const NAKSHATRAS: Array<{
  name: string;
  sanskrit: string;
  lord: string;
  deity: string;
}> = [
  { name: 'Ashwini', sanskrit: 'अश्विनी', lord: 'Ketu', deity: 'Ashwini Kumaras' },
  { name: 'Bharani', sanskrit: 'भरणी', lord: 'Shukra', deity: 'Yama Dharma' },
  { name: 'Krittika', sanskrit: 'कृत्तिका', lord: 'Surya', deity: 'Agni Deva' },
  { name: 'Rohini', sanskrit: 'रोहिणी', lord: 'Chandra', deity: 'Brahma / Prajapati' },
  { name: 'Mrigashirsha', sanskrit: 'मृगशीर्षा', lord: 'Mangala', deity: 'Soma (Chandra)' },
  { name: 'Ardra', sanskrit: 'आर्द्रा', lord: 'Rahu', deity: 'Rudra (Shiva)' },
  { name: 'Punarvasu', sanskrit: 'पुनर्वसु', lord: 'Brihaspati', deity: 'Aditi Devi' },
  { name: 'Pushya', sanskrit: 'पुष्य', lord: 'Shani', deity: 'Brihaspati' },
  { name: 'Ashlesha', sanskrit: 'आश्लेषा', lord: 'Budha', deity: 'Nagas' },
  { name: 'Magha', sanskrit: 'मघा', lord: 'Ketu', deity: 'Pitris' },
  { name: 'Purva Phalguni', sanskrit: 'पूर्व फाल्गुनी', lord: 'Shukra', deity: 'Bhaga' },
  { name: 'Uttara Phalguni', sanskrit: 'उत्तर फाल्गुनी', lord: 'Surya', deity: 'Aryaman' },
  { name: 'Hasta', sanskrit: 'हस्त', lord: 'Chandra', deity: 'Savitr (Surya)' },
  { name: 'Chitra', sanskrit: 'चित्रा', lord: 'Mangala', deity: 'Vishwakarma' },
  { name: 'Swati', sanskrit: 'स्वाति', lord: 'Rahu', deity: 'Vayu Deva' },
  { name: 'Vishakha', sanskrit: 'विशाखा', lord: 'Brihaspati', deity: 'Indra & Agni' },
  { name: 'Anuradha', sanskrit: 'अनुराधा', lord: 'Shani', deity: 'Mitra' },
  { name: 'Jyeshtha', sanskrit: 'ज्येष्ठा', lord: 'Budha', deity: 'Indra' },
  { name: 'Mula', sanskrit: 'मूल', lord: 'Ketu', deity: 'Nirriti' },
  { name: 'Purva Ashadha', sanskrit: 'पूर्वाषाढा', lord: 'Shukra', deity: 'Apah (Water)' },
  { name: 'Uttara Ashadha', sanskrit: 'उत्तराषाढा', lord: 'Surya', deity: 'Vishwadevas' },
  { name: 'Shravana', sanskrit: 'श्रवण', lord: 'Chandra', deity: 'Lord Maha Vishnu' },
  { name: 'Dhanishta', sanskrit: 'धनिष्ठा', lord: 'Mangala', deity: 'Ashta Vasus' },
  { name: 'Shatabhisha', sanskrit: 'शतभिषा', lord: 'Rahu', deity: 'Varuna' },
  { name: 'Purva Bhadrapada', sanskrit: 'पूर्व भाद्रपद', lord: 'Brihaspati', deity: 'Aja Ekapada' },
  { name: 'Uttara Bhadrapada', sanskrit: 'उत्तर भाद्रपद', lord: 'Shani', deity: 'Ahir Budhnya' },
  { name: 'Revati', sanskrit: 'रेवती', lord: 'Budha', deity: 'Pushan' },
];

const NITYA_YOGAS: Array<{ name: string; sanskrit: string }> = [
  { name: 'Vishkumbha', sanskrit: 'विष्कुम्भ' },
  { name: 'Priti', sanskrit: 'प्रीति' },
  { name: 'Ayushman', sanskrit: 'आयुष्मान्' },
  { name: 'Saubhagya', sanskrit: 'सौभाग्य' },
  { name: 'Shobhana', sanskrit: 'शोभन' },
  { name: 'Atiganda', sanskrit: 'अतिगण्ड' },
  { name: 'Sukarma', sanskrit: 'सुकर्मा' },
  { name: 'Dhriti', sanskrit: 'धृति' },
  { name: 'Shula', sanskrit: 'शूल' },
  { name: 'Ganda', sanskrit: 'गण्ड' },
  { name: 'Vriddhi', sanskrit: 'वृद्धि' },
  { name: 'Dhruva', sanskrit: 'ध्रुव' },
  { name: 'Vyaghata', sanskrit: 'व्याघात' },
  { name: 'Harshana', sanskrit: 'हर्षण' },
  { name: 'Vajra', sanskrit: 'वज्र' },
  { name: 'Siddhi', sanskrit: 'सिद्धि' },
  { name: 'Vyatipata', sanskrit: 'व्यतीपात' },
  { name: 'Variyan', sanskrit: 'वरीयान्' },
  { name: 'Parigha', sanskrit: 'परिघ' },
  { name: 'Shiva', sanskrit: 'शिव' },
  { name: 'Siddha', sanskrit: 'सिद्ध' },
  { name: 'Sadhya', sanskrit: 'साध्य' },
  { name: 'Shubha', sanskrit: 'शुभ' },
  { name: 'Shukla', sanskrit: 'शुक्ल' },
  { name: 'Brahma', sanskrit: 'ब्रह्म' },
  { name: 'Indra', sanskrit: 'इन्द्र' },
  { name: 'Vaidhriti', sanskrit: 'वैधृति' },
];

const HINDU_MASAS = [
  'Chaitra',
  'Vaishakha',
  'Jyeshtha',
  'Ashadha',
  'Shravana',
  'Bhadrapada',
  'Ashwayuja (Ashwin)',
  'Kartika',
  'Margashirsha',
  'Pushya (Pausha)',
  'Magha',
  'Phalguna',
];

// Complete 60-Year Prabhavadi Samvatsara Cycle (South Indian / Amanta Ugadi-anchored; index 0 = Prabhava in 1987-88)
const SIXTY_SAMVATSARAS: string[] = [
  'Prabhava', 'Vibhava', 'Shukla', 'Pramodoota', 'Prajothpatti', 'Angirasa',
  'Srimukha', 'Bhava', 'Yuva', 'Dhatu', 'Ishwara', 'Bahudhanya',
  'Pramadhi', 'Vikrama', 'Vrisha', 'Chitrabhanu', 'Swabhanu', 'Tarana',
  'Parthiva', 'Vyaya', 'Sarvajit', 'Sarvadhari', 'Virodhi', 'Vikruti',
  'Khara', 'Nandana', 'Vijaya', 'Jaya', 'Manmatha', 'Durmukhi',
  'Hevilambi', 'Vilambi', 'Vikari', 'Sharvari', 'Plava', 'Shubhakrut',
  'Shobhakrut', 'Krodhi', 'Vishwavasu', 'Parabhava', 'Plavanga', 'Kilaka',
  'Saumya', 'Sadharana', 'Virodhikrut', 'Paridhavi', 'Pramadicha', 'Ananda',
  'Rakshasa', 'Nala', 'Pingala', 'Kalayukti', 'Siddharthi', 'Raudri',
  'Durmati', 'Dundubhi', 'Rudhirodgari', 'Raktakshi', 'Krodhana', 'Akshaya',
];

// Classical Vedic 27-Nakshatra Amrit Kalam starting Ghati offsets (1 Ghati = 24 min; duration = 4 Ghatis = 96 min)
const NAKSHATRA_AMRIT_GHATI: number[] = [
  42, 48, 54, 52, 38, 35, 54, 44, 56,
  54, 44, 42, 45, 44, 38, 38, 34, 38,
  44, 48, 44, 34, 34, 42, 40, 48, 54,
];

function computeSamvatsaraName(year: number, month1To12: number, masaIdx: number): string {
  // Hindu lunar year transitions at Ugadi (Chaitra Shukla Pratipada, usually mid-March to mid-April).
  // If we are in Jan–Apr and still in Pushya (9), Magha (10), or Phalguna (11), the previous lunar year is still active.
  const lunarYear = month1To12 <= 4 && masaIdx >= 9 ? year - 1 : year;
  const idx = (((lunarYear - 1987) % 60) + 60) % 60;
  return `Sri ${SIXTY_SAMVATSARAS[idx]} Nama Samvatsara`;
}

const MOVABLE_KARANAS = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)'];

function norm360(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/**
 * Astronomical Julian Day for 06:00 IST (00:30 UTC) on the given calendar date —
 * traditional Hindu sunrise-anchored Panchangam calculation.
 */
function dateToSunriseJD(year: number, month1To12: number, day: number): number {
  let y = year;
  let m = month1To12;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const jdMidnightUtc =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    B -
    1524.5;
  // 06:00 IST = 00:30 UTC = +0.5/24 day
  return jdMidnightUtc + 0.5 / 24;
}

/** Solar & Lunar ecliptic longitudes (degrees) + Lahiri Ayanamsa */
function computeSiderealPositions(jd: number): {
  sunSidereal: number;
  moonSidereal: number;
  elongation: number;
} {
  const d = jd - 2451545.0; // days since J2000.0
  const T = d / 36525.0;

  // Sun tropical longitude (Meeus low-precision, accurate to ~0.01 deg)
  const L0 = norm360(280.46646 + 36000.76983 * T);
  const M = norm360(357.52911 + 35999.05029 * T);
  const Mrad = (M * Math.PI) / 180;
  const C =
    (1.914602 - 0.004817 * T) * Math.sin(Mrad) +
    0.019993 * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  const sunTropical = norm360(L0 + C);

  // Moon tropical longitude (key periodic terms, accurate to ~0.15 deg)
  const Lm = norm360(218.3164477 + 481267.88123421 * T);
  const Dm = norm360(297.8501921 + 445267.1114034 * T);
  const Mm = norm360(134.9633964 + 477198.8675055 * T);
  const Fm = norm360(93.272095 + 483202.0175233 * T);

  const d2r = Math.PI / 180;
  const moonCorr =
    6.288774 * Math.sin(Mm * d2r) +
    1.274027 * Math.sin((2 * Dm - Mm) * d2r) +
    0.658314 * Math.sin(2 * Dm * d2r) +
    0.213618 * Math.sin(2 * Mm * d2r) -
    0.185116 * Math.sin(Mrad) -
    0.114332 * Math.sin(2 * Fm * d2r) +
    0.058793 * Math.sin((2 * Dm - 2 * Mm) * d2r) +
    0.057066 * Math.sin((2 * Dm - M - Mm) * d2r) +
    0.053322 * Math.sin((2 * Dm + Mm) * d2r);

  const moonTropical = norm360(Lm + moonCorr);

  // Lahiri Chitrapaksha Ayanamsa (23.853 deg at J2000, +50.29"/year)
  const ayanamsa = 23.853055 + 1.396971 * T;

  const sunSidereal = norm360(sunTropical - ayanamsa);
  const moonSidereal = norm360(moonTropical - ayanamsa);
  const elongation = norm360(moonTropical - sunTropical);

  return { sunSidereal, moonSidereal, elongation };
}

function getKaranaName(halfTithiIndex0To59: number): string {
  if (halfTithiIndex0To59 === 0) return 'Kimstughna';
  if (halfTithiIndex0To59 === 57) return 'Shakuni';
  if (halfTithiIndex0To59 === 58) return 'Chatushpada';
  if (halfTithiIndex0To59 === 59) return 'Naga';
  return MOVABLE_KARANAS[(halfTithiIndex0To59 - 1) % 7];
}

function formatClockMinutes(totalMinutes: number): string {
  const m = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${period}`;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

export function computeDailyPanchangam(date: Date): DailyPanchangam {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dateKey = toDateKey(date);
  const dayIndex = date.getDay();
  const vara = VARAS[dayIndex];

  const jd = dateToSunriseJD(year, month, day);
  const { sunSidereal, moonSidereal, elongation } = computeSiderealPositions(jd);

  // Tithi (12 degrees per Tithi)
  const rawTithi = elongation / 12.0;
  const tithiIdx = Math.min(29, Math.floor(rawTithi));
  const tithiProgressPct = Math.round((rawTithi - Math.floor(rawTithi)) * 100);
  const paksha = tithiIdx < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const tithiInfo = TITHI_NAMES[tithiIdx];

  // Karana (6 degrees per half-tithi)
  const halfTithi = Math.min(59, Math.floor(elongation / 6.0));
  const karanaName = getKaranaName(halfTithi);

  // Nakshatra (360 / 27 = 13.333333 degrees)
  const nakSpan = 360 / 27;
  const rawNak = moonSidereal / nakSpan;
  const nakIdx = Math.min(26, Math.floor(rawNak));
  const nakshatraPada = Math.min(4, Math.floor((rawNak - nakIdx) * 4) + 1);
  const nakInfo = NAKSHATRAS[nakIdx];

  // Nitya Yoga ((sunSidereal + moonSidereal) / 13.333333)
  const yogaIdx = Math.min(26, Math.floor(norm360(sunSidereal + moonSidereal) / nakSpan));
  const yogaInfo = NITYA_YOGAS[yogaIdx];

  // Rasis (30 degrees each)
  const chandraRasiIdx = Math.min(11, Math.floor(moonSidereal / 30));
  const suryaRasiIdx = Math.min(11, Math.floor(sunSidereal / 30));
  const chandraRasi = RASI_PROFILES[chandraRasiIdx];
  const suryaRasi = RASI_PROFILES[suryaRasiIdx];

  // Hindu Lunar Masa (Amanta tradition: anchored to the Sun's sidereal sign at the start of the current lunar cycle)
  const lunarCycleStartJd = jd - (elongation / 360) * 29.530588;
  const startSunSidereal = computeSiderealPositions(lunarCycleStartJd).sunSidereal;
  const startSuryaRasiIdx = Math.min(11, Math.floor(startSunSidereal / 30));
  const masaIdx = (startSuryaRasiIdx + 1) % 12;
  const masaName = HINDU_MASAS[masaIdx];

  // Authentic 60-year Samvatsara cycle (transitions accurately on Chaitra Shukla Pratipada / Ugadi)
  const samvatsara = computeSamvatsaraName(year, month, masaIdx);

  // Seasonal sunrise/sunset approximation for Central India (~21°N, 82.5°E IST)
  const dayOfYear = Math.floor(
    (Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 86400000
  );
  const seasonalShiftMin = Math.round(42 * Math.cos(((dayOfYear + 10) / 365) * 2 * Math.PI));
  const sunriseMin = 6 * 60 + 8 + seasonalShiftMin; // ~5:26 AM summer to ~6:50 AM winter
  const sunsetMin = 18 * 60 + 16 - seasonalShiftMin; // ~5:34 PM winter to ~6:58 PM summer
  const solarNoonMin = Math.round((sunriseMin + sunsetMin) / 2);

  const sunrise = formatClockMinutes(sunriseMin);
  const sunset = formatClockMinutes(sunsetMin);
  const brahmaMuhurta = `${formatClockMinutes(sunriseMin - 96)} – ${formatClockMinutes(sunriseMin - 48)}`;
  const abhijitMuhurta = `${formatClockMinutes(solarNoonMin - 24)} – ${formatClockMinutes(solarNoonMin + 24)}`;
  // Classical Nakshatra-based Amrit Kalam (4 Ghatis = 96 min window derived from the active Nakshatra's traditional ghati offset)
  const nakProgressFrac = rawNak - nakIdx;
  const amritGhatiOffset = NAKSHATRA_AMRIT_GHATI[nakIdx] ?? 42;
  const amritMinutesFromSunrise = Math.round(((amritGhatiOffset / 60) - nakProgressFrac + 1) % 1 * 1440);
  const amritStart = sunriseMin + amritMinutesFromSunrise;
  const amritKalam = `${formatClockMinutes(amritStart)} – ${formatClockMinutes(amritStart + 96)}`;

  // Automatic recurring lunar observances
  const observances: string[] = [];
  if (tithiIdx === 10) observances.push('Shukla Ekadashi Vratam');
  if (tithiIdx === 25) observances.push('Krishna Ekadashi Vratam');
  if (tithiIdx === 12 || tithiIdx === 27) observances.push('Pradosham (Shiva Worship)');
  if (tithiIdx === 14) observances.push('Purnima (Satyanarayana Vratam)');
  if (tithiIdx === 29) observances.push('Amavasya (Pitru Tarpanam)');
  if (tithiIdx === 18) observances.push('Sankashti Chaturthi (Ganesha)');
  if (tithiIdx === 28) observances.push('Masik Shivaratri');
  if (tithiIdx === 3) observances.push('Vinayaka Chaturthi');

  return {
    dateKey,
    vara,
    paksha,
    tithiNumber: tithiIdx + 1,
    tithiName: tithiInfo.name,
    tithiSanskrit: tithiInfo.sanskrit,
    tithiProgressPct,
    nakshatraIndex: nakIdx,
    nakshatraName: nakInfo.name,
    nakshatraSanskrit: nakInfo.sanskrit,
    nakshatraPada,
    nakshatraLord: nakInfo.lord,
    nakshatraDeity: nakInfo.deity,
    yogaName: yogaInfo.name,
    yogaSanskrit: yogaInfo.sanskrit,
    karanaName,
    masaName,
    samvatsara,
    chandraRasi,
    suryaRasi,
    sunrise,
    sunset,
    brahmaMuhurta,
    abhijitMuhurta,
    amritKalam,
    observances,
  };
}

/** Curated Major Hindu Festivals (2025–2027) */
export const HINDU_FESTIVALS: HinduFestival[] = [
  // 2026 Major Festivals
  {
    id: 'makara-sankranti-2026',
    date: '2026-01-14',
    name: 'Makara Sankranti & Pongal',
    sanskrit: 'मकर संक्रांति',
    tithiNote: 'Surya enters Makara Rasi · Uttarayana Punyakalam',
    deity: 'Lord Surya Narayana',
    significance: 'Sacred solar harvest festival celebrating the Sun’s northward journey, charity, sesame sweets, and gratitude.',
    major: true,
  },
  {
    id: 'vasant-panchami-2026',
    date: '2026-01-23',
    name: 'Vasant Panchami (Saraswati Puja)',
    sanskrit: 'वसन्त पञ्चमी',
    tithiNote: 'Magha Shukla Panchami',
    deity: 'Goddess Saraswati',
    significance: 'Auspicious day to seek wisdom, music, arts, and begin children’s learning (Aksharabhyasam).',
    major: true,
  },
  {
    id: 'ratha-saptami-2026',
    date: '2026-01-25',
    name: 'Ratha Saptami (Surya Jayanti)',
    sanskrit: 'रथ सप्तमी',
    tithiNote: 'Magha Shukla Saptami',
    deity: 'Lord Surya Narayana',
    significance: 'Sacred sunrise worship of Lord Surya with Arka leaves and Aditya Hridayam chanting for vitality.',
    major: false,
  },
  {
    id: 'maha-shivaratri-2026',
    date: '2026-02-15',
    name: 'Maha Shivaratri',
    sanskrit: 'महाशिवरात्रि',
    tithiNote: 'Magha / Phalguna Krishna Chaturdashi',
    deity: 'Lord Shiva',
    significance: 'The Great Night of Lord Shiva observed with all-night Jagaran, Rudrabhishekam, Bilva offering, and Om Namah Shivaya.',
    major: true,
  },
  {
    id: 'holi-2026',
    date: '2026-03-04',
    name: 'Rangwali Holi (Holika Dahan Mar 3)',
    sanskrit: 'होली उत्सव',
    tithiNote: 'Phalguna Purnima / Chaitra Pratipada',
    deity: 'Sri Radha Krishna & Prahlada',
    significance: 'Festival of divine colors, devotion, spring renewal, and triumph of Prahlada’s faith.',
    major: true,
  },
  {
    id: 'ugadi-2026',
    date: '2026-03-19',
    name: 'Ugadi · Gudi Padwa · Chaitra Navaratri Begins',
    sanskrit: 'युगादि / गुडी पाडवा',
    tithiNote: 'Chaitra Shukla Pratipada · Sri Parabhava Samvatsara',
    deity: 'Lord Brahma, Vishnu & Shakti',
    significance: 'Vedic Lunar New Year celebrated with Panchanga Shravanam and Ugadi Pachadi symbolizing life’s six tastes.',
    major: true,
  },
  {
    id: 'sri-rama-navami-2026',
    date: '2026-03-27',
    name: 'Sri Rama Navami',
    sanskrit: 'श्री राम नवमी',
    tithiNote: 'Chaitra Shukla Navami · Abhijit Muhurta',
    deity: 'Lord Sri Rama',
    significance: 'Sacred appearance day of Maryada Purushottam Sri Rama, celebrated with Sita Rama Kalyanam and Ramayana parayana.',
    major: true,
  },
  {
    id: 'hanuman-jayanti-2026',
    date: '2026-04-02',
    name: 'Hanuman Jayanti',
    sanskrit: 'हनुमान जन्मोत्सव',
    tithiNote: 'Chaitra Purnima',
    deity: 'Lord Anjaneya (Hanuman)',
    significance: 'Celebration of Sri Hanuman’s boundless devotion and strength with Hanuman Chalisa and Sundara Kanda.',
    major: true,
  },
  {
    id: 'akshaya-tritiya-2026',
    date: '2026-04-19',
    name: 'Akshaya Tritiya & Parashurama Jayanti',
    sanskrit: 'अक्षय तृतीया',
    tithiNote: 'Vaishakha Shukla Tritiya',
    deity: 'Lord Vishnu & Goddess Lakshmi',
    significance: 'Imperishable auspicious day where charity, japa, and righteous beginnings yield enduring merit.',
    major: true,
  },
  {
    id: 'narasimha-jayanti-2026',
    date: '2026-04-30',
    name: 'Sri Narasimha Jayanti',
    sanskrit: 'नरसिंह जयंती',
    tithiNote: 'Vaishakha Shukla Chaturdashi',
    deity: 'Lord Lakshmi Narasimha',
    significance: 'Evening Sandhya worship honoring Lord Narasimha’s protection of Bhakta Prahlada.',
    major: false,
  },
  {
    id: 'guru-purnima-2026',
    date: '2026-07-29',
    name: 'Guru Purnima (Vyasa Purnima)',
    sanskrit: 'गुरु पूर्णिमा',
    tithiNote: 'Ashadha Purnima',
    deity: 'Maharshi Veda Vyasa & Guru Parampara',
    significance: 'Reverent tribute to spiritual teachers, Veda Vyasa, and the timeless light of Sanātana Dharma.',
    major: true,
  },
  {
    id: 'nag-panchami-2026',
    date: '2026-08-17',
    name: 'Nag Panchami & Garuda Panchami',
    sanskrit: 'नाग पञ्चमी',
    tithiNote: 'Shravana Shukla Panchami',
    deity: 'Naga Devatas & Lord Subrahmanya',
    significance: 'Sacred Shravana observance praying for family protection, harmony with nature, and well-being.',
    major: false,
  },
  {
    id: 'varalakshmi-vratam-2026',
    date: '2026-08-21',
    name: 'Varalakshmi Vratam',
    sanskrit: 'वरलक्ष्मी व्रतम्',
    tithiNote: 'Shravana Shukla Friday before Purnima',
    deity: 'Goddess Varalakshmi',
    significance: 'Auspicious Shravana Friday puja invoking Ashtalakshmi grace, prosperity, and household peace.',
    major: true,
  },
  {
    id: 'raksha-bandhan-2026',
    date: '2026-08-28',
    name: 'Raksha Bandhan & Shravana Purnima',
    sanskrit: 'रक्षा बन्धन',
    tithiNote: 'Shravana Purnima · Upakarma',
    deity: 'Family Bond & Vedic Rishis',
    significance: 'Sacred thread of protection between siblings alongside Vedic Yajnopavita renewal (Avani Avittam).',
    major: true,
  },
  {
    id: 'krishna-janmashtami-2026',
    date: '2026-09-04',
    name: 'Sri Krishna Janmashtami',
    sanskrit: 'श्री कृष्ण जन्माष्टमी',
    tithiNote: 'Shravana / Bhadrapada Krishna Ashtami · Rohini',
    deity: 'Lord Sri Krishna',
    significance: 'Midnight celebration of Bhagavan Sri Krishna’s divine birth with bhajans, butter offerings, and Bhagavad Gita.',
    major: true,
  },
  {
    id: 'vinayaka-chavithi-2026',
    date: '2026-09-14',
    name: 'Vinayaka Chavithi (Ganesh Chaturthi)',
    sanskrit: 'विनायक चतुर्थी',
    tithiNote: 'Bhadrapada Shukla Chaturthi',
    deity: 'Lord Sri Ganesha',
    significance: 'Worship of Vighnaharta Ganesha with eco-friendly clay murti, durva grass, and modak prasadam.',
    major: true,
  },
  {
    id: 'sharad-navaratri-2026',
    date: '2026-10-11',
    name: 'Sharad Navaratri Begins (Kalasha Sthapana)',
    sanskrit: 'शारदीय नवरात्रि',
    tithiNote: 'Ashwayuja Shukla Pratipada',
    deity: 'Goddess Durga, Lakshmi & Saraswati',
    significance: 'Nine sacred nights honoring Nava Durga and Lalita Sahasranama.',
    major: true,
  },
  {
    id: 'durgashtami-2026',
    date: '2026-10-18',
    name: 'Maha Ashtami & Saraswati Puja',
    sanskrit: 'महाष्टमी',
    tithiNote: 'Ashwayuja Shukla Ashtami',
    deity: 'Goddess Mahagauri & Saraswati',
    significance: 'Sacred worship of Devi’s protective power, books, and musical instruments.',
    major: true,
  },
  {
    id: 'vijayadashami-2026',
    date: '2026-10-20',
    name: 'Vijayadashami (Dussehra)',
    sanskrit: 'विजयादशमी',
    tithiNote: 'Ashwayuja Shukla Dashami',
    deity: 'Goddess Durga & Lord Sri Rama',
    significance: 'Triumph of Dharma over Adharma; auspicious day for Vidyarambham and Shami puja.',
    major: true,
  },
  {
    id: 'deepavali-2026',
    date: '2026-11-08',
    name: 'Deepavali (Diwali · Lakshmi Puja)',
    sanskrit: 'दीपावली',
    tithiNote: 'Ashwayuja / Kartika Amavasya',
    deity: 'Goddess Mahalakshmi, Ganesha & Sri Rama',
    significance: 'Festival of sacred lamps welcoming light, prosperity, and the joyous return of Sri Rama to Ayodhya.',
    major: true,
  },
  {
    id: 'utthana-ekadashi-2026',
    date: '2026-11-20',
    name: 'Devutthana Ekadashi & Tulsi Vivaha',
    sanskrit: 'देवुत्थान एकादशी',
    tithiNote: 'Kartika Shukla Ekadashi',
    deity: 'Lord Maha Vishnu & Tulsi Devi',
    significance: 'Awakening of Lord Vishnu from Yoga Nidra, marking the auspicious Chaturmasya conclusion.',
    major: true,
  },
  {
    id: 'kartika-purnima-2026',
    date: '2026-11-24',
    name: 'Kartika Purnima (Dev Deepavali · Jwala Toranam)',
    sanskrit: 'कार्तिक पूर्णिमा',
    tithiNote: 'Kartika Purnima',
    deity: 'Lord Shiva & Lord Vishnu',
    significance: 'Lighting 365 wicks and floating diyas in sacred rivers for spiritual illumination and grace.',
    major: true,
  },
  {
    id: 'kalabhairava-ashtami-2026',
    date: '2026-12-01',
    name: 'Kalabhairava Jayanti (Ashtami)',
    sanskrit: 'कालभैरव अष्टमी',
    tithiNote: 'Margashirsha Krishna Ashtami',
    deity: 'Lord Kalabhairava (Shiva)',
    significance: 'Sacred day honoring Lord Kalabhairava, guardian of Kashi and protector of time and dharma.',
    major: false,
  },
  {
    id: 'gita-jayanti-2026',
    date: '2026-12-20',
    name: 'Gita Jayanti & Mokshada / Vaikuntha Ekadashi',
    sanskrit: 'गीता जयंती · वैकुण्ठ एकादशी',
    tithiNote: 'Margashirsha Shukla Ekadashi',
    deity: 'Lord Sri Krishna & Maha Vishnu',
    significance: 'Sacred anniversary of Bhagavad Gita spoken at Kurukshetra and opening of Vaikuntha Dwaram.',
    major: true,
  },
  {
    id: 'dattatreya-jayanti-2026',
    date: '2026-12-23',
    name: 'Sri Dattatreya Jayanti',
    sanskrit: 'श्री दत्तात्रेय जयंती',
    tithiNote: 'Margashirsha Purnima',
    deity: 'Lord Dattatreya',
    significance: 'Celebration of the Trimurti incarnation Guru Dattatreya with Guru Charitra parayana.',
    major: false,
  },
  // 2027 Major Highlights
  {
    id: 'makara-sankranti-2027',
    date: '2027-01-15',
    name: 'Makara Sankranti & Pongal',
    sanskrit: 'मकर संक्रांति',
    tithiNote: 'Uttarayana Punyakalam',
    deity: 'Lord Surya Narayana',
    significance: 'Auspicious solar transition into Makara Rasi honoring the harvest and the Sun.',
    major: true,
  },
  {
    id: 'maha-shivaratri-2027',
    date: '2027-03-06',
    name: 'Maha Shivaratri',
    sanskrit: 'महाशिवरात्रि',
    tithiNote: 'Magha / Phalguna Krishna Chaturdashi',
    deity: 'Lord Shiva',
    significance: 'All-night Shiva Jagaran, Abhishekam, and Panchakshari meditation.',
    major: true,
  },
  {
    id: 'holi-2027',
    date: '2027-03-22',
    name: 'Holi (Phalguna Purnima)',
    sanskrit: 'होली',
    tithiNote: 'Phalguna Purnima',
    deity: 'Sri Radha Krishna',
    significance: 'Spring festival of devotion, joy, and sacred brotherhood.',
    major: true,
  },
  {
    id: 'ugadi-2027',
    date: '2027-04-07',
    name: 'Ugadi · Gudi Padwa (Sri Plavanga Samvatsara)',
    sanskrit: 'युगादि',
    tithiNote: 'Chaitra Shukla Pratipada',
    deity: 'Lord Brahma & Vishnu',
    significance: 'Hindu Lunar New Year with Panchanga Shravanam and festive blessings.',
    major: true,
  },
  {
    id: 'rama-navami-2027',
    date: '2027-04-15',
    name: 'Sri Rama Navami',
    sanskrit: 'श्री राम नवमी',
    tithiNote: 'Chaitra Shukla Navami',
    deity: 'Lord Sri Rama',
    significance: 'Celebration of Lord Sri Rama’s divine appearance and Sita Rama Kalyanam.',
    major: true,
  },
];

export function getFestivalsForDate(dateKey: string): HinduFestival[] {
  return HINDU_FESTIVALS.filter((f) => f.date === dateKey);
}

export function getFestivalsForMonth(year: number, month1To12: number): HinduFestival[] {
  const prefix = `${year}-${String(month1To12).padStart(2, '0')}-`;
  return HINDU_FESTIVALS.filter((f) => f.date.startsWith(prefix));
}

/**
 * Gochara-based (Moon Transit House 1..12 from Janma Rasi) Daily / Weekly / Monthly Rasi Phalalu.
 * Traditional Vedic Tara/Chandra Bala:
 * Houses 1, 3, 6, 7, 10, 11 = Shubha (Auspicious)
 * Houses 2, 5, 9 = Madhyama (Balanced / Reflective)
 * Houses 4, 8 (Chandrashtama), 12 = Caution / Spiritual Restraint
 */
const GOCHARA_TEMPLATES: Record<
  number,
  {
    ratingLabel: string;
    transitLabel: string;
    overview: string;
    careerFinance: string;
    familyHealth: string;
  }
> = {
  1: {
    ratingLabel: 'Auspicious · Janma Chandra',
    transitLabel: '1st House (Self & Vitality)',
    overview:
      'Moon transits your own Janma Rasi, awakening inner clarity, confidence, and heartfelt spiritual warmth. A favorable day for fresh personal resolve and serene prayers.',
    careerFinance:
      'Steady progress in pending tasks; colleagues respond well to your calm leadership. Avoid impulsive spending and stick to planned priorities.',
    familyHealth:
      'Pleasant home harmony and good appetite. Stay hydrated and begin the morning with 5 minutes of deep Pranayama.',
  },
  2: {
    ratingLabel: 'Balanced · Dhana Bhava',
    transitLabel: '2nd House (Speech & Wealth)',
    overview:
      'Gentle speech and thoughtful listening bring quiet harmony today. Keep expectations simple and honor family elders with respect.',
    careerFinance:
      'Review budgets and clear small dues rather than signing risky new commitments. Patient follow-up brings reliable returns.',
    familyHealth:
      'Favor warm, sattvic home-cooked meals and protect your throat and eyes from late-night screen strain.',
  },
  3: {
    ratingLabel: 'Very Auspicious · Vikrama Bhava',
    transitLabel: '3rd House (Courage & Initiative)',
    overview:
      'Strong Chandra Bala energizes courage, helpful news, and decisive action. Short journeys, creative writing, and outreach succeed smoothly.',
    careerFinance:
      'Excellent momentum for presentations, negotiations, and skill advancement. Support from siblings or trusted peers arrives on time.',
    familyHealth:
      'High vitality and cheerful spirits throughout the day; a brisk morning walk amplifies focus.',
  },
  4: {
    ratingLabel: 'Calm & Mindful · Sukha Bhava',
    transitLabel: '4th House (Home & Peace)',
    overview:
      'Prioritize inner peace over rushing. Quiet devotion, tidying your prayer corner, and resting when needed restore emotional balance.',
    careerFinance:
      'Focus on organizing documents and completing routine duties rather than pushing confrontational meetings.',
    familyHealth:
      'Pay gentle attention to rest, chest/breathing comfort, and mother’s or elders’ well-being.',
  },
  5: {
    ratingLabel: 'Creative & Devotional · Putra Bhava',
    transitLabel: '5th House (Wisdom & Mantra)',
    overview:
      'A wonderful day for Mantra japa, study, artistic expression, and joyful moments with children or loved ones.',
    careerFinance:
      'Thoughtful analysis yields smart long-term ideas; avoid speculative shortcuts and trust disciplined effort.',
    familyHealth:
      'Keep meals light and timely to support digestion; evening bhajans bring deep mental ease.',
  },
  6: {
    ratingLabel: 'Very Auspicious · Ripu-Jaya Bhava',
    transitLabel: '6th House (Victory & Health)',
    overview:
      'Obstacles dissolve effortlessly as clarity and resilience rise. Pending hurdles turn in your favor with disciplined effort.',
    careerFinance:
      'Strong day for resolving backlog, financial recovery, competitive work, and earning recognition for consistency.',
    familyHealth:
      'Renewed physical energy and recovery; ideal day to reinforce healthy yoga and herbal routines.',
  },
  7: {
    ratingLabel: 'Auspicious · Kalatra Bhava',
    transitLabel: '7th House (Partnerships & Grace)',
    overview:
      'Warm cooperation and mutual understanding brighten partnerships, family dialogues, and community gatherings.',
    careerFinance:
      'Favorable for client meetings, collaborations, and harmonious agreements built on trust.',
    familyHealth:
      'Uplifting social energy; balance outings with adequate rest and warm evening tea.',
  },
  8: {
    ratingLabel: 'Chandrashtama · Quiet Prayer',
    transitLabel: '8th House (Chandrashtama — Patience)',
    overview:
      'Moon transits the 8th house (Chandrashtama). Move slowly, avoid arguments or hasty decisions, and anchor your mind in soothing bhajans and mantra japa.',
    careerFinance:
      'Postpone major financial signings or new launches if possible; double-check details and stay diplomatic.',
    familyHealth:
      'Drive calmly, avoid heavy or spicy late meals, and give yourself extra stillness and early sleep.',
  },
  9: {
    ratingLabel: 'Blessed · Dharma & Bhagya Bhava',
    transitLabel: '9th House (Grace & Fortune)',
    overview:
      'Dharmic grace flows gently today. Temple visits, listening to sacred stotras, and guidance from mentors open auspicious pathways.',
    careerFinance:
      'Long-term planning, higher learning, and ethical decisions attract quiet goodwill and timely support.',
    familyHealth:
      'Peaceful mind and grateful heart; spending time outdoors in morning sunlight uplifts prana.',
  },
  10: {
    ratingLabel: 'Very Auspicious · Karma Bhava',
    transitLabel: '10th House (Purpose & Achievement)',
    overview:
      'Focused determination brings tangible accomplishment and respect. Your sincerity shines in both worldly duty and spiritual practice.',
    careerFinance:
      'Prime window for key milestones, leadership conversations, and steady financial growth through merit.',
    familyHealth:
      'Good stamina; remember to stretch shoulders and knees between focused work blocks.',
  },
  11: {
    ratingLabel: 'Highly Auspicious · Labha Bhava',
    transitLabel: '11th House (Fulfillment & Gains)',
    overview:
      'One of the brightest Moon transits—wishes move closer to fulfillment, supportive friendships flourish, and gratitude overflows.',
    careerFinance:
      'Favorable for gains, closing worthwhile deals, receiving delayed payments, and sharing generosity.',
    familyHealth:
      'Joyful atmosphere at home and vibrant energy; celebrate with sattvic prasad and evening lamp lighting.',
  },
  12: {
    ratingLabel: 'Reflective · Moksha & Charity',
    transitLabel: '12th House (Rest & Seva)',
    overview:
      'A gentle day for charity, contemplation, and letting go of unnecessary worries. Spiritual reading and quiet evening meditation feel deeply restorative.',
    careerFinance:
      'Watch unplanned expenses and keep travel schedules unhurried; behind-the-scenes preparation pays off tomorrow.',
    familyHealth:
      'Prioritize deep sleep, soothing foot massage or warm bath, and calm breathwork before bed.',
  },
};

export function computeRasiForecast(
  rasi: RasiProfile,
  panchangam: DailyPanchangam,
  horizon: PhalaluHorizon,
  language: LanguageCode = 'en'
): RasiForecast {
  // Base Gochara house from Janma Rasi using the selected date's real sidereal Chandra Rasi
  const baseHouse = ((panchangam.chandraRasi.index - rasi.index + 12) % 12) + 1;
  // Weekly & Monthly horizons shift cleanly by Surya Rasi / week phase so each horizon gives distinct authentic guidance
  const effectiveHouse =
    horizon === 'daily'
      ? baseHouse
      : horizon === 'weekly'
        ? ((baseHouse + panchangam.vara.dayIndex + 2) % 12) + 1
        : ((panchangam.suryaRasi.index - rasi.index + 12) % 12) + 1;

  const tpl = GOCHARA_TEMPLATES[effectiveHouse];
  const chandraRasiLabel = getLocalizedRasiName(panchangam.chandraRasi, language);
  const suryaRasiLabel = getLocalizedRasiName(panchangam.suryaRasi, language);

  const horizonPrefix =
    horizon === 'daily'
      ? `On ${panchangam.vara.sanskritName} (${panchangam.tithiName}, ${panchangam.nakshatraName} Nakshatra): `
      : horizon === 'weekly'
        ? `This week under ${panchangam.masaName} Masa (${panchangam.paksha}): `
        : `During ${panchangam.masaName} Masa with Sun in ${suryaRasiLabel}: `;

  return {
    rasi,
    horizon,
    transitHouse: effectiveHouse,
    transitSummary: `${chandraRasiLabel} Moon · ${tpl.transitLabel}`,
    ratingLabel: tpl.ratingLabel,
    overview: `${horizonPrefix}${tpl.overview}`,
    careerFinance: tpl.careerFinance,
    familyHealth: tpl.familyHealth,
    remedy: `Light a ghee diya before ${rasi.deity}, chant “${rasi.mantra}” 11 times, and wear ${rasi.luckyColor.toLowerCase()} accents for serenity.`,
  };
}

export interface GocharaPlanetTransit {
  id: 'surya' | 'chandra' | 'mangala' | 'budha' | 'guru' | 'shukra' | 'shani' | 'rahu' | 'ketu';
  name: string;
  sanskrit: string;
  transitRasi: RasiProfile;
  degreeInSign: string;
  houseFromRasi: number; // 1..12
  status: 'Favorable' | 'Balanced' | 'Caution';
  note: string;
}

export interface RasiLifeAreaMetric {
  id: 'career' | 'family' | 'health' | 'spiritual';
  label: string;
  score: number; // 35..98
  verdict: string;
}

export interface LiveRasiGocharaReport {
  planets: GocharaPlanetTransit[];
  chandrashtama: boolean;
  sadeSatiStatus: string | null;
  guruBala: boolean;
  guruBalaNote: string;
  overallScore: number; // 40..96
  lifeAreas: RasiLifeAreaMetric[];
}

export interface AllRasiDailyGlanceItem {
  rasi: RasiProfile;
  moonHouse: number;
  status: 'Highly Auspicious' | 'Auspicious' | 'Balanced' | 'Chandrashtama' | 'Reflective';
  overallScore: number;
  highlight: string;
}

const FAVORABLE_GOCHARA_HOUSES: Record<GocharaPlanetTransit['id'], Set<number>> = {
  surya: new Set([3, 6, 10, 11]),
  chandra: new Set([1, 3, 6, 7, 10, 11]),
  mangala: new Set([3, 6, 11]),
  budha: new Set([2, 4, 6, 8, 10, 11]),
  guru: new Set([2, 5, 7, 9, 11]),
  shukra: new Set([1, 2, 3, 4, 5, 8, 9, 11, 12]),
  shani: new Set([3, 6, 11]),
  rahu: new Set([3, 6, 11]),
  ketu: new Set([3, 6, 11]),
};

function computeAllNavagrahaLongitudes(date: Date): Record<GocharaPlanetTransit['id'], number> {
  const jd = dateToSunriseJD(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const d = jd - 2451545.0;
  const T = d / 36525.0;
  const d2r = Math.PI / 180;
  const ayanamsa = 23.853055 + 1.396971 * T;

  const { sunSidereal, moonSidereal } = computeSiderealPositions(jd);
  const sunTropical = norm360(sunSidereal + ayanamsa);
  const earthHelio = norm360(sunTropical + 180);
  const earthX = Math.cos(earthHelio * d2r);
  const earthY = Math.sin(earthHelio * d2r);

  const geoSidereal = (M0: number, Mrate: number, L0: number, Lrate: number, c1: number, c2: number, a: number, e: number): number => {
    const M = norm360(M0 + Mrate * d);
    const helio = norm360(L0 + Lrate * d + c1 * Math.sin(M * d2r) + c2 * Math.sin(2 * M * d2r));
    const r = a * (1 - e * Math.cos(M * d2r));
    const x = r * Math.cos(helio * d2r) - earthX;
    const y = r * Math.sin(helio * d2r) - earthY;
    const trop = norm360((Math.atan2(y, x) * 180) / Math.PI);
    return norm360(trop - ayanamsa);
  };

  const mangala = geoSidereal(19.373, 0.52402068, 355.433, 0.52403295, 10.691, 0.623, 1.5237, 0.0934);
  const budha = geoSidereal(174.795, 4.09233445, 252.251, 4.09233879, 23.44, 2.98, 0.3871, 0.2056);
  const shukra = geoSidereal(50.416, 1.60213034, 181.979, 1.60213049, 0.775, 0.0, 0.7233, 0.0068);
  const guru = geoSidereal(20.02, 0.08308529, 34.351, 0.08309121, 5.555, 0.168, 5.2026, 0.0485);
  const shani = geoSidereal(317.02, 0.03344414, 50.077, 0.03345965, 6.406, 0.219, 9.5549, 0.0555);
  const rahu = norm360(125.04452 - 0.05295376 * d - ayanamsa);
  const ketu = norm360(rahu + 180);

  return {
    surya: sunSidereal,
    chandra: moonSidereal,
    mangala,
    budha,
    guru,
    shukra,
    shani,
    rahu,
    ketu,
  };
}

function fmtDeg(deg: number): string {
  const inSign = norm360(deg) % 30;
  const d = Math.floor(inSign);
  const m = Math.floor((inSign - d) * 60);
  return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'`;
}

/**
 * Computes real-time 9-planet Sidereal Gochara (transits relative to the selected Janma Rasi),
 * Sade Sati / Ashtama Shani / Guru Bala / Chandrashtama alerts, and life-area strength indices.
 */
export function computeLiveGocharaForRasi(
  rasi: RasiProfile,
  date: Date
): LiveRasiGocharaReport {
  const lons = computeAllNavagrahaLongitudes(date);
  const defs: Array<{ id: GocharaPlanetTransit['id']; name: string; sanskrit: string }> = [
    { id: 'surya', name: 'Surya (Sun)', sanskrit: 'सूर्य' },
    { id: 'chandra', name: 'Chandra (Moon)', sanskrit: 'चन्द्र' },
    { id: 'mangala', name: 'Mangala (Mars)', sanskrit: 'मङ्गल' },
    { id: 'budha', name: 'Budha (Mercury)', sanskrit: 'बुध' },
    { id: 'guru', name: 'Guru (Jupiter)', sanskrit: 'गुरु' },
    { id: 'shukra', name: 'Shukra (Venus)', sanskrit: 'शुक्र' },
    { id: 'shani', name: 'Shani (Saturn)', sanskrit: 'शनि' },
    { id: 'rahu', name: 'Rahu', sanskrit: 'राहु' },
    { id: 'ketu', name: 'Ketu', sanskrit: 'केतु' },
  ];

  const planets: GocharaPlanetTransit[] = defs.map((def) => {
    const lon = lons[def.id];
    const rIdx = Math.floor(lon / 30) % 12;
    const house = ((rIdx - rasi.index + 12) % 12) + 1;
    const isFav = FAVORABLE_GOCHARA_HOUSES[def.id].has(house);
    const isCaution =
      (def.id === 'chandra' && house === 8) ||
      (def.id === 'shani' && (house === 12 || house === 1 || house === 2 || house === 4 || house === 8)) ||
      (def.id === 'guru' && (house === 3 || house === 6 || house === 8 || house === 12)) ||
      (def.id === 'mangala' && (house === 1 || house === 8 || house === 12)) ||
      (def.id === 'rahu' && (house === 1 || house === 8));

    const status: GocharaPlanetTransit['status'] = isFav
      ? 'Favorable'
      : isCaution
        ? 'Caution'
        : 'Balanced';

    const note =
      def.id === 'chandra' && house === 8
        ? 'Chandrashtama transit — favor patience & quiet mantra japa'
        : def.id === 'guru' && isFav
          ? 'Strong Guru Bala — divine protection, wisdom & auspicious growth'
          : def.id === 'shani' && (house === 12 || house === 1 || house === 2)
            ? `Sade Sati Phase (${house === 12 ? 'Rising' : house === 1 ? 'Peak' : 'Setting'}) — rewards discipline & seva`
            : def.id === 'shani' && house === 8
              ? 'Ashtama Shani — move steadily, worship Lord Shiva & Hanuman'
              : def.id === 'shani' && house === 4
                ? 'Ardha Ashtama Shani — nurture domestic calm & patience'
                : isFav
                  ? `House ${house} Gochara supports progress and harmony`
                  : isCaution
                    ? `House ${house} Gochara calls for mindful restraint`
                    : `House ${house} Gochara brings steady neutral momentum`;

    return {
      id: def.id,
      name: def.name,
      sanskrit: def.sanskrit,
      transitRasi: RASI_PROFILES[rIdx],
      degreeInSign: fmtDeg(lon),
      houseFromRasi: house,
      status,
      note,
    };
  });

  const byId = Object.fromEntries(planets.map((p) => [p.id, p])) as Record<
    GocharaPlanetTransit['id'],
    GocharaPlanetTransit
  >;

  const chandrashtama = byId.chandra.houseFromRasi === 8;
  const shaniH = byId.shani.houseFromRasi;
  const sadeSatiStatus =
    shaniH === 12
      ? 'Sade Sati (1st Phase — 12th House)'
      : shaniH === 1
        ? 'Sade Sati (Peak Phase — Janma Shani)'
        : shaniH === 2
          ? 'Sade Sati (Final Phase — 2nd House)'
          : shaniH === 8
            ? 'Ashtama Shani (8th House)'
            : shaniH === 4
              ? 'Ardha Ashtama Shani (4th House)'
              : null;

  const guruBala = byId.guru.status === 'Favorable';
  const guruBalaNote = guruBala
    ? `Guru in House ${byId.guru.houseFromRasi} (${byId.guru.transitRasi.name}) grants full Guru Bala.`
    : `Guru transits House ${byId.guru.houseFromRasi} (${byId.guru.transitRasi.name}); Thursday Guru Dakshinamurthy prayers bring grace.`;

  const pt = (p: GocharaPlanetTransit, favPts: number, balPts: number, cautPts: number) =>
    p.status === 'Favorable' ? favPts : p.status === 'Balanced' ? balPts : cautPts;

  const careerScore = Math.min(
    96,
    Math.max(
      42,
      Math.round(
        48 +
          pt(byId.surya, 14, 7, 2) +
          pt(byId.budha, 12, 6, 1) +
          pt(byId.guru, 12, 6, 0) +
          pt(byId.shani, 10, 5, -4)
      )
    )
  );
  const familyScore = Math.min(
    96,
    Math.max(
      40,
      Math.round(
        48 +
          pt(byId.chandra, 16, 7, -6) +
          pt(byId.shukra, 16, 8, 2) +
          pt(byId.guru, 12, 6, 1)
      )
    )
  );
  const healthScore = Math.min(
    96,
    Math.max(
      40,
      Math.round(
        50 +
          pt(byId.surya, 14, 7, 1) +
          pt(byId.mangala, 12, 6, -4) +
          pt(byId.chandra, 14, 6, -6)
      )
    )
  );
  const spiritualScore = Math.min(
    98,
    Math.max(
      55,
      Math.round(
        62 +
          pt(byId.guru, 16, 9, 4) +
          pt(byId.ketu, 10, 6, 4) +
          (byId.chandra.houseFromRasi === 9 || byId.chandra.houseFromRasi === 5 || byId.chandra.houseFromRasi === 12 ? 8 : 3)
      )
    )
  );

  const overallScore = Math.round((careerScore + familyScore + healthScore + spiritualScore) / 4);

  const labelFor = (n: number) =>
    n >= 80 ? 'Strong' : n >= 65 ? 'Favorable' : n >= 54 ? 'Balanced' : 'Mindful';

  const lifeAreas: RasiLifeAreaMetric[] = [
    { id: 'career', label: 'Career & Finance', score: careerScore, verdict: labelFor(careerScore) },
    { id: 'family', label: 'Family & Harmony', score: familyScore, verdict: labelFor(familyScore) },
    { id: 'health', label: 'Health & Vitality', score: healthScore, verdict: labelFor(healthScore) },
    { id: 'spiritual', label: 'Sadhana & Peace', score: spiritualScore, verdict: labelFor(spiritualScore) },
  ];

  return {
    planets,
    chandrashtama,
    sadeSatiStatus,
    guruBala,
    guruBalaNote,
    overallScore,
    lifeAreas,
  };
}

/** Daily All-12-Rasis comparison matrix for instant household/family overview */
export function computeAllRasiDailyGlance(
  panchangam: DailyPanchangam,
  date: Date
): AllRasiDailyGlanceItem[] {
  return RASI_PROFILES.map((rasi) => {
    const moonHouse = ((panchangam.chandraRasi.index - rasi.index + 12) % 12) + 1;
    const gochara = computeLiveGocharaForRasi(rasi, date);
    let status: AllRasiDailyGlanceItem['status'] = 'Balanced';
    if (moonHouse === 8) status = 'Chandrashtama';
    else if (moonHouse === 11 || moonHouse === 3 || moonHouse === 6 || moonHouse === 10)
      status = 'Highly Auspicious';
    else if (moonHouse === 1 || moonHouse === 7 || moonHouse === 9) status = 'Auspicious';
    else if (moonHouse === 4 || moonHouse === 12) status = 'Reflective';

    const highlight =
      moonHouse === 8
        ? 'Chandrashtama — stay calm'
        : gochara.guruBala
          ? `Moon H${moonHouse} · Guru Bala`
          : `Moon H${moonHouse} · ${GOCHARA_TEMPLATES[moonHouse].transitLabel.split('(')[1]?.replace(')', '') || 'Steady'}`;

    return {
      rasi,
      moonHouse,
      status,
      overallScore: gochara.overallScore,
      highlight,
    };
  });
}

/** Finds matching Janma Rasi from a person's starting name syllable (Namaksharalu) */
export function findRasiByNameSyllable(name: string): RasiProfile | null {
  const clean = name.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return null;
  let bestMatch: { rasi: RasiProfile; len: number } | null = null;
  for (const rasi of RASI_PROFILES) {
    const tokens = rasi.namaksharalu
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    for (const tok of tokens) {
      if (clean.startsWith(tok) && (!bestMatch || tok.length > bestMatch.len)) {
        bestMatch = { rasi, len: tok.length };
      }
    }
  }
  return bestMatch?.rasi ?? null;
}

