// Complete Authentic Vedic & Puranic Archive of All 33 Mukoti Devatalu (Trayastrimshat Koti Devatas)
// Includes all 12 Adityas, 11 Rudras, 8 Vasus, 2 Ashwini Kumaras, their Puranic History,
// Father (Pitru) & Mother (Matru) Vamsham Genealogy, and Cosmic Interlinks uniting all lineages.

export type MukotiGroupId = 'aditya' | 'rudra' | 'vasu' | 'ashwini';

export interface MukotiInterlink {
  targetId?: string; // matches another MukotiDevata id when clickable
  targetLabel: string;
  relation: string;
  explanation: string;
}

export interface MukotiDevata {
  id: string;
  number: number; // 1..33
  group: MukotiGroupId;
  name: string;
  sanskrit: string;
  telugu: string;
  epithet: string;
  domain: string;
  monthOrElement: string;
  fatherName: string;
  fatherVamsham: string;
  motherName: string;
  motherVamsham: string;
  consort: string;
  progeny: string;
  history: string;
  mantra: string;
  scripturalSource: string;
  interlinks: MukotiInterlink[];
}

export interface MukotiGroupMeta {
  id: MukotiGroupId;
  count: number;
  title: string;
  sanskrit: string;
  telugu: string;
  fatherLineage: string;
  motherLineage: string;
  cosmicRole: string;
  summary: string;
}

export interface VamshamGenerationNode {
  generation: number;
  title: string;
  sanskrit: string;
  pitruBranch: string;
  matruBranch: string;
  progenyOutcome: string;
  keyScripture: string;
}

export interface CosmicInterlinkBridge {
  id: string;
  title: string;
  sanskrit: string;
  clansConnected: string[];
  summary: string;
  lineageChain: string[];
  epicConnection: string;
}

export const MUKOTI_GROUP_META: Record<MukotiGroupId, MukotiGroupMeta> = {
  aditya: {
    id: 'aditya',
    count: 12,
    title: 'Dwadasha Adityas (12 Solar Devas)',
    sanskrit: 'द्वादश आदित्याः',
    telugu: 'ద్వాదశ ఆదిత్యులు',
    fatherLineage: 'Lord Brahma → Maharshi Marichi (Manasaputra) + Kala → Maharshi Kashyapa Prajapati',
    motherLineage: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi (Boundless Cosmic Mother)',
    cosmicRole: 'Govern the 12 Solar Months, Rita (Cosmic Order), Time, Light, Law, Dharma & Sovereign Protection',
    summary:
      'Born to Maharshi Kashyapa and Aditi Devi, the Twelve Adityas illuminate the twelve months of the Vedic year and uphold cosmic justice (Rita). Through Vivasvan (Surya) they father the Ashwini Kumaras and the Surya Vamsha of Sri Rama; through Vishnu (Upendra/Vamana) the Supreme Preserver Himself enters Aditi’s womb as younger brother to Indra.',
  },
  rudra: {
    id: 'rudra',
    count: 11,
    title: 'Ekadasha Rudras (11 Forms of Lord Shiva)',
    sanskrit: 'एकादश रुद्राः',
    telugu: 'ఏకాదశ రుద్రులు',
    fatherLineage: 'Manifested from Lord Brahma’s Forehead (Bhrumadhya) as Nilalohita Shiva · Also manifest in the Kashyapa Prajapati Kalpa',
    motherLineage: 'Shakti / Uma (Daksha’s daughter Sati reborn as Parvati) & Surabhi Devi (daughter of Daksha) in the Kashyapa-Surabhi lineage',
    cosmicRole: 'Govern the 10 Pranas (Vital Breaths) + 1 Atman (Soul), Cosmic Transformation, Fearlessness & Moksha',
    summary:
      'In the Brihadaranyaka Upanishad (3.9.4), Sage Yajnavalkya reveals that the Eleven Rudras are the ten vital breaths (Pranas) plus the eleventh indwelling Self (Atman) that makes the body weep when it departs. Rooted in Mahadeva Shiva and united with Daksha’s daughter Sati/Parvati and Surabhi’s lineage, they protect Dharma and destroy adharma.',
  },
  vasu: {
    id: 'vasu',
    count: 8,
    title: 'Ashta Vasus (8 Elemental Pillars of Existence)',
    sanskrit: 'अष्ट वसवः',
    telugu: 'అష్ట వసువులు',
    fatherLineage: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma; linked to Kashyapa in alternate Kalpas)',
    motherLineage: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi (Sister of Aditi, Diti, Sati & Surabhi)',
    cosmicRole: 'Govern the 8 Fundamental Elements & Luminaries (Earth, Water, Fire, Wind, Sky/Light, Dawn, Moon & Pole Star)',
    summary:
      '“Vasu” means “that in which all beings dwell.” Born of Dharma Prajapati and Daksha’s daughter Vasu Devi, the Eight Vasus sustain the physical cosmos. Their maternal aunt is Aditi (making the 8 Vasus first cousins of the 12 Adityas!), while Vasu #3 Soma marries 27 Daksha daughters to begin the Chandra Vamsha of Sri Krishna, and Vasu #8 Prabhasa incarnates as Bhishma Pitamaha.',
  },
  ashwini: {
    id: 'ashwini',
    count: 2,
    title: 'Ashwini Kumaras (2 Divine Twin Physicians)',
    sanskrit: 'अश्विनी कुमारौ',
    telugu: 'అశ్వినీ కుమారులు',
    fatherLineage: 'Brahma → Marichi → Kashyapa + Aditi → Vivasvan (Surya Deva, Aditya #6)',
    motherLineage: 'Brahma → Marichi → Kashyapa + Aditi → Tvashta (Vishwakarma, Aditya #7) → Samjna Devi (in celestial mare Ashwini form)',
    cosmicRole: 'Govern Ayurveda, Rejuvenation, Dawn-Light, Fertility, Longevity & Miraculous Healing of Devas and Mortals',
    summary:
      'The radiant twin horsemen Nasatya and Dasra are the direct fusion of two Aditya bloodlines—born from Surya (Aditya #6) and Samjna, daughter of Tvashta/Vishwakarma (Aditya #7)! In the Mahabharata they bless Queen Madri with the twins Nakula and Sahadeva, linking the Solar & Healing lineages directly into the Pandava Chandra Vamsha.',
  },
};

export const VAMSHAM_GENERATIONS: VamshamGenerationNode[] = [
  {
    generation: 0,
    title: 'Adi Moola — Parabrahman & Trimurti',
    sanskrit: 'परब्रह्म · त्रिमूर्तिः',
    pitruBranch: 'Nirguna Parabrahman manifests as Trimurti: Lord Brahma (Creation), Lord Maha Vishnu (Preservation), and Lord Sadashiva (Dissolution & Grace).',
    matruBranch: 'Adi Parashakti manifests as Tridevi: Saraswati (Wisdom with Brahma), Mahalakshmi (Prosperity with Vishnu), and Parvati / Uma (Power with Shiva).',
    progenyOutcome: 'From Lord Brahma’s Sankalpa (Cosmic Mind) emerge the Sapta Rishis, Prajapatis, and Manasaputras who establish every Vedic Vamsham.',
    keyScripture: 'Rigveda Nasadiya Sukta · Brihadaranyaka Upanishad 3.9 · Bhagavata Purana Canto 3',
  },
  {
    generation: 1,
    title: 'Manasaputras & Prajapatis of Brahma',
    sanskrit: 'ब्रह्म मानसपुत्राः · प्रजापतयः',
    pitruBranch: 'Marichi (from Brahma’s mind), Dharma (from Brahma’s right chest), Atri, Angiras, Pulastya, Pulaha, Kratu, Vasishtha, Bhrigu, and Nilalohita Rudra (from Brahma’s forehead).',
    matruBranch: 'Daksha Prajapati (born from Brahma’s right thumb) weds Prasuti (daughter of Swayambhuva Manu & Shatarupa) and later Asikni (Panchajani), becoming the Maternal Patriarch of the entire universe.',
    progenyOutcome: 'Establishes the two great ancestral rivers: the Rishi Pitru Vamsham (Marichi → Kashyapa & Dharma) and the Daksha Matru Vamsham (Daksha’s sacred daughters).',
    keyScripture: 'Vishnu Purana 1.7 & 1.15 · Matsya Purana Chapter 5',
  },
  {
    generation: 2,
    title: 'The Great Pitru–Matru Sacred Unions',
    sanskrit: 'कश्यप–दक्ष पुत्री विवाहः',
    pitruBranch: 'Maharshi Kashyapa (son of Marichi & Kala, grandson of Kardama & Devahuti) marries 13 daughters of Daksha Prajapati. Dharma Prajapati marries 10 daughters of Daksha (including Vasu Devi). Lord Shiva weds Daksha’s daughter Sati Devi.',
    matruBranch: 'Daksha’s Daughters become the Mothers of All Creation: Aditi (12 Adityas), Diti (Daityas & 49 Maruts), Danu (Danavas), Vasu (8 Vasus), Surabhi (11 Rudras & Kamadhenu lineage), Sati (Shiva’s consort), Vinata (Garuda & Aruna), Kadru (Nagas), and 27 Nakshatras (wed to Soma/Chandra).',
    progenyOutcome: 'Because Aditi, Vasu, Surabhi, Sati, Diti, and the 27 Nakshatras are ALL sisters (daughters of Daksha Prajapati), all 33 Mukoti Devatalu share ONE unified Maternal Vamsham!',
    keyScripture: 'Mahabharata Adi Parva 65–66 · Bhagavata Purana 6.6',
  },
  {
    generation: 3,
    title: 'Birth of the 33 Mukoti Devatalu (12 + 11 + 8 + 2)',
    sanskrit: 'त्रयस्त्रिंशत् कोटि देवताः',
    pitruBranch: 'Kashyapa + Aditi → 12 Adityas · Brahma/Shiva & Kashyapa + Surabhi → 11 Rudras · Dharma + Vasu → 8 Vasus · Vivasvan (Aditya #6) + Samjna (daughter of Aditya #7 Tvashta) → 2 Ashwini Kumaras.',
    matruBranch: 'Aditi, Surabhi/Uma, Vasu, and Samjna nourish the 33 cosmic governors who maintain sunlight, vital breath, the 5 elements, time, rainfall, healing, and Dharma.',
    progenyOutcome: 'All 33 Koti (Supreme Categories) are established in harmony across Swarga, Bhu, and Antariksha Lokas.',
    keyScripture: 'Brihadaranyaka Upanishad 3.9.2 · Shatapatha Brahmana 11.6.3.5 · Rigveda 1.34.11',
  },
  {
    generation: 4,
    title: 'Grand Epic Interlink — Surya & Chandra Vamshas',
    sanskrit: 'सूर्यवंशः · चन्द्रवंशः',
    pitruBranch: 'From Aditya #6 Vivasvan (Surya) comes Vaivasvata Manu → Ikshvaku → Raghu → Dasharatha → Lord Sri Rama (Surya Vamsha). From Vasu #3 Soma (Chandra) + Tara → Budha + Ila → Pururavas → Yayati → Yadu (Lord Sri Krishna) & Puru → Bharata → Kuru (Pandavas).',
    matruBranch: 'Ila (daughter of Vaivasvata Manu, granddaughter of Surya) marries Budha (son of Soma/Chandra), literally uniting the Aditya Surya Vamsha and Vasu Chandra Vamsha into one royal bloodline!',
    progenyOutcome: 'The Avatars and heroes of Ramayana & Mahabharata descend directly from the 33 Mukoti Devatalu: Bhishma (Vasu #8 Prabhasa), Hanuman & Bhima (Vasu #5 Vayu), Arjuna (Aditya #5 Indra), Karna (Aditya #6 Surya), Yudhishthira (Dharma), Nakula & Sahadeva (Ashwini Kumaras)!',
    keyScripture: 'Valmiki Ramayana Bala Kanda 70 · Mahabharata Adi Parva 67 & 99 · Harivamsha',
  },
];

