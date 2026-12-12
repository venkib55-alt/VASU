import type { LanguageCode } from './translations';

export interface WellnessAndReaderCopy {
  // Navigation & Utility
  navRasiPhalalu: string;
  navVedicMedicine: string;
  navYogaMudras: string;
  updateLogo: string;
  uploadUpdateLyrics: string;
  rateWebsite: string;

  // Enhanced Text Reading
  readPageAloud: string;
  readAloud: string;
  stopReading: string;
  pauseReading: string;
  resumeReading: string;
  readingNow: string;
  preparingVoice: string;
  aiVoiceHd: string;
  deviceVoice: string;
  readingFocus: string;
  autoDuckMusic: string;
  listenFull: string;
  listenLyrics: string;
  listenMeaning: string;
  voiceKore: string;
  voiceCharon: string;
  voiceZephyr: string;

  // Sacred Hindu Visualizers
  vizPadmaMandala: string;
  vizSriYantra: string;
  vizNatarajaAgni: string;
  vizSudarshanaChakra: string;
  vizDiyaAarti: string;
  vizSuryaSpectrum: string;
  vizPranaWave: string;
  vizTapRipple: string;
  vizSelectInstrument: string;
  vizTapAwaken: string;
  vizVivid: string;
  vizGentle: string;
  vizLow: string;
  vizMid: string;
  vizHigh: string;

  // Vedic Medicine Tab
  medKicker: string;
  medTitle: string;
  medSubtitle: string;
  medSearchPlaceholder: string;
  medAllSystems: string;
  medAllDoshas: string;
  medConditionsShown: string;
  medDoshaFocus: string;
  medKeyHerbs: string;
  medHomeRemediesTitle: string;
  medTimingAnupana: string;
  medClassicalFormulations: string;
  medPathyaDiet: string;
  medApathyaAvoid: string;
  medPranayamaPairing: string;
  medTranslatingNote: string;
  medResetButton: string;
  medNoMatches: string;
  medDisclaimerTitle: string;
  medDisclaimerBody: string;
  medSystems: Record<string, string>;

  // Yoga & Mudras Tab
  yogaKicker: string;
  yogaTitle: string;
  yogaSubtitle: string;
  yogaMudrasTab: string;
  yogaAsanasTab: string;
  yogaPracticeTimer: string;
  yogaStart: string;
  yogaPause: string;
  yogaReset: string;
  yogaShowingPractices: string;
  yogaSearchMudras: string;
  yogaSearchAsanas: string;
  yogaAllGoals: string;
  yogaFingerPosition: string;
  yogaPostureSteps: string;
  yogaUsagesBenefits: string;
  yogaDuration: string;
  yogaBestTime: string;
  yogaBreathMantra: string;
  yogaBreathCue: string;
  yogaPrecautions: string;
  yogaSafety: string;
  yogaStart10Min: string;
  yogaStart5Min: string;
  yogaSafetyNoteTitle: string;
  yogaSafetyNoteBody: string;
  yogaGoals: Record<string, string>;

  // Rasi Phalalu, Panchangam, Calendar & Festivals Tab
  rasiKicker: string;
  rasiTitle: string;
  rasiSubtitle: string;
  rasiSubTabPhalalu: string;
  rasiSubTabPanchangam: string;
  rasiSubTabCalendar: string;
  rasiTodayBtn: string;
  rasiTithiLabel: string;
  rasiNakshatraLabel: string;
  rasiVaraLabel: string;
  rasiYogaLabel: string;
  rasiKaranaLabel: string;
  rasiPakshaLabel: string;
  rasiMasaLabel: string;
  rasiMoonSignLabel: string;
  rasiSunSignLabel: string;
  rasiSunriseLabel: string;
  rasiSunsetLabel: string;
  rasiAuspiciousTitle: string;
  rasiInauspiciousTitle: string;
  rasiBrahmaMuhurta: string;
  rasiAbhijitMuhurta: string;
  rasiAmritKalam: string;
  rasiRahuKalam: string;
  rasiYamagandam: string;
  rasiGulikaKalam: string;
  rasiDaily: string;
  rasiWeekly: string;
  rasiMonthly: string;
  rasiSelectSignPrompt: string;
  rasiNamaksharalu: string;
  rasiRulingPlanet: string;
  rasiLuckyColor: string;
  rasiLuckyNumber: string;
  rasiOverviewLabel: string;
  rasiCareerLabel: string;
  rasiHealthLabel: string;
  rasiRemedyLabel: string;
  rasiFestivalsHeading: string;
  rasiUpcomingFestivals: string;
  rasiNoFestivalsMonth: string;
  rasiJumpToDate: string;
  rasiTransitNote: string;
  rasiGuidanceHeading: string;
  rasiGuidanceLoading: string;
  rasiGuidancePracticeLabel: string;
  rasiGuidanceRefresh: string;
  rasiGuidanceRetry: string;
}

