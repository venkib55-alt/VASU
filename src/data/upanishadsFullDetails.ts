import type { ScriptureEpisodeItem } from './vedasUpanishadsEpisodes';

export interface UpanishadDoctrineItem {
  term: string;
  sanskrit: string;
  explanation: string;
}

export interface UpanishadDeepDetail {
  vedaAndBranch: string;
  structure: string;
  principalDialogues: string;
  coreDoctrines: UpanishadDoctrineItem[];
  dailyContemplation: string;
}

export interface Upanishad108TraditionTeaching {
  category: string;
  sanskritName: string;
  count: number;
  coreFocus: string;
  principalTeachings: string[];
  representativeTexts: string;
}

export const UPANISHAD_108_TRADITION_TEACHINGS: Upanishad108TraditionTeaching[] = [
  {
    category: 'Mukhya (Principal Vedanta)',
    sanskritName: 'मुख्य उपनिषदः',
    count: 13,
    coreFocus:
      'Foundational revelations commented upon by Adi Shankaracharya, Ramanujacharya, and Madhvacharya — establishing the non-dual unity of Atman and Brahman.',
    principalTeachings: [
      'The four Mahavakyas: Prajnanam Brahma, Aham Brahmasmi, Tat Tvam Asi, and Ayam Atma Brahma.',
      'Analysis of the five sheaths (Panchakosha) and four states of consciousness (Waking, Dream, Deep Sleep, Turiya).',
      'Direct dialogues between fearless seekers (Nachiketa, Shvetaketu, Maitreyi, Gargi, Bhrigu) and enlightened Rishis.',
    ],
    representativeTexts:
      'Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, Brihadaranyaka, Shvetashvatara, Kaushitaki, Maitrayaniya',
  },
  {
    category: 'Samanya Vedanta',
    sanskritName: 'सामान्य वेदान्त उपनिषदः',
    count: 21,
    coreFocus:
      'Universal Vedantic wisdom shared across all Hindu lineages, focusing on discrimination (Viveka), dispassion (Vairagya), cosmic creation, and liberation while living (Jivanmukti).',
    principalTeachings: [
      'Detailed inquiry into the subtle body, karma, rebirth, and dissolution of mental conditioning (Vasanas).',
      'Practical contemplation on the Witness Consciousness (Sakshi) that remains untouched by pleasure and pain.',
      'Harmony of devotion, ethical purity, and self-knowledge for householders and seekers alike.',
    ],
    representativeTexts:
      'Subala, Mantrika, Sarvasara, Niralamba, Shukarahasya, Vajrasuchika, Atmabodha, Skanda, Mudgala, Paingala, Mahopanishad, Annapurna, Adhyatma',
  },
  {
    category: 'Yoga Upanishads',
    sanskritName: 'योग उपनिषदः',
    count: 20,
    coreFocus:
      'Inner meditative sciences uniting Vedanta with Raja, Hatha, Laya, Mantra, and Nada Yoga — guiding prana, chakras, nadis, and unstruck inner sound (Anahata Nada).',
    principalTeachings: [
      'Mastery of Prana through Pranayama, Bandhas, Mudras, and awakening of Sushumna Nadi.',
      'Nada Anusandhana: dissolving the restless mind into subtle inner resonance until silence shines alone.',
      'Dhyana on the inner syllable Om (Pranava) through its four quarters culminating in Turiya.',
    ],
    representativeTexts:
      'Hamsa, Amritabindu, Amritanada, Kshurika, Tejobindu, Nadabindu, Dhyanabindu, Brahmavidya, Yogatattva, Trishikhibrahmana, Yogachudamani, Mandala Brahmana, Shandilya, Yogashikha, Pashupata Brahmana',
  },
  {
    category: 'Sannyasa Upanishads',
    sanskritName: 'संन्यास उपनिषदः',
    count: 17,
    coreFocus:
      'The path of complete inner renunciation, non-attachment, universal compassion (Abhaya to all beings), and the state of the Paramahamsa sage.',
    principalTeachings: [
      'True renunciation is not merely leaving outward duties, but relinquishing ego, ownership, and fear.',
      'The four traditional stages of monastic life (Kutichaka, Bahudaka, Hamsa, Paramahamsa) and Avadhuta freedom.',
      'Seeing the single Supreme Self equally in friend, stranger, scholar, and humble creature.',
    ],
    representativeTexts:
      'Nirvana, Aruni, Maitreya, Brihat-Sannyasa, Kundika, Brahma, Avadhuta, Kathashruti, Paramahamsa, Jabala, Ashrama, Naradaparivrajaka, Turiyatita, Bhikshuka, Yajnavalkya, Shatyayaniya',
  },
  {
    category: 'Vaishnava Upanishads',
    sanskritName: 'वैष्णव उपनिषदः',
    count: 14,
    coreFocus:
      'Contemplation of Lord Narayana, Sri Rama, Sri Krishna, and Sri Narasimha as the supreme Saguna and Nirguna Brahman — uniting pure Bhakti with Advaita Vedanta.',
    principalTeachings: [
      'The liberating power of the Ashtakshara (Om Namo Narayanaya), Rama Taraka Mantra, and Narasimha Anushtubh.',
      'Lord Narayana as the indwelling Antaryamin residing in the lotus of every heart.',
      'Surrender (Prapatti), constant remembrance, and seeing the entire cosmos as the body of Vishnu.',
    ],
    representativeTexts:
      'Narayana, Nrisimhatapini, Mahanarayana, Ramarahasya, Ramatapini, Vasudeva, Avyakta, Tarasara, Gopalatapini, Krishna, Hayagriva, Dattatreya, Garuda, Kalisantarana',
  },
  {
    category: 'Shaiva Upanishads',
    sanskritName: 'शैव उपनिषदः',
    count: 15,
    coreFocus:
      'Realization of Lord Shiva (Sadashiva / Rudra) as pure auspicious Consciousness, illuminating the inner meaning of Vibhuti (sacred ash), Rudraksha, and Panchakshara.',
    principalTeachings: [
      'Shiva is not merely an external deity but the silent, deathless Awareness behind all thoughts.',
      'Symbolic wisdom of Bhasma (burning ego and illusion into white purity) and Rudraksha meditation.',
      'Contemplation of Dakshinamurti (the silent guru), Kaivalya (absolute aloneness-freedom), and Panchabrahma.',
    ],
    representativeTexts:
      'Kaivalya, Atharvashiras, Atharvashikha, Brihajjabala, Kalagnirudra, Dakshinamurti, Sharabha, Akshamalika, Rudrahridaya, Bhasmajabala, Rudrakshajabala, Ganapati, Panchabrahma, Jabali',
  },
  {
    category: 'Shakta Upanishads',
    sanskritName: 'शाक्त उपनिषदः',
    count: 8,
    coreFocus:
      'Veneration of Maha Shakti — Devi Tripura Sundari, Saraswati, Lakshmi, and Bhavani — as the luminous creative Consciousness through whom Brahman manifests the cosmos.',
    principalTeachings: [
      'Brahman and Shakti are inseparable like fire and its heat, or the ocean and its waves.',
      'Inner worship of Sri Chakra (Antaryaga) where the human body and mind become the living temple of Devi.',
      'Awakening supreme wisdom (Vidya), speech (Vak), and fearless compassion through Devi contemplation.',
    ],
    representativeTexts:
      'Sita, Devi, Tripura, Tripuratapini, Bhavana, Saubhagyalakshmi, Saraswatirahasya, Bahvricha',
  },
];