export const COSMIC_INTERLINK_BRIDGES: CosmicInterlinkBridge[] = [
  {
    id: 'bridge-daksha-sisters',
    title: '1. Daksha’s Daughters: One Maternal Tree for All 33 Devatas',
    sanskrit: 'दक्ष प्रजापति मातृवंश एकता',
    clansConnected: ['12 Adityas', '8 Vasus', '11 Rudras', '2 Ashwini Kumaras'],
    summary:
      'Aditi (mother of 12 Adityas), Vasu (mother of 8 Vasus), Surabhi (mother of 11 Rudras in Kashyapa’s Kalpa), and Sati (consort of Lord Shiva) are all daughters of Daksha Prajapati. This makes the Adityas, Vasus, and Rudras maternal cousins sharing the exact same grandfather—Daksha Prajapati!',
    lineageChain: [
      'Lord Brahma',
      'Daksha Prajapati + Prasuti / Asikni',
      'Aditi (12 Adityas) · Vasu (8 Vasus) · Surabhi (11 Rudras) · Sati (Shiva)',
    ],
    epicConnection: 'Even the Devas (Aditi’s sons), Asuras (Diti & Danu’s sons), Garudas (Vinata’s sons), and Nagas (Kadru’s sons) are half-brothers through Father Kashyapa Prajapati!',
  },
  {
    id: 'bridge-aditya-to-ashwini',
    title: '2. Two Adityas Unite to Birth the 2 Ashwini Kumaras',
    sanskrit: 'सूर्य–त्वष्टा संयोगः (अश्विनी जन्म)',
    clansConnected: ['12 Adityas', '2 Ashwini Kumaras'],
    summary:
      'The 2 Ashwini Kumaras (Nasatya & Dasra) are not a separate distant race—their father is Vivasvan/Surya (Aditya #6), and their mother Samjna Devi is the daughter of Tvashta/Vishwakarma (Aditya #7)! Thus both Ashwini Kumaras are direct grandsons of Kashyapa & Aditi through two Aditya parents.',
    lineageChain: [
      'Kashyapa + Aditi',
      'Surya (Aditya #6) + Samjna (daughter of Tvashta, Aditya #7)',
      'Nasatya & Dasra (2 Ashwini Kumaras)',
    ],
    epicConnection: 'In Mahabharata, the Ashwini Kumaras invoke their grace for Queen Madri to birth Nakula & Sahadeva, uniting the twin divine healers with the Kuru dynasty.',
  },
  {
    id: 'bridge-surya-chandra-union',
    title: '3. Marriage of Ila & Budha Unites Surya Vamsha & Chandra Vamsha',
    sanskrit: 'इला–बुध विवाहः (सूर्य–चन्द्र वंश मिलनम्)',
    clansConnected: ['12 Adityas (Surya)', '8 Vasus (Soma / Chandra)'],
    summary:
      'Vaivasvata Manu (son of Aditya #6 Surya) has daughter Ila; Soma/Chandra (Vasu #3, also linked with Rishi Atri & Anasuya) has son Budha (Mercury). When Budha weds Ila, their son Pururavas inaugurates the Chandra Vamsha—fusing the Aditya and Vasu bloodlines forever.',
    lineageChain: [
      'Surya (Aditya #6) → Vaivasvata Manu → Ila + Ikshvaku (Sri Rama)',
      'Soma (Vasu #3) → Budha + Ila → Pururavas → Yayati',
      'Yadu (Sri Krishna) & Puru → Bharata → Kuru (Pandavas)',
    ],
    epicConnection: 'Lord Sri Rama (Surya Vamsha) and Lord Sri Krishna (Chandra Vamsha) descend from this intertwined Aditya–Vasu family tree!',
  },
  {
    id: 'bridge-vishnu-upendra',
    title: '4. Supreme Lord Vishnu Enters Aditi’s Womb as Upendra (Vamana)',
    sanskrit: 'विष्णुः उपेन्द्रः वामनावतारः',
    clansConnected: ['Trimurti (Vishnu)', '12 Adityas (Indra & Kashyapa-Aditi)'],
    summary:
      'Though Lord Maha Vishnu is the eternal source of Brahma and the cosmos, out of boundless love for Kashyapa and Aditi’s tapasya, He incarnates as their twelfth son—Aditya #8 Vishnu (Upendra / Vamana)—becoming the younger brother of Indra to restore Swarga from King Mahabali.',
    lineageChain: [
      'Mahavishnu (Supreme Preserver)',
      'Incarnates to Kashyapa + Aditi as Vamana / Upendra (Aditya #8)',
      'Younger brother of Indra (Aditya #5) & Protector of all 33 Devas',
    ],
    epicConnection: 'Connects the Dashavatara directly into the 12 Adityas; later Kashyapa & Aditi incarnate as Vasudeva & Devaki (and Dasharatha & Kausalya) to receive Vishnu again!',
  },
  {
    id: 'bridge-prabhasa-bhishma',
    title: '5. Vasu #8 Prabhasa Incarnates as Bhishma Pitamaha',
    sanskrit: 'प्रभास वसुः भीष्म पितामहः',
    clansConnected: ['8 Vasus', 'Chandra Vamsha (Kurus)', 'Goddess Ganga'],
    summary:
      'When the 8 Vasus playfully took Sage Vasishtha’s sacred cow Nandini (daughter of Surabhi—mother of the 11 Rudras!), Vasishtha decreed they be born as mortals. Goddess Ganga bore all 8 as sons of King Shantanu; seven returned to heaven immediately while Prabhasa (Dyaus) lived a long life of supreme Brahmacharya as Bhishma Pitamaha.',
    lineageChain: [
      'Dharma + Vasu → 8 Vasus (led by Prabhasa)',
      'Sage Vasishtha & Nandini (daughter of Surabhi)',
      'Goddess Ganga + King Shantanu → Devavrata Bhishma',
    ],
    epicConnection: 'Links the 8 Vasus, Surabhi’s Rudra-cow lineage, Goddess Ganga (flowing from Vishnu’s feet & Shiva’s matted locks), and the entire Mahabharata!',
  },
  {
    id: 'bridge-pandavas-mukoti',
    title: '6. Pandavas & Hanuman: Direct Amshas of the Mukoti Clans',
    sanskrit: 'पाण्डवाः तथा हनुमान् — मुकोटि देवांशः',
    clansConnected: ['12 Adityas', '11 Rudras', '8 Vasus', '2 Ashwini Kumaras'],
    summary:
      'Every single heroic figure of the Itihasas carries a direct spark (Amsha) from the four Mukoti Devatalu groups: Lord Hanuman is the 11th Rudra Avatara AND son of Vayu (Vasu #5); Arjuna is son of Indra (Aditya #5); Karna is son of Surya (Aditya #6); Yudhishthira is son of Dharma (Father of the 8 Vasus); Bhima is son of Vayu (Vasu #5); Nakula & Sahadeva are sons of the 2 Ashwini Kumaras!',
    lineageChain: [
      'Shiva (11 Rudras) + Vayu (Vasu #5) → Lord Hanuman (Rudramsha & Vayuputra)',
      'Dharma + Vayu + Indra + Surya + Ashwinis → Yudhishthira, Bhima, Arjuna, Karna, Nakula, Sahadeva',
      'Agni (Vasu #6) → Lord Kartikeya’s spark & Draupadi / Dhrishtadyumna',
    ],
    epicConnection: 'Shows that Ramayana and Mahabharata are the living earthly symphony of all 33 Mukoti Devatalu acting together to uphold Dharma!',
  },
];

export const MUKOTI_THIRTY_THREE_EXPANSION = [
  {
    category: '12 Adityas (Solar Governors)',
    count: '12',
    scripturalMeaning: 'Twelve luminous aspects of Surya governing the 12 lunar-solar months and cosmic law.',
    cosmicExpansion: 'Radiate into solar rays, seasons, Rasis, and the Surya Vamsha dynasties.',
  },
  {
    category: '11 Rudras (Vital Pranas & Shiva Forms)',
    count: '11',
    scripturalMeaning: '10 Pranas (Prana, Apana, Vyana, Udana, Samana + 5 Upapranas) + 1 Atman (Conscious Self).',
    cosmicExpansion: 'Radiate into Rudra Ganas, Bhairavas, Virabhadra, and every living breath across the cosmos.',
  },
  {
    category: '8 Vasus (Elemental Foundations)',
    count: '8',
    scripturalMeaning: 'Earth, Water, Fire, Air, Sky/Light, Dawn, Moon, and Pole Star—the habitat of all life.',
    cosmicExpansion: 'Radiate into the Pancha Mahabhutas, 27 Nakshatras, sacred rivers, and Navagrahas.',
  },
  {
    category: '2 Ashwini Kumaras (Twin Healers)',
    count: '2',
    scripturalMeaning: 'Nasatya & Dasra (or Indra & Prajapati / Heaven & Earth in Shatapatha Brahmana).',
    cosmicExpansion: 'Radiate into Ayurveda, medicinal herbs (Oshadhis), twilight balance, and vitality.',
  },
  {
    category: 'Why "33 Koti" = Both 33 Supreme Types & 33 Crore Devatas',
    count: '33 → 33 Cr',
    scripturalMeaning: 'In Sanskrit, "Koti" (कोटि) has two authentic meanings: (1) Supreme Category/Type (as proven in Brihadaranyaka Upanishad 3.9.2 where Yajnavalkya enumerates 8+11+12+2 = 33), and (2) Ten Million (Crore).',
    cosmicExpansion: 'Devotional tradition celebrates BOTH: the 33 foundational Vedic Devas manifest into 49 Maruts, 10 Dikpalas, 9 Navagrahas, 7 Sapta Rishis, Matrikas, Gandharvas, Yakshas, Siddhas, and 33 Crore guardian forces permeating every atom of creation—yet all 33 ultimately merge into ONE Parabrahman (Brihadaranyaka Upanishad 3.9.9)!',
  },
];