const EN_COPY: WellnessAndReaderCopy = {
  navRasiPhalalu: 'Rasi Phalalu',
  navVedicMedicine: 'Vedic Medicine',
  navYogaMudras: 'Yoga & Mudras',
  updateLogo: 'Update Logo',
  uploadUpdateLyrics: 'Upload / Update Lyrics',
  rateWebsite: 'Rate This Website',

  readPageAloud: 'Read Page',
  readAloud: 'Listen',
  stopReading: 'Stop',
  pauseReading: 'Pause',
  resumeReading: 'Resume',
  readingNow: 'Reading Aloud',
  preparingVoice: 'Preparing voice…',
  aiVoiceHd: 'HD Voice',
  deviceVoice: 'Device Voice',
  readingFocus: 'Focus Read',
  autoDuckMusic: 'Soften Music',
  listenFull: 'Listen Full',
  listenLyrics: 'Listen Lyrics',
  listenMeaning: 'Listen Meaning',
  voiceKore: 'Serene',
  voiceCharon: 'Deep Monk',
  voiceZephyr: 'Warm',

  vizPadmaMandala: 'Padma Mandala',
  vizSriYantra: 'Sri Yantra',
  vizNatarajaAgni: 'Nataraja Agni',
  vizSudarshanaChakra: 'Sudarshana Chakra',
  vizDiyaAarti: 'Diya Aarti',
  vizSuryaSpectrum: 'Surya Nada',
  vizPranaWave: 'Prana Wave',
  vizTapRipple: 'Tap canvas for sacred resonance ripple',
  vizSelectInstrument: 'Select an instrument below to awaken sacred visuals',
  vizTapAwaken: 'Tap canvas or Play to awaken live Hindu sacred resonance',
  vizVivid: 'Vivid',
  vizGentle: 'Gentle',
  vizLow: 'Low',
  vizMid: 'Mid',
  vizHigh: 'High',

  medKicker: 'Ayurveda · Atharvaveda · Siddha Tradition',
  medTitle: 'Traditional Indian & Vedic Medicine Remedies',
  medSubtitle:
    'Timeless Ayurvedic home preparations, classical Rasayana herbs, Pathya diet principles, and breathwork guidance organized across all seven body systems.',
  medSearchPlaceholder:
    'Search any disease, symptom, herb, or formulation (e.g. cold, acidity, diabetes, arthritis, Ashwagandha)...',
  medAllSystems: 'All Systems',
  medAllDoshas: 'All Doshas',
  medConditionsShown: 'conditions shown',
  medDoshaFocus: 'Dosha Focus',
  medKeyHerbs: 'Key Herbs',
  medHomeRemediesTitle: 'Traditional Vedic & Home Remedy Preparations',
  medTimingAnupana: 'Timing & Anupana (Carrier)',
  medClassicalFormulations: 'Classical Ayurvedic Formulations',
  medPathyaDiet: 'Pathya (Recommended Diet)',
  medApathyaAvoid: 'Apathya (Avoid)',
  medPranayamaPairing: 'Pranayama, Yoga & Mudra Pairing',
  medTranslatingNote: 'Translating remedies into selected language…',
  medResetButton: 'Show All Vedic Remedies',
  medNoMatches: 'No remedies matched your search',
  medDisclaimerTitle: 'Traditional Wellness & Educational Guidance',
  medDisclaimerBody:
    'These classical Ayurvedic and Vedic remedies are shared for traditional wellness education and daily preventive living (Swasthavritta). They do not replace professional medical diagnosis or emergency care. Always consult a qualified Ayurvedic Vaidya or licensed physician before starting herbs.',
  medSystems: {
    respiratory: 'Respiratory & Immunity',
    digestive: 'Digestive & Liver',
    cardio_metabolic: 'Heart, Blood & Metabolic',
    joints_pain: 'Joints, Bones & Pain',
    mind_nerves: 'Mind, Sleep & Vision',
    skin_hair: 'Skin & Hair Care',
    urinary_hormonal: 'Kidney, Hormonal & Oral',
  },

  yogaKicker: 'Patanjali Ashtanga · Hatha Yoga · Hasta Mudra Vigyan',
  yogaTitle: 'Natural Yoga & Sacred Yoga Mudras',
  yogaSubtitle:
    'Learn exact finger positions, Pancha Mahabhuta five-element balances, natural body alignments, and daily therapeutic usages for classical Hasta Mudras and natural Yoga Asanas & Pranayama.',
  yogaMudrasTab: 'Yoga Mudras',
  yogaAsanasTab: 'Natural Yoga & Pranayama',
  yogaPracticeTimer: 'Practice Timer',
  yogaStart: 'Start',
  yogaPause: 'Pause',
  yogaReset: 'Reset',
  yogaShowingPractices: 'practices',
  yogaSearchMudras:
    'Search Mudras by name, finger element, or usage (e.g. Gyan, heart, sleep, digestion)...',
  yogaSearchAsanas:
    'Search Yoga Asanas or Pranayama by name or benefit (e.g. Surya Namaskar, back pain, sleep)...',
  yogaAllGoals: 'All Wellness Goals',
  yogaFingerPosition: 'Finger Position & Posture',
  yogaPostureSteps: 'Natural Posture & Step-by-Step Alignment',
  yogaUsagesBenefits: 'Usages & Benefits',
  yogaDuration: 'Duration',
  yogaBestTime: 'Best Time',
  yogaBreathMantra: 'Breath & Mantra',
  yogaBreathCue: 'Breath Cue',
  yogaPrecautions: 'Precautions',
  yogaSafety: 'Safety',
  yogaStart10Min: 'Start 10-Min Practice',
  yogaStart5Min: 'Start 5-Min Timer',
  yogaSafetyNoteTitle: 'Mindful Yoga Practice Note:',
  yogaSafetyNoteBody:
    'Practice on an empty or light stomach (except Vajrasana after meals), breathe smoothly without strain, and honor your natural range of motion. Consult a certified yoga therapist or physician if you have acute injuries or medical conditions.',
  yogaGoals: {
    'Stress & Focus': 'Stress & Focus',
    'Heart & BP': 'Heart & BP',
    Digestion: 'Digestion',
    'Immunity & Breath': 'Immunity & Breath',
    'Spine & Joints': 'Spine & Joints',
    'Sleep & Calm': 'Sleep & Calm',
  },

  rasiKicker: 'Jyotisha Shastra · Daily Panchangam · Hindu Almanac',
  rasiTitle: 'Rasi Phalalu, Panchangam & Hindu Calendar',
  rasiSubtitle:
    'Daily sidereal Panchangam with Tithi, Nakshatra, Vara, Yoga, Karana, auspicious Muhurtas, Hindu festival calendar, and 12-Rasi Vedic forecasts.',
  rasiSubTabPhalalu: 'Rasi Phalalu (12 Signs)',
  rasiSubTabPanchangam: 'Daily Panchangam',
  rasiSubTabCalendar: 'Calendar & Festivals',
  rasiTodayBtn: 'Today',
  rasiTithiLabel: 'Tithi',
  rasiNakshatraLabel: 'Nakshatra',
  rasiVaraLabel: 'Vara (Day)',
  rasiYogaLabel: 'Yoga',
  rasiKaranaLabel: 'Karana',
  rasiPakshaLabel: 'Paksha',
  rasiMasaLabel: 'Masa',
  rasiMoonSignLabel: 'Chandra Rasi',
  rasiSunSignLabel: 'Surya Rasi',
  rasiSunriseLabel: 'Sunrise',
  rasiSunsetLabel: 'Sunset',
  rasiAuspiciousTitle: 'Auspicious Muhurtas',
  rasiInauspiciousTitle: 'Inauspicious Timings',
  rasiBrahmaMuhurta: 'Brahma Muhurta',
  rasiAbhijitMuhurta: 'Abhijit Muhurta',
  rasiAmritKalam: 'Amrit Kalam',
  rasiRahuKalam: 'Rahu Kalam',
  rasiYamagandam: 'Yamagandam',
  rasiGulikaKalam: 'Gulika Kalam',
  rasiDaily: 'Daily',
  rasiWeekly: 'Weekly',
  rasiMonthly: 'Monthly',
  rasiSelectSignPrompt: 'Select Your Janma Rasi (Moon Sign)',
  rasiNamaksharalu: 'Starting Syllables',
  rasiRulingPlanet: 'Ruling Graha',
  rasiLuckyColor: 'Lucky Color',
  rasiLuckyNumber: 'Lucky Number',
  rasiOverviewLabel: 'Spiritual & Daily Outlook',
  rasiCareerLabel: 'Work, Karma & Finance',
  rasiHealthLabel: 'Family & Well-Being',
  rasiRemedyLabel: 'Vedic Parihara & Mantra',
  rasiFestivalsHeading: 'Hindu Festivals & Sacred Vratas',
  rasiUpcomingFestivals: 'Festivals & Observances This Month',
  rasiNoFestivalsMonth: 'Major lunar Ekadashi, Pradosham, Purnima & Amavasya observances are marked directly on the calendar.',
  rasiJumpToDate: 'View Panchangam',
  rasiTransitNote: 'Chandra Gochara (Moon Transit)',
  rasiGuidanceHeading: 'Daily Spiritual Guidance',
  rasiGuidanceLoading: 'Fetching spiritual guidance for today’s Nakshatra & Tithi…',
  rasiGuidancePracticeLabel: 'Today’s Sacred Practice',
  rasiGuidanceRefresh: 'Refresh',
  rasiGuidanceRetry: 'Try Again',
};

type PartialCopy = Partial<Omit<WellnessAndReaderCopy, 'medSystems' | 'yogaGoals'>> & {
  medSystems?: Record<string, string>;
  yogaGoals?: Record<string, string>;
};