export const UPANISHAD_DEEP_TEACHINGS: Record<string, UpanishadDeepDetail> = {
  'isha-upanishad': {
    vedaAndBranch: 'Shukla Yajurveda · Vajasaneyi Samhita (Final 40th Chapter)',
    structure: '18 luminous mantras — the only Mukhya Upanishad embedded directly inside a Veda Samhita.',
    principalDialogues: 'Direct revelation of Rishi Dadhyang Atharvana instructing the seeker on living in the world as the dwelling of the Lord.',
    coreDoctrines: [
      {
        term: 'Ishavasyam (Divine Pervasion)',
        sanskrit: 'ईशा वास्यमिदं सर्वम्',
        explanation:
          'Every moving and unmoving thing in the universe is enveloped by the Supreme Consciousness; nothing belongs exclusively to the small ego.',
      },
      {
        term: 'Tena Tyaktena Bhunjitha (Joyful Detachment)',
        sanskrit: 'तेन त्यक्तेन भुञ्जीथाः',
        explanation:
          'Enjoy life richly as a sacred trusteeship without possessiveness or greed — renunciation of ownership unlocks authentic joy.',
      },
      {
        term: 'Vidya & Avidya Synthesis',
        sanskrit: 'विद्यां चाविद्यां च यस्तद्वेदोभयं सह',
        explanation:
          'Balance practical action and worldly discipline (Avidya) with spiritual Self-knowledge (Vidya): through right action one crosses hardship, and through wisdom one tastes immortality.',
      },
      {
        term: 'Sama-Darshana (Equal Vision)',
        sanskrit: 'यस्तु सर्वाणि भूतान्यात्मन्येवानुपश्यति',
        explanation:
          'One who sees all beings within the Self and the Self within all beings never shrinks in hatred, fear, or sorrow.',
      },
    ],
    dailyContemplation:
      'Before beginning daily work, pause for one minute and offer every task, possession, and relationship as a sacred trust belonging to the Indwelling Lord, acting with full diligence yet zero possessiveness.',
  },

  'kena-upanishad': {
    vedaAndBranch: 'Samaveda · Talavakara Brahmana (Jaiminiya Shakha)',
    structure: '4 Khandas (35 mantras) — alternating crisp philosophical inquiry (Sections 1–2) with the famous parable of Uma Haimavati (Sections 3–4).',
    principalDialogues: 'Disciple questioning the Acharya ("By whom willed does the mind fly?") followed by Goddess Uma instructing Indra.',
    coreDoctrines: [
      {
        term: 'Shrotrasya Shrotram (The Witness Behind the Senses)',
        sanskrit: 'श्रोत्रस्य श्रोत्रं मनसो मनो यत्',
        explanation:
          'Brahman is not an object perceived by eye, ear, or speech; It is the silent Awareness that enables eye to see, ear to hear, and mind to think.',
      },
      {
        term: 'Beyond Known and Unknown',
        sanskrit: 'अन्यदेव तद्विदितादथो अविदितादधि',
        explanation:
          'Whoever proudly claims "I fully know Brahman as an object" misses It; Brahman is recognized directly as the Subject in every single flash of cognition (Pratibodha-viditam).',
      },
      {
        term: 'Humbling of the Devas by the Yaksha',
        sanskrit: 'उमां हैमवतीम्',
        explanation:
          'Agni could not burn a single blade of grass and Vayu could not move it without Brahman’s power — shattering spiritual and intellectual pride.',
      },
      {
        term: 'Tapas, Dama & Karma (The Three Supports)',
        sanskrit: 'तपो दमः कर्मेति प्रतिष्ठा',
        explanation:
          'Self-discipline (Tapas), sensory mastery (Dama), and selfless action (Karma) form the sturdy foundation on which Brahmavidya stands.',
      },
    ],
    dailyContemplation:
      'In the middle of any ordinary sight or sound, gently turn attention 180 degrees inward and ask: "What is the quiet Awareness right now knowing this sight and this thought?"',
  },

  'katha-upanishad': {
    vedaAndBranch: 'Krishna Yajurveda · Katha Shakha',
    structure: '2 Adhyayas, 6 Vallis (119 verses) — one of the most poetic and complete manuals of Vedanta and Yoga.',
    principalDialogues: 'Young Nachiketa fearlessly questioning Yama, Lord of Death, across three immortal boons.',
    coreDoctrines: [
      {
        term: 'Shreyas vs. Preyas (The Good vs. The Pleasant)',
        sanskrit: 'अन्यच्छ्रेयोऽन्यदुतैव प्रेयः',
        explanation:
          'Every moment presents two paths: the enduring spiritual good (Shreyas) and fleeting sensory temptation (Preyas). Wisdom chooses Shreyas steadily.',
      },
      {
        term: 'Ratha Kalpana (The Chariot of the Self)',
        sanskrit: 'आत्मानं रथिनं विद्धि',
        explanation:
          'The body is the chariot, the Self is the rider, the intellect (Buddhi) is the charioteer, the mind (Manas) is the reins, and the senses are the horses — mastery leads safely to the supreme abode of Vishnu.',
      },
      {
        term: 'Immortal Atman & Razor’s Edge Path',
        sanskrit: 'न जायते म्रियते वा विपश्चित्',
        explanation:
          'The conscious Self is unborn, eternal, and untouched when the body falls; walking the subtle path of awareness requires vigilance like a razor’s edge.',
      },
      {
        term: 'Inverted Cosmic Banyan (Ashvattha) & Knots of the Heart',
        sanskrit: 'ऊर्ध्वमूलोऽवाक्शाख एषोऽश्वत्थः सनातनः',
        explanation:
          'When all selfish desires and knots of the heart (Hridaya-granthi) untie through meditative Yoga, the mortal becomes immortal right here in this life.',
      },
    ],
    dailyContemplation:
      'Before making an important choice today, silently ask: "Is this Shreyas (lasting inner growth) or merely Preyas (a passing impulse)?" Hold the reins of the mind gently with calm Buddhi.',
  },

  'prashna-upanishad': {
    vedaAndBranch: 'Atharvaveda · Pippalada Shakha',
    structure: '6 Prashnas (Questions) comprising 67 mantras.',
    principalDialogues: 'Six accomplished seekers (Sukesa, Satyakama, Gargya, Kausalya, Bhargava, Kabandhi) live a year in austerity before asking Maharshi Pippalada six escalating questions.',
    coreDoctrines: [
      {
        term: 'Prana & Rayi (Cosmic Energy and Matter)',
        sanskrit: 'प्रजापतिर्वा एतत्संवत्सरः',
        explanation:
          'Creation unfolds through the twin poles of Prana (vital conscious energy, symbolized by the Sun) and Rayi (receptive form/matter, symbolized by the Moon).',
      },
      {
        term: 'Fivefold Prana & Sovereignty of Life-Force',
        sanskrit: 'प्राणस्येदं वशे सर्वम्',
        explanation:
          'Like a queen bee around whom all bees rise and settle, Prana sustains speech, mind, sight, and hearing through its five currents (Prana, Apana, Vyana, Udana, Samana).',
      },
      {
        term: 'Meditation on Three Syllables of Om (A-U-M)',
        sanskrit: 'ओमित्येतदक्षरम्',
        explanation:
          'Contemplating one, two, or all three syllables of Om elevates consciousness step by step from earthly clarity to the luminous peace of Supreme Brahman.',
      },
      {
        term: 'Shodasha-Kala Purusha (The Person of Sixteen Parts)',
        sanskrit: 'षोडशकलं पुरुषम्',
        explanation:
          'Just as rivers merge their names and forms into the ocean, the sixteen constituents of human experience dissolve into the undivided Purusha.',
      },
    ],
    dailyContemplation:
      'Spend five quiet minutes observing the gentle inflow and outflow of Prana with gratitude, sensing the silent life-force that breathes effortlessly even during sleep.',
  },

  'mundaka-upanishad': {
    vedaAndBranch: 'Atharvaveda · Shaunaka Shakha',
    structure: '3 Mundakas, 6 Khandas (64 mantras) — home of India’s national motto "Satyameva Jayate".',
    principalDialogues: 'Householder sage Shaunaka approaching Rishi Angiras: "Sir, what is that by knowing which everything in this universe becomes known?"',
    coreDoctrines: [
      {
        term: 'Para Vidya & Apara Vidya (Higher and Lower Knowledge)',
        sanskrit: 'द्वे विद्ये वेदितव्ये',
        explanation:
          'All books, sciences, and rituals belong to Apara Vidya (relative knowledge); direct realization of the Imperishable Reality (Akshara) is Para Vidya.',
      },
      {
        term: 'Two Birds on the Same Tree',
        sanskrit: 'द्वा सुपर्णा सयुजा सखाया',
        explanation:
          'On the tree of the body sit two inseparable birds: the individual ego (Jiva) tasting sweet and bitter fruits of karma, and the radiant Witness (Paramatman) looking on in serene majesty.',
      },
      {
        term: 'Bow of Om, Arrow of Atman, Target of Brahman',
        sanskrit: 'प्रणवो धनुः शरो ह्यात्मा ब्रह्म तल्लक्ष्यमुच्यते',
        explanation:
          'Draw the bow of the Upanishads with the arrow of a purified, one-pointed mind and pierce the target of Brahman so arrow and target become one.',
      },
      {
        term: 'Satyameva Jayate (Truth Alone Triumphs)',
        sanskrit: 'सत्यमेव जयते नानृतम्',
        explanation:
          'The luminous path of the sages is paved with truthfulness, unbroken integrity, and unshakeable inner stillness.',
      },
    ],
    dailyContemplation:
      'When caught in praise or blame, recall the Two Birds metaphor: step back from the bird tasting emotional fruits and rest as the serene, watching Witness.',
  },

  'mandukya-upanishad': {
    vedaAndBranch: 'Atharvaveda · Shortest yet most concentrated of all Upanishads (12 mantras), famously expounded by Gaudapada’s Karika.',
    structure: '12 razor-sharp mantras mapping the entire spectrum of consciousness onto the sacred syllable Om (ॐ).',
    principalDialogues: 'Direct aphoristic instruction traditionally declared sufficient by itself for liberation (Muktika Upanishad).',
    coreDoctrines: [
      {
        term: 'Chatushpada Atman (Four Quarters of Consciousness)',
        sanskrit: 'सोऽयमात्मा चतुष्पात्',
        explanation:
          'Consciousness shines through Waking (Vaishvanara / A), Dreaming (Taijasa / U), Deep Sleep (Prajna / M), and the silent Fourth background (Turiya / Amatra).',
      },
      {
        term: 'Turiya (The Silent Fourth)',
        sanskrit: 'शान्तं शिवमद्वैतं चतुर्थं मन्यन्ते',
        explanation:
          'Turiya is not a separate mystical trance that comes and goes; it is the peaceful, auspicious, non-dual Consciousness ever-present beneath waking, dream, and sleep.',
      },
      {
        term: 'Amatra (The Unstruck Silence After Om)',
        sanskrit: 'अमात्रश्चतुर्थोऽव्यवहार्यः',
        explanation:
          'Just as the audible letters A, U, and M fade into boundless silence, the entire universe arises within and rests in the silent Atman.',
      },
      {
        term: 'Ayam Atma Brahma (Mahavakya)',
        sanskrit: 'अयमात्मा ब्रह्म',
        explanation:
          'This very Self — right here, shining as awareness in every experience — is none other than infinite Brahman.',
      },
    ],
    dailyContemplation:
      'Chant Om slowly three times (Aaa... Uuu... Mmm...) and listen intently for 10 full seconds to the vibrant silence (Amatra) that remains after the sound dissolves.',
  },

  'taittiriya-upanishad': {
    vedaAndBranch: 'Krishna Yajurveda · Taittiriya Aranyaka (Prapathakas 7–9)',
    structure: '3 Vallis: Shiksha Valli (Ethics & Graduation), Brahmananda Valli (Five Sheaths & Bliss), Bhrigu Valli (Tapas & Inquiry).',
    principalDialogues: 'Acharya’s convocation address to departing students, and Sage Varuna guiding his son Bhrigu step-by-step to discover Brahman as Bliss (Ananda).',
    coreDoctrines: [
      {
        term: 'Satyam Vada, Dharmam Chara (Convocation Ethics)',
        sanskrit: 'सत्यं वद । धर्मं चर । मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव',
        explanation:
          'Speak truth, practice righteousness, revere mother, father, teacher, and guest as living divinity, and give with reverence, modesty, and empathy.',
      },
      {
        term: 'Panchakosha Viveka (Five Nested Sheaths)',
        sanskrit: 'अन्नमय · प्राणमय · मनोमय · विज्ञानमय · आनन्दमय',
        explanation:
          'Peel inward through the physical food sheath, vital breath sheath, mental sheath, intellectual sheath, and bliss sheath to discover the fearless Self beyond all five.',
      },
      {
        term: 'Satyam Jnanam Anantam Brahma',
        sanskrit: 'सत्यं ज्ञानमनन्तं ब्रह्म',
        explanation:
          'Brahman is defined as unchanging Truth (Satyam), pure Consciousness (Jnanam), and boundless Infinity (Anantam), hidden in the cave of the heart.',
      },
      {
        term: 'Ananda Mimamsa (Calculus of Cosmic Bliss)',
        sanskrit: 'रसो वै सः',
        explanation:
          'The Supreme Reality is pure Essence of Joy (Rasa); a wise person free from craving experiences the fullness of bliss that multiplies beyond all celestial measures.',
      },
    ],
    dailyContemplation:
      'Honor food with gratitude ("Annam Na Nindyat"), speak gently and truthfully, and trace any fleeting moment of joy back to the ocean of Ananda shining within.',
  },

  'aitareya-upanishad': {
    vedaAndBranch: 'Rigveda · Aitareya Aranyaka (Book 2, Chapters 4–6)',
    structure: '3 Adhyayas (33 mantras) — the foremost Rigvedic Upanishad declaring "Prajnanam Brahma".',
    principalDialogues: 'Rishi Mahidasa Aitareya revealing cosmic creation, the entry of the Self into the human crown, and the nature of Consciousness.',
    coreDoctrines: [
      {
        term: 'Atma Va Idam Eka Evagra Asit',
        sanskrit: 'आत्मा वा इदमेक एवाग्र आसीत्',
        explanation:
          'In the beginning, the Self alone existed without a second — from its creative resolve arose the cosmic worlds, guardian forces, and living beings.',
      },
      {
        term: 'Vidriti (The Crown Gateway of Consciousness)',
        sanskrit: 'स एतमेव सीमानं विदार्यैतया द्वारा प्रापद्यत',
        explanation:
          'After shaping the human form as the fitting sanctuary for all cosmic powers, the Supreme Self entered through the crown seam (Vidriti), making human consciousness the gateway to bliss.',
      },
      {
        term: 'Three Births of the Living Spirit',
        sanskrit: 'जन्मत्रयम्',
        explanation:
          'Life unfolds as sacred continuity across generations, culminating in spiritual awakening like Sage Vamadeva who realized boundless freedom.',
      },
      {
        term: 'Prajnanam Brahma (Rigveda Mahavakya)',
        sanskrit: 'प्रज्ञानं ब्रह्म',
        explanation:
          'Perception, discernment, memory, resolve, insight, and steadfastness are all names of one pure Consciousness — and Consciousness itself is Brahman.',
      },
    ],
    dailyContemplation:
      'Notice how every mental faculty — thinking, remembering, loving, understanding — shines by the single light of Prajnana (Consciousness). Rest quietly in that light.',
  },

  'chandogya-upanishad': {
    vedaAndBranch: 'Samaveda · Tandya / Chandogya Brahmana (Chapters 3–10)',
    structure: '8 Prapathakas (Chapters) — one of the two grand encyclopedic Upanishads, steeped in Sama music, Udgitha meditation, and beloved stories.',
    principalDialogues: 'Uddalaka Aruni instructing Shvetaketu; Sanatkumara teaching Narada; Satyakama Jabala; Indra & Virochana before Prajapati.',
    coreDoctrines: [
      {
        term: 'Tat Tvam Asi (Samaveda Mahavakya — 9 Times)',
        sanskrit: 'तत्त्वमसि श्वेतकेतो',
        explanation:
          'Through nine unforgettable illustrations — salt dissolved in water, the invisible essence inside a banyan seed, rivers merging into the sea — Uddalaka reveals: "That subtle Essence of the whole cosmos, You are That!"',
      },
      {
        term: 'Bhuman (The Infinite as True Happiness)',
        sanskrit: 'यो वै भूमा तत्सुखं नाल्पे सुखमस्ति',
        explanation:
          'Sage Sanatkumara teaches Narada that lasting joy exists only in the Infinite (Bhuman), never in the small or limited (Alpa).',
      },
      {
        term: 'Dahara Vidya (The Space Within the Heart)',
        sanskrit: 'दहरं पुण्डरीकं वेश्म',
        explanation:
          'Within the lotus of the human heart lies an inner sky as vast as the outer universe — containing sun, moon, stars, and the deathless Self.',
      },
      {
        term: 'Satyakama’s Unflinching Honesty',
        sanskrit: 'न एतदब्राह्मणो विवक्तुमर्हति',
        explanation:
          'Guru Haridrumata Gautama recognizes true nobility not by birth or pedigree, but by fearless adherence to Truth.',
      },
    ],
    dailyContemplation:
      'Just as salt vanishes from sight in water yet flavors every single drop, contemplate the invisible presence of Brahman permeating every atom of your day.',
  },

  'brihadaranyaka-upanishad': {
    vedaAndBranch: 'Shukla Yajurveda · Shatapatha Brahmana (Final Six Chapters)',
    structure: '6 Adhyayas (3 Kandas: Madhu, Muni, Khila) — the largest, oldest, and philosophically grandest Upanishad.',
    principalDialogues: 'Sage Yajnavalkya with his philosophical wife Maitreyi, the fearless scholar Gargi Vachaknavi in King Janaka’s court, and Prajapati’s thunder lesson "Da-Da-Da".',
    coreDoctrines: [
      {
        term: 'Aham Brahmasmi (Yajurveda Mahavakya)',
        sanskrit: 'अहं ब्रह्मास्मि',
        explanation:
          'Realizing "I am Brahman" dissolves the boundary between individual and cosmos — awakening the Sage to become the Self of all beings.',
      },
      {
        term: 'Atmanas Tu Kamaya (The True Source of All Love)',
        sanskrit: 'आत्मनस्तु कामाय सर्वं प्रियं भवति',
        explanation:
          'Yajnavalkya teaches Maitreyi that spouse, children, wealth, and worlds are dear not for their own separate sake, but because the one radiant Atman shines through them all.',
      },
      {
        term: 'Neti, Neti (Not This, Not That)',
        sanskrit: 'अथात आदेशो नेति नेति',
        explanation:
          'Every limited label, body, thought, or concept falls short of the Infinite; negating all false boundaries leaves the self-luminous Witness untouched.',
      },
      {
        term: 'Da-Da-Da (Damyata, Datta, Dayadhvam)',
        sanskrit: 'दाम्यत · दत्त · दयध्वम्',
        explanation:
          'Prajapati’s single syllable "Da" in the thunder teaches the three universal virtues: Self-Restraint (Damyata), Generosity (Datta), and Compassion (Dayadhvam).',
      },
    ],
    dailyContemplation:
      'Practice the three "Da" virtues consciously today — pause in self-restraint when provoked, offer freely where needed, and respond with quiet compassion.',
  },

  'shvetashvatara-upanishad': {
    vedaAndBranch: 'Krishna Yajurveda · Taittiriya / Shvetashvatara Shakha',
    structure: '6 Adhyayas (113 mantras) — the radiant bridge uniting Advaita Vedanta, Samkhya, Dhyana Yoga, and supreme Bhakti to Lord Rudra-Shiva.',
    principalDialogues: 'Enlightened Sage Shvetashvatara addressing seekers who ponder: "What is the ultimate cause of this cosmos — time, nature, fate, or Consciousness?"',
    coreDoctrines: [
      {
        term: 'Eko Devah Sarvabhuteshu Gudhah',
        sanskrit: 'एको देवः सर्वभूतेषु गूढः',
        explanation:
          'One radiant Divinity lies hidden within all beings — all-pervading, the Inner Self of every creature, the silent Witness beyond all Gunas.',
      },
      {
        term: 'Dhyana Yoga Posture & Fire-Drill Meditation',
        sanskrit: 'स्वदेहम् अरणिं कृत्वा प्रणवं चोत्तरारणिम्',
        explanation:
          'Holding trunk, neck, and head erect, make the body the lower fire-stick and Om the upper fire-stick; through steady contemplation, ignite the hidden flame of God.',
      },
      {
        term: 'Para Bhakti & Guru-Devata Reverence',
        sanskrit: 'यस्य देवे परा भक्तिर्यथा देवे तथा गुरौ',
        explanation:
          'The secret teachings of the Upanishads shine forth spontaneously in the noble heart endowed with supreme devotion to God and equal reverence for the Guru.',
      },
      {
        term: 'Amritasya Putrah (Children of Immortality)',
        sanskrit: 'शृण्वन्तु विश्वे अमृतस्य पुत्राः',
        explanation:
          'Calling out to all humanity as "Children of Immortality", the Sage proclaims that knowing the radiant Purusha beyond darkness alone conquers death.',
      },
    ],
    dailyContemplation:
      'Sit upright with steady spine for five minutes, breathe gently through the nostrils, and visualize the One Indwelling Light shining silently within every heart.',
  },

  'kaushitaki-upanishad': {
    vedaAndBranch: 'Rigveda · Kaushitaki (Shankhayana) Aranyaka',
    structure: '4 Adhyayas — celebrated for its deep teaching on Prana as Prajnatman (Conscious Life-Force) and the soul’s luminous journey.',
    principalDialogues: 'Chitra Gargyayani with Uddalaka & Shvetaketu; Indra instructing Pratardana; King Ajatashatru illuminating the proud scholar Gargya Balaki.',
    coreDoctrines: [
      {
        term: 'Prana is Prajnatman (Life-Force & Consciousness Are One)',
        sanskrit: 'प्राणो ब्रह्मेति ह स्माह कौषीतकिः',
        explanation:
          'Indra reveals to Pratardana that Prana (vital life) and Prajna (awareness) dwell together and depart together; both are expressions of the one immortal Self.',
      },
      {
        term: 'Wheel of Experience & Hub of Consciousness',
        sanskrit: 'प्रज्ञामात्रासु भूतमात्रा अर्पिताः',
        explanation:
          'Just as the rim of a chariot wheel rests on its spokes and the spokes rest in the hub, all outer objects depend on senses and all senses rest in pure Consciousness (Prajna).',
      },
      {
        term: 'Ajatashatru’s Deep-Sleep Inquiry',
        sanskrit: 'क्वैष एतदभूत्',
        explanation:
          'When all senses sleep, where does the conscious person rest? Returning home to the pure inner Self, from which all faculties emerge refreshed at waking.',
      },
      {
        term: 'Path of Light (Devayana) & Liberation',
        sanskrit: 'सत्यं वै ब्रह्म',
        explanation:
          'By transcending attachment and knowing one’s true identity as Consciousness, the seeker passes beyond sorrow into the immortal realm of Brahman.',
      },
    ],
    dailyContemplation:
      'Before sleeping tonight, notice how every worry, role, and sensation gently folds back into silent rest, reminding you that the hub of Consciousness remains whole.',
  },

  'maitrayaniya-upanishad': {
    vedaAndBranch: 'Krishna Yajurveda · Maitrayaniya Shakha (also known as Maitri Upanishad)',
    structure: '7 Prapathakas — a luminous late-classical Vedanta-Yoga synthesis on the purification of mind and the six-limbed Yoga (Shadanga Yoga).',
    principalDialogues: 'Renunciate King Brihadratha, moved by the fleeting nature of worldly kingdoms, pleading with Maharshi Shakayanya for liberation, who shares Sage Maitri’s wisdom.',
    coreDoctrines: [
      {
        term: 'Mana Eva Manushyanam (Mind as Bondage and Liberation)',
        sanskrit: 'मन एव मनुष्याणां कारणं बन्धमोक्षयोः',
        explanation:
          'The very same mind causes bondage when clung to selfish sensory cravings, and brings complete liberation when turned quietly toward the Self.',
      },
      {
        term: 'Shadanga Yoga (Six-Limbed Contemplative Discipline)',
        sanskrit: 'प्राणायामः प्रत्याहारो ध्यानं धारणा तर्कः समाधिः',
        explanation:
          'Presents the sixfold inner discipline: Pranayama (breath harmony), Pratyahara (sensory stillness), Dhyana (meditation), Dharana (focus), Tarka (reflective inquiry), and Samadhi (union).',
      },
      {
        term: 'Shabda-Brahman & Para-Brahman (Sound to Silence)',
        sanskrit: 'द्वे ब्रह्मणी वेदितव्ये शब्दब्रह्म परं च यत्',
        explanation:
          'Two aspects of Brahman are to be contemplated: the sacred Sonic Brahman (Om and Vedic vibration) and the Supreme Silent Brahman beyond sound.',
      },
      {
        term: 'Inner Sun & Outer Sun Are One',
        sanskrit: 'योऽसावादित्ये पुरुषः सोऽसावहम्',
        explanation:
          'The golden radiance illuminating the heavens and the serene light illuminating human awareness are one single unbroken Consciousness.',
      },
    ],
    dailyContemplation:
      'Whenever the mind feels agitated, remember the Maitri teaching: do not fight external circumstances alone — gently quiet and redirect the mind, for a serene mind is already freedom.',
  },
};