export const ALL_MUKOTI_DEVATALU: MukotiDevata[] = [
  // =========================================================================
  // PART I: THE 12 ADITYAS (1 – 12) — Sons of Kashyapa Prajapati & Aditi Devi
  // =========================================================================
  {
    id: 'aditya-dhata',
    number: 1,
    group: 'aditya',
    name: 'Dhata (Dhatri)',
    sanskrit: 'धाता',
    telugu: 'ధాత',
    epithet: 'Cosmic Ordainer & Sustainer of Creation',
    domain: 'Preservation of Dharma, Marriage, Progeny & Auspicious Beginnings',
    monthOrElement: 'Chaitra Masa (Spring Equinox Sun)',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Kuhu, Sinivali, Raka & Anumati (Lunar Phase Goddesses)',
    progeny: 'Prana (Vitality) & Auspicious Lunar Tithi blessings',
    history:
      'Dhata is the eldest Aditya presiding over the spring month of Chaitra, when the Vedic New Year (Ugadi) blooms. As the cosmic ordainer who mirrors Lord Brahma’s creative harmony in the solar orb, Dhata blesses households with righteous children, healthy pregnancies, and harmonious vows. In the Rigveda and Taittiriya Brahmana, he is invoked during Vivaha (marriage) samskaras to firmly establish the couple in Dharma.',
    mantra: 'ॐ धातृ आदित्याय नमः',
    scripturalSource: 'Rigveda 10.190 · Vishnu Purana 1.15 · Bhagavata Purana 6.18',
    interlinks: [
      { targetId: 'aditya-aryaman', targetLabel: 'Aryaman (Aditya #2)', relation: 'Brother', explanation: 'Together with Aryaman and Bhaga, Dhata presides over sacred Vedic marriage vows and family lineage.' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Maternal Cousin & In-Law Link', explanation: 'Dhata’s consorts (Raka, Sinivali, Kuhu, Anumati) personify the lunar phases governed by his cousin Soma.' },
    ],
  },
  {
    id: 'aditya-aryaman',
    number: 2,
    group: 'aditya',
    name: 'Aryaman',
    sanskrit: 'अर्यमन्',
    telugu: 'అర్యముడు',
    epithet: 'Lord of Nobility, Ancestors & Sacred Hospitality',
    domain: 'Chivalry, Honorable Marriages, Pitru Loka & The Milky Way Path',
    monthOrElement: 'Vaishakha Masa · Presiding Deity of Uttara Phalguni Nakshatra',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Matrika Devi',
    progeny: 'Charshani & Noble Protectors of Human Dharma',
    history:
      'Aryaman is revered by Lord Sri Krishna in the Bhagavad Gita (10.29): “Among the Pitris (ancestors), I am Aryaman.” He is the guardian of sacred covenants, lifelong friendships, and honorable marriage alliances. The Milky Way is poetically called “Aryamnah Pantha” (The Path of Aryaman), along which virtuous souls travel to the higher celestial realms.',
    mantra: 'ॐ अर्यम्णे आदित्याय नमः',
    scripturalSource: 'Rigveda 1.136 · Bhagavad Gita 10.29 · Bhagavata Purana 6.18.4',
    interlinks: [
      { targetId: 'aditya-mitra', targetLabel: 'Mitra (Aditya #3)', relation: 'Brother & Co-Guardian', explanation: 'Frequently invoked in the Vedic triad Mitra-Varuna-Aryaman as supreme keepers of sacred oaths.' },
      { targetId: 'aditya-bhaga', targetLabel: 'Bhaga (Aditya #10)', relation: 'Brother', explanation: 'Bhaga governs Purva Phalguni while Aryaman governs Uttara Phalguni—the twin wedding Nakshatras!' },
    ],
  },
  {
    id: 'aditya-mitra',
    number: 3,
    group: 'aditya',
    name: 'Mitra',
    sanskrit: 'मित्रः',
    telugu: 'మిత్రుడు',
    epithet: 'Lord of Sacred Friendship, Truth & Daylight',
    domain: 'Harmony, Contracts, Compassion, Sincerity & Anuradha Nakshatra',
    monthOrElement: 'Jyeshtha Masa · Presiding Deity of Anuradha Nakshatra',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Revati Devi',
    progeny: 'Utsarga, Arishta, Pippala · Co-father of Sage Agastya & Sage Vasishtha (with Varuna)',
    history:
      'Mitra embodies universal friendliness, goodwill, and the serene light of dawn and day. Together with his twin-in-duty Varuna (guardian of night and cosmic oceans), Mitra watches over all honest vows and peaceful communities. In a celebrated Puranic narrative, Mitra and Varuna jointly gave birth to the two towering Vedic sages—Maharshi Vasishtha (Guru of Sri Rama’s Surya Vamsha) and Maharshi Agastya!',
    mantra: 'ॐ मित्राय नमः',
    scripturalSource: 'Rigveda 3.59 (Mitra Sukta) · Taittiriya Upanishad 1.1 · Bhagavata Purana 6.18',
    interlinks: [
      { targetId: 'aditya-varuna', targetLabel: 'Varuna (Aditya #4)', relation: 'Brother & Eternal Partner', explanation: 'Mitra-Varuna act as one dual cosmic force and jointly fathered Sages Vasishtha and Agastya.' },
      { targetId: 'vasu-prabhasa', targetLabel: 'Prabhasa / Bhishma (Vasu #8)', relation: 'Sage Vasishtha Lineage Link', explanation: 'Mitra & Varuna’s son Sage Vasishtha was the very Rishi whose cow Nandini set in motion Prabhasa’s birth as Bhishma!' },
    ],
  },
  {
    id: 'aditya-varuna',
    number: 4,
    group: 'aditya',
    name: 'Varuna',
    sanskrit: 'वरुणः',
    telugu: 'వరుణుడు',
    epithet: 'Sovereign of Cosmic Law (Rita) & Celestial Waters',
    domain: 'Oceans, Rain, Moral Truth, Western Direction (Dikpala) & Shatabhisha Nakshatra',
    monthOrElement: 'Ashadha Masa · Guardian of the West',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Varuni (Gauri / Charshani)',
    progeny: 'Sage Bhrigu (in Varuni Kalpa), Valmiki, Sage Vasishtha & Agastya (with Mitra), Pushkara',
    history:
      'One of the grandest Rigvedic Devas, Varuna rides the Makara (celestial sea-creature) and holds the Varunapasha (noose of moral truth). He upholds Rita—the invisible natural and ethical order that keeps rivers flowing, planets orbiting, and hearts truthful. Lord Krishna declares in Bhagavad Gita (10.29): “Among aquatic beings, I am Varuna.” He gifted the divine Gandiva bow and inexhaustible quivers to Arjuna through Agni at Khandavaprastha.',
    mantra: 'ॐ वरुणाय नमः',
    scripturalSource: 'Rigveda 1.25 & 7.86 · Taittiriya Upanishad (Bhrigu Valli) · Bhagavad Gita 10.29',
    interlinks: [
      { targetId: 'aditya-mitra', targetLabel: 'Mitra (Aditya #3)', relation: 'Brother & Co-Ruler of Rita', explanation: 'Mitra rules daylight warmth while Varuna rules the starry night sky and deep cosmic waters.' },
      { targetId: 'vasu-apa', targetLabel: 'Apa (Vasu #1)', relation: 'Maternal Cousin (Water Element)', explanation: 'Varuna commands the cosmic ocean waters while his maternal cousin Vasu Apa embodies the primordial water element.' },
      { targetId: 'vasu-anala', targetLabel: 'Anala / Agni (Vasu #6)', relation: 'Mahabharata Alliance', explanation: 'Varuna supplied the divine Gandiva bow and chariot to Agni to empower Arjuna (son of Varuna’s brother Indra).' },
    ],
  },
  {
    id: 'aditya-indra',
    number: 5,
    group: 'aditya',
    name: 'Indra (Shakra / Devendra)',
    sanskrit: 'इन्द्रः (शक्रः)',
    telugu: 'ఇంద్రుడు (దేవేంద్రుడు)',
    epithet: 'King of the Devas & Wielder of the Vajra Thunderbolt',
    domain: 'Swarga Loka, Thunder, Rain-Giving Clouds, Valor, Eastern Direction & Jyeshtha Nakshatra',
    monthOrElement: 'Shravana Masa (Monsoon Peak) · Guardian of the East',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Shachi Devi (Indrani, daughter of Puloman)',
    progeny: 'Jayanta, Jayanti, Chitragupta (lineage link), Vali (Ramayana), Arjuna (Pandava)',
    history:
      'Indra (Shakra) is the celebrated monarch of Swarga and leader of all 33 Mukoti Devatalu, riding the four-tusked white elephant Airavata and wielding the Vajra crafted from Maharshi Dadhichi’s sacred bones by Tvashta (Aditya #7). In the Rigveda over 250 hymns praise Indra for slaying Vritra to release the life-giving rivers and monsoon rains. He fathered Vali in Ramayana and the peerless archer Arjuna in Mahabharata.',
    mantra: 'ॐ इन्द्राय नमः',
    scripturalSource: 'Rigveda 1.32 & 2.12 · Bhagavata Purana 6.9–11 · Mahabharata Adi Parva',
    interlinks: [
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu / Upendra (Aditya #8)', relation: 'Younger Brother', explanation: 'Lord Vishnu incarnated as Vamana (Upendra) specifically as Indra’s younger brother to reclaim Swarga.' },
      { targetId: 'aditya-tvashta', targetLabel: 'Tvashta (Aditya #7)', relation: 'Brother & Weapon-Maker', explanation: 'Tvashta forged Indra’s invincible Vajra thunderbolt from Maharshi Dadhichi’s ascetic bones.' },
      { targetId: 'vasu-anila', targetLabel: 'Anila / Vayu (Vasu #5)', relation: 'Cousin & Battle Companion', explanation: 'Indra and Vayu ride together in the Rigveda; their sons Arjuna and Bhima fought side by side at Kurukshetra.' },
    ],
  },
  {
    id: 'aditya-vivasvan',
    number: 6,
    group: 'aditya',
    name: 'Vivasvan (Surya Narayana)',
    sanskrit: 'विवस्वान् (सूर्यः)',
    telugu: 'వివస్వంతుడు (సూర్యభగవానుడు)',
    epithet: 'Radiant Soul of the Universe & Progenitor of Humanity',
    domain: 'Visible Sun, Soul (Atman), Eyesight, Health, Time & Source of Surya Vamsha',
    monthOrElement: 'Bhadrapada Masa · King of the Navagrahas',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Samjna Devi (daughter of Tvashta / Vishwakarma) & Chhaya Devi',
    progeny: 'Vaivasvata Manu, Yama Dharma, Yamuna (Yami), Shani Deva, Tapati, Nasatya & Dasra (2 Ashwini Kumaras), Sugriva, Karna',
    history:
      'Vivasvan is the luminous visible Sun to whom Lord Sri Krishna first taught the eternal Bhagavad Gita (4.1) at the dawn of the Manvantara, who passed it to Vaivasvata Manu and King Ikshvaku—the ancestor of Lord Sri Rama! Riding a golden chariot drawn by seven Vedic meters (horses) driven by Aruna (his half-brother via Kashyapa & Vinata!), Surya sustains every breath on Earth. Through Samjna he fathered the 2 Ashwini Kumaras, Yama, Yamuna, and Manu; through Chhaya he fathered Shani Deva; and through Kunti he fathered Danaveera Karna.',
    mantra: 'ॐ घृणिः सूर्याय नमः',
    scripturalSource: 'Rigveda 1.50 · Bhagavad Gita 4.1 · Markandeya Purana 77 · Aditya Hridayam',
    interlinks: [
      { targetId: 'aditya-tvashta', targetLabel: 'Tvashta (Aditya #7)', relation: 'Brother & Father-in-Law', explanation: 'Vivasvan wed Samjna, daughter of Tvashta/Vishwakarma, who trimmed a portion of Surya’s brilliance to craft Shiva’s Trishula and Vishnu’s Sudarshana Chakra!' },
      { targetId: 'ashwini-nasatya', targetLabel: 'Nasatya (Ashwini #1)', relation: 'Son', explanation: 'Born when Vivasvan met Samjna in equine form in Uttara Kuru.' },
      { targetId: 'ashwini-dasra', targetLabel: 'Dasra (Ashwini #2)', relation: 'Son', explanation: 'Twin brother of Nasatya and direct solar heir of Kashyapa & Aditi.' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Co-Ancestor of Royal Vamshas', explanation: 'Vivasvan’s granddaughter Ila married Soma’s son Budha, uniting Surya Vamsha and Chandra Vamsha.' },
    ],
  },
  {
    id: 'aditya-tvashta',
    number: 7,
    group: 'aditya',
    name: 'Tvashta (Vishwakarma Form)',
    sanskrit: 'त्वष्टा',
    telugu: 'త్వష్ట',
    epithet: 'Divine Architect, Sculptor of Forms & Forger of Celestial Astras',
    domain: 'Sacred Architecture, Vastu, Craftsmanship, Embryonic Formation & Chitra Nakshatra',
    monthOrElement: 'Ashwayuja (Ashwin) Masa · Presiding Deity of Chitra Nakshatra',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Rachana Devi (daughter of Virochana / Daitya lineage)',
    progeny: 'Samjna Devi (wife of Surya & mother of Ashwini Kumaras), Trishiras (Vishwarupa), Vritra (ritual creation)',
    history:
      'Tvashta is the master artisan of the Devas who shapes every living form and crafts the supreme divine instruments of the cosmos. When his daughter Samjna could not bear the scorching radiance of her husband Surya (Aditya #6), Tvashta gently polished Surya’s brilliance on his celestial lathe—and from those radiant solar shavings he forged Lord Vishnu’s Sudarshana Chakra, Lord Shiva’s Trishula, Kartikeya’s Vel spear, and Kubera’s Pushpaka Vimana!',
    mantra: 'ॐ त्वष्ट्रे आदित्याय नमः',
    scripturalSource: 'Rigveda 1.188 & 10.10 · Vishnu Purana 3.2 · Bhagavata Purana 6.6',
    interlinks: [
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Brother & Son-in-Law', explanation: 'Tvashta’s daughter Samjna married Surya; Tvashta’s solar craft created the Sudarshana Chakra and Trishula.' },
      { targetId: 'ashwini-nasatya', targetLabel: 'Nasatya (Ashwini #1)', relation: 'Maternal Grandfather', explanation: 'Tvashta is the maternal grandfather (Matamaha) of both Ashwini Kumaras via his daughter Samjna.' },
      { targetId: 'aditya-indra', targetLabel: 'Indra (Aditya #5)', relation: 'Brother', explanation: 'Forged Indra’s Vajra thunderbolt; also linked to the epic Vishwarupa-Vritra episode in Bhagavata Purana.' },
    ],
  },
  {
    id: 'aditya-vishnu',
    number: 8,
    group: 'aditya',
    name: 'Vishnu (Upendra / Vamana)',
    sanskrit: 'विष्णुः (उपेन्द्रः)',
    telugu: 'విష్ణువు (ఉపేంద్రుడు / వామనుడు)',
    epithet: 'All-Pervading Preserver & Greatest of the Twelve Adityas',
    domain: 'Cosmic Preservation, Trivikrama Three Strides, Dharma & Liberation',
    monthOrElement: 'Kartika Masa · “Among Adityas I am Vishnu” (Gita 10.21)',
    fatherName: 'Maharshi Kashyapa Prajapati (in Aditya/Vamana Avatara)',
    fatherVamsham: 'Supreme Adi Narayana incarnating into Brahma → Marichi → Kashyapa lineage',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Goddess Sri Mahalakshmi (Bhudevi & Niladevi)',
    progeny: 'Cosmic Dharma & Lord Brahma (from His lotus navel)',
    history:
      'In the Bhagavad Gita (10.21), Lord Sri Krishna proclaims: “Adityanam Aham Vishnuh — Among the Twelve Adityas, I am Vishnu.” Moved by Aditi Devi’s twelve-day Payovrata penance when King Mahabali conquered the three worlds, Supreme Narayana Himself took birth from Kashyapa and Aditi as the radiant young Brahmin Vamana (Upendra, “younger brother of Indra”). Expanding into cosmic Trivikrama, He measured Earth and Heaven in two strides and blessed Bali with immortality in Sutala.',
    mantra: 'ॐ नमो नारायणाय · ॐ उपेन्द्राय नमः',
    scripturalSource: 'Rigveda 1.22 (Vishnu Sukta) · Bhagavad Gita 10.21 · Bhagavata Purana 8.17–23',
    interlinks: [
      { targetId: 'aditya-indra', targetLabel: 'Indra (Aditya #5)', relation: 'Elder Brother (Upendra)', explanation: 'Born as Indra’s younger brother Vamana to restore Swarga and honor Aditi’s devotion.' },
      { targetId: 'rudra-shambhu', targetLabel: 'Shambhu (Rudra #9)', relation: 'Trimurti Unity (Harihara)', explanation: 'Vishnu and Shiva are inseparable pillars of Parabrahman—honored together as Harihara.' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Chandra Vamsha Avatara Link', explanation: 'Vishnu later incarnated as Sri Krishna in Soma’s Chandra Vamsha and as Sri Rama in Surya’s Aditya Vamsha!' },
    ],
  },
  {
    id: 'aditya-amshuman',
    number: 9,
    group: 'aditya',
    name: 'Amshuman (Amsha)',
    sanskrit: 'अंशुमान् (अंशः)',
    telugu: 'అంశుమంతుడు',
    epithet: 'Bearer of Radiant Solar Rays & Vital Energy',
    domain: 'Solar Rays (Amshu), Pranic Illumination, Clarity & Inner Warmth',
    monthOrElement: 'Margashirsha Masa (Sacred Gita Month)',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Solar Radiance Shakti (Prabha)',
    progeny: 'Luminous Solar Rays sustaining herbs and life on Earth',
    history:
      'Amshuman presides over the serene winter month of Margashirsha—the very month Lord Krishna praises as the finest of all months in the Bhagavad Gita (10.35). Representing the gentle, life-nourishing “Amshu” (golden beam of light and Soma essence), Amshuman infuses grains, medicinal herbs, and the meditating mind with sattvic clarity. In the Vishnu Purana, he travels in the solar chariot accompanied by Rishis, Gandharvas, Apsaras, and Nagas.',
    mantra: 'ॐ अंशुमते आदित्याय नमः',
    scripturalSource: 'Rigveda 2.27 · Vishnu Purana 2.10 · Bhagavata Purana 12.11',
    interlinks: [
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Brother', explanation: 'Distributes Surya’s brilliance as gentle, life-giving rays during winter Margashirsha.' },
      { targetId: 'vasu-pratyusha', targetLabel: 'Pratyusha (Vasu #7)', relation: 'Maternal Cousin (Light)', explanation: 'Shares the luminous mission of dispelling darkness alongside his Vasu cousin Pratyusha (Dawn).' },
    ],
  },
  {
    id: 'aditya-bhaga',
    number: 10,
    group: 'aditya',
    name: 'Bhaga',
    sanskrit: 'भगः',
    telugu: 'భగుడు',
    epithet: 'Bestower of Auspicious Fortune, Marital Joy & Spiritual Wealth',
    domain: 'Prosperity, Rightful Inheritance, Conjugal Harmony & Purva Phalguni Nakshatra',
    monthOrElement: 'Pushya (Pausha) Masa · Presiding Deity of Purva Phalguni',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Siddhi Devi',
    progeny: 'Mahima, Vibhu, Prabhu & Ashi (Blessings of Spiritual Splendor)',
    history:
      'The very word “Bhagavan” (One possessing six divine opulences) and “Saubhagya” (good fortune) derive from the sacred root of Bhaga! He ensures every sincere being receives their dharmic share of prosperity, grace, and household happiness. During Daksha’s Yajna, when Bhaga was blinded by Virabhadra (born of Lord Shiva’s wrath), compassionate Lord Shiva later restored Bhaga’s sight—demonstrating the harmony between the Adityas and the Rudras.',
    mantra: 'ॐ भगाय आदित्याय नमः',
    scripturalSource: 'Rigveda 7.41 (Bhaga Sukta) · Bhagavata Purana 4.7 & 6.18',
    interlinks: [
      { targetId: 'aditya-aryaman', targetLabel: 'Aryaman (Aditya #2)', relation: 'Brother', explanation: 'Co-presides over sacred marriage blessings and the Phalguni Nakshatra pair.' },
      { targetId: 'rudra-bhava', targetLabel: 'Bhava / Shiva (Rudra #11)', relation: 'Daksha Yajna Grace Link', explanation: 'Lord Shiva restored Bhaga’s eyes after Daksha’s Yajna, reconciling Daksha’s lineage with Kailasa.' },
    ],
  },
  {
    id: 'aditya-pushan',
    number: 11,
    group: 'aditya',
    name: 'Pushan',
    sanskrit: 'पूषा',
    telugu: 'పూషుడు',
    epithet: 'Nourisher of All Beings, Guide of Travelers & Guardian of Flocks',
    domain: 'Safe Journeys, Nutrition, Lost-Item Recovery, Spiritual Path & Revati Nakshatra',
    monthOrElement: 'Magha Masa · Presiding Deity of Revati Nakshatra',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Surya’s radiance (protector of sacred vows)',
    progeny: 'Guardian of earthly nourishment and safe pilgrimage routes',
    history:
      'Pushan (“The Nourisher”) guides travelers safely across roads and guides departed souls gently along the luminous path of light, celebrated in the concluding verses of the Isha Upanishad (“Pushan Ekarishe Yama Surya Prajapatya...”). Riding a chariot drawn by golden goats, Pushan protects livestock, agriculture, and pilgrims. Like Bhaga, he lost his teeth during Daksha’s Yajna and was graciously healed by Lord Shiva to partake of soft sacred offerings.',
    mantra: 'ॐ पूष्णे आदित्याय नमः',
    scripturalSource: 'Rigveda 1.42 & 6.54 · Isha Upanishad Verse 16 · Bhagavata Purana 6.18',
    interlinks: [
      { targetId: 'aditya-bhaga', targetLabel: 'Bhaga (Aditya #10)', relation: 'Brother', explanation: 'Both Bhaga and Pushan stood at grandfather Daksha’s Yajna and received Lord Shiva’s healing grace.' },
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Brother', explanation: 'Invoked alongside Surya and Yama in the Isha Upanishad to unveil the golden disc of Truth.' },
    ],
  },
  {
    id: 'aditya-parjanya',
    number: 12,
    group: 'aditya',
    name: 'Parjanya (Savitr / Rain-Giver)',
    sanskrit: 'पर्जन्यः',
    telugu: 'పర్జన్యుడు',
    epithet: 'Sovereign of Thunderclouds, Fertility & Life-Giving Rains',
    domain: 'Monsoon Clouds, Harvest Abundance, Purification & Renewal of Earth',
    monthOrElement: 'Phalguna Masa (Transition to Spring)',
    fatherName: 'Maharshi Kashyapa Prajapati',
    fatherVamsham: 'Lord Brahma → Maharshi Marichi + Kala → Maharshi Kashyapa Prajapati',
    motherName: 'Aditi Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti / Asikni → Aditi Devi',
    consort: 'Iravati / Earth Fertility Shakti',
    progeny: 'Life-sustaining rains, rivers, and flourishing crops',
    history:
      'Parjanya completes the Twelve Adityas as the cosmic solar heat that draws pure ocean waters skyward and returns them as nectarous monsoon rains to nourish all creatures. In the Bhagavad Gita (3.14), Sri Krishna traces the entire Yajna cycle directly to Parjanya: “From food beings arise; from Parjanya (rain) food arises; from Yajna arises Parjanya.” He closes the solar year in Phalguna so Earth awakens fresh for Chaitra.',
    mantra: 'ॐ पर्जन्याय आदित्याय नमः',
    scripturalSource: 'Rigveda 5.83 (Parjanya Sukta) · Bhagavad Gita 3.14 · Vishnu Purana 2.10',
    interlinks: [
      { targetId: 'aditya-indra', targetLabel: 'Indra (Aditya #5)', relation: 'Brother & Rain Partner', explanation: 'Indra parts the clouds with the Vajra while Parjanya pours gentle nourishing rainfall upon the soil.' },
      { targetId: 'vasu-dhara', targetLabel: 'Dhara / Earth (Vasu #4)', relation: 'Maternal Cousin', explanation: 'Parjanya’s rain fertilizes Earth (Vasu Dhara), uniting the Aditya sky with the Vasu earth.' },
    ],
  },

  // =========================================================================
  // PART II: THE 11 RUDRAS (13 – 23) — Forms of Lord Shiva / Prana Governors
  // =========================================================================
  {
    id: 'rudra-kapali',
    number: 13,
    group: 'rudra',
    name: 'Kapali (Mahadeva)',
    sanskrit: 'कपाली',
    telugu: 'కపాలి',
    epithet: 'Supreme Ascetic Who Dissolves Ego & Illusion',
    domain: 'Detachment (Vairagya), Transcendence of Time & Dissolution of Pride',
    monthOrElement: 'Prana (Primary Vital Breath) · First of the 11 Rudras',
    fatherName: 'Lord Brahma (Forehead Manifestation) / Kashyapa Prajapati (Surabhi Kalpa)',
    fatherVamsham: 'Swayambhu Sadashiva → Manifested from Lord Brahma’s Bhrumadhya (Forehead) as Nilalohita; also Kashyapa Prajapati',
    motherName: 'Adi Parashakti / Surabhi Devi (Daksha’s Daughter)',
    motherVamsham: 'Adi Shakti (Sati / Parvati) · In Surabhi Kalpa: Daksha Prajapati → Surabhi Devi',
    consort: 'Dhi Devi (Rudrani of Spiritual Intellect)',
    progeny: 'Rudra Ganas & Protectors of Kashi',
    history:
      'Kapali is the first of the Ekadasha Rudras listed in the Matsya Purana and Mahabharata. Carrying the sacred Kapala (alms bowl symbolizing total renunciation of ego), Kapali teaches that even cosmic sovereignty is transient compared to Self-realization. Worshiped in Kashi and Kapaleeshwarar Kshetra (Mylapore), he liberates seekers from deep karmic attachments.',
    mantra: 'ॐ कपालिने रुद्राय नमः',
    scripturalSource: 'Brihadaranyaka Upanishad 3.9.4 · Matsya Purana 171 · Mahabharata Adi Parva 66',
    interlinks: [
      { targetId: 'rudra-shambhu', targetLabel: 'Shambhu (Rudra #9)', relation: 'Unified Rudra Aspect', explanation: 'Kapali represents fierce renunciation while Shambhu embodies serene auspicious bliss—two faces of one Mahadeva.' },
      { targetId: 'aditya-dhata', targetLabel: 'Dhata (Aditya #1)', relation: 'Kashyapa-Daksha Kalpa Cousin', explanation: 'Through Surabhi (Daksha’s daughter) and Kashyapa, the 11 Rudras stand in direct family bond with the 12 Adityas.' },
    ],
  },
  {
    id: 'rudra-pingala',
    number: 14,
    group: 'rudra',
    name: 'Pingala',
    sanskrit: 'पिङ्गलः',
    telugu: 'పింగళుడు',
    epithet: 'Golden-Tawny Lord of Solar Prana & Kundalini Fire',
    domain: 'Pingala Nadi (Right Solar Energy Channel), Tapas & Vitality',
    monthOrElement: 'Apana Prana · Golden-Tawny Radiance',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead (Nilalohita) · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Sati-Parvati Shakti',
    consort: 'Vritti Devi (Rudrani of Mental Harmony)',
    progeny: 'Guardians of Yogic Tapas & Solar Prana',
    history:
      'Named for his golden-tawny matted locks glowing like molten sunfire, Pingala Rudra presides over the Pingala Nadi in the subtle yogic body—the warming solar breath channel that fuels courage, metabolism, and spiritual tapas. In Sri Rudram (Yajurveda), devotees bow to Babhru and Pingala to awaken radiant health and clarity.',
    mantra: 'ॐ पिङ्गलाय रुद्राय नमः',
    scripturalSource: 'Krishna Yajurveda (Sri Rudram) · Bhagavata Purana 3.12 · Matsya Purana',
    interlinks: [
      { targetId: 'vasu-anala', targetLabel: 'Anala / Agni (Vasu #6)', relation: 'Fire & Tapas Resonance', explanation: 'Pingala Rudra’s fiery yogic radiance harmonizes directly with Agni (Vasu #6) in sacred homas.' },
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Solar Nadi Connection', explanation: 'Governs the solar Pingala breath channel linked to Surya’s life-giving warmth.' },
    ],
  },
  {
    id: 'rudra-bhima',
    number: 15,
    group: 'rudra',
    name: 'Bhima',
    sanskrit: 'भीमः',
    telugu: 'భీముడు (రుద్ర రూపం)',
    epithet: 'Awe-Inspiring Protector Who Overwhelms Adharma',
    domain: 'Fearlessness, Protection of Sanctuaries, Space (Akasha) & Bhimashankar Jyotirlinga',
    monthOrElement: 'Vyana Prana · Subtle Ether (Akasha) Aspect of Ashtamurti',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Parvati Shakti',
    consort: 'Usana (Disha) Devi',
    progeny: 'Protectors of the Sahyadri & Cosmic Space',
    history:
      'Bhima Rudra is the awesome, unconquerable form of Shiva who terrorizes demonic forces yet shelters sincere devotees like a mountain fortress. One of the eight Ashtamurti forms of Shiva (governing Akasha/Space), he manifested in the Sahyadri hills as Bhimashankar Jyotirlinga to vanquish the tyrant Tripurasura’s son Bhimasura and protect King Kamarupeshwara.',
    mantra: 'ॐ भीमाय रुद्राय नमः',
    scripturalSource: 'Shiva Purana (Koti Rudra Samhita) · Shatapatha Brahmana 6.1.3',
    interlinks: [
      { targetId: 'vasu-anila', targetLabel: 'Anila / Vayu (Vasu #5)', relation: 'Strength & Epic Resonance', explanation: 'Just as Bhima Rudra anchors cosmic might among the Rudras, Vayu’s son Pandava Bhima bears his auspicious name.' },
    ],
  },
  {
    id: 'rudra-virupaksha',
    number: 16,
    group: 'rudra',
    name: 'Virupaksha',
    sanskrit: 'विरूपाक्षः',
    telugu: 'విరూపాక్షుడు',
    epithet: 'The Three-Eyed Lord of Transcendent Vision (Tryambaka)',
    domain: 'Third Eye of Wisdom (Ajna Chakra), Destruction of Illusion & Hampi Virupaksha',
    monthOrElement: 'Udana Prana · Sun, Moon & Fire as Three Eyes',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Parvati Shakti',
    consort: 'Uma (Pampadevi)',
    progeny: 'Guardians of Spiritual Discernment (Viveka)',
    history:
      'Virupaksha (“He of Extraordinary Eyes”) sees past the veil of Maya through his three cosmic eyes—the Sun (right), the Moon (left), and the Fire of Jnana (center forehead). Celebrated in the famous Hampi Virupaksha temple along the Tungabhadra river where Goddess Pampa (Parvati) won his hand through tapasya, Virupaksha burns away ignorance while illuminating inner truth.',
    mantra: 'ॐ विरूपाक्षाय रुद्राय नमः',
    scripturalSource: 'Shiva Purana · Mahabharata Anushasana Parva · Rigveda (Tryambaka)',
    interlinks: [
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Right Eye of Shiva', explanation: 'Vedic hymns declare Surya (Aditya #6) to be the right eye of Three-Eyed Virupaksha!' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Left Eye & Crescent Crown', explanation: 'Soma (Vasu #3) shines both as Virupaksha’s left eye and as the cooling crescent moon on his matted locks!' },
      { targetId: 'vasu-anala', targetLabel: 'Anala / Agni (Vasu #6)', relation: 'Third Eye of Fire', explanation: 'Agni (Vasu #6) blazes as Virupaksha’s transcendent third eye of wisdom.' },
    ],
  },
  {
    id: 'rudra-vilohita',
    number: 17,
    group: 'rudra',
    name: 'Vilohita (Nilalohita)',
    sanskrit: 'विलोहितः',
    telugu: 'విలోహితుడు',
    epithet: 'Crimson-Blue Primordial Rudra of Dawn & Twilight',
    domain: 'Purification, Dawn Radiance, Sandhya Meditation & Protection from Negativity',
    monthOrElement: 'Samana Prana · Deep Crimson-Blue Aura',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Emerged as Nilalohita from Brahma’s Forehead at Creation',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Sati-Parvati Shakti',
    consort: 'Niyut Devi (Rudrani of Cosmic Rhythm)',
    progeny: 'Primordial Rudra lineages of the early Kalpa',
    history:
      'Vilohita (“Deep Crimson,” closely linked with Nilalohita—blue-throated and crimson-hued) embodies the very first manifestation of Rudra at the dawn of creation, glowing like the rising sunrise sky. Sri Rudram hails him as Tamra, Aruna, and Vilohita—the compassionate Lord visible in the golden-crimson glow of every dawn who turns fierce obstacles into serene blessings.',
    mantra: 'ॐ विलोहिताय रुद्राय नमः',
    scripturalSource: 'Krishna Yajurveda (Sri Rudram Anuvaka 1) · Vishnu Purana 1.8',
    interlinks: [
      { targetId: 'vasu-pratyusha', targetLabel: 'Pratyusha (Vasu #7)', relation: 'Dawn Glow Resonance', explanation: 'Vilohita’s crimson sunrise hue harmonizes with Vasu Pratyusha (the Deva of first dawn light).' },
    ],
  },
  {
    id: 'rudra-shasta',
    number: 18,
    group: 'rudra',
    name: 'Shasta (Shatru-Damana / Dharma-Shasta)',
    sanskrit: 'शास्ता',
    telugu: 'శాస్తా',
    epithet: 'Supreme Teacher, Disciplinarian & Upholder of Righteous Law',
    domain: 'Vedic Discipline, Self-Mastery, Dharma Protection & Inner Guidance',
    monthOrElement: 'Naga Upaprana · Guiding Guru Principle',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Harihara Shasta Resonance',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Shakti Lineage',
    consort: 'Sarpi Devi (Rudrani of Graceful Motion)',
    progeny: 'Guardians of Dharmic Order & Forest Sanctuaries',
    history:
      'Shasta means “He who lovingly instructs, disciplines, and governs with Dharma.” As one of the Eleven Rudras, Shasta inspires moral restraint, steadfast spiritual practice, and fearless protection of the innocent. In South Indian devotional tradition, this Rudra principle also resonates profoundly with Lord Dharma Shasta (Sri Ayyappa), born from the divine union of Shiva and Vishnu (Mohini)!',
    mantra: 'ॐ शास्त्रे रुद्राय नमः',
    scripturalSource: 'Matsya Purana 171 · Mahabharata Adi Parva · Brahmanda Purana',
    interlinks: [
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu (Aditya #8)', relation: 'Harihara Shasta Unity', explanation: 'Echoes the sacred Harihara unity of Shiva and Vishnu celebrated as Lord Dharma Shasta.' },
    ],
  },
  {
    id: 'rudra-ajapada',
    number: 19,
    group: 'rudra',
    name: 'Ajapada (Aja Ekapada)',
    sanskrit: 'अजैकपात् (अजपादः)',
    telugu: 'అజైకపాదుడు (అజపాదుడు)',
    epithet: 'The Unborn One-Footed Cosmic Pillar Holding Up Heaven',
    domain: 'Axis Mundi (Cosmic Spine), Steadfast Meditation & Purva Bhadrapada Nakshatra',
    monthOrElement: 'Kurma Upaprana · Presiding Deity of Purva Bhadrapada',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Parvati Shakti',
    consort: 'Ila Devi (Rudrani of Sacred Speech & Offering)',
    progeny: 'Twin cosmic pillars with Ahirbudhnya sustaining Earth and Sky',
    history:
      'Aja Ekapada (“The Unborn One-Footed”) is one of the oldest Rigvedic Rudras—visualized as the single blazing pillar of cosmic lightning (Agni-Stambha) connecting Heaven and Earth, and in yoga as the central Sushumna spine standing unwavering in Samadhi. He presides over the 25th Nakshatra Purva Bhadrapada, bestowing penetrating spiritual fire and fearless focus.',
    mantra: 'ॐ अजैकपदे रुद्राय नमः',
    scripturalSource: 'Rigveda 2.31 & 10.65 · Taittiriya Brahmana · Mahabharata',
    interlinks: [
      { targetId: 'rudra-ahirbudhnya', targetLabel: 'Ahirbudhnya (Rudra #8)', relation: 'Inseparable Twin Rudra', explanation: 'Aja Ekapada rules Purva Bhadrapada (celestial sky pillar) while Ahirbudhnya rules Uttara Bhadrapada (deep cosmic ocean foundation).' },
    ],
  },
  {
    id: 'rudra-ahirbudhnya',
    number: 20,
    group: 'rudra',
    name: 'Ahirbudhnya',
    sanskrit: 'अहिर्बुध्न्यः',
    telugu: 'అహిర్బుధ్న్యుడు',
    epithet: 'Serpent-Guardian of the Deep Cosmic Waters & Kundalini Shakti',
    domain: 'Latent Kundalini Energy, Deep Wisdom, Spiritual Foundation & Uttara Bhadrapada Nakshatra',
    monthOrElement: 'Krikara Upaprana · Presiding Deity of Uttara Bhadrapada',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Parvati Shakti',
    consort: 'Ambika Devi',
    progeny: 'Protector of hidden spiritual treasures & Naga-Kundalini harmony',
    history:
      'Ahirbudhnya (“Serpent of the Cosmic Depths”) guards the primordial depths beneath the universe and the coiled Kundalini Shakti resting at the base of the spine. Celebrated alongside Aja Ekapada in the Rigveda and revered in the Pancharatra scripture *Ahirbudhnya Samhita* (a dialogue between Shiva and Narada on Lord Vishnu’s Sudarshana Shakti!), he unites Shaiva and Vaishnava mysticism.',
    mantra: 'ॐ अहिर्बुध्न्याय रुद्राय नमः',
    scripturalSource: 'Rigveda 1.186 & 7.34 · Ahirbudhnya Samhita · Taittiriya Brahmana',
    interlinks: [
      { targetId: 'rudra-ajapada', targetLabel: 'Ajapada (Rudra #7)', relation: 'Inseparable Twin Rudra', explanation: 'Together they govern the Bhadrapada Nakshatra pair—anchoring heaven above and the oceanic depths below.' },
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu (Aditya #8)', relation: 'Ahirbudhnya Samhita Link', explanation: 'In the Ahirbudhnya Samhita, this Rudra expounds the supreme glory of Lord Vishnu’s Sudarshana Chakra!' },
    ],
  },
  {
    id: 'rudra-shambhu',
    number: 21,
    group: 'rudra',
    name: 'Shambhu (Shankara)',
    sanskrit: 'शम्भुः (शङ्करः)',
    telugu: 'శంభుడు (శంకరుడు)',
    epithet: 'The Eternal Source of Supreme Auspiciousness & Peace',
    domain: 'Inner Bliss (Ananda), Healing, Compassion & Spiritual Liberation',
    monthOrElement: 'Devadatta Upaprana · Pure Sattvic Grace of Shiva',
    fatherName: 'Swayambhu Sadashiva / Brahma’s Forehead / Kashyapa Kalpa',
    fatherVamsham: 'Self-Born Mahadeva · Manifested via Brahma’s Forehead & Kashyapa Kalpa',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'United with Daksha’s daughter Sati → reborn as Parvati (Himavan & Menavati)',
    consort: 'Iravati / Parvati (Uma)',
    progeny: 'Lord Ganesha & Lord Kartikeya (Subrahmanya), Lord Hanuman (11th Rudra Avatara)',
    history:
      'Shambhu (“He from whom all happiness and auspiciousness arise”) is the beloved, serene heart of the Eleven Rudras. In the Bhagavad Gita (10.23), Lord Sri Krishna declares: “Rudranam Shankarash Chasmi — Among the Eleven Rudras, I am Shankara!” Whether meditating on Mount Kailasa, drinking Halahala poison during Samudra Manthan to save all 33 Devas, or granting Moksha in Kashi, Shambhu is pure boundless compassion.',
    mantra: 'ॐ नमः शिवाय · ॐ शम्भवे नमः',
    scripturalSource: 'Krishna Yajurveda (Sri Rudram) · Bhagavad Gita 10.23 · Shiva Purana',
    interlinks: [
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu (Aditya #8)', relation: 'Samudra Manthan & Trimurti', explanation: 'During Samudra Manthan, Shambhu drank the Halahala poison while Vishnu took Kurma and Mohini forms to give Amrita to all Devas.' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Crowned on Shiva’s Locks', explanation: 'When Daksha’s curse dimmed Chandra, compassionate Shambhu placed Soma on his own forehead at Somnath!' },
    ],
  },
  {
    id: 'rudra-chanda',
    number: 22,
    group: 'rudra',
    name: 'Chanda (Ugra / Fierce Protector)',
    sanskrit: 'चण्डः (उग्रः)',
    telugu: 'చండుడు (ఉగ్రుడు)',
    epithet: 'Fierce Destroyer of Evil, Injustice & Tamasic Obstacles',
    domain: 'Courage, Removal of Negativity, Protection of Devotees & Righteous Intensity',
    monthOrElement: 'Dhananjaya Upaprana · Dynamic Transformative Power',
    fatherName: 'Lord Brahma (Forehead) / Kashyapa Prajapati',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · Kashyapa Prajapati Lineage',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi / Kali-Durga Shakti',
    consort: 'Sudha Devi (Nectar of Grace)',
    progeny: 'Fierce guardians of sacred temple precincts (Chandikeshwara tradition)',
    history:
      'Chanda Rudra embodies the thunderous, uncompromising force of Dharma that shatters arrogance, negativity, and spiritual lethargy. In Shiva temples across South India, Sri Chandikeshwara—the devoted custodian of Shiva’s temple grace—is revered in the northern prakara at the conclusion of darshan, honoring total integrity and selfless temple seva.',
    mantra: 'ॐ चण्डाय रुद्राय नमः',
    scripturalSource: 'Matsya Purana 171 · Mahabharata Adi Parva · Shiva Agama',
    interlinks: [
      { targetId: 'rudra-bhima', targetLabel: 'Bhima (Rudra #3)', relation: 'Protective Rudra Pair', explanation: 'Chanda and Bhima together form the impenetrable protective shield around sacred temples and devotees.' },
    ],
  },
  {
    id: 'rudra-bhava',
    number: 23,
    group: 'rudra',
    name: 'Bhava (The Indwelling Atman & Lord of Existence)',
    sanskrit: 'भवः',
    telugu: 'భవుడు',
    epithet: 'Lord of Being, Life-Giving Water & The Eleventh Indwelling Self',
    domain: 'Existence (Sat), Compassion, Rebirth Liberation & Indwelling Consciousness (Atman)',
    monthOrElement: 'The 11th Rudra = Atman (Soul) · Water Aspect of Ashtamurti',
    fatherName: 'Swayambhu Sadashiva / Brahma’s Forehead / Kashyapa Kalpa',
    fatherVamsham: 'Sadashiva → Brahma’s Forehead · First of the 8 Ashtamurti Names (Shatapatha Brahmana)',
    motherName: 'Adi Parashakti / Surabhi Devi',
    motherVamsham: 'Daksha Prajapati → Surabhi Devi · Consort Bhavani (Parvati)',
    consort: 'Diksha / Bhavani Devi (Goddess Parvati)',
    progeny: 'All existence & the 11th Rudra Avatara Lord Hanuman (Shiva Purana)',
    history:
      'Bhava (“Existence Itself”) is the culminating 11th Rudra—the eternal indwelling Atman uniting the ten Pranas (Brihadaranyaka Upanishad 3.9.4). His consort is Goddess Bhavani (Parvati), making the cosmic parents Bhava-Bhavani. In the Shiva Purana and Hanuman Chalisa (“Shankara Suvana Kesari Nandana”), the 11th Rudra incarnated with the blessings of Vayu (Vasu #5) as Lord Hanuman to serve Sri Rama (Surya’s Aditya lineage)!',
    mantra: 'ॐ भवाय रुद्राय नमः',
    scripturalSource: 'Shatapatha Brahmana 6.1.3 · Brihadaranyaka Upanishad 3.9.4 · Shiva Purana',
    interlinks: [
      { targetId: 'vasu-anila', targetLabel: 'Anila / Vayu (Vasu #5)', relation: 'Lord Hanuman Incarnation Link', explanation: 'The 11th Rudra essence united with Vayu (Vasu #5) to manifest as Lord Anjaneya (Hanuman)!' },
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Guru of Hanuman', explanation: 'Surya (Aditya #6) became the direct Vedic Guru of Hanuman (11th Rudra Avatara) and ancestor of Hanuman’s Lord, Sri Rama!' },
    ],
  },

  // =========================================================================
  // PART III: THE 8 VASUS (24 – 31) — Sons of Dharma Prajapati & Vasu Devi
  // =========================================================================
  {
    id: 'vasu-apa',
    number: 24,
    group: 'vasu',
    name: 'Apa (Ahar — Primordial Water & Day)',
    sanskrit: 'आपः (अहः)',
    telugu: 'ఆపుడు (అహస్సు)',
    epithet: 'Deva of Sacred Waters, Purity & Life-Sustaining Flow',
    domain: 'Water Element (Jala Tattva), Sacred Rivers, Purification & Daytime Vitality',
    monthOrElement: 'Jala Tattva (Water) · First of the Eight Vasus',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma; Kashyapa in alternate Kalpa)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi (Sister of Aditi, Sati & Surabhi)',
    consort: 'Vaitandya / Pure Flowing Waters',
    progeny: 'Vaitanda, Shrama, Shanta & Muni (Virtues of Purity and Serenity)',
    history:
      'Apa (also listed as Ahar in Mahabharata) is the primordial Vasu embodying sacred Water—the cosmic womb from which all earthly life emerges. Celebrated in the Vedic Apah Suktam (“Apo Hi Shtha Mayobhuvah”), Apa purifies body, mind, and ritual offerings during every Hindu Sandhyavandanam and Abhishekam. Together with his seven Vasu brothers, he was born briefly to Goddess Ganga and King Shantanu before returning to Swarga.',
    mantra: 'ॐ आपो वसुवे नमः',
    scripturalSource: 'Rigveda 10.9 (Apah Sukta) · Vishnu Purana 1.15 · Mahabharata Adi Parva 66',
    interlinks: [
      { targetId: 'aditya-varuna', targetLabel: 'Varuna (Aditya #4)', relation: 'Maternal Cousin (Water)', explanation: 'Apa’s mother Vasu and Varuna’s mother Aditi are sisters (daughters of Daksha); together they govern sacred waters.' },
      { targetId: 'vasu-prabhasa', targetLabel: 'Prabhasa / Bhishma (Vasu #8)', relation: 'Brother', explanation: 'Shared the Vasishtha-Nandini episode and took brief birth through Goddess Ganga alongside Bhishma.' },
    ],
  },
  {
    id: 'vasu-dhruva',
    number: 25,
    group: 'vasu',
    name: 'Dhruva',
    sanskrit: 'ध्रुवः',
    telugu: 'ధ్రువుడు',
    epithet: 'The Unwavering Pole Star & Anchor of Celestial Time',
    domain: 'Constancy, Steadfast Devotion, Polar Axis & Cosmic Stability',
    monthOrElement: 'Dhruva Nakshatra (Pole Star) · Eternal Steadiness',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: 'Dharani Devi',
    progeny: 'Kala (Cosmic Time — Bhagavata Purana 6.6.13)',
    history:
      'Dhruva Vasu embodies the unmoving celestial pivot around which all constellations and planets revolve—and in the Bhagavata Purana his son is Kala (Time itself)! In Hindu weddings, newlyweds look up together at the Dhruva Star during Saptapadi, praying that their love, fidelity, and family Dharma remain as immovable as Dhruva. He also inspires the eternal station granted to the child-devotee Dhruva (grandson of Swayambhuva Manu).',
    mantra: 'ॐ ध्रुवाय वसुवे नमः',
    scripturalSource: 'Bhagavata Purana 6.6.13 · Vishnu Purana 1.15 · Grihya Sutras',
    interlinks: [
      { targetId: 'aditya-dhata', targetLabel: 'Dhata (Aditya #1)', relation: 'Maternal Cousin', explanation: 'Dhata blesses the beginning of marriage while Dhruva blesses its lifelong unshakable constancy.' },
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Brother', explanation: 'While Soma moves through all 27 Nakshatras monthly, brother Dhruva remains the fixed northern anchor.' },
    ],
  },
  {
    id: 'vasu-soma',
    number: 26,
    group: 'vasu',
    name: 'Soma (Chandra Deva)',
    sanskrit: 'सोमः (चन्द्रः)',
    telugu: 'సోముడు (చంద్రుడు)',
    epithet: 'Lord of the Moon, Mind, Medicinal Herbs & Founder of Chandra Vamsha',
    domain: 'Mind (Manas), Cool Nectar (Amrita), Plants/Oshadhis, Mrigashira Nakshatra & Lunar Dynasty',
    monthOrElement: 'Chandra (Moon) · King of Plants, Stars & Brahmins',
    fatherName: 'Dharma Prajapati (as Vasu) · Also Maharshi Atri (in Atri-Anasuya Kalpa)',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (and Brahma → Atri + Anasuya in Puranic birth)',
    motherName: 'Vasu Devi (as Vasu) · Anasuya Devi (in Atri Kalpa)',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: '27 Nakshatra Daughters of Daksha Prajapati (Rohini foremost)',
    progeny: 'Varchas (Abhimanyu’s divine spark!), Budha (Mercury) → Pururavas → Yayati → Yadu (Sri Krishna) & Kuru (Pandavas)',
    history:
      'Soma (Chandra) is one of the grandest connecting hubs of the entire Vedic universe! As Vasu #3 he married 27 daughters of Daksha Prajapati—the 27 Nakshatras of Vedic astrology—causing the lunar phases after Daksha’s curse was healed by Lord Shiva at Somnath. His son Budha married Ila (granddaughter of Aditya #6 Surya), founding the Chandra Vamsha in which Lord Sri Krishna (Yadu lineage) and the Pandavas (Kuru lineage) appeared; Soma’s son Varchas incarnated as the heroic Abhimanyu!',
    mantra: 'ॐ सोमाय नमः · ॐ चन्द्रमसे नमः',
    scripturalSource: 'Rigveda Mandala 9 (Soma Pavamana) · Vishnu Purana 4.6 · Mahabharata Adi Parva',
    interlinks: [
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Maternal Cousin & Royal In-Law', explanation: 'Soma’s son Budha wed Surya’s granddaughter Ila, uniting the Vasu Chandra Vamsha with the Aditya Surya Vamsha!' },
      { targetId: 'rudra-shambhu', targetLabel: 'Shambhu (Rudra #9)', relation: 'Savior & Crown Bearer', explanation: 'Lord Shiva saved Soma from Daksha’s waning curse and adorned His own crown with the crescent Moon.' },
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu (Aditya #8)', relation: 'Yadu / Sri Krishna Lineage', explanation: 'Lord Vishnu incarnated as Sri Krishna directly in Soma’s Chandra-Yadu dynasty!' },
    ],
  },
  {
    id: 'vasu-dhara',
    number: 27,
    group: 'vasu',
    name: 'Dhara (Prithvi / Earth)',
    sanskrit: 'धरः (पृथिवी)',
    telugu: 'ధరుడు (భూతత్త్వం)',
    epithet: 'Steadfast Supporter of Mountains, Forests & All Earthly Life',
    domain: 'Earth Element (Prithvi Tattva), Patience, Shelter, Abundance & Grounding',
    monthOrElement: 'Prithvi Tattva (Earth)',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: 'Manohara Devi',
    progeny: 'Dravina (Wealth), Hutahavyavaha (Ritual Offering), Shishira, Prana & Ramana',
    history:
      'Dhara (“The Bearer / Supporter”) personifies the steady, forgiving Earth element that patiently holds oceans, mountains, temples, and every creature without complaint. Through his consort Manohara, he fathers Dravina (earthly prosperity) and Shishira (cool winter nourishment). In the Brihadaranyaka Upanishad, Prithvi is named as one of the Eight Vasus because every living being dwells upon her.',
    mantra: 'ॐ धराय वसुवे नमः',
    scripturalSource: 'Atharvaveda 12.1 (Prithvi Sukta) · Bhagavata Purana 6.6.12 · Vishnu Purana 1.15',
    interlinks: [
      { targetId: 'aditya-parjanya', targetLabel: 'Parjanya (Aditya #12)', relation: 'Maternal Cousin (Sky & Earth)', explanation: 'Parjanya’s rain clouds nourish Dhara’s soil to sustain every harvest.' },
      { targetId: 'vasu-apa', targetLabel: 'Apa (Vasu #1)', relation: 'Brother', explanation: 'Earth (Dhara) and Water (Apa) form the tangible cradle of earthly life.' },
    ],
  },
  {
    id: 'vasu-anila',
    number: 28,
    group: 'vasu',
    name: 'Anila (Vayu Deva — Cosmic Wind & Prana)',
    sanskrit: 'अनिलः (वायुः)',
    telugu: 'అనిలుడు (వాయుదేవుడు)',
    epithet: 'Lord of Cosmic Wind, Breath of Life & Guardian of the Northwest',
    domain: 'Air Element (Vayu Tattva), Breath (Prana), Speed, Strength & Swati Nakshatra',
    monthOrElement: 'Vayu Tattva (Air) · Presiding Deity of Swati Nakshatra',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: 'Shivaa (Bharati / Swasti)',
    progeny: 'Manojava (Swift as Mind), Avijnatagati, Lord Hanuman (Vayuputra), Pandava Bhima, Sri Madhvacharya (Dvaita tradition)',
    history:
      'Anila (Vayu Deva) is the breath of all living creatures and the swift, unconquerable wind of the heavens. In the Ramayana, Vayu carried Lord Shiva’s 11th Rudra essence to Mother Anjana, birthing Lord Hanuman (Pavanaputra)—bridging the Vasus, the Rudras, and Sri Rama’s Aditya Surya Vamsha! In the Mahabharata, Vayu blessed Queen Kunti with the mighty Pandava Bhimasena. The Rigveda celebrates Vayu as the very first Deva invited to drink the morning Soma offering.',
    mantra: 'ॐ वायवे नमः · ॐ अनिलाय वसुवे नमः',
    scripturalSource: 'Rigveda 1.2 & 10.168 · Valmiki Ramayana Kishkindha Kanda · Bhagavata Purana 6.6',
    interlinks: [
      { targetId: 'rudra-bhava', targetLabel: 'Bhava (11th Rudra)', relation: 'Co-Origin of Lord Hanuman', explanation: 'Vayu (Vasu #5) bore the 11th Rudra spark to Anjana Devi, manifesting Lord Hanuman!' },
      { targetId: 'aditya-indra', targetLabel: 'Indra (Aditya #5)', relation: 'Maternal Cousin & Co-Charioteer', explanation: 'Indra-Vayu share a single Rigvedic chariot, and their sons Arjuna and Bhima stood together in Mahabharata.' },
      { targetId: 'vasu-anala', targetLabel: 'Anala / Agni (Vasu #6)', relation: 'Brother', explanation: 'Wind (Anila) fans Fire (Anala)—the inseparable Vedic pair behind every sacred Yajna.' },
    ],
  },
  {
    id: 'vasu-anala',
    number: 29,
    group: 'vasu',
    name: 'Anala (Agni Deva — Sacred Fire)',
    sanskrit: 'अनलः (अग्निः)',
    telugu: 'అనలుడు (అగ్నిదేవుడు)',
    epithet: 'Mouth of All 33 Devas, Priest of Yajna & Chief of the Eight Vasus',
    domain: 'Fire Element (Agni Tattva), Sacred Homa, Transformation, Southeast Direction & Krittika Nakshatra',
    monthOrElement: 'Agni Tattva (Fire) · “Among Vasus I am Pavaka (Agni)” (Gita 10.23)',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: 'Swaha Devi (daughter of Daksha Prajapati!)',
    progeny: 'Kumara (foster-carrier of Lord Kartikeya’s spark!), Pavaka, Pavamana, Shuchi; Draupadi & Dhrishtadyumna (from Yajna fire)',
    history:
      'The very first word of the Rigveda (1.1.1) is “Agnim Ile Purohitam”—honoring Agni (Anala) as the eternal priest and messenger who carries every offering (“Swaha!”) straight to all 33 Mukoti Devatalu! Lord Sri Krishna affirms in Bhagavad Gita (10.23): “Vasunam Pavakash Chasmi — Among the Eight Vasus, I am Fire.” Agni carried Lord Shiva’s blazing Tejas into the Saravana reeds for the birth of Lord Kartikeya (Subrahmanya), and from King Drupada’s Agni-Kunda emerged Draupadi and Dhrishtadyumna.',
    mantra: 'ॐ अग्नये स्वाहा · ॐ अनलाय वसुवे नमः',
    scripturalSource: 'Rigveda 1.1.1 · Bhagavad Gita 10.23 · Skanda Purana · Mahabharata Adi Parva',
    interlinks: [
      { targetId: 'rudra-shambhu', targetLabel: 'Shambhu (Rudra #9)', relation: 'Carrier of Kartikeya’s Birth', explanation: 'Agni received Lord Shiva’s divine Tejas and delivered it to Ganga and the Krittikas for Lord Subrahmanya’s birth!' },
      { targetId: 'vasu-anila', targetLabel: 'Anila / Vayu (Vasu #5)', relation: 'Brother', explanation: 'Vayu empowers Agni’s flame in every Vedic Yajna.' },
      { targetId: 'aditya-varuna', targetLabel: 'Varuna (Aditya #4)', relation: 'Maternal Cousin', explanation: 'Received the Gandiva bow from Varuna to grant to Arjuna at Khandavaprastha.' },
    ],
  },
  {
    id: 'vasu-pratyusha',
    number: 30,
    group: 'vasu',
    name: 'Pratyusha',
    sanskrit: 'प्रत्यूषः',
    telugu: 'ప్రత్యూషుడు',
    epithet: 'Luminous Deva of Early Dawn & Awakening Clarity',
    domain: 'Brahma Muhurta Dawn Light, Fresh Beginnings, Alertness & Spiritual Awakening',
    monthOrElement: 'Pratyusha (Pre-Sunrise Dawn Radiance)',
    fatherName: 'Dharma Prajapati',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati (Manasaputra of Brahma)',
    motherName: 'Vasu Devi',
    motherVamsham: 'Lord Brahma → Daksha Prajapati + Prasuti → Vasu Devi',
    consort: 'Usha / Morning Radiance',
    progeny: 'Maharshi Devala (celebrated Vedic sage praised in Bhagavad Gita 10.13!)',
    history:
      'Pratyusha embodies the crisp, silvery-gold radiance of early dawn just before sunrise—the sacred hour of Brahma Muhurta when the mind is purest for meditation and mantra japa. Through his lineage came Maharshi Devala, one of the greatest Vedic rishis specifically honored by Arjuna alongside Narada, Asita, and Vyasa in Bhagavad Gita (10.13)!',
    mantra: 'ॐ प्रत्यूषाय वसुवे नमः',
    scripturalSource: 'Vishnu Purana 1.15 · Bhagavata Purana 6.6.14 · Bhagavad Gita 10.13 (Devala link)',
    interlinks: [
      { targetId: 'ashwini-nasatya', targetLabel: 'Nasatya (Ashwini #1)', relation: 'Dawn-Time Companions', explanation: 'The Ashwini Kumaras ride across the sky at the exact dawn hour presided over by Pratyusha!' },
      { targetId: 'vasu-prabhasa', targetLabel: 'Prabhasa (Vasu #8)', relation: 'Brother', explanation: 'Pratyusha (Dawn) and Prabhasa (Brilliant Sky-Light) form the luminous pair closing the Eight Vasus.' },
    ],
  },
  {
    id: 'vasu-prabhasa',
    number: 31,
    group: 'vasu',
    name: 'Prabhasa (Dyaus — Incarnated as Bhishma Pitamaha)',
    sanskrit: 'प्रभासः (द्यौः · भीष्मः)',
    telugu: 'ప్రభాసుడు (భీష్మ పితామహుడు)',
    epithet: 'Radiant Lord of the Sky & Immortal Grandsire Bhishma',
    domain: 'Celestial Sky (Dyaus), Supreme Vow (Bhishma Pratijna), Wisdom & Selfless Duty',
    monthOrElement: 'Dyaus (Luminous Sky / Ether) · Father of Vishwakarma (in Puranic Vasu line)',
    fatherName: 'Dharma Prajapati (Heavenly) · King Shantanu (Earthly Incarnation)',
    fatherVamsham: 'Lord Brahma → Dharma Prajapati · Incarnated in Chandra Vamsha via King Shantanu',
    motherName: 'Vasu Devi (Heavenly) · Goddess Ganga (Earthly Incarnation)',
    motherVamsham: 'Lord Brahma → Daksha Prajapati → Vasu Devi · Reborn from Goddess Ganga',
    consort: 'Yogasiddha (sister of Guru Brihaspati in heaven) · Lifelong Brahmacharya as Bhishma on Earth',
    progeny: 'Divine Architect Vishwakarma (heavenly lineage via Yogasiddha)',
    history:
      'Prabhasa (Dyaus) is the most celebrated Vasu in Indian epic history! In heaven, his wife Yogasiddha (sister of Deva-Guru Brihaspati) longed for Sage Vasishtha’s sacred cow Nandini (daughter of Surabhi, mother of the 11 Rudras). When Prabhasa led his brothers to take Nandini, Vasishtha decreed they take human birth—seven were freed instantly by Goddess Ganga, while Prabhasa lived an extraordinary earthly life as Devavrata Bhishma Pitamaha, keeper of the Kuru throne and revealer of the sacred Vishnu Sahasranama before ascending back to the Vasus on Uttarayana!',
    mantra: 'ॐ प्रभासाय वसुवे नमः',
    scripturalSource: 'Mahabharata Adi Parva 96–99 & Anushasana Parva (Vishnu Sahasranama) · Bhagavata Purana 6.6',
    interlinks: [
      { targetId: 'vasu-soma', targetLabel: 'Soma / Chandra (Vasu #3)', relation: 'Brother & Earthly Dynasty Ancestor', explanation: 'As Bhishma, Prabhasa was born into the Kuru Chandra Vamsha founded by his own Vasu brother Soma!' },
      { targetId: 'aditya-vishnu', targetLabel: 'Vishnu (Aditya #8)', relation: 'Vishnu Sahasranama Revealer', explanation: 'Lying on his bed of arrows in Lord Krishna’s presence, Bhishma (Prabhasa) sang the 1,000 Names of Vishnu for all humanity!' },
      { targetId: 'rudra-kapali', targetLabel: '11 Rudras (Surabhi Lineage)', relation: 'Nandini Cow Link', explanation: 'Nandini was the daughter of Surabhi—linking Prabhasa’s earthly incarnation directly to the Surabhi-Rudra lineage!' },
    ],
  },

  // =========================================================================
  // PART IV: THE 2 ASHWINI KUMARAS (32 – 33) — Twin Sons of Surya & Samjna
  // =========================================================================
  {
    id: 'ashwini-nasatya',
    number: 32,
    group: 'ashwini',
    name: 'Nasatya (First Ashwini Kumara)',
    sanskrit: 'नासत्यः',
    telugu: 'నాసత్యుడు (అశ్వినీ కుమారుడు)',
    epithet: 'Divine Twin Physician of Truth, Health & Rejuvenation',
    domain: 'Ayurveda, Truthfulness (Na-Asatya), Youthful Vitality, Rescue & Ashwini Nakshatra',
    monthOrElement: 'Twilight Dawn · Co-Presiding Deity of Ashwini Nakshatra (Star #1)',
    fatherName: 'Vivasvan (Surya Deva — Aditya #6)',
    fatherVamsham: 'Lord Brahma → Marichi → Kashyapa + Aditi → Vivasvan (Surya Deva, Aditya #6)',
    motherName: 'Samjna Devi (in Ashwini Celestial Mare form)',
    motherVamsham: 'Lord Brahma → Marichi → Kashyapa + Aditi → Tvashta (Aditya #7) → Samjna Devi',
    consort: 'Surya’s Daughter Suryaa / Usha (Dawn Companionship)',
    progeny: 'Pandava Prince Nakula (born to Queen Madri in Mahabharata)',
    history:
      'Nasatya (“Ever True / Free from Falsehood”) is the elder of the radiant twin Ashwini Kumaras—the divine physicians of Swarga and masters of Ayurveda. Born when Samjna Devi (daughter of Aditya #7 Tvashta) practiced tapasya as a celestial mare in Uttara Kuru and Surya (Aditya #6) joined her as a golden stallion, Nasatya and Dasra restored youth to aged Sage Chyavana (creating the legendary Chyavanaprash!), restored eyesight to Upamanyu and Rijrashva, and blessed Queen Madri with the handsome warrior Nakula.',
    mantra: 'ॐ अश्विनीकुमाराभ्यां नमः · ॐ नासत्याय नमः',
    scripturalSource: 'Rigveda 1.34 & 1.116 · Brihadaranyaka Upanishad 3.9 · Bhagavata Purana 9.3 · Mahabharata Adi Parva',
    interlinks: [
      { targetId: 'ashwini-dasra', targetLabel: 'Dasra (Ashwini #2)', relation: 'Inseparable Twin Brother', explanation: 'Nasatya (health & truth) and Dasra (miraculous healing & beauty) always ride and heal together in a three-wheeled golden chariot.' },
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Father', explanation: 'Direct solar son of Surya Deva, uniting the Ashwini Kumaras with the 12 Adityas.' },
      { targetId: 'aditya-tvashta', targetLabel: 'Tvashta (Aditya #7)', relation: 'Maternal Grandfather', explanation: 'Grandson of divine architect Tvashta via mother Samjna Devi.' },
    ],
  },
  {
    id: 'ashwini-dasra',
    number: 33,
    group: 'ashwini',
    name: 'Dasra (Second Ashwini Kumara)',
    sanskrit: 'दस्रः',
    telugu: 'దస్రుడు (అశ్వినీ కుమారుడు)',
    epithet: 'Divine Twin Master of Miraculous Healing & Dawn Brilliance',
    domain: 'Miraculous Recovery, Cellular Renewal, Longevity, Astrology & Ashwini Nakshatra',
    monthOrElement: 'Twilight Dawn · Co-Presiding Deity of Ashwini Nakshatra (Star #1)',
    fatherName: 'Vivasvan (Surya Deva — Aditya #6)',
    fatherVamsham: 'Lord Brahma → Marichi → Kashyapa + Aditi → Vivasvan (Surya Deva, Aditya #6)',
    motherName: 'Samjna Devi (in Ashwini Celestial Mare form)',
    motherVamsham: 'Lord Brahma → Marichi → Kashyapa + Aditi → Tvashta (Aditya #7) → Samjna Devi',
    consort: 'Dawn Radiance / Suryaa Companionship',
    progeny: 'Pandava Prince Sahadeva (master of Vedic Jyotisha, born to Queen Madri!)',
    history:
      'Dasra (“Wondrous Miracle-Worker”) completes the sacred count of all 33 Mukoti Devatalu! Riding swiftly at the threshold of night and day alongside twin Nasatya, Dasra heals incurable afflictions, fashions an iron leg for warrior-queen Vishpala in the Rigveda (the earliest recorded miracle of restorative surgery!), and learned the secret Madhuvidya (Wisdom of Cosmic Honey) from Maharshi Dadhichi. Through his blessing was born Sahadeva—the wisest Jyotisha scholar among the Pandavas.',
    mantra: 'ॐ अश्विनीकुमाराभ्यां नमः · ॐ दस्राय नमः',
    scripturalSource: 'Rigveda 1.116–119 · Brihadaranyaka Upanishad 2.5 (Madhuvidya) · Mahabharata Adi Parva',
    interlinks: [
      { targetId: 'ashwini-nasatya', targetLabel: 'Nasatya (Ashwini #1)', relation: 'Inseparable Twin Brother', explanation: 'Together they govern Ashwini, the very first Nakshatra of the 27-star Vedic zodiac!' },
      { targetId: 'aditya-vivasvan', targetLabel: 'Vivasvan / Surya (Aditya #6)', relation: 'Father', explanation: 'Born of Surya’s solar energy—linking the healing Ashwinis directly to the Solar Dynasty.' },
      { targetId: 'vasu-pratyusha', targetLabel: 'Pratyusha (Vasu #7)', relation: 'Dawn-Hour Synergy', explanation: 'Rides at dawn alongside Vasu Pratyusha to awaken health and vitality in every living being.' },
    ],
  },
];

export interface AlliedPantheonOrder {
  id: string;
  orderName: string;
  sanskrit: string;
  telugu: string;
  countLabel: string;
  members: string[];
  fatherVamsham: string;
  motherVamsham: string;
  history: string;
  interlinkTo33Mukoti: string;
  linkedDevataIds: string[];
  scripturalSource: string;
}

export const ALLIED_MUKOTI_PANTHEON_ORDERS: AlliedPantheonOrder[] = [
  {
    id: 'order-navagrahas',
    orderName: 'Navagrahas (9 Planetary Devas)',
    sanskrit: 'नवग्रहाः',
    telugu: 'నవగ్రహాలు',
    countLabel: '9 Grahas',
    members: [
      'Surya (Sun)',
      'Chandra / Soma (Moon)',
      'Mangala / Kuja (Mars)',
      'Budha (Mercury)',
      'Brihaspati / Guru (Jupiter)',
      'Shukra (Venus)',
      'Shani (Saturn)',
      'Rahu (North Node)',
      'Ketu (South Node)',
    ],
    fatherVamsham:
      'Surya (Kashyapa), Chandra (Atri / Dharma), Mangala (Shiva/Earth), Budha (Chandra), Brihaspati (Maharshi Angiras), Shukra (Maharshi Bhrigu), Shani (Surya), Rahu & Ketu (Viprachitti in Kashyapa–Danu line).',
    motherVamsham:
      'Aditi (Surya), Anasuya / Vasu (Chandra), Bhudevi (Mangala), Tara (Budha), Shraddha/Vasuda (Brihaspati), Khyati/Kavyamata (Shukra), Chhaya (Shani), Simhika daughter of Daksha/Diti (Rahu & Ketu).',
    history:
      'The Navagrahas administer the Karma Phala (fruits of action) across all 12 Rasis and 27 Nakshatras. They are directly woven into the 33 Mukoti Devatalu: Surya IS Aditya #6 Vivasvan, Chandra IS Vasu #3 Soma, Shani is Surya’s son, Budha is Soma’s son, and Brihaspati & Shukra descend from Brahma’s Manasaputras Angiras and Bhrigu.',
    interlinkTo33Mukoti:
      'Directly embeds Aditya #6 (Surya) and Vasu #3 (Soma), while Shani is a half-brother of the 2 Ashwini Kumaras and Rahu–Ketu are Kashyapa-lineage cousins!',
    linkedDevataIds: ['aditya-vivasvan', 'vasu-soma', 'ashwini-nasatya'],
    scripturalSource: 'Matsya Purana 93 · Brihat Parashara Hora Shastra · Surya Siddhanta',
  },
  {
    id: 'order-dikpalas',
    orderName: 'Ashta / Dasha Dikpalas (10 Guardians of the Directions)',
    sanskrit: 'दश दिक्पालाः',
    telugu: 'దశ దిక్పాలకులు',
    countLabel: '10 Guardians',
    members: [
      'Indra (East)',
      'Agni (South-East)',
      'Yama (South)',
      'Nirrti (South-West)',
      'Varuna (West)',
      'Vayu (North-West)',
      'Kubera (North)',
      'Ishana (North-East)',
      'Brahma (Zenith / Above)',
      'Ananta / Vishnu (Nadir / Below)',
    ],
    fatherVamsham:
      'Indra & Varuna (Kashyapa), Agni & Vayu (Dharma / Brahma), Yama (Surya — Aditya #6), Kubera (Vishrava ← Pulastya ← Brahma), Ishana (Lord Shiva — 11 Rudras), Brahma & Vishnu (Trimurti).',
    motherVamsham:
      'Aditi (Indra & Varuna), Vasu Devi (Agni & Vayu), Samjna daughter of Tvashta (Yama), Ilavida (Kubera), Adi Parashakti / Uma (Ishana).',
    history:
      'Every Hindu temple Vastu Mandala and Vedic Yajna invokes the ten Dikpalas to guard the eight cardinal/intercardinal directions plus zenith and nadir. Six of the ten Dikpalas ARE direct members or sons of the 33 Mukoti Devatalu!',
    interlinkTo33Mukoti:
      'Indra (Aditya #5), Varuna (Aditya #4), Agni (Vasu #6), Vayu (Vasu #5), Ishana (11 Rudras), Vishnu (Aditya #8), and Yama (son of Aditya #6 & brother of Ashwini Kumaras).',
    linkedDevataIds: ['aditya-indra', 'aditya-varuna', 'vasu-anala', 'vasu-anila', 'rudra-shambhu'],
    scripturalSource: 'Rigveda · Brihat Samhita · Agni Purana · Vastu Shastra',
  },
  {
    id: 'order-maruts',
    orderName: 'Ekonapanchashat Maruts (49 Storm & Wind Devas)',
    sanskrit: 'एकोनपञ्चाशत् मरुतः',
    telugu: 'ఏకోనపంచాశత్ మరుత్తులు (49 మరుద్గణాలు)',
    countLabel: '49 Maruts (7 × 7)',
    members: [
      '7 Marut Ganas (7 × 7 = 49): Avaha, Pravaha, Udvaha, Samvaha, Vivaha, Parivaha, Paravaha — each presiding over 7 luminous wind currents across the 7 cosmic planes.',
    ],
    fatherVamsham:
      'Lord Brahma → Maharshi Marichi → Maharshi Kashyapa Prajapati (EXACT same father as the 12 Adityas!)',
    motherVamsham:
      'Lord Brahma → Daksha Prajapati → Diti Devi (elder sister of Aditi Devi, Vasu Devi & Surabhi Devi!)',
    history:
      'When Diti observed the strict Pumsavana vow to bear a son stronger than Indra, Indra entered her womb with his Vajra and divided the embryo into 7 and then 49 radiant beings—who cried out ("Ma Ruda!" — "Do not weep!"). Blessed by Lord Vishnu and Lord Shiva, the 49 Maruts became Indra’s most loyal celestial companions and thunder-charioteers rather than enemies.',
    interlinkTo33Mukoti:
      'Half-brothers of all 12 Adityas (via Father Kashyapa) AND maternal first cousins of the 12 Adityas & 8 Vasus (via Daksha’s daughters Diti, Aditi & Vasu); allied closely with Rudra and Vayu (Vasu #5)!',
    linkedDevataIds: ['aditya-indra', 'vasu-anila', 'rudra-bhima'],
    scripturalSource: 'Rigveda 1.85 · Bhagavata Purana 6.18 · Matsya Purana 7',
  },
  {
    id: 'order-sapta-rishis',
    orderName: 'Sapta Rishis & Prajapatis (7 Cosmic Sages of the Current Manvantara)',
    sanskrit: 'सप्तर्षयः',
    telugu: 'సప్తర్షులు',
    countLabel: '7 + 10 Patriarchs',
    members: [
      'Kashyapa (Father of Adityas, Maruts, Garudas & Nagas)',
      'Atri (Father of Dattatreya, Durvasa & Chandra)',
      'Bharadwaja (Angiras Vamsham)',
      'Vishwamitra (Kushika Kshatriya → Brahmarshi, Seer of Gayatri)',
      'Gautama (Angiras Vamsham)',
      'Jamadagni (Bhrigu Vamsham, Father of Parashurama)',
      'Vasishtha (Brahma Manasaputra, Guru of Surya Vamsha)',
      'First Manvantara Sapta Rishis: Marichi, Atri, Angiras, Pulastya, Pulaha, Kratu, Vasishtha',
    ],
    fatherVamsham:
      'Born directly as Manasaputras (Mind-born Sons) of Lord Brahma in the Swayambhuva Manvantara, continuing through Marichi, Bhrigu, and Angiras into the current Vaivasvata Manvantara.',
    motherVamsham:
      'Wedded to the sacred daughters of Kardama Prajapati + Devahuti (Kala, Anasuya, Arundhati, Havirbhu, Gati, Kriya, Khyati) and Daksha Prajapati’s daughters (Aditi, Diti, Svaha, etc.).',
    history:
      'The Sapta Rishis are the living ancestral bridge between Lord Brahma and the 33 Mukoti Devatalu. Maharshi Marichi fathers Kashyapa (father of the 12 Adityas); Maharshi Vasishtha’s cow Nandini (daughter of Surabhi) triggers Vasu #8 Prabhasa’s incarnation as Bhishma; and Sage Vasishtha serves as Kulaguru of the Surya Vamsha descended from Aditya #6 Vivasvan!',
    interlinkTo33Mukoti:
      'Ancestral Pitru Root of the entire 33 Mukoti Devatalu tree — Marichi → Kashyapa fathers the 12 Adityas, Atri connects to Soma (Vasu #3), and Vasishtha links Surabhi & Prabhasa (Vasu #8)!',
    linkedDevataIds: ['aditya-dhata', 'vasu-prabhasa', 'vasu-soma'],
    scripturalSource: 'Brihadaranyaka Upanishad 2.2.4 · Vishnu Purana 3.1 · Bhagavata Purana 8.13',
  },
  {
    id: 'order-kashyapa-wings',
    orderName: 'Garuda, Aruna, Nagas & Apsaras (Kashyapa’s Extended Cosmic Family)',
    sanskrit: 'गरुड · अरुण · नाग · अप्सरा वंशः',
    telugu: 'గరుడ, అరుణ, నాగ & అప్సరస వంశాలు',
    countLabel: 'Allied Celestial Clans',
    members: [
      'Garuda (King of Birds & Vahana of Lord Vishnu)',
      'Aruna (Charioteer of Surya Deva, Aditya #6)',
      'Ananta / Adishesha, Vasuki, Takshaka, Karkotaka, Padma, Mahapadma, Shankhapala, Kulika (Ashta Nagas)',
      'Urvashi, Rambha, Menaka, Tilottama (Apsaras) & Chitraratha, Tumburu, Vishwavasu (Gandharvas)',
    ],
    fatherVamsham:
      'Lord Brahma → Maharshi Marichi → Maharshi Kashyapa Prajapati (EXACT same father as the 12 Adityas!)',
    motherVamsham:
      'Lord Brahma → Daksha Prajapati → Vinata (Garuda & Aruna), Kadru (Ashta Nagas), Muni & Arishta (Apsaras & Gandharvas) — all sisters of Aditi, Vasu & Surabhi!',
    history:
      'This reveals one of the deepest secrets of Puranic genealogy: Garuda (Lord Vishnu’s mount), Aruna (Surya’s dawn charioteer), and Adishesha (Lord Vishnu’s cosmic serpent bed) are ALL half-brothers of the 12 Adityas through Maharshi Kashyapa and maternal cousins of the 8 Vasus and 11 Rudras through Daksha Prajapati!',
    interlinkTo33Mukoti:
      'Aruna drives the chariot of half-brother Surya (Aditya #6), Garuda carries half-brother Vishnu (Aditya #8), and Vasuki adorns the neck of Lord Shiva (11 Rudras)!',
    linkedDevataIds: ['aditya-vivasvan', 'aditya-vishnu', 'rudra-shambhu'],
    scripturalSource: 'Mahabharata Adi Parva (Astika Parva 16–34) · Bhagavata Purana 6.6',
  },
  {
    id: 'order-shakti-matrikas',
    orderName: 'Sapta Matrikas & Dasha Mahavidyas (Supreme Shakti Lineages)',
    sanskrit: 'सप्तमातृकाः · दशमहाविद्याः',
    telugu: 'సప్తమాతృకలు & దశమహావిద్యలు',
    countLabel: '7 Matrikas · 10 Mahavidyas',
    members: [
      'Sapta Matrikas: Brahmani, Maheshwari, Kaumari, Vaishnavi, Varahi, Indrani, Chamunda',
      'Dasha Mahavidyas: Kali, Tara, Tripura Sundari, Bhuvaneshwari, Bhairavi, Chhinnamasta, Dhumavati, Bagalamukhi, Matangi, Kamala',
    ],
    fatherVamsham:
      'Emanated from Adi Parashakti — incarnated as Sati (daughter of Daksha Prajapati) and reborn as Parvati (daughter of Himavan, King of the Himalayas).',
    motherVamsham:
      'Prasuti (wife of Daksha, daughter of Swayambhuva Manu & Shatarupa) and Mena Devi (daughter of Mount Meru & Pitris).',
    history:
      'During the cosmic battles of the Devi Mahatmyam (Markandeya Purana), the Shakti energies of Brahma, Shiva, Kartikeya, Vishnu, Varaha, and Indra manifested as the Sapta Matrikas, while during Daksha’s Yajna Sati manifested the Ten Mahavidyas to demonstrate that Mother Shakti is the supreme unifying power behind every single Devata.',
    interlinkTo33Mukoti:
      'Sati is Daksha’s daughter — making Goddess Parvati/Sati the direct sister of Aditi (mother of 12 Adityas), Vasu (mother of 8 Vasus), and Surabhi (mother of 11 Rudras), while Indrani and Vaishnavi embody the Shaktis of Adityas #5 and #8!',
    linkedDevataIds: ['rudra-shambhu', 'aditya-indra', 'aditya-vishnu'],
    scripturalSource: 'Markandeya Purana (Devi Mahatmyam Ch. 8) · Devi Bhagavata Purana · Shiva Purana',
  },
];