const OVERRIDES: Partial<Record<LanguageCode, PartialCopy>> = {
  hi: {
    navRasiPhalalu: 'राशि फल',
    navVedicMedicine: 'वैदिक चिकित्सा',
    navYogaMudras: 'योग और मुद्राएँ',
    rasiKicker: 'ज्योतिष शास्त्र · दैनिक पंचांग · हिंदू कैलेंडर',
    rasiTitle: 'राशि फल, पंचांग एवं हिंदू पर्व कैलेंडर',
    rasiSubtitle: 'तिथि, नक्षत्र, वार, योग, करण, शुभ मुहूर्त, प्रमुख हिंदू त्योहार और बारह राशियों का दैनिक, साप्ताहिक एवं मासिक फल।',
    rasiSubTabPhalalu: 'राशि फल (12 राशियाँ)',
    rasiSubTabPanchangam: 'दैनिक पंचांग',
    rasiSubTabCalendar: 'कैलेंडर और पर्व',
    rasiTodayBtn: 'आज',
    rasiTithiLabel: 'तिथि',
    rasiNakshatraLabel: 'नक्षत्र',
    rasiVaraLabel: 'वार',
    rasiYogaLabel: 'योग',
    rasiKaranaLabel: 'करण',
    rasiDaily: 'दैनिक',
    rasiWeekly: 'साप्ताहिक',
    rasiMonthly: 'मासिक',
    rasiAuspiciousTitle: 'शुभ मुहूर्त',
    rasiInauspiciousTitle: 'अशुभ काल',
    rasiFestivalsHeading: 'हिंदू त्योहार एवं पवित्र व्रत',
    rasiSelectSignPrompt: 'अपनी जन्म राशि चुनें',
    updateLogo: 'लोगो बदलें',
    uploadUpdateLyrics: 'गीत अपलोड / अपडेट करें',
    rateWebsite: 'वेबसाइट को रेट करें',
    readPageAloud: 'पृष्ठ सुनें',
    readAloud: 'सुनें',
    stopReading: 'रोकें',
    pauseReading: 'विराम',
    resumeReading: 'जारी रखें',
    readingNow: 'पठन चल रहा है',
    preparingVoice: 'आवाज़ तैयार हो रही है…',
    aiVoiceHd: 'एचडी आवाज़',
    deviceVoice: 'डिवाइस आवाज़',
    readingFocus: 'स्पष्ट पठन',
    autoDuckMusic: 'संगीत धीमा करें',
    listenFull: 'पूरा सुनें',
    listenLyrics: 'गीत सुनें',
    listenMeaning: 'अर्थ सुनें',
    voiceKore: 'सौम्य',
    voiceCharon: 'गंभीर ऋषि',
    voiceZephyr: 'मधुर',
    vizPadmaMandala: 'पद्म मंडल',
    vizSriYantra: 'श्री यंत्र',
    vizNatarajaAgni: 'नटराज अग्नि',
    vizSudarshanaChakra: 'सुदर्शन चक्र',
    vizDiyaAarti: 'दीया आरती',
    vizSuryaSpectrum: 'सूर्य नाद',
    vizPranaWave: 'प्राण तरंग',
    vizTapRipple: 'पवित्र नाद तरंग के लिए स्पर्श करें',
    vizVivid: 'तेज़',
    vizGentle: 'सौम्य',
    medKicker: 'आयुर्वेद · अथर्ववेद · सिद्ध परंपरा',
    medTitle: 'पारंपरिक भारतीय एवं वैदिक चिकित्सा उपाय',
    medSubtitle:
      'सभी सात शरीर तंत्रों के लिए प्राचीन आयुर्वेदिक घरेलू उपाय, रसायन औषधियाँ, पथ्य आहार और प्राणायाम मार्गदर्शन।',
    medSearchPlaceholder: 'रोग, लक्षण या औषधि खोजें (जैसे जुकाम, एसिडिटी, मधुमेह, अश्वगंधा)...',
    medAllSystems: 'सभी तंत्र',
    medAllDoshas: 'सभी दोष',
    medConditionsShown: 'रोग प्रदर्शित',
    medDoshaFocus: 'दोष संतुलन',
    medKeyHerbs: 'प्रमुख औषधियाँ',
    medHomeRemediesTitle: 'पारंपरिक वैदिक एवं घरेलू उपाय विधि',
    medTimingAnupana: 'समय एवं अनुपान',
    medClassicalFormulations: 'शास्त्रीय आयुर्वेदिक योग',
    medPathyaDiet: 'पथ्य (अनुकूल आहार)',
    medApathyaAvoid: 'अपथ्य (परहेज़)',
    medPranayamaPairing: 'प्राणायाम, योग एवं मुद्रा सहयोग',
    medTranslatingNote: 'हिन्दी में अनुवाद हो रहा है…',
    medResetButton: 'सभी वैदिक उपाय देखें',
    medDisclaimerTitle: 'पारंपरिक स्वास्थ्य एवं शैक्षिक मार्गदर्शन',
    medDisclaimerBody:
      'ये आयुर्वेदिक एवं वैदिक उपाय पारंपरिक स्वास्थ्य शिक्षा के लिए हैं। किसी भी गंभीर रोग में योग्य वैद्य या चिकित्सक से परामर्श अवश्य लें।',
    medSystems: {
      respiratory: 'श्वसन एवं प्रतिरक्षा',
      digestive: 'पाचन एवं यकृत',
      cardio_metabolic: 'हृदय, रक्त एवं चयापचय',
      joints_pain: 'जोड़, हड्डी एवं दर्द',
      mind_nerves: 'मन, निद्रा एवं नेत्र',
      skin_hair: 'त्वचा एवं केश',
      urinary_hormonal: 'गुर्दा, हार्मोन एवं मुख',
    },
    yogaKicker: 'पतंजलि अष्टांग · हठयोग · हस्त मुद्रा विज्ञान',
    yogaTitle: 'प्राकृतिक योग एवं पवित्र योग मुद्राएँ',
    yogaSubtitle:
      'पंच महाभूत तत्व संतुलन, उंगलियों की सटीक स्थिति, प्राकृतिक योगासन और दैनिक स्वास्थ्य लाभ सीखें।',
    yogaMudrasTab: 'योग मुद्राएँ',
    yogaAsanasTab: 'प्राकृतिक योग एवं प्राणायाम',
    yogaPracticeTimer: 'अभ्यास टाइमर',
    yogaStart: 'प्रारंभ',
    yogaPause: 'विराम',
    yogaReset: 'रीसेट',
    yogaShowingPractices: 'अभ्यास',
    yogaAllGoals: 'सभी स्वास्थ्य लक्ष्य',
    yogaFingerPosition: 'उंगलियों की स्थिति एवं विधि',
    yogaPostureSteps: 'प्राकृतिक आसन एवं चरणबद्ध विधि',
    yogaUsagesBenefits: 'उपयोग एवं लाभ',
    yogaDuration: 'अवधि',
    yogaBestTime: 'उत्तम समय',
    yogaBreathMantra: 'श्वास एवं मंत्र',
    yogaBreathCue: 'श्वास विधि',
    yogaPrecautions: 'सावधानियाँ',
    yogaSafety: 'सुरक्षा',
    yogaStart10Min: '10 मिनट अभ्यास शुरू करें',
    yogaStart5Min: '5 मिनट टाइमर शुरू करें',
    yogaSafetyNoteTitle: 'योग अभ्यास सावधानी:',
    yogaGoals: {
      'Stress & Focus': 'तनाव एवं एकाग्रता',
      'Heart & BP': 'हृदय एवं रक्तचाप',
      Digestion: 'पाचन',
      'Immunity & Breath': 'प्रतिरक्षा एवं श्वास',
      'Spine & Joints': 'रीढ़ एवं जोड़',
      'Sleep & Calm': 'निद्रा एवं शांति',
    },
  },
  te: {
    navRasiPhalalu: 'రాశి ఫలాలు',
    navVedicMedicine: 'వేద వైద్యం',
    navYogaMudras: 'యోగా & ముద్రలు',
    rasiKicker: 'జ్యోతిష శాస్త్రం · దైనందిన పంచాంగం · హిందూ క్యాలెండర్',
    rasiTitle: 'రాశి ఫలాలు, పంచాంగం & హిందూ పండుగల క్యాలెండర్',
    rasiSubtitle: 'తిథి, నక్షత్రం, వారం, యోగం, కరణం, శుభ ముహూర్తాలు, హిందూ పండుగలు మరియు ద్వాదశ రాశుల దిన, వార, మాస ఫలితాలు.',
    rasiSubTabPhalalu: 'రాశి ఫలాలు (12 రాశులు)',
    rasiSubTabPanchangam: 'నేటి పంచాంగం',
    rasiSubTabCalendar: 'క్యాలెండర్ & పండుగలు',
    rasiTodayBtn: 'నేడు',
    rasiTithiLabel: 'తిథి',
    rasiNakshatraLabel: 'నక్షత్రం',
    rasiVaraLabel: 'వారం',
    rasiYogaLabel: 'యోగం',
    rasiKaranaLabel: 'కరణం',
    rasiPakshaLabel: 'పక్షం',
    rasiMasaLabel: 'మాసం',
    rasiMoonSignLabel: 'చంద్ర రాశి',
    rasiSunSignLabel: 'సూర్య రాశి',
    rasiSunriseLabel: 'సూర్యోదయం',
    rasiSunsetLabel: 'సూర్యాస్తమయం',
    rasiAuspiciousTitle: 'శుభ ముహూర్తాలు',
    rasiInauspiciousTitle: 'వర్జ్య / అశుభ సమయాలు',
    rasiBrahmaMuhurta: 'బ్రహ్మ ముహూర్తం',
    rasiAbhijitMuhurta: 'అభిజిత్ ముహూర్తం',
    rasiAmritKalam: 'అమృత కాలం',
    rasiRahuKalam: 'రాహు కాలం',
    rasiYamagandam: 'యమగండం',
    rasiGulikaKalam: 'గుళిక కాలం',
    rasiDaily: 'దిన ఫలం',
    rasiWeekly: 'వార ఫలం',
    rasiMonthly: 'మాస ఫలం',
    rasiSelectSignPrompt: 'మీ జన్మ రాశిని ఎంచుకోండి',
    rasiNamaksharalu: 'నామాక్షరాలు',
    rasiRulingPlanet: 'రాశ్యాధిపతి',
    rasiLuckyColor: 'శుభ రంగు',
    rasiLuckyNumber: 'శుభ సంఖ్య',
    rasiOverviewLabel: 'ఆధ్యాత్మిక & దిన ఫలితం',
    rasiCareerLabel: 'ఉద్యోగం, కర్మ & ఆర్థికం',
    rasiHealthLabel: 'కుటుంబం & ఆరోగ్యం',
    rasiRemedyLabel: 'పరిహారం & మంత్రం',
    rasiFestivalsHeading: 'హిందూ పండుగలు & పవిత్ర వ్రతాలు',
    rasiUpcomingFestivals: 'ఈ నెల పండుగలు & విశేష దినాలు',
    rasiJumpToDate: 'పంచాంగం చూడండి',
    rasiTransitNote: 'చంద్ర గోచారం',
    updateLogo: 'లోగో మార్చండి',
    uploadUpdateLyrics: 'పాటలు అప్‌లోడ్ / అప్‌డేట్ చేయండి',
    rateWebsite: 'వెబ్‌సైట్‌ను రేట్ చేయండి',
    readPageAloud: 'పేజీ వినండి',
    readAloud: 'వినండి',
    stopReading: 'ఆపండి',
    pauseReading: 'విరామం',
    resumeReading: 'కొనసాగించు',
    readingNow: 'చదువుతోంది',
    preparingVoice: 'స్వరం సిద్ధమవుతోంది…',
    aiVoiceHd: 'HD స్వరం',
    deviceVoice: 'డివైస్ స్వరం',
    readingFocus: 'స్పష్ట పఠనం',
    autoDuckMusic: 'సంగీతం తగ్గించు',
    listenFull: 'పూర్తిగా వినండి',
    listenLyrics: 'సాహిత్యం వినండి',
    listenMeaning: 'భావం వినండి',
    voiceKore: 'శాంతం',
    voiceCharon: 'గంభీరం',
    voiceZephyr: 'మృదువు',
    vizPadmaMandala: 'పద్మ మండలం',
    vizSriYantra: 'శ్రీ యంత్రం',
    vizNatarajaAgni: 'నటరాజ అగ్ని',
    vizSudarshanaChakra: 'సుదర్శన చక్రం',
    vizDiyaAarti: 'దీప ఆరతి',
    vizSuryaSpectrum: 'సూర్య నాదం',
    vizPranaWave: 'ప్రాణ తరంగం',
    vizTapRipple: 'పవిత్ర నాద తరంగం కోసం తాకండి',
    vizVivid: 'స్పష్టం',
    vizGentle: 'మృదువు',
    medKicker: 'ఆయుర్వేదం · అథర్వవేదం · సిద్ధ సంప్రదాయం',
    medTitle: 'సంప్రదాయ భారతీయ & వేద వైద్య నివారణలు',
    medSubtitle:
      'ఏడు శరీర వ్యవస్థలలోని వ్యాధులకు ప్రాచీన ఆయుర్వేద గృహవైద్యం, రసాయన మూలికలు, పథ్య ఆహారం మరియు ప్రాణాయామ మార్గదర్శకం.',
    medSearchPlaceholder: 'వ్యాధి, లక్షణం లేదా మూలికను వెతకండి (జలుబు, అసిడిటీ, మధుమేహం, అశ్వగంధ)...',
    medAllSystems: 'అన్ని వ్యవస్థలు',
    medAllDoshas: 'అన్ని దోషాలు',
    medConditionsShown: 'వ్యాధులు చూపబడ్డాయి',
    medDoshaFocus: 'దోష సమతుల్యత',
    medKeyHerbs: 'ప్రధాన మూలికలు',
    medHomeRemediesTitle: 'సంప్రదాయ వేద & గృహ వైద్య విధానం',
    medTimingAnupana: 'సమయం & అనుపానం',
    medClassicalFormulations: 'శాస్త్రీయ ఆయుర్వేద ఔషధాలు',
    medPathyaDiet: 'పథ్యం (తగిన ఆహారం)',
    medApathyaAvoid: 'అపథ్యం (నివారించాల్సినవి)',
    medPranayamaPairing: 'ప్రాణాయామం, యోగా & ముద్ర',
    medTranslatingNote: 'తెలుగులోకి అనువదిస్తోంది…',
    medResetButton: 'అన్ని వేద నివారణలు చూపించు',
    medDisclaimerTitle: 'సంప్రదాయ ఆరోగ్య & విద్యా మార్గదర్శకం',
    medDisclaimerBody:
      'ఈ ఆయుర్వేద మరియు వేద నివారణలు సంప్రదాయ ఆరోగ్య అవగాహన కోసం మాత్రమే. తీవ్రమైన అనారోగ్యాలకు అర్హులైన ఆయుర్వేద వైద్యుని లేదా డాక్టర్‌ను సంప్రదించండి.',
    medSystems: {
      respiratory: 'శ్వాసకోశ & రోగనిరోధక శక్తి',
      digestive: 'జీర్ణక్రియ & కాలేయం',
      cardio_metabolic: 'గుండె, రక్తం & జీవక్రియ',
      joints_pain: 'కీళ్లు, ఎముకలు & నొప్పులు',
      mind_nerves: 'మనస్సు, నిద్ర & కంటి చూపు',
      skin_hair: 'చర్మం & జుట్టు సంరక్షణ',
      urinary_hormonal: 'కిడ్నీ, హార్మోన్లు & నోటి ఆరోగ్యం',
    },
    yogaKicker: 'పతంజలి అష్టాంగ · హఠయోగ · హస్త ముద్ర విజ్ఞానం',
    yogaTitle: 'సహజ యోగా & పవిత్ర యోగా ముద్రలు',
    yogaSubtitle:
      'పంచ మహాభూత తత్వ సమతుల్యత, ఖచ్చితమైన వేళ్ల స్థితులు, సహజ యోగాసనాలు మరియు దైనందిన ఆరోగ్య ప్రయోజనాలను నేర్చుకోండి.',
    yogaMudrasTab: 'యోగా ముద్రలు',
    yogaAsanasTab: 'సహజ యోగా & ప్రాణాయామం',
    yogaPracticeTimer: 'అభ్యాస టైమర్',
    yogaStart: 'ప్రారంభించు',
    yogaPause: 'విరామం',
    yogaReset: 'రీసెట్',
    yogaShowingPractices: 'అభ్యాసాలు',
    yogaAllGoals: 'అన్ని ఆరోగ్య లక్ష్యాలు',
    yogaFingerPosition: 'వేళ్ల స్థితి & ముద్ర విధానం',
    yogaPostureSteps: 'సహజ ఆసన స్థితి & దశలు',
    yogaUsagesBenefits: 'ఉపయోగాలు & లాభాలు',
    yogaDuration: 'సమయం',
    yogaBestTime: 'ఉత్తమ సమయం',
    yogaBreathMantra: 'శ్వాస & మంత్రం',
    yogaBreathCue: 'శ్వాస విధానం',
    yogaPrecautions: 'జాగ్రత్తలు',
    yogaSafety: 'భద్రత',
    yogaStart10Min: '10 నిమిషాల అభ్యాసం',
    yogaStart5Min: '5 నిమిషాల టైమర్',
    yogaSafetyNoteTitle: 'యోగా అభ్యాస సూచన:',
    yogaGoals: {
      'Stress & Focus': 'ఒత్తిడి & ఏకాగ్రత',
      'Heart & BP': 'గుండె & బిపి',
      Digestion: 'జీర్ణక్రియ',
      'Immunity & Breath': 'రోగనిరోధక & శ్వాస',
      'Spine & Joints': 'వెన్నెముక & కీళ్లు',
      'Sleep & Calm': 'నిద్ర & ప్రశాంతత',
    },
  },
  ta: {
    navRasiPhalalu: 'ராசி பலன்',
    navVedicMedicine: 'வேத மருத்துவம்',
    navYogaMudras: 'யோகா & முத்திரைகள்',
    rasiTitle: 'ராசி பலன், பஞ்சாங்கம் & இந்து நாட்காட்டி',
    rasiSubTabPhalalu: 'ராசி பலன்',
    rasiSubTabPanchangam: 'பஞ்சாங்கம்',
    rasiSubTabCalendar: 'நாட்காட்டி & பண்டிகைகள்',
    rasiTithiLabel: 'திதி',
    rasiNakshatraLabel: 'நட்சத்திரம்',
    rasiVaraLabel: 'வாரம்',
    rasiYogaLabel: 'யோகம்',
    rasiKaranaLabel: 'கரணம்',
    rasiTodayBtn: 'இன்று',
    rasiDaily: 'தினசரி',
    rasiWeekly: 'வாராந்திர',
    rasiMonthly: 'மாதாந்திர',
    updateLogo: 'லோகோ மாற்று',
    uploadUpdateLyrics: 'பாடல் பதிவேற்றம்',
    rateWebsite: 'மதிப்பிடவும்',
    readPageAloud: 'பக்கத்தைக் கேள்',
    readAloud: 'கேள்',
    stopReading: 'நிறுத்து',
    pauseReading: 'இடைநிறுத்து',
    resumeReading: 'தொடர்',
    readingNow: 'வாசிக்கப்படுகிறது',
    preparingVoice: 'குரல் தயாராகிறது…',
    aiVoiceHd: 'HD குரல்',
    deviceVoice: 'சாதன குரல்',
    readingFocus: 'தெளிவான வாசிப்பு',
    autoDuckMusic: 'இசை குறை',
    listenFull: 'முழுவதும் கேள்',
    listenLyrics: 'பாடல் கேள்',
    listenMeaning: 'பொருள் கேள்',
    vizPadmaMandala: 'பத்ம மண்டலம்',
    vizSriYantra: 'ஸ்ரீ யந்திரம்',
    vizNatarajaAgni: 'நடராஜர் அக்னி',
    vizSudarshanaChakra: 'சுதர்சன சக்கரம்',
    vizDiyaAarti: 'தீப ஆரத்தி',
    vizSuryaSpectrum: 'சூரிய நாதம்',
    vizPranaWave: 'பிராண அலை',
    medKicker: 'ஆயுர்வேதம் · அதர்வண வேதம் · சித்த மரபு',
    medTitle: 'பாரம்பரிய இந்திய & வேத மருத்துவத் தீர்வுகள்',
    medAllSystems: 'அனைத்து அமைப்புகள்',
    medAllDoshas: 'அனைத்து தோஷங்கள்',
    medKeyHerbs: 'முக்கிய மூலிகைகள்',
    medHomeRemediesTitle: 'பாரம்பரிய வேத & வீட்டு மருத்துவ முறைகள்',
    medTimingAnupana: 'நேரம் & அனுபானம்',
    medClassicalFormulations: 'பாரம்பரிய ஆயுர்வேத மருந்துகள்',
    medPathyaDiet: 'பத்தியம் (ஏற்ற உணவு)',
    medApathyaAvoid: 'அபத்தியம் (தவிர்க்க வேண்டியவை)',
    medPranayamaPairing: 'பிராணாயாமம், யோகா & முத்திரை',
    medTranslatingNote: 'தமிழில் மொழிபெயர்க்கப்படுகிறது…',
    medSystems: {
      respiratory: 'சுவாசம் & நோய் எதிர்ப்பு',
      digestive: 'செரிமானம் & கல்லீரல்',
      cardio_metabolic: 'இதயம், ரத்தம் & வளர்சிதை',
      joints_pain: 'மூட்டு, எலும்பு & வலி',
      mind_nerves: 'மனம், தூக்கம் & கண்',
      skin_hair: 'தோல் & முடி பராமரிப்பு',
      urinary_hormonal: 'சிறுநீரகம், ஹார்மோன் & வாய்',
    },
    yogaKicker: 'பதஞ்சலி அஷ்டாங்க · ஹட யோகா · ஹஸ்த முத்திரை',
    yogaTitle: 'இயற்கை யோகா & புனித யோக முத்திரைகள்',
    yogaMudrasTab: 'யோக முத்திரைகள்',
    yogaAsanasTab: 'இயற்கை யோகா & பிராணாயாமம்',
    yogaPracticeTimer: 'பயிற்சி நேரக்கணிப்பி',
    yogaStart: 'தொடங்கு',
    yogaPause: 'இடைநிறுத்து',
    yogaReset: 'மீட்டமை',
    yogaAllGoals: 'அனைத்து நல இலக்குகள்',
    yogaFingerPosition: 'விரல் நிலை & செய்முறை',
    yogaPostureSteps: 'இயற்கை ஆசன நிலை',
    yogaUsagesBenefits: 'பயன்கள் & நன்மைகள்',
    yogaDuration: 'கால அளவு',
    yogaBestTime: 'சிறந்த நேரம்',
    yogaBreathMantra: 'சுவாசம் & மந்திரம்',
    yogaPrecautions: 'முன்னெச்சரிக்கை',
  },
  kn: {
    navRasiPhalalu: 'ರಾಶಿ ಫಲ',
    navVedicMedicine: 'ವೇದ ವೈದ್ಯಕೀಯ',
    navYogaMudras: 'ಯೋಗ & ಮುದ್ರೆಗಳು',
    rasiTitle: 'ರಾಶಿ ಫಲ, ಪಂಚಾಂಗ & ಹಿಂದೂ ಕ್ಯಾಲೆಂಡರ್',
    rasiTithiLabel: 'ತಿಥಿ',
    rasiNakshatraLabel: 'ನಕ್ಷತ್ರ',
    rasiVaraLabel: 'ವಾರ',
    rasiTodayBtn: 'ಇಂದು',
    updateLogo: 'ಲೋಗೋ ಬದಲಿಸಿ',
    readPageAloud: 'ಪುಟ ಆಲಿಸಿ',
    readAloud: 'ಆಲಿಸಿ',
    stopReading: 'ನಿಲ್ಲಿಸಿ',
    pauseReading: 'ವಿರಾಮ',
    resumeReading: 'ಮುಂದುವರಿಸಿ',
    readingNow: 'ಓದುತ್ತಿದೆ',
    aiVoiceHd: 'HD ಧ್ವನಿ',
    deviceVoice: 'ಸಾಧನ ಧ್ವನಿ',
    readingFocus: 'ಸ್ಪಷ್ಟ ಓದು',
    listenFull: 'ಪೂರ್ಣ ಆಲಿಸಿ',
    listenLyrics: 'ಸಾಹಿತ್ಯ ಆಲಿಸಿ',
    listenMeaning: 'ಅರ್ಥ ಆಲಿಸಿ',
    vizPadmaMandala: 'ಪದ್ಮ ಮಂಡಲ',
    vizSriYantra: 'ಶ್ರೀ ಯಂತ್ರ',
    vizNatarajaAgni: 'ನಟರಾಜ ಅಗ್ನಿ',
    vizSudarshanaChakra: 'ಸುದರ್ಶನ ಚಕ್ರ',
    vizDiyaAarti: 'ದೀಪ ಆರತಿ',
    vizSuryaSpectrum: 'ಸೂರ್ಯ ನಾದ',
    vizPranaWave: 'ಪ್ರಾಣ ತರಂಗ',
    medTitle: 'ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ & ವೇದ ವೈದ್ಯಕೀಯ ಪರಿಹಾರಗಳು',
    medAllSystems: 'ಎಲ್ಲಾ ವ್ಯವಸ್ಥೆಗಳು',
    medAllDoshas: 'ಎಲ್ಲಾ ದೋಷಗಳು',
    medKeyHerbs: 'ಪ್ರಮುಖ ಗಿಡಮೂಲಿಕೆಗಳು',
    medHomeRemediesTitle: 'ಸಾಂಪ್ರದಾಯಿಕ ವೇದ & ಮನೆಮದ್ದು ವಿಧಾನಗಳು',
    medTranslatingNote: 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ…',
    yogaTitle: 'ನೈಸರ್ಗಿಕ ಯೋಗ & ಪವಿತ್ರ ಯೋಗ ಮುದ್ರೆಗಳು',
    yogaMudrasTab: 'ಯೋಗ ಮುದ್ರೆಗಳು',
    yogaAsanasTab: 'ನೈಸರ್ಗಿಕ ಯೋಗ & ಪ್ರಾಣಾಯಾಮ',
    yogaPracticeTimer: 'ಅಭ್ಯಾಸ ಟೈಮರ್',
    yogaStart: 'ಪ್ರಾರಂಭಿಸಿ',
    yogaPause: 'ವಿರಾಮ',
    yogaUsagesBenefits: 'ಉಪಯೋಗಗಳು & ಲಾಭಗಳು',
  },
  ml: {
    navRasiPhalalu: 'രാശി ഫലം',
    navVedicMedicine: 'വേദ വൈദ്യം',
    navYogaMudras: 'യോഗ & മുദ്രകൾ',
    rasiTitle: 'രാശി ഫലം, പഞ്ചാംഗം & ഹിന്ദു കലണ്ടർ',
    rasiTithiLabel: 'തിഥി',
    rasiNakshatraLabel: 'നക്ഷത്രം',
    rasiVaraLabel: 'വാരം',
    rasiTodayBtn: 'ഇന്ന്',
    updateLogo: 'ലോഗോ മാറ്റുക',
    readPageAloud: 'പേജ് കേൾക്കുക',
    readAloud: 'കേൾക്കുക',
    stopReading: 'നിർത്തുക',
    pauseReading: 'താൽക്കാലിക വിരാമം',
    resumeReading: 'തുടരുക',
    readingNow: 'വായിക്കുന്നു',
    aiVoiceHd: 'HD ശബ്ദം',
    deviceVoice: 'ഉപകരണ ശബ്ദം',
    readingFocus: 'വ്യക്തമായ വായന',
    vizPadmaMandala: 'പത്മ മണ്ഡലം',
    vizSriYantra: 'ശ്രീ യന്ത്രം',
    vizNatarajaAgni: 'നടരാജ അഗ്നി',
    vizSudarshanaChakra: 'സുദർശന ചക്രം',
    vizDiyaAarti: 'ദീപ ആരതി',
    vizSuryaSpectrum: 'സൂര്യ നാദം',
    vizPranaWave: 'പ്രാണ തരംഗം',
    medTitle: 'പരമ്പരാഗത ഭാരതീയ & വേദ വൈദ്യ പ്രതിവിധികൾ',
    medTranslatingNote: 'മലയാളത്തിലേക്ക് വിവർത്തനം ചെയ്യുന്നു…',
    yogaTitle: 'പ്രകൃതിദത്ത യോഗ & പുണ്യ യോഗ മുദ്രകൾ',
    yogaMudrasTab: 'യോഗ മുദ്രകൾ',
    yogaAsanasTab: 'പ്രകൃതിദത്ത യോഗ & പ്രാണായാമം',
  },
  mr: {
    navRasiPhalalu: 'राशी भविष्य',
    navVedicMedicine: 'वैदिक औषधोपचार',
    navYogaMudras: 'योग व मुद्रा',
    rasiTitle: 'राशी भविष्य, पंचांग आणि हिंदू दिनदर्शिका',
    rasiTithiLabel: 'तिथी',
    rasiNakshatraLabel: 'नक्षत्र',
    rasiVaraLabel: 'वार',
    rasiTodayBtn: 'आज',
    updateLogo: 'लोगो बदला',
    readPageAloud: 'पान ऐका',
    readAloud: 'ऐका',
    stopReading: 'थांबा',
    pauseReading: 'विराम',
    resumeReading: 'पुढे चालू',
    readingNow: 'वाचन सुरू आहे',
    aiVoiceHd: 'HD आवाज',
    deviceVoice: 'डिव्हाइस आवाज',
    readingFocus: 'स्पष्ट वाचन',
    vizPadmaMandala: 'पद्म मंडळ',
    vizSriYantra: 'श्री यंत्र',
    vizNatarajaAgni: 'नटराज अग्नी',
    vizSudarshanaChakra: 'सुदर्शन चक्र',
    vizDiyaAarti: 'दीया आरती',
    vizSuryaSpectrum: 'सूर्य नाद',
    vizPranaWave: 'प्राण तरंग',
    medTitle: 'पारंपरिक भारतीय आणि वैदिक आयुर्वेदिक उपाय',
    medTranslatingNote: 'मराठीत भाषांतर होत आहे…',
    yogaTitle: 'नैसर्गिक योग आणि पवित्र योग मुद्रा',
    yogaMudrasTab: 'योग मुद्रा',
    yogaAsanasTab: 'नैसर्गिक योग व प्राणायाम',
  },
  gu: {
    navRasiPhalalu: 'રાશિફળ',
    navVedicMedicine: 'વૈદિક ચિકિત્સા',
    navYogaMudras: 'યોગ અને મુદ્રાઓ',
    rasiTitle: 'રાશિફળ, પંચાંગ અને હિંદુ કેલેન્ડર',
    rasiTithiLabel: 'તિથિ',
    rasiNakshatraLabel: 'નક્ષત્ર',
    rasiVaraLabel: 'વાર',
    rasiTodayBtn: 'આજે',
    updateLogo: 'લોગો બદલો',
    readPageAloud: 'પૃષ્ઠ સાંભળો',
    readAloud: 'સાંભળો',
    stopReading: 'રોકો',
    pauseReading: 'વિરામ',
    resumeReading: 'ચાલુ રાખો',
    readingNow: 'વાંચન ચાલુ છે',
    aiVoiceHd: 'HD અવાજ',
    deviceVoice: 'ડિવાઇસ અવાજ',
    readingFocus: 'સ્પષ્ટ વાંચન',
    vizPadmaMandala: 'પદ્મ મંડળ',
    vizSriYantra: 'શ્રી યંત્ર',
    vizNatarajaAgni: 'નટરાજ અગ્નિ',
    vizSudarshanaChakra: 'સુદર્શન ચક્ર',
    vizDiyaAarti: 'દીપ આરતી',
    vizSuryaSpectrum: 'સૂર્ય નાદ',
    vizPranaWave: 'પ્રાણ તરંગ',
    medTitle: 'પરંપરાગત ભારતીય અને વૈદિક ચિકિત્સા ઉપાયો',
    medTranslatingNote: 'ગુજરાતીમાં અનુવાદ થઈ રહ્યો છે…',
    yogaTitle: 'પ્રાકૃતિક યોગ અને પવિત્ર યોગ મુદ્રાઓ',
    yogaMudrasTab: 'યોગ મુદ્રાઓ',
    yogaAsanasTab: 'પ્રાકૃતિક યોગ અને પ્રાણાયામ',
  },
  bn: {
    navRasiPhalalu: 'রাশিফল',
    navVedicMedicine: 'বৈদিক চিকিৎসা',
    navYogaMudras: 'যোগ ও মুদ্রা',
    rasiTitle: 'রাশিফল, পঞ্জিকা ও হিন্দু ক্যালেন্ডার',
    rasiTithiLabel: 'তিথি',
    rasiNakshatraLabel: 'নক্ষত্র',
    rasiVaraLabel: 'বার',
    rasiTodayBtn: 'আজ',
    updateLogo: 'লোগো বদলান',
    readPageAloud: 'পৃষ্ঠা শুনুন',
    readAloud: 'শুনুন',
    stopReading: 'থামান',
    pauseReading: 'বিরতি',
    resumeReading: 'চালু করুন',
    readingNow: 'পড়া হচ্ছে',
    aiVoiceHd: 'HD কণ্ঠ',
    deviceVoice: 'ডিভাইস কণ্ঠ',
    readingFocus: 'স্পষ্ট পাঠ',
    vizPadmaMandala: 'পদ্ম মণ্ডল',
    vizSriYantra: 'শ্রী যন্ত্র',
    vizNatarajaAgni: 'নটরাজ অগ্নি',
    vizSudarshanaChakra: 'সুদর্শন চক্র',
    vizDiyaAarti: 'প্রদীপ আরতি',
    vizSuryaSpectrum: 'সূর্য নাদ',
    vizPranaWave: 'প্রাণ তরঙ্গ',
    medTitle: 'ঐতিহ্যবাহী ভারতীয় ও বৈদিক চিকিৎসা প্রতিকার',
    medTranslatingNote: 'বাংলায় অনুবাদ হচ্ছে…',
    yogaTitle: 'প্রাকৃতিক যোগ ও পবিত্র যোগ মুদ্রা',
    yogaMudrasTab: 'যোগ মুদ্রা',
    yogaAsanasTab: 'প্রাকৃতিক যোগ ও প্রাণায়াম',
  },
  pa: {
    navRasiPhalalu: 'ਰਾਸ਼ੀਫਲ',
    navVedicMedicine: 'ਵੈਦਿਕ ਇਲਾਜ',
    navYogaMudras: 'ਯੋਗ ਅਤੇ ਮੁਦਰਾਵਾਂ',
    rasiTitle: 'ਰਾਸ਼ੀਫਲ, ਪੰਚਾਂਗ ਅਤੇ ਹਿੰਦੂ ਕੈਲੰਡਰ',
    rasiTithiLabel: 'ਤਿਥੀ',
    rasiNakshatraLabel: 'ਨਛੱਤਰ',
    rasiVaraLabel: 'ਵਾਰ',
    rasiTodayBtn: 'ਅੱਜ',
    updateLogo: 'ਲੋਗੋ ਬਦਲੋ',
    readPageAloud: 'ਪੰਨਾ ਸੁਣੋ',
    readAloud: 'ਸੁਣੋ',
    stopReading: 'ਰੋਕੋ',
    pauseReading: 'ਵਿਰਾਮ',
    resumeReading: 'ਜਾਰੀ ਰੱਖੋ',
    readingNow: 'ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ',
    aiVoiceHd: 'HD ਆਵਾਜ਼',
    deviceVoice: 'ਡਿਵਾਈਸ ਆਵਾਜ਼',
    readingFocus: 'ਸਪਸ਼ਟ ਪਾਠ',
    vizPadmaMandala: 'ਪਦਮ ਮੰਡਲ',
    vizSriYantra: 'ਸ਼੍ਰੀ ਯੰਤਰ',
    vizNatarajaAgni: 'ਨਟਰਾਜ ਅਗਨੀ',
    vizSudarshanaChakra: 'ਸੁਦਰਸ਼ਨ ਚੱਕਰ',
    vizDiyaAarti: 'ਦੀਵਾ ਆਰਤੀ',
    vizSuryaSpectrum: 'ਸੂਰਜ ਨਾਦ',
    vizPranaWave: 'ਪ੍ਰਾਣ ਤਰੰਗ',
    medTitle: 'ਰਵਾਇਤੀ ਭਾਰਤੀ ਅਤੇ ਵੈਦਿਕ ਆਯੁਰਵੈਦਿਕ ਉਪਾਅ',
    medTranslatingNote: 'ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ…',
    yogaTitle: 'ਕੁਦਰਤੀ ਯੋਗ ਅਤੇ ਪਵਿੱਤਰ ਯੋਗ ਮੁਦਰਾਵਾਂ',
    yogaMudrasTab: 'ਯੋਗ ਮੁਦਰਾਵਾਂ',
    yogaAsanasTab: 'ਕੁਦਰਤੀ ਯੋਗ ਅਤੇ ਪ੍ਰਾਣਾਯਾਮ',
  },
  or: {
    navRasiPhalalu: 'ରାଶିଫଳ',
    navVedicMedicine: 'ବୈଦିକ ଚିକିତ୍ସା',
    navYogaMudras: 'ଯୋଗ ଓ ମୁଦ୍ରା',
    rasiTitle: 'ରାଶିଫଳ, ପାଞ୍ଜି ଓ ହିନ୍ଦୁ କ୍ୟାଲେଣ୍ଡର',
    rasiTithiLabel: 'ତିଥି',
    rasiNakshatraLabel: 'ନକ୍ଷତ୍ର',
    rasiVaraLabel: 'ବାର',
    rasiTodayBtn: 'ଆଜି',
    updateLogo: 'ଲୋଗୋ ବଦଳାନ୍ତୁ',
    readPageAloud: 'ପୃଷ୍ଠା ଶୁଣନ୍ତୁ',
    readAloud: 'ଶୁଣନ୍ତୁ',
    stopReading: 'ବନ୍ଦ କରନ୍ତୁ',
    pauseReading: 'ବିରାମ',
    resumeReading: 'ଜାରି ରଖନ୍ତୁ',
    readingNow: 'ପଢ଼ା ଚାଲିଛି',
    aiVoiceHd: 'HD ସ୍ୱର',
    deviceVoice: 'ଡିଭାଇସ୍ ସ୍ୱର',
    vizPadmaMandala: 'ପଦ୍ମ ମଣ୍ଡଳ',
    vizSriYantra: 'ଶ୍ରୀ ଯନ୍ତ୍ର',
    vizNatarajaAgni: 'ନଟରାଜ ଅଗ୍ନି',
    vizSudarshanaChakra: 'ସୁଦର୍ଶନ ଚକ୍ର',
    vizDiyaAarti: 'ଦୀପ ଆଳତି',
    vizSuryaSpectrum: 'ସୂର୍ଯ୍ୟ ନାଦ',
    vizPranaWave: 'ପ୍ରାଣ ତରଙ୍ଗ',
    medTitle: 'ପାରମ୍ପରିକ ଭାରତୀୟ ଓ ବୈଦିକ ଚିକିତ୍ସା ଉପାୟ',
    medTranslatingNote: 'ଓଡ଼ିଆରେ ଅନୁବାଦ ହେଉଛି…',
    yogaTitle: 'ପ୍ରାକୃତିକ ଯୋଗ ଓ ପବିତ୍ର ଯୋଗ ମୁଦ୍ରା',
    yogaMudrasTab: 'ଯୋଗ ମୁଦ୍ରା',
    yogaAsanasTab: 'ପ୍ରାକୃତିକ ଯୋଗ ଓ ପ୍ରାଣାୟାମ',
  },
  as: {
    navRasiPhalalu: 'ৰাশিফল',
    navVedicMedicine: 'বৈদিক চিকিৎসা',
    navYogaMudras: 'যোগ আৰু মুদ্ৰা',
    rasiTitle: 'ৰাশিফল, পাঞ্জী আৰু হিন্দু কেলেণ্ডাৰ',
    rasiTithiLabel: 'তিথি',
    rasiNakshatraLabel: 'নক্ষত্ৰ',
    rasiVaraLabel: 'বাৰ',
    rasiTodayBtn: 'আজি',
    updateLogo: 'লোগো সলনি',
    readPageAloud: 'পৃষ্ঠা শুনক',
    readAloud: 'শুনক',
    stopReading: 'বন্ধ কৰক',
    pauseReading: 'বিৰতি',
    resumeReading: 'আগবঢ়াওক',
    readingNow: 'পঢ়ি থকা হৈছে',
    aiVoiceHd: 'HD কণ্ঠ',
    deviceVoice: 'ডিভাইচ কণ্ঠ',
    vizPadmaMandala: 'পদ্ম মণ্ডল',
    vizSriYantra: 'শ্ৰী যন্ত্ৰ',
    vizNatarajaAgni: 'নটৰাজ অগ্নি',
    vizSudarshanaChakra: 'সুদৰ্শন চক্ৰ',
    vizDiyaAarti: 'বন্তি আৰতি',
    vizSuryaSpectrum: 'সূৰ্য নাদ',
    vizPranaWave: 'প্ৰাণ তৰংগ',
    medTitle: 'পৰম্পৰাগত ভাৰতীয় আৰু বৈদিক চিকিৎসা উপায়',
    medTranslatingNote: 'অসমীয়াত অনুবাদ হৈ আছে…',
    yogaTitle: 'প্ৰাকৃতিক যোগ আৰু পবিত্ৰ যোগ মুদ্ৰা',
    yogaMudrasTab: 'যোগ মুদ্ৰা',
    yogaAsanasTab: 'প্ৰাকৃতিক যোগ আৰু প্ৰাণায়াম',
  },
  sa: {
    navRasiPhalalu: 'राशिफलम्',
    navVedicMedicine: 'वैदिकचिकित्सा',
    navYogaMudras: 'योगमुद्राश्च',
    rasiTitle: 'राशिफलं पञ्चाङ्गं हिन्दूदिनदर्शिका च',
    rasiTithiLabel: 'तिथिः',
    rasiNakshatraLabel: 'नक्षत्रम्',
    rasiVaraLabel: 'वारः',
    rasiTodayBtn: 'अद्य',
    updateLogo: 'प्रतीकं परिवर्तयतु',
    readPageAloud: 'पृष्ठं शृणोतु',
    readAloud: 'शृणोतु',
    stopReading: 'विरमतु',
    pauseReading: 'विरामः',
    resumeReading: 'पुनः आरभतु',
    readingNow: 'पठनं प्रचलति',
    aiVoiceHd: 'शुद्धस्वरः',
    deviceVoice: 'यन्त्रस्वरः',
    readingFocus: 'स्पष्टपठनम्',
    vizPadmaMandala: 'पद्ममण्डलम्',
    vizSriYantra: 'श्रीयन्त्रम्',
    vizNatarajaAgni: 'नटराजाग्निः',
    vizSudarshanaChakra: 'सुदर्शनचक्रम्',
    vizDiyaAarti: 'दीपारतिः',
    vizSuryaSpectrum: 'सूर्यनादः',
    vizPranaWave: 'प्राणतरङ्गः',
    medTitle: 'पारम्परिकभारतीयवैदिकचिकित्सोपायाः',
    medTranslatingNote: 'संस्कृते अनुवादः प्रचलति…',
    yogaTitle: 'प्राकृतिकयोगः पवित्रयोगमुद्राश्च',
    yogaMudrasTab: 'योगमुद्राः',
    yogaAsanasTab: 'प्राकृतिकयोगः प्राणायामश्च',
  },
  ur: {
    navRasiPhalalu: 'راشی پھل',
    navVedicMedicine: 'ویدک طب',
    navYogaMudras: 'یوگا اور مدرائیں',
    rasiTitle: 'راشی پھل، پنچانگ اور ہندو کیلنڈر',
    rasiTithiLabel: 'تتھی',
    rasiNakshatraLabel: 'نکشتر',
    rasiVaraLabel: 'وار',
    rasiTodayBtn: 'آج',
    updateLogo: 'لوگو تبدیل کریں',
    readPageAloud: 'صفحہ سنیں',
    readAloud: 'سنیں',
    stopReading: 'روکیں',
    pauseReading: 'وقفہ',
    resumeReading: 'جاری رکھیں',
    readingNow: 'پڑھا جا رہا ہے',
    aiVoiceHd: 'HD آواز',
    deviceVoice: 'ڈیوائس آواز',
    readingFocus: 'واضح مطالعہ',
    vizPadmaMandala: 'پدما منڈلا',
    vizSriYantra: 'شری ینتر',
    vizNatarajaAgni: 'نٹراج اگنی',
    vizSudarshanaChakra: 'سدرشن چکر',
    vizDiyaAarti: 'دیا آرتی',
    vizSuryaSpectrum: 'سوریہ ناد',
    vizPranaWave: 'پران لہر',
    medTitle: 'روایتی ہندوستانی اور ویدک طب کے علاج',
    medTranslatingNote: 'اردو میں ترجمہ ہو رہا ہے…',
    yogaTitle: 'قدرتی یوگا اور مقدس یوگا مدرائیں',
    yogaMudrasTab: 'یوگا مدرائیں',
    yogaAsanasTab: 'قدرتی یوگا اور پرانایام',
  },
};