export const UPANISHAD_ADDITIONAL_EPISODES: Record<string, ScriptureEpisodeItem[]> = {
  'isha-upanishad': [
    {
      title: 'Episode 3 · Moving Yet Unmoving · The Paradox of Infinite Presence',
      sanskritHeading: 'तदेजति तन्नैजति · Mantras 4–8',
      narrative: [
        'In some of the most breathtaking paradoxes in world philosophy, the Isha Upanishad describes the Supreme Self as "unmoving, one, swifter than the mind." The senses race outward to grasp It, yet It is always already ahead of them — because It is the very space in which every race takes place.',
        'It moves and It moves not; It is far away to the distracted ego and utterly near — closer than breath — to the awakened heart. Seeing all creatures resting within this single Self and this Self shining inside every creature, all revulsion, jealousy, and grief simply dissolve.',
      ],
      spiritualTakeaway:
        'You never have to travel far to find the Sacred — still the racing mind and notice what is already present everywhere.',
    },
    {
      title: 'Episode 4 · The Golden Lid Over Truth · Prayer of the Departing Seer',
      sanskritHeading: 'हिरण्मयेन पात्रेण · Mantras 15–18',
      narrative: [
        'The Isha Upanishad closes with one of the most moving prayers ever uttered in human history: "The face of Truth is veiled by a dazzling golden disc. O Pushan (Nourishing Sun), draw back that glittering veil so that I, devoted to Truth, may behold Reality face to face."',
        'Calling upon Agni to guide the soul along the straight path of auspiciousness, the sage remembers "Om Krato Smara, Kritam Smara" — reminding the heart to recall the eternal Self rather than fleeting attachments at life’s great transitions.',
      ],
      spiritualTakeaway:
        'Look gently past the dazzling surface appearances of the world to perceive the quiet, luminous Truth shining behind them.',
    },
  ],

  'kena-upanishad': [
    {
      title: 'Episode 3 · Pratibodha-Viditam · Recognizing Consciousness in Every Thought',
      sanskritHeading: 'प्रतिबोधविदितं मतम् · Khanda 2',
      narrative: [
        'When the student earnestly says, "I think I know Brahman well," the Guru gently stops him: "Little indeed do you know if you think of Brahman as a known object!" Yet neither is Brahman wholly unknown, because it is not a distant mystery hidden behind clouds.',
        'The teacher delivers the luminous secret: "Pratibodha-viditam — It is known directly in and through every single act of knowing." Whether you feel joy, sorrow, curiosity, or silence, the light of awareness witnessing that moment is Brahman itself.',
      ],
      spiritualTakeaway:
        'Enlightenment is not acquiring a new exotic experience; it is recognizing the unchanging Awareness already shining inside every ordinary moment.',
    },
    {
      title: 'Episode 4 · Indra’s Perseverance & the Four Pillars of Brahmavidya',
      sanskritHeading: 'तस्यै तपो दमः कर्मेति प्रतिष्ठा · Khanda 4',
      narrative: [
        'Unlike Agni and Vayu who turned back embarrassed after failing to burn or lift a single blade of grass, Indra refused to abandon his quest when the mysterious Yaksha vanished. Remaining right in that very spot in humble wonder, Indra was blessed with the appearance of golden Goddess Uma Haimavati, personified Divine Wisdom.',
        'Because Indra stayed closest to Truth with humility, he became foremost among the Devas. The Upanishad concludes by naming the practical feet on which this wisdom stands: Tapas (focused discipline), Dama (calm mastery of senses), Karma (dedicated duty), the Vedas as its limbs, and Satya (Truth) as its eternal home.',
      ],
      spiritualTakeaway:
        'Humility and patient persistence when answers vanish invite the highest grace of Wisdom.',
    },
  ],

  'katha-upanishad': [
    {
      title: 'Episode 3 · The Chariot of the Self · Mastering Senses, Mind, and Intellect',
      sanskritHeading: 'आत्मानं रथिनं विद्धि · Adhyaya 1, Valli 3',
      narrative: [
        'To make Self-realization practical for everyday life, Lord Yama paints the unforgettable image of the Chariot: the human body is the chariot, the senses are powerful horses racing toward sensory roads, the mind is the reins, the discerning intellect (Buddhi) is the charioteer, and the silent Atman is the noble passenger.',
        'If the charioteer falls asleep and drops the reins, unruly horses pull the chariot into ditch after ditch. When Buddhi remains clear and holds the reins of the mind steadily, the very same energetic horses carry the traveler effortlessly to the supreme abode of peace ("Tad Vishnoh Paramam Padam").',
      ],
      spiritualTakeaway:
        'Never suppress your natural energy — guide the horses of the senses with a calm mind and an awake, compassionate intellect.',
    },
    {
      title: 'Episode 4 · Turning the Gaze Inward · The Fearless Hero (Dhira)',
      sanskritHeading: 'कश्चिद्धीरः प्रत्यगात्मानमैक्षत् · Adhyaya 2, Valli 1–3',
      narrative: [
        'Yama explains why most people search endlessly outside themselves for happiness: "The Creator pierced the senses facing outward; therefore people look outward and rarely behold the Inner Self. Only a rare courageous soul (Dhira), longing for immortality, turns the gaze inward and discovers the deathless Atman."',
        'He likens this inner awakening to drawing a delicate stalk calmly from a blade of Munja grass — separating the pure, silent Witness from the outer coverings of body and anxiety until all knots of the heart untie in fearless peace.',
      ],
      spiritualTakeaway:
        'True courage is turning attention gently inward to meet the quiet Witness that no external storm can shake.',
    },
  ],

  'prashna-upanishad': [
    {
      title: 'Episode 3 · The Queen Bee of Life · Why Prana Rules All Senses',
      sanskritHeading: 'प्राण श्रेष्ठत्व संवादः · Prashna 2',
      narrative: [
        'When Bhargava of Vidarbha asks which power truly sustains the human body, Sage Pippalada narrates a charming contest among the elements and senses. Space, wind, fire, water, earth, speech, mind, sight, and hearing each boasted: "I hold this body together!"',
        'Quietly, Prana (Vital Life-Force) warned them not to fall into delusion and began to withdraw. Instantly every sense began to shut down — just as when the queen bee rises from the hive, all bees rise with her, and when she settles, all settle down. Humbled, the senses sang a hymn recognizing Prana as mother, protector, and cosmic sun.',
      ],
      spiritualTakeaway:
        'Honor the sacred breath and vital energy within you; it is the unifying power behind speech, sight, thought, and vitality.',
    },
    {
      title: 'Episode 4 · Dream, Deep Sleep & the Bird Returning to Its Tree',
      sanskritHeading: 'स्वप्न सुषुप्ति रहस्यम् · Prashna 4',
      narrative: [
        'Answering Gargya’s profound question about who sleeps, who dreams, and who enjoys deep rest, Pippalada compares the senses at night to rays of the setting sun gathering back into the glowing solar orb. In dream, the mind paints new worlds from memory; in deep dreamless sleep, even dream dissolves into serene inner light.',
        'Just as evening birds fly home from every direction to rest peacefully in the branches of their sheltering tree, all elements, senses, thoughts, and joys return nightly to rest in the Supreme Imperishable Self.',
      ],
      spiritualTakeaway:
        'Every night in deep sleep, you naturally return home to the peaceful Self — carry a trace of that effortless trust into waking life.',
    },
  ],

  'mundaka-upanishad': [
    {
      title: 'Episode 3 · Sparks From a Blazing Fire & Spider Weaving Its Web',
      sanskritHeading: 'यथोर्णनाभिः सृजते गृह्णते च · Mundaka 1.1 & 2.1',
      narrative: [
        'To help Shaunaka grasp how the infinite, formless Brahman gives rise to the rich multiplicity of galaxies, oceans, herbs, and souls without ever being diminished, Rishi Angiras offers three timeless metaphors: a spider spinning a gleaming web out of its own substance and drawing it back in; countless herbs sprouting effortlessly from the living earth; and thousands of luminous sparks leaping forth from a single blazing fire.',
        'In the very same way, all beings, breaths, minds, and worlds arise from the Imperishable Akshara and return peacefully to It — never separate from their radiant Source for even a single instant.',
      ],
      spiritualTakeaway:
        'The universe is not separate from the Divine like a distant machine; it shines forth from Consciousness like golden sparks from a living flame.',
    },
    {
      title: 'Episode 4 · Rivers Merging Into the Ocean · Freedom From Name and Form',
      sanskritHeading: 'यथा नद्यः स्यन्दमानाः समुद्रे · Mundaka 3.2',
      narrative: [
        'Closing his luminous instruction, Angiras assures the earnest seeker that the Atman cannot be captured by mere clever lectures, rote memory, or intellectual pride. Rather, It reveals Itself to the sincere heart purified by truth, steadfastness, inner balance, and unselfish devotion.',
        'Then, "just as flowing rivers disappear into the ocean, giving up their separate names and shapes, so the wise knower, freed from narrow ego-boundaries, attains the Supreme Self-Luminous Person — knowing Brahman, one verily becomes Brahman."',
      ],
      spiritualTakeaway:
        'Purity of heart, truthfulness, and serene surrender accomplish what restless cleverness alone can never achieve.',
    },
  ],

  'mandukya-upanishad': [
    {
      title: 'Episode 3 · The Three States Examined · Waking, Dream, and Deep Sleep',
      sanskritHeading: 'जाग्रत् · स्वप्न · सुषुप्ति मीमांसा · Mantras 3–6',
      narrative: [
        'Rather than asking seekers to believe in an unseen cosmos, the Mandukya Upanishad examines the three universal states every human being experiences every twenty-four hours. In Waking (Vaishvanara, letter A), awareness faces outward to engage the physical world. In Dreaming (Taijasa, letter U), awareness turns inward to experience vivid mental worlds.',
        'In Deep Dreamless Sleep (Prajna, letter M), all craving and anxiety vanish and the sleeper rests in an undivided mass of quiet bliss (Anandamaya). By studying all three states side by side, the seeker discovers that none of the three states is permanent — yet the conscious Witness who knows all three never disappears.',
      ],
      spiritualTakeaway:
        'Watch how waking, dream, and sleep come and go like passing weather while the open sky of Awareness remains untouched.',
    },
    {
      title: 'Episode 4 · Turiya · The Peaceful, Auspicious, Non-Dual Fourth',
      sanskritHeading: 'शान्तं शिवमद्वैतं चतुर्थम् · Mantras 7–12',
      narrative: [
        'In the famous Seventh Mantra — considered the crown jewel of Advaita Vedanta — the Upanishad points to Turiya: neither exclusively turned inward nor solely turned outward, unseen by eyes, ungraspable by hands, beyond all conceptual boxes, yet directly self-evident as the essence of pure Self-awareness.',
        'It is Shantam (utterly peaceful), Shivam (purely auspicious), and Advaitam (non-dual without a second). Contemplating Om until its audible vibration fades into silence (Amatra) dissolves the illusion of separation and reveals the Self shining freely here and now.',
      ],
      spiritualTakeaway:
        'Peace is not hidden at the end of a long struggle — it is the silent fourth ground of your own being right now.',
    },
  ],

  'taittiriya-upanishad': [
    {
      title: 'Episode 3 · Bhrigu’s Five-Stage Discovery · From Food to Supreme Bliss',
      sanskritHeading: 'भृगु वरुण संवादः · Bhrigu Valli',
      narrative: [
        'Young Bhrigu approached his father Sage Varuna asking, "Father, teach me Brahman." Instead of handing over a memorized answer, Varuna gave a profound clue — "Seek that from which all beings are born, by which they live, and into which they return" — and told him: "Discover It through Tapas (deep contemplative inquiry)."',
        'Through patient contemplation, Bhrigu successively realized Food (matter), then Prana (life), then Manas (mind), then Vijnana (discerning intellect) — each time returning to his father who urged him deeper still. At last Bhrigu discovered Ananda (Boundless Bliss) as the true Source of all existence, establishing "Anando Brahmeti Vyajanat" for all ages.',
      ],
      spiritualTakeaway:
        'Do not settle for surface definitions — keep inquiring patiently inward until life reveals its foundation of serene Joy.',
    },
    {
      title: 'Episode 4 · The Ancient Vedic Graduation Address · Living Truth in Society',
      sanskritHeading: 'शिष्य अनुशासनम् · Shiksha Valli 1.11',
      narrative: [
        'Before a student completed twelve years in the Gurukula and returned home to become a householder and citizen, the Acharya delivered the Taittiriya Convocation Address: "Speak the truth. Walk the path of Dharma. Never neglect lifelong learning. Revere your mother, father, teacher, and guest as living divinity."',
        'The teacher added remarkable humility and wisdom: "Imitate only our blameless actions, not our human shortcomings. Give with faith, give generously, give with modesty, and give with compassionate understanding."',
      ],
      spiritualTakeaway:
        'Highest Vedanta is proven not in isolation, but in daily truthfulness, gratitude to elders, and humble generosity.',
    },
  ],

  'aitareya-upanishad': [
    {
      title: 'Episode 3 · Cosmic Powers Seeking a Home · The Marvel of the Human Form',
      sanskritHeading: 'पुरुषो वाव सुकृतम् · Adhyaya 1, Khanda 2',
      narrative: [
        'In a vivid mythic allegory, after the cosmic Devas of fire, wind, sun, moon, and directions were created, they asked the Supreme Self for a dwelling where they could act and receive nourishment. First the Self offered them a cow and then a horse, but they replied: "This is not enough for us."',
        'Finally, the Self brought forth the human form (Purusha). Overjoyed, the cosmic powers exclaimed, "Sukritam Bata! Truly well-made is this!" Fire entered as speech, wind as breath, the sun as sight, the directions as hearing, and the moon as mind — revealing the human body as a living miniature temple of the cosmos.',
      ],
      spiritualTakeaway:
        'Revere your human body and senses as a rare, well-crafted sanctuary designed for awareness, gratitude, and awakening.',
    },
    {
      title: 'Episode 4 · Prajnanam Brahma · The Rigvedic Summit of Consciousness',
      sanskritHeading: 'प्रज्ञानं ब्रह्म · Adhyaya 3',
      narrative: [
        'In its culminating chapter, the Aitareya Upanishad asks the ultimate question: "Who is this Self whom we worship?" Surveying every shade of inner life — perception, command, wisdom, insight, steadfastness, thought, memory, resolve, vitality, longing, and control — the Rishi reveals they are all merely expressions of one luminous Consciousness (Prajnana).',
        'Guided by Consciousness, the entire universe stands firm; Consciousness is the eye and foundation of the cosmos; therefore "Prajnanam Brahma — Pure Consciousness itself is the Infinite Reality."',
      ],
      spiritualTakeaway:
        'Every act of love, clarity, and understanding is a ray of the single Infinite Consciousness shining through you.',
    },
  ],

  'chandogya-upanishad': [
    {
      title: 'Episode 3 · Narada & Sanatkumara · From Vast Book-Learning to the Infinite (Bhuman)',
      sanskritHeading: 'भूम विद्या · Chapter 7',
      narrative: [
        'Even the celestial Sage Narada — master of all four Vedas, Puranas, grammar, astronomy, mathematics, and sacred arts — came humbly to Sage Sanatkumara confessing: "Revered Sir, I know all the texts, yet I do not know the Self, and sorrow still shadows my heart. Please ferry me across the ocean of grief."',
        'Gently guiding Narada upward rung by rung — from name to speech, mind, resolve, meditation, understanding, strength, memory, hope, and Prana — Sanatkumara unveiled Bhuman (the Infinite): "Where one sees nothing else, hears nothing else, knows nothing else as separate — that is the Infinite. In the Infinite alone lies true happiness; there is no lasting joy in the small."',
      ],
      spiritualTakeaway:
        'Information fills the head, but expanding the heart into the Infinite (Bhuman) alone dissolves inner sorrow.',
    },
    {
      title: 'Episode 4 · Indra & Virochana · One Hundred and One Years of Inquiry Into the Self',
      sanskritHeading: 'प्रजापति इन्द्र संवादः · Chapter 8',
      narrative: [
        'Hearing Prajapati announce that knowing the sinless, ageless Self grants supreme freedom, Indra (king of the Devas) and Virochana (king of the Asuras) both came as humble disciples. When Prajapati first pointed to their reflection in a bowl of water, Virochana left satisfied, mistaking the physical body for the ultimate Self.',
        'Indra, however, saw the flaw before reaching heaven: if the body ages, falls ill, or perishes, it cannot be the deathless Atman! Returning patiently across 101 years of disciplined inquiry — examining body, dream, and deep sleep — Indra at last realized the luminous, bodiless Witness that shines beyond death.',
      ],
      spiritualTakeaway:
        'Never settle for a shallow half-truth about who you are; patient self-inquiry peels away body, dream, and ego to uncover immortal freedom.',
    },
  ],

  'brihadaranyaka-upanishad': [
    {
      title: 'Episode 3 · Gargi Vachaknavi’s Fearless Challenge in King Janaka’s Court',
      sanskritHeading: 'गार्गी याज्ञवल्क्य संवादः · Chapter 3.6 & 3.8',
      narrative: [
        'In the grand philosophical assembly of King Janaka of Videha, the brilliant woman sage Gargi Vachaknavi rose twice to test Sage Yajnavalkya with two razor-sharp questions like two arrows from a royal archer: "On what is the entire cosmos — past, present, and future, above heaven and beneath earth — woven back and forth like warp and woof?"',
        'Yajnavalkya answered: first upon Akasha (Space), and Space itself is woven upon the Imperishable Akshara — neither coarse nor fine, neither short nor long, without shadow or darkness, by whose quiet command sun and moon keep their orbits and rivers flow east and west. Hearing this flawless revelation, Gargi saluted him before the assembly.',
      ],
      spiritualTakeaway:
        'Behind space, time, and the rhythms of galaxies stands one Imperishable Order sustaining every moment with silent precision.',
    },
    {
      title: 'Episode 4 · The Voice of Thunder · Prajapati’s Eternal Lesson "Da-Da-Da"',
      sanskritHeading: 'दाम्यत · दत्त · दयध्वम् · Chapter 5.2',
      narrative: [
        'Three groups of disciples — the Devas (inclined toward pleasure), Humans (inclined toward hoarding), and Asuras (inclined toward harshness) — lived with Father Prajapati and asked for his final teaching. To each group, Prajapati spoke only one syllable: "Da!" and asked if they understood.',
        'The Devas heard "Damyata" (practice self-restraint); Humans heard "Datta" (practice generosity); and the Asuras heard "Dayadhvam" (practice compassion). Prajapati smiled and confirmed all three: every time thunder rolls across the monsoon sky — "Da! Da! Da!" — nature itself reminds humanity to cultivate Self-Control, Generosity, and Compassion.',
      ],
      spiritualTakeaway:
        'A single spiritual truth heals each heart according to its greatest need: restraint for indulgence, generosity for greed, and compassion for anger.',
    },
  ],

  'shvetashvatara-upanishad': [
    {
      title: 'Episode 3 · Like Oil in Sesame Seeds & Butter in Cream · Uncovering the Hidden Self',
      sanskritHeading: 'तिलेषु तैलं दधिनीव सर्पिः · Chapter 1.15–16',
      narrative: [
        'Seekers often wonder why the all-pervading Divine is not immediately visible to the restless eye. Sage Shvetashvatara offers four luminous everyday analogies: just as golden oil lies hidden inside sesame seeds, rich butter inside fresh cream, clear water beneath dry riverbeds, and fire inside wooden fire-sticks — so the Supreme Self pervades the human soul.',
        'Just as pressing, churning, digging, or rubbing brings forth what was already secretly present, truthfulness (Satya) and steady meditation (Tapas) reveal the radiant Self already dwelling within your own heart.',
      ],
      spiritualTakeaway:
        'You do not manufacture divinity through spiritual practice; you uncover the pure Presence already hidden inside you.',
    },
    {
      title: 'Episode 4 · The Cosmic Wheel & the Three Unborn Realities',
      sanskritHeading: 'ब्रह्मचक्र एवं परमभक्तिः · Chapters 1 & 6',
      narrative: [
        'The Upanishad envisions the universe as a great spinning cosmic wheel driven by the creative power (Maya-Shakti) of the Lord, where the individual soul flutters like a swan thinking itself tiny and separate from the Mover. The moment the soul recognizes its loving union with the Indwelling Lord, it attains immortality.',
        'Culminating in one of Sanātana Dharma’s most beloved verses, Sage Shvetashvatara declares that these sublime insights blossom effortlessly in the seeker who holds supreme devotion (Para Bhakti) toward the Divine and equal reverence toward the enlightened Guru.',
      ],
      spiritualTakeaway:
        'Wisdom and Devotion are twin wings of the same flight: clear insight frees the mind while pure Bhakti melts the heart into union.',
    },
  ],

  'kaushitaki-upanishad': [
    {
      title: 'Episode 3 · King Ajatashatru & Proud Gargya · Awakening the Sleeping Mind',
      sanskritHeading: 'अजातशत्रु बालाकि संवादः · Chapter 4',
      narrative: [
        'The learned scholar Gargya Balaki visited King Ajatashatru of Kashi boasting that he would teach him Brahman, offering sixteen partial definitions identifying Brahman with the sun, moon, lightning, wind, fire, water, or shadow. Gently, the wise king showed that each was only a partial aspect, and when Balaki fell silent and sought instruction as a disciple, Ajatashatru took him by the hand to a sleeping man.',
        'Calling the sleeper by Vedic names did not wake him until the king gently touched him awake. Ajatashatru asked: "Where was this conscious person while asleep, and whence did he return?" Revealing that in deep sleep all senses withdraw into Prana-Consciousness, the king pointed to the sovereign Self who sustains all faculties.',
      ],
      spiritualTakeaway:
        'True learning begins the moment pride falls silent and sincere curiosity asks who shines behind both waking and sleep.',
    },
    {
      title: 'Episode 4 · The Wheel of Awareness · How Senses & Objects Meet in Prajna',
      sanskritHeading: 'प्रज्ञा नेत्रो लोकः · Chapter 3.8',
      narrative: [
        'Indra illustrates the harmony of outer world and inner awareness to Pratardana through a crystal-clear geometric image: just as the outer rim of a chariot wheel rests firmly upon the spokes, and all spokes converge in the central hub, so every material element rests upon sensory perception, and every sense converges in the hub of Consciousness (Prajna).',
        'Without Consciousness, no sound is heard, no beauty is seen, and no love is felt. Realizing this serene hub — untouched by aging, sorrow, or boastfulness — grants unwavering inner peace.',
      ],
      spiritualTakeaway:
        'Stand peacefully at the central hub of Consciousness rather than being tossed about on the spinning rim of passing events.',
    },
  ],

  'maitrayaniya-upanishad': [
    {
      title: 'Episode 3 · King Brihadratha’s Renunciation & the Quest Beyond Impermanence',
      sanskritHeading: 'बृहद्रथ वैराग्य संवादः · Prapathaka 1',
      narrative: [
        'After installing his son on the throne, King Brihadratha reflected deeply on the impermanence of empires, dynasties, dried oceans, and crumbling mountains, and walked into the quiet forest to seek what never decays. Performing steadfast austerity with uplifted gaze, he met the radiant sage Shakayanya.',
        'Declining every offer of worldly boons, the king pleaded simply: "O Venerable One, I am like a frog in a dry well — please lift me out and teach me the eternal Self!" Moved by such pure longing, Shakayanya transmitted the supreme secret revealed by Maharshi Maitri: the silent Self shining within every heart is untouched by time.',
      ],
      spiritualTakeaway:
        'Recognizing the passing nature of worldly status is not pessimism — it is the doorway to seeking what endures forever.',
    },
    {
      title: 'Episode 4 · Mind Like a Fire Without Fuel · The Secret of Effortless Peace',
      sanskritHeading: 'निरिन्धन इवाग्निः · Prapathaka 6.34',
      narrative: [
        'In one of Indian spirituality’s most luminous verses, the Maitrayaniya Upanishad compares the restless mind to a fire kept roaring only because we continually feed it dry fuel of anxious thoughts and desires. When you stop feeding compulsive craving through calm breath and awareness, the fire settles naturally into tranquil embers.',
        'Declaring "Mana eva manushyanam karanam bandha-mokshayoh" — "The mind alone is the cause of bondage and liberation for human beings" — the Upanishad hands every seeker the key to freedom right inside their own daily awareness.',
      ],
      spiritualTakeaway:
        'You do not need to conquer the outer world to know peace — stop feeding restless thoughts, and the mind settles naturally into serene stillness.',
    },
  ],
};