const RASI_GUIDANCE_LABELS: Partial<
  Record<
    LanguageCode,
    Pick<
      WellnessAndReaderCopy,
      | 'rasiGuidanceHeading'
      | 'rasiGuidanceLoading'
      | 'rasiGuidancePracticeLabel'
      | 'rasiGuidanceRefresh'
      | 'rasiGuidanceRetry'
    >
  >
> = {
  hi: {
    rasiGuidanceHeading: 'दैनिक आध्यात्मिक मार्गदर्शन',
    rasiGuidanceLoading: 'आज के नक्षत्र और तिथि के अनुसार मार्गदर्शन प्राप्त हो रहा है…',
    rasiGuidancePracticeLabel: 'आज की पवित्र साधना',
    rasiGuidanceRefresh: 'नया मार्गदर्शन',
    rasiGuidanceRetry: 'पुनः प्रयास करें',
  },
  te: {
    rasiGuidanceHeading: 'దైనందిన ఆధ్యాత్మిక మార్గదర్శనం',
    rasiGuidanceLoading: 'నేటి నక్షత్రం మరియు తిథి ఆధారంగా ఆధ్యాత్మిక మార్గదర్శనం లోడ్ అవుతోంది…',
    rasiGuidancePracticeLabel: 'నేటి పవిత్ర సాధన',
    rasiGuidanceRefresh: 'తాజాకరించు',
    rasiGuidanceRetry: 'మళ్ళీ ప్రయత్నించండి',
  },
  ta: {
    rasiGuidanceHeading: 'தினசரி ஆன்மீக வழிகாட்டுதல்',
    rasiGuidanceLoading: 'இன்றைய நட்சத்திரம் மற்றும் திதிக்கான வழிகாட்டுதல் பெறப்படுகிறது…',
    rasiGuidancePracticeLabel: 'இன்றைய புனித சாதனை',
    rasiGuidanceRefresh: 'புதுப்பி',
    rasiGuidanceRetry: 'மீண்டும் முயற்சிக்கவும்',
  },
  kn: {
    rasiGuidanceHeading: 'ದೈನಂದಿನ ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನ',
    rasiGuidanceLoading: 'ಇಂದಿನ ನಕ್ಷತ್ರ ಮತ್ತು ತಿಥಿಗೆ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಲಾಗುತ್ತಿದೆ…',
    rasiGuidancePracticeLabel: 'ಇಂದಿನ ಪವಿತ್ರ ಸಾಧನೆ',
    rasiGuidanceRefresh: 'ನವೀಕರಿಸಿ',
    rasiGuidanceRetry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
  ml: {
    rasiGuidanceHeading: 'ദൈനംദിന ആത്മീയ മാർഗ്ഗനിർദ്ദേശം',
    rasiGuidanceLoading: 'ഇന്നത്തെ നക്ഷത്രവും തിഥിയും അനുസരിച്ചുള്ള മാർഗ്ഗനിർദ്ദേശം ലഭിക്കുന്നു…',
    rasiGuidancePracticeLabel: 'ഇന്നത്തെ പുണ്യ സാധന',
    rasiGuidanceRefresh: 'പുതുക്കുക',
    rasiGuidanceRetry: 'വീണ്ടും ശ്രമിക്കുക',
  },
  mr: {
    rasiGuidanceHeading: 'दैनिक आध्यात्मिक मार्गदर्शन',
    rasiGuidanceLoading: 'आजच्या नक्षत्र आणि तिथीनुसार मार्गदर्शन मिळत आहे…',
    rasiGuidancePracticeLabel: 'आजची पवित्र साधना',
    rasiGuidanceRefresh: 'ताजे करा',
    rasiGuidanceRetry: 'पुन्हा प्रयत्न करा',
  },
  gu: {
    rasiGuidanceHeading: 'દૈનિક આધ્યાત્મિક માર્ગદર્શન',
    rasiGuidanceLoading: 'આજના નક્ષત્ર અને તિથિ મુજબ માર્ગદર્શન મેળવાઈ રહ્યું છે…',
    rasiGuidancePracticeLabel: 'આજની પવિત્ર સાધના',
    rasiGuidanceRefresh: 'તાજું કરો',
    rasiGuidanceRetry: 'ફરી પ્રયાસ કરો',
  },
  bn: {
    rasiGuidanceHeading: 'দৈনিক আধ্যাত্মিক নির্দেশনা',
    rasiGuidanceLoading: 'আজকের নক্ষত্র ও তিথি অনুযায়ী নির্দেশনা আনা হচ্ছে…',
    rasiGuidancePracticeLabel: 'আজকের পবিত্র সাধনা',
    rasiGuidanceRefresh: 'নতুন করুন',
    rasiGuidanceRetry: 'আবার চেষ্টা করুন',
  },
  pa: {
    rasiGuidanceHeading: 'ਰੋਜ਼ਾਨਾ ਅਧਿਆਤਮਿਕ ਮਾਰਗਦਰਸ਼ਨ',
    rasiGuidanceLoading: 'ਅੱਜ ਦੇ ਨਛੱਤਰ ਅਤੇ ਤਿਥੀ ਅਨੁਸਾਰ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਾਪਤ ਹੋ ਰਿਹਾ ਹੈ…',
    rasiGuidancePracticeLabel: 'ਅੱਜ ਦੀ ਪਵਿੱਤਰ ਸਾਧਨਾ',
    rasiGuidanceRefresh: 'ਤਾਜ਼ਾ ਕਰੋ',
    rasiGuidanceRetry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  },
  or: {
    rasiGuidanceHeading: 'ଦୈନିକ ଆଧ୍ୟାତ୍ମିକ ମାର୍ଗଦର୍ଶନ',
    rasiGuidanceLoading: 'ଆଜିର ନକ୍ଷତ୍ର ଓ ତିଥି ଅନୁଯାୟୀ ମାର୍ଗଦର୍ଶନ ଅଣାଯାଉଛି…',
    rasiGuidancePracticeLabel: 'ଆଜିର ପବିତ୍ର ସାଧନା',
    rasiGuidanceRefresh: 'ସତେଜ କରନ୍ତୁ',
    rasiGuidanceRetry: 'ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ',
  },
  as: {
    rasiGuidanceHeading: 'দৈনিক আধ্যাত্মিক মাৰ্গদৰ্শন',
    rasiGuidanceLoading: 'আজিৰ নক্ষত্ৰ আৰু তিথি অনুসৰি মাৰ্গদৰ্শন অনা হৈছে…',
    rasiGuidancePracticeLabel: 'আজিৰ পবিত্ৰ সাধনা',
    rasiGuidanceRefresh: 'নতুন কৰক',
    rasiGuidanceRetry: 'পুনৰ চেষ্টা কৰক',
  },
  sa: {
    rasiGuidanceHeading: 'दैनिकम् आध्यात्मिकं मार्गदर्शनम्',
    rasiGuidanceLoading: 'अद्यतननक्षत्रतिथ्यनुसारं मार्गदर्शनं प्राप्यते…',
    rasiGuidancePracticeLabel: 'अद्यतनं पवित्रसाधनम्',
    rasiGuidanceRefresh: 'नवीकुरु',
    rasiGuidanceRetry: 'पुनः प्रयतताम्',
  },
  ur: {
    rasiGuidanceHeading: 'روزانہ روحانی رہنمائی',
    rasiGuidanceLoading: 'آج کے نکشتر اور تتھی کے مطابق روحانی رہنمائی حاصل کی جا رہی ہے…',
    rasiGuidancePracticeLabel: 'آج کی مقدس عبادت',
    rasiGuidanceRefresh: 'تازہ کریں',
    rasiGuidanceRetry: 'دوبارہ کوشش کریں',
  },
};

export function getWellnessAndReaderCopy(lang: LanguageCode): WellnessAndReaderCopy {
  const ov = OVERRIDES[lang];
  const guidanceOv = RASI_GUIDANCE_LABELS[lang];
  if (!ov && !guidanceOv) return EN_COPY;
  return {
    ...EN_COPY,
    ...(ov || {}),
    ...(guidanceOv || {}),
    medSystems: {
      ...EN_COPY.medSystems,
      ...(ov?.medSystems || {}),
    },
    yogaGoals: {
      ...EN_COPY.yogaGoals,
      ...(ov?.yogaGoals || {}),
    },
  };
}
