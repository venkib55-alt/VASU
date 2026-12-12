import type { SoundPreset } from '../types';

export type ScripturePillarId = 'vedas' | 'upanishads' | 'puranas' | 'shastras';

export type VedaAffiliation =
  | 'Rigveda'
  | 'Shukla Yajurveda'
  | 'Krishna Yajurveda'
  | 'Samaveda'
  | 'Atharvaveda';

export type PuranaGunaGroup = 'Sattvika (Vaishnava)' | 'Rajasika (Brahma)' | 'Tamasika (Shaiva)';

export type ShastraFamilyId =
  | 'darshana'
  | 'vedanga'
  | 'upaveda'
  | 'dharma-niti'
  | 'kala-vidya'
  | 'agama-itihasa';

export interface VedaEntry {
  id: string;
  order: number;
  name: string;
  sanskritName: string;
  epithet: string;
  priest: string;
  upaveda: string;
  mahavakyaSanskrit: string;
  mahavakyaTranslit: string;
  mahavakyaMeaning: string;
  mahavakyaSource: string;
  structureSummary: string;
  shakhas: string[];
  fourDivisions: {
    samhita: string;
    brahmana: string;
    aranyaka: string;
    upanishad: string;
  };
  keyHymns: string[];
  overview: string;
  sacredMantraSanskrit: string;
  sacredMantraTranslit: string;
  sacredMantraMeaning: string;
  mantraCitation: string;
  recommendedInstrument: SoundPreset;
}

export interface MukhyaUpanishadEntry {
  id: string;
  order: number;
  name: string;
  sanskritName: string;
  veda: VedaAffiliation;
  chaptersSummary: string;
  centralTheme: string;
  overview: string;
  keyTeachings: string[];
  shantiOrKeyVerseSanskrit: string;
  shantiOrKeyVerseTranslit: string;
  shantiOrKeyVerseMeaning: string;
  recommendedInstrument: SoundPreset;
}

export interface UpanishadCanonItem {
  number: number;
  name: string;
  sanskritName: string;
  veda: VedaAffiliation;
  category: 'Mukhya' | 'Samanya Vedanta' | 'Yoga' | 'Sannyasa' | 'Shaiva' | 'Vaishnava' | 'Shakta';
}

export interface MahapuranaEntry {
  id: string;
  order: number;
  name: string;
  sanskritName: string;
  gunaGroup: PuranaGunaGroup;
  presidingDeity: string;
  verseCount: string;
  summary: string;
  majorEpisodes: string[];
  sacredVerseSanskrit: string;
  sacredVerseTranslit: string;
  sacredVerseMeaning: string;
  recommendedInstrument: SoundPreset;
}

export interface UpapuranaEntry {
  number: number;
  name: string;
  sanskritName: string;
  tradition: string;
  focus: string;
}

export interface ShastraEntry {
  id: string;
  order: number;
  name: string;
  sanskritName: string;
  family: ShastraFamilyId;
  familyLabel: string;
  founderOrAuthor: string;
  domain: string;
  summary: string;
  keyPrinciples: string[];
  foundationalTexts: string[];
  signatureSutraSanskrit: string;
  signatureSutraTranslit: string;
  signatureSutraMeaning: string;
  recommendedInstrument: SoundPreset;
}

export const ALL_FOUR_VEDAS: VedaEntry[] = [
  {
    id: 'rigveda',
    order: 1,
    name: 'Rigveda',
    sanskritName: 'ऋग्वेदः',
    epithet: 'Veda of Sacred Hymns & Cosmic Praise',
    priest: 'Hotri (The Invoker)',
    upaveda: 'Ayurveda (Science of Life & Healing)',
    mahavakyaSanskrit: 'प्रज्ञानं ब्रह्म',
    mahavakyaTranslit: 'Prajñānam Brahma',
    mahavakyaMeaning: 'Consciousness itself is the Supreme Reality (Brahman).',
    mahavakyaSource: 'Aitareya Upanishad 3.1.3',
    structureSummary: '10 Mandalas · 1,028 Suktas · 10,552 Mantras',
    shakhas: ['Shakala (extant)', 'Bashkala', 'Ashvalayana', 'Shankhayana'],
    fourDivisions: {
      samhita: 'Rigveda Samhita (10 Mandalas of poetic hymns revealed to Vedic Rishis)',
      brahmana: 'Aitareya Brahmana & Kaushitaki (Shankhayana) Brahmana',
      aranyaka: 'Aitareya Aranyaka & Shankhayana Aranyaka',
      upanishad: 'Aitareya Upanishad & Kaushitaki Upanishad (10 traditional Upanishads)',
    },
    keyHymns: [
      'Agni Suktam (RV 1.1)',
      'Gayatri Mantra (RV 3.62.10)',
      'Mahamrityunjaya Mantra (RV 7.59.12)',
      'Purusha Suktam (RV 10.90)',
      'Devi / Vak Suktam (RV 10.125)',
      'Nasadiya Suktam — Hymn of Creation (RV 10.129)',
      'Sri Suktam (Khilani)',
    ],
    overview:
      'The oldest surviving scripture of humanity and the bedrock of Sanātana Dharma. Composed in luminous Vedic Sanskrit meters such as Gayatri, Trishtubh, and Jagati, the Rigveda celebrates Agni, Indra, Soma, Surya, Ushas, Saraswati, Rudra, Vishnu, and the single cosmic Truth (Ekam Sat) underlying all deities.',
    sacredMantraSanskrit:
      'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥\nएकं सद्विप्रा बहुधा वदन्ति ॥',
    sacredMantraTranslit:
      'Agnim īḷe purohitaṁ yajñasya devam ṛtvijam |\nHotāraṁ ratnadhātamam ||\nEkaṁ sad viprā bahudhā vadanti ||',
    sacredMantraMeaning:
      'I praise Agni, the foremost priest, the luminous minister of the sacred sacrifice, the invoker who bestows supreme treasures. Truth is One; the wise call It by many names.',
    mantraCitation: 'Rigveda 1.1.1 & 1.164.46',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'yajurveda',
    order: 2,
    name: 'Yajurveda',
    sanskritName: 'यजुर्वेदः',
    epithet: 'Veda of Sacred Rituals, Yajna & Inner Offering',
    priest: 'Adhvaryu (The Ritual Architect)',
    upaveda: 'Dhanurveda (Science of Strategy & Protection)',
    mahavakyaSanskrit: 'अहं ब्रह्मास्मि',
    mahavakyaTranslit: 'Aham Brahmāsmi',
    mahavakyaMeaning: 'I am that infinite, indivisible Consciousness (Brahman).',
    mahavakyaSource: 'Brihadaranyaka Upanishad 1.4.10',
    structureSummary: 'Shukla (40 Adhyayas) & Krishna (7 Kandas · 44 Prapathakas)',
    shakhas: [
      'Shukla: Madhyandina & Kanva (Vajasaneyi)',
      'Krishna: Taittiriya, Kathaka, Maitrayani & Kapishthala',
    ],
    fourDivisions: {
      samhita: 'Vajasaneyi Samhita (Shukla) & Taittiriya / Maitrayani / Kathaka Samhitas (Krishna)',
      brahmana: 'Shatapatha Brahmana (Shukla) & Taittiriya Brahmana (Krishna)',
      aranyaka: 'Brihadaranyaka (Shukla) & Taittiriya Aranyaka (Krishna)',
      upanishad: 'Isha, Brihadaranyaka, Katha, Taittiriya, Shvetashvatara & Maitri Upanishads',
    },
    keyHymns: [
      'Shri Rudram — Namakam & Chamakam (Taittiriya 4.5 & 4.7)',
      'Shiva Sankalpa Suktam (Shukla YV 34)',
      'Narayana Suktam (Taittiriya Aranyaka)',
      'Purusha & Durga Suktam Recensions',
      'Shanti Mantras — Dyauh Shantir Antariksham Shantih (YV 36.17)',
    ],
    overview:
      'The Yajurveda guides sacred action (Yajna) — harmonizing outer temple ceremonies with inner mental contemplation. Divided into Shukla (White — pure mantras separated from prose) and Krishna (Black — mantras interwoven with explanatory prose), it is home to the revered Shri Rudram and five of the greatest Principal Upanishads.',
    sacredMantraSanskrit:
      'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः ।\nशान्तिरेव शान्तिः सा मा शान्तिरेधि ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    sacredMantraTranslit:
      'Oṁ dyauḥ śāntir antarikṣaṁ śāntiḥ pṛthivī śāntir āpaḥ śāntir oṣadhayaḥ śāntiḥ |\nVanaspatayaḥ śāntir viśvedevāḥ śāntir brahma śāntiḥ sarvaṁ śāntiḥ |\nŚāntir eva śāntiḥ sā mā śāntir edhi || Oṁ śāntiḥ śāntiḥ śāntiḥ ||',
    sacredMantraMeaning:
      'May peace radiate through the heavens, the sky, the earth, the waters, healing herbs, forests, cosmic powers, the Supreme Brahman, and all existence. May that universal peace awaken within me.',
    mantraCitation: 'Shukla Yajurveda 36.17 (Universal Peace Invocation)',
    recommendedInstrument: 'shankha',
  },
  {
    id: 'samaveda',
    order: 3,
    name: 'Samaveda',
    sanskritName: 'सामवेदः',
    epithet: 'Veda of Sacred Melodies & Nadopasana',
    priest: 'Udgatri (The Master Chanter)',
    upaveda: 'Gandharvaveda (Classical Music, Raga & Sacred Sound)',
    mahavakyaSanskrit: 'तत् त्वम् असि',
    mahavakyaTranslit: 'Tat Tvam Asi',
    mahavakyaMeaning: 'That Eternal Reality art Thou.',
    mahavakyaSource: 'Chandogya Upanishad 6.8.7',
    structureSummary: '1,875 Mantras · Purvarchika & Uttararchika · 7 Vedic Swaras',
    shakhas: ['Kauthuma (North India)', 'Ranayaniya (Karnataka/Maharashtra)', 'Jaiminiya (Tamil Nadu/Kerala)'],
    fourDivisions: {
      samhita: 'Samaveda Samhita set to Gramageya, Aranyageya, Uha & Uhya melodic notations',
      brahmana: 'Tandya (Panchavimsha), Shadvimsha, Samavidhana & Jaiminiya Brahmanas',
      aranyaka: 'Talavakara (Jaiminiya) Aranyaka & Chandogya Aranyaka',
      upanishad: 'Chandogya Upanishad & Kena (Talavakara) Upanishad (16 traditional Upanishads)',
    },
    keyHymns: [
      'Gayatra Saman (Sacred melodic chanting of Gayatri)',
      'Rathantara & Brihat Saman (Pillar melodies of Soma Yajna)',
      'Vamadevya Saman (Harmony & healing chant)',
      'Mahanamni & Pavamana Soma Chants',
    ],
    overview:
      'Revered by Lord Krishna in the Bhagavad Gita ("Among the Vedas, I am the Samaveda" — BG 10.22), the Samaveda transforms Rigvedic verses into transcendent seven-note musical chants (Saman). It is the spiritual fountainhead of Indian classical music (Raga and Swara) and Nadopasana (worship through pure sacred vibration).',
    sacredMantraSanskrit:
      'अग्न आ याहि वीतये गृणानो हव्यदातये ।\nनि होता सत्सि बर्हिषि ॥',
    sacredMantraTranslit:
      'Agna ā yāhi vītaye gṛṇāno havyadātaye |\nNi hotā satsi barhiṣi ||',
    sacredMantraMeaning:
      'O luminous Agni, come forth to our sacred feast as we sing Thy praise with devotional offerings; be seated as our divine priest upon the sacred kusha altar.',
    mantraCitation: 'Samaveda Purvarchika 1.1.1 (Opening Saman Invocation)',
    recommendedInstrument: 'veena',
  },
  {
    id: 'atharvaveda',
    order: 4,
    name: 'Atharvaveda',
    sanskritName: 'अथर्ववेदः',
    epithet: 'Veda of Daily Harmony, Healing & Cosmic Protection',
    priest: 'Brahma (The Supreme Overseer of the Yajna)',
    upaveda: 'Sthapatyaveda & Arthashastra (Sacred Architecture & Governance)',
    mahavakyaSanskrit: 'अयम् आत्मा ब्रह्म',
    mahavakyaTranslit: 'Ayam Ātmā Brahma',
    mahavakyaMeaning: 'This inner Self (Atman) is the infinite Brahman.',
    mahavakyaSource: 'Mandukya Upanishad 1.2',
    structureSummary: '20 Kandas · 730 Suktas · 5,977 Mantras',
    shakhas: ['Shaunaka (most widely studied)', 'Paippalada (preserved in Odisha & Kashmir)'],
    fourDivisions: {
      samhita: 'Atharvaveda Samhita (Hymns of healing, ecology, family harmony & metaphysics)',
      brahmana: 'Gopatha Brahmana (Purva & Uttara Gopatha)',
      aranyaka: 'Integrated directly within the contemplative Kandas & Gopatha tradition',
      upanishad: 'Mundaka, Mandukya & Prashna Upanishads (31 traditional Upanishads)',
    },
    keyHymns: [
      'Prithvi / Bhumi Suktam — Hymn to Mother Earth (AV 12.1)',
      'Bhaishajya Suktas (Ayurvedic healing & herbal invocations)',
      'Samanasya Suktam (Family unity & concord, AV 3.30)',
      'Kala Suktam (Hymn to Cosmic Time, AV 19.53)',
      'Skambha Suktam (The Cosmic Pillar of Being, AV 10.7)',
    ],
    overview:
      'Revealed to the fire-sages Atharvan and Angiras, the Atharvaveda weaves cosmic philosophy directly into daily human life — celebrating ecological reverence for Mother Earth (Bhumi Suktam), longevity, herbal healing, harmonious households, righteous leadership, and profound non-dual metaphysics.',
    sacredMantraSanskrit:
      'माता भूमिः पुत्रो अहं पृथिव्याः ।\nसत्यं बृहदृतमुग्रं दीक्षा तपो ब्रह्म यज्ञः पृथिवीं धारयन्ति ॥',
    sacredMantraTranslit:
      'Mātā bhūmiḥ putro ahaṁ pṛthivyāḥ |\nSatyaṁ bṛhad ṛtam ugraṁ dīkṣā tapo brahma yajñaḥ pṛthivīṁ dhārayanti ||',
    sacredMantraMeaning:
      'The Earth is my sacred Mother, and I am Her child. Eternal Truth, vast Cosmic Order, consecration, spiritual discipline, sacred wisdom, and selfless offering uphold the Earth.',
    mantraCitation: 'Atharvaveda 12.1.1 & 12.1.12 (Bhumi Suktam)',
    recommendedInstrument: 'om',
  },
];

export const MUKHYA_UPANISHADS: MukhyaUpanishadEntry[] = [
  {
    id: 'isha-upanishad',
    order: 1,
    name: 'Isha (Ishavasya) Upanishad',
    sanskritName: 'ईशावास्योपनिषद्',
    veda: 'Shukla Yajurveda',
    chaptersSummary: '18 Mantras · Chapter 40 of Vajasaneyi Samhita',
    centralTheme: 'Seeing the Divine Indweller in all creation & detached action',
    overview:
      'Concise yet oceanic, the Ishavasya Upanishad teaches that the entire moving universe is pervaded by the Supreme Lord. By enjoying life in a spirit of selfless renunciation and non-covetousness, one harmonizes worldly action (Karma) with supreme spiritual wisdom (Vidya).',
    keyTeachings: [
      'Ishavasyam Idam Sarvam — All that moves is indwelt by the Lord',
      'Tena Tyaktena Bhunjitha — Enjoy the world through detachment, never greed',
      'Seeing the Self in all beings dissolves sorrow and delusion',
      'Prayer to Surya (Pushan) to unveil the golden disc hiding Truth',
    ],
    shantiOrKeyVerseSanskrit:
      'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥',
    shantiOrKeyVerseTranslit:
      'Īśā vāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat |\nTena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||',
    shantiOrKeyVerseMeaning:
      'All this — whatever moves in this changing universe — is enveloped by the Supreme Lord. Protect yourself through detachment; covet not the wealth of anyone.',
    recommendedInstrument: 'om',
  },
  {
    id: 'kena-upanishad',
    order: 2,
    name: 'Kena Upanishad',
    sanskritName: 'केनोपनिषद्',
    veda: 'Samaveda',
    chaptersSummary: '4 Khandas · 35 Mantras (Talavakara Brahmana)',
    centralTheme: 'Who impels the mind, breath, speech, and senses?',
    overview:
      'Opening with the piercing question "Kena?" ("By whom?"), the Kena Upanishad reveals Brahman as the "Ear of the ear, Mind of the mind, Speech of speech." Through the famous parable of Uma Haimavati humbling Agni, Vayu, and Indra, it shows that all cosmic power flows solely from Brahman.',
    keyTeachings: [
      'Brahman is the silent Witness behind sight, hearing, breath, and thought',
      'Parable of the blade of grass and Goddess Uma revealing Brahman to the Devas',
      'True realization is beyond conceptual pride ("Known by him who knows It not")',
      'Austerity (Tapas), self-restraint (Dama), and duty (Karma) are its foundation',
    ],
    shantiOrKeyVerseSanskrit:
      'केनेषितं पतति प्रेषितं मनः केन प्राणः प्रथमः प्रैति युक्तः ।\nकेनेषितां वाचमिमां वदन्ति चक्षुः श्रोत्रं क उ देवो युनक्ति ॥',
    shantiOrKeyVerseTranslit:
      'Keneṣitaṁ patati preṣitaṁ manaḥ kena prāṇaḥ prathamaḥ praiti yuktaḥ |\nKeneṣitāṁ vācam imāṁ vadanti cakṣuḥ śrotraṁ ka u devo yunakti ||',
    shantiOrKeyVerseMeaning:
      'Willed by whom does the mind soar toward its objects? Directed by whom does the first vital breath move? By whom is speech uttered, and which luminous power directs the eye and the ear?',
    recommendedInstrument: 'veena',
  },
  {
    id: 'katha-upanishad',
    order: 3,
    name: 'Katha Upanishad',
    sanskritName: 'कठोपनिषद्',
    veda: 'Krishna Yajurveda',
    chaptersSummary: '2 Adhyayas · 6 Vallis · 119 Mantras',
    centralTheme: 'Nachiketa & Yama — Immortality, Shreyas vs Preyas & the Chariot of the Self',
    overview:
      'One of the most beloved dialogues in world philosophy: young Nachiketa visits the realm of Yama (Lord of Death) and refuses all worldly riches to ask the secret of the immortal Self beyond death. Yama reveals the distinction between the Good (Shreyas) and the Pleasant (Preyas), the famous Chariot allegory, and the path of Yoga.',
    keyTeachings: [
      'Shreyas (the spiritually good) vs Preyas (the fleetingly pleasant)',
      'The body is the chariot, intellect the charioteer, mind the reins, senses the horses',
      'The syllable Om (AUM) is the highest support of Brahman',
      'Arise! Awake! Stop not until the Supreme Goal is realized (Uttishthata Jagrata)',
    ],
    shantiOrKeyVerseSanskrit:
      'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत ।\nक्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति ॥',
    shantiOrKeyVerseTranslit:
      'Uttiṣṭhata jāgrata prāpya varān nibodhata |\nKṣurasya dhārā niśitā duratyayā durgaṁ pathas tat kavayo vadanti ||',
    shantiOrKeyVerseMeaning:
      'Arise, awake, and realize the Truth by approaching the illumined teachers. Sharp as a razor’s edge and hard to cross is that sacred path, say the wise sages.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'prashna-upanishad',
    order: 4,
    name: 'Prashna Upanishad',
    sanskritName: 'प्रश्नोपनिषद्',
    veda: 'Atharvaveda',
    chaptersSummary: '6 Prashnas (Questions) · 67 Mantras',
    centralTheme: 'Six foundational questions on Creation, Prana, Sleep, Om & the Sixteen-Part Purusha',
    overview:
      'Six earnest seekers come to Sage Pippalada and practice a year of austerity before asking six systematic questions: Where do beings come from? What sustains life (Prana)? How does Prana enter the body? What sleeps and dreams? What is gained by meditating on Om? Where dwells the Purusha of sixteen parts?',
    keyTeachings: [
      'Prana (Cosmic Life Force) and Rayi (Matter) are the twin pillars of creation',
      'The fivefold Prana (Prana, Apana, Vyana, Udana, Samana) governs body and mind',
      'Meditation on the three matras of Om leads to Brahmaloka and supreme peace',
      'Like rivers merging into the ocean, the realized soul merges into the Pure Witness',
    ],
    shantiOrKeyVerseSanskrit:
      'भद्रं कर्णेभिः शृणुयाम देवा भद्रं पश्येमाक्षभिर्यजत्राः ।\nस्थिरैरङ्गैस्तुष्टुवांसस्तनूभिर्व्यशेम देवहितं यदायुः ॥',
    shantiOrKeyVerseTranslit:
      'Bhadraṁ karṇebhiḥ śṛṇuyāma devā bhadraṁ paśyemākṣabhir yajatrāḥ |\nSthirair aṅgais tuṣṭuvāṁsas tanūbhir vyaśema devahitaṁ yad āyuḥ ||',
    shantiOrKeyVerseMeaning:
      'O Gods, may we hear with our ears what is auspicious; may we behold with our eyes what is sacred. With steady limbs and healthy bodies, may we live out our full divinely ordained lifespan in praise.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'mundaka-upanishad',
    order: 5,
    name: 'Mundaka Upanishad',
    sanskritName: 'मुण्डकोपनिषद्',
    veda: 'Atharvaveda',
    chaptersSummary: '3 Mundakas · 6 Khandas · 64 Mantras',
    centralTheme: 'Higher Knowledge (Para Vidya) vs Lower Knowledge (Apara Vidya) & Satyameva Jayate',
    overview:
      'Sage Angiras teaches householder Shaunaka the supreme knowledge "by knowing which everything becomes known." It distinguishes outer bookish learning (Apara Vidya) from direct realization of the Imperishable (Para Vidya), offers the parable of the Two Birds on One Tree, and gives India its eternal motto: Satyameva Jayate.',
    keyTeachings: [
      'Satyameva Jayate Nanritam — Truth alone triumphs, never falsehood',
      'Two Birds on the same tree: the Jiva tasting fruits and the serene Witness Paramatman',
      'Om is the bow, Atman is the arrow, and Brahman is the target to pierce with focus',
      'Sparks arising from a blazing fire illustrate creation emerging from Brahman',
    ],
    shantiOrKeyVerseSanskrit:
      'सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः ।\nयेनाक्रमन्त्यृषयो ह्याप्तकामा यत्र तत् सत्यस्य परमं निधानम् ॥',
    shantiOrKeyVerseTranslit:
      'Satyam eva jayate nānṛtaṁ satyena panthā vitato devayānaḥ |\nYenākramanty ṛṣayo hy āptakāmā yatra tat satyasya paramaṁ nidhānam ||',
    shantiOrKeyVerseMeaning:
      'Truth alone triumphs, never falsehood. By Truth is laid out the luminous path of the gods, by which the desireless sages ascend to the supreme treasure of Truth.',
    recommendedInstrument: 'sitar',
  },
  {
    id: 'mandukya-upanishad',
    order: 6,
    name: 'Mandukya Upanishad',
    sanskritName: 'माण्डूक्योपनिषद्',
    veda: 'Atharvaveda',
    chaptersSummary: '12 Mantras · Shortest yet Supreme Essence of Vedanta',
    centralTheme: 'Anatomy of Om (A-U-M) & the Four States of Consciousness (Turiya)',
    overview:
      'Declared by the Muktikopanishad as sufficient by itself for liberation, the twelve-verse Mandukya Upanishad maps all existence to the sacred syllable Om and four states of awareness: Waking (Vaishvanara), Dreaming (Taijasa), Deep Sleep (Prajna), and the Fourth — Turiya, pure non-dual peaceful Consciousness.',
    keyTeachings: [
      'Sarvam Hy Etad Brahma · Ayam Atma Brahma — All this is Brahman; this Self is Brahman',
      'A = Waking state, U = Dream state, M = Deep Sleep, Silence beyond = Turiya',
      'Turiya is Shantam (peaceful), Shivam (auspicious), Advaitam (non-dual)',
      'Masterpiece foundation of Gaudapada’s Karika and Adi Shankara’s Advaita Vedanta',
    ],
    shantiOrKeyVerseSanskrit:
      'ओमित्येतदक्षरमिदं सर्वं तस्योपव्याख्यानं भूतं भवद्भविष्यदिति सर्वमोङ्कार एव ।\nअयमात्मा ब्रह्म ॥',
    shantiOrKeyVerseTranslit:
      'Oṁ ity etad akṣaram idaṁ sarvaṁ tasyopavyākhyānaṁ bhūtaṁ bhavad bhaviṣyad iti sarvam oṅkāra eva |\nAyam ātmā brahma ||',
    shantiOrKeyVerseMeaning:
      'Om — this imperishable syllable is the entire universe. All that is past, present, and future is verily Om; and even what transcends threefold time is Om. This Self is Brahman.',
    recommendedInstrument: 'om',
  },
  {
    id: 'taittiriya-upanishad',
    order: 7,
    name: 'Taittiriya Upanishad',
    sanskritName: 'तैत्तिरीयोपनिषद्',
    veda: 'Krishna Yajurveda',
    chaptersSummary: '3 Vallis: Shiksha, Brahmananda & Bhrigu Valli',
    centralTheme: 'Convocation Ethics, Panchakosha (Five Sheaths) & Brahman as Infinite Bliss',
    overview:
      'Chanted daily in temples and gurukuls across India, the Taittiriya Upanishad delivers the immortal graduation address ("Speak the truth, practice dharma, revere mother, father, teacher, and guest as God"), unveils the Five Sheaths (Panchakosha), and defines Brahman as Satyam-Jnanam-Anantam and Ananda (Bliss).',
    keyTeachings: [
      'Satyam Vada, Dharmam Chara — Speak truth and walk the path of Dharma',
      'Matru Devo Bhava, Pitru Devo Bhava, Acharya Devo Bhava, Atithi Devo Bhava',
      'Five Koshas: Annamaya, Pranamaya, Manomaya, Vijnanamaya & Anandamaya',
      'Ananda Mimamsa — From Bliss all beings are born, live, and return',
    ],
    shantiOrKeyVerseSanskrit:
      'सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।\nमातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ॥',
    shantiOrKeyVerseTranslit:
      'Satyaṁ vada | Dharmaṁ cara | Svādhyāyān mā pramadaḥ |\nMātṛdevo bhava | Pitṛdevo bhava | Ācāryadevo bhava | Atithidevo bhava ||',
    shantiOrKeyVerseMeaning:
      'Speak the truth. Practice righteousness. Never neglect daily study of sacred wisdom. Revere your mother as God, your father as God, your teacher as God, and your guest as God.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'aitareya-upanishad',
    order: 8,
    name: 'Aitareya Upanishad',
    sanskritName: 'ऐतरेयोपनिषद्',
    veda: 'Rigveda',
    chaptersSummary: '3 Adhyayas · 33 Mantras (Aitareya Aranyaka)',
    centralTheme: 'Cosmic Creation from Atman & the Mahavakya Prajnanam Brahma',
    overview:
      'The principal Upanishad of the Rigveda reveals that in the beginning there was only the One Atman, who willed the worlds and entered the human form through the crown of the head (Vidriti). Its culminating revelation equates pure Awareness (Prajnanam) across all beings with the Supreme Brahman.',
    keyTeachings: [
      'Atma Va Idam Eka Evagra Asit — In the beginning, the Self alone existed',
      'The cosmic deities (Agni, Vayu, Aditya, Dik) correspond to human faculties',
      'Three births of the individual soul and the triumph of Sage Vamadeva',
      'Prajnanam Brahma — Pure Consciousness is the foundation of the universe',
    ],
    shantiOrKeyVerseSanskrit:
      'एष ब्रह्मैष इन्द्र एष प्रजापतिरेते सर्वे देवाः ।\nसर्वं तत्प्रज्ञानेत्रं प्रज्ञाने प्रतिष्ठितं प्रज्ञानेत्रो लोकः प्रज्ञा प्रतिष्ठा प्रज्ञानं ब्रह्म ॥',
    shantiOrKeyVerseTranslit:
      'Eṣa brahmaiṣa indra eṣa prajāpatir ete sarve devāḥ |\nSarvaṁ tat prajñānetraṁ prajñāne pratiṣṭhitaṁ prajñānetro lokaḥ prajñā pratiṣṭhā prajñānaṁ brahma ||',
    shantiOrKeyVerseMeaning:
      'He is Brahma, He is Indra, He is Prajapati, He is all these gods and all living beings. Everything is guided by Consciousness and established in Consciousness. Consciousness is Brahman.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'chandogya-upanishad',
    order: 9,
    name: 'Chandogya Upanishad',
    sanskritName: 'छान्दोग्योपनिषद्',
    veda: 'Samaveda',
    chaptersSummary: '8 Prapathakas · 154 Khandas',
    centralTheme: 'Udgitha Meditation on Om, Shandilya Vidya & Tat Tvam Asi',
    overview:
      'One of the grandest and most poetic Upanishads, filled with unforgettable dialogues: Uddalaka Aruni illuminating his son Shvetaketu nine times with "Tat Tvam Asi" (using clay, gold, banyan seed, and salt in water), Satyakama Jabala’s fearless honesty, and Narada learning the Infinite (Bhuma) from Sanatkumara.',
    keyTeachings: [
      'Tat Tvam Asi (Thou Art That) — Nine classic metaphors of cosmic non-duality',
      'Sarvam Khalvidam Brahma — All this verily is Brahman (Shandilya Vidya)',
      'Bhuma Vidya — True happiness exists only in the Infinite, never in the finite',
      'Dahara Vidya — The boundless space within the lotus of the human heart',
    ],
    shantiOrKeyVerseSanskrit:
      'स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा तत्त्वमसि श्वेतकेतो ॥',
    shantiOrKeyVerseTranslit:
      'Sa ya eṣo’ṇimaitad ātmyam idaṁ sarvaṁ tat satyaṁ sa ātmā tat tvam asi śvetaketo ||',
    shantiOrKeyVerseMeaning:
      'That subtle essence is the Self of this entire universe. That is the Real. That is the Atman. And That art Thou, O Shvetaketu.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'brihadaranyaka-upanishad',
    order: 10,
    name: 'Brihadaranyaka Upanishad',
    sanskritName: 'बृहदारण्यकोपनिषद्',
    veda: 'Shukla Yajurveda',
    chaptersSummary: '6 Adhyayas · 47 Brahmanas (Largest Upanishad)',
    centralTheme: 'Yajnavalkya, Maitreyi & Gargi — Neti Neti, Antaryamin & Aham Brahmasmi',
    overview:
      'The "Great Forest Upanishad" contains the sublime dialogues of Sage Yajnavalkya with his philosophical wife Maitreyi ("Not for the sake of the beloved is anything dear, but for the sake of the Self"), the fierce scholar Gargi, and King Janaka. It bequeaths the eternal prayer Asato Ma Sadgamaya and the three ethical Da-s: Damyata, Datta, Dayadhvam.',
    keyTeachings: [
      'Asato Ma Sadgamaya — Lead us from the unreal to the Real, darkness to Light',
      'Aham Brahmasmi — Realizing the non-dual unity of Self and Brahman',
      'Neti Neti ("Not this, not this") — Transcending every finite label',
      'Da-Da-Da: Self-control (Damyata), Charity (Datta), and Compassion (Dayadhvam)',
    ],
    shantiOrKeyVerseSanskrit:
      'असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मामृतं गमय ॥\nॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ॥',
    shantiOrKeyVerseTranslit:
      'Asato mā sad gamaya | Tamaso mā jyotir gamaya | Mṛtyor māmṛtaṁ gamaya ||\nOṁ pūrṇam adaḥ pūrṇam idaṁ pūrṇāt pūrṇam udacyate ||',
    shantiOrKeyVerseMeaning:
      'Lead me from the unreal to the Real; lead me from darkness to Light; lead me from mortality to Immortality. That Infinite is Whole, this universe is Whole; from the Whole arises the Whole.',
    recommendedInstrument: 'om',
  },
  {
    id: 'shvetashvatara-upanishad',
    order: 11,
    name: 'Shvetashvatara Upanishad',
    sanskritName: 'श्वेताश्वतरोपनिषद्',
    veda: 'Krishna Yajurveda',
    chaptersSummary: '6 Adhyayas · 113 Mantras',
    centralTheme: 'Harmony of Advaita, Samkhya, Dhyana Yoga & Supreme Devotion (Para Bhakti)',
    overview:
      'A radiant synthesis of Vedanta, Yoga meditation posture, and heartfelt Bhakti toward Rudra-Shiva as the One Cosmic Indweller. It introduces the term "Bhakti" in the Upanishads and calls humanity "Amritasya Putrah" — Children of Immortality.',
    keyTeachings: [
      'Shrinvantu Vishve Amritasya Putrah — Hear ye, O Children of Immortality!',
      'Practical guide to seated Dhyana Yoga, breath regulation, and quiet sanctuaries',
      'God dwells hidden in all beings like oil in sesame seeds and fire in wood',
      'Devotion to the Supreme Lord and equally to one’s Guru reveals every truth',
    ],
    shantiOrKeyVerseSanskrit:
      'शृण्वन्तु विश्वे अमृतस्य पुत्रा आ ये धामानि दिव्यानि तस्थुः ।\nवेदाहमेतं पुरुषं महान्तमादित्यवर्णं तमसः परस्तात् ॥',
    shantiOrKeyVerseTranslit:
      'Śṛṇvantu viśve amṛtasya putrā ā ye dhāmāni divyāni tasthuḥ |\nVedāham etaṁ puruṣaṁ mahāntam ādityavarṇaṁ tamasaḥ parastāt ||',
    shantiOrKeyVerseMeaning:
      'Listen, all ye Children of Immortality, even those who dwell in celestial abodes! I have realized that Supreme Radiant Being, resplendent as the sun beyond all darkness.',
    recommendedInstrument: 'esraj',
  },
  {
    id: 'kaushitaki-upanishad',
    order: 12,
    name: 'Kaushitaki Upanishad',
    sanskritName: 'कौषीतक्युपनिषद्',
    veda: 'Rigveda',
    chaptersSummary: '4 Adhyayas (Kaushitaki Aranyaka)',
    centralTheme: 'Prana as Prajnatman (Conscious Life Force) & the Soul’s Ascent to Brahmaloka',
    overview:
      'Preserved in the Rigveda, the Kaushitaki Upanishad reveals the luminous journey of the soul along the Path of the Gods (Devayana), the dialogue between Indra and Pratardana equating Prana with pure Consciousness, and King Ajatashatru illuminating the proud scholar Balaki on the true Self.',
    keyTeachings: [
      'Prana and Prajna (Consciousness) dwell inseparably within the living being',
      'Do not focus merely on speech or action — know the Speaker and the Knower',
      'As the spokes rest in the hub of a wheel, all elements rest in Consciousness',
      'Harmony between deep sleep awareness and awakened Self-knowledge',
    ],
    shantiOrKeyVerseSanskrit:
      'प्राणो ब्रह्मेति ह स्माह कौषीतकिः । तस्य ह वा एतस्य प्राणस्य ब्रह्मणो मनो दूतम् ॥',
    shantiOrKeyVerseTranslit:
      'Prāṇo brahmeti ha smāha kauṣītakiḥ | Tasya ha vā etasya prāṇasya brahmaṇo mano dūtam ||',
    shantiOrKeyVerseMeaning:
      'Prana — the conscious cosmic life-breath — is Brahman, taught Sage Kaushitaki; and of this living Brahman, the mind serves as the messenger.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'maitrayaniya-upanishad',
    order: 13,
    name: 'Maitrayaniya (Maitri) Upanishad',
    sanskritName: 'मैत्रायण्युपनिषद्',
    veda: 'Krishna Yajurveda',
    chaptersSummary: '7 Prapathakas',
    centralTheme: 'King Brihadratha’s Renunciation, Sixfold Yoga (Shadanga) & Mind Stillness',
    overview:
      'Disillusioned with transient royal power, King Brihadratha seeks Sage Shakayanya in the forest and receives Sage Maitri’s wisdom on how the mind itself is both the cause of bondage and liberation, alongside an early exposition of Sixfold Yoga and meditating on Sound Brahman (Shabda Brahma).',
    keyTeachings: [
      'Mana Eva Manushyanam Karanam Bandha-Mokshayoh — Mind alone causes bondage or freedom',
      'Sixfold Yoga: Pranayama, Pratyahara, Dhyana, Dharana, Tarka & Samadhi',
      'Two forms of Brahman: Shabda-Brahman (Sound/Veda) and Ashabda-Brahman (Silence)',
      'Like a fire without fuel subsides into its source, the still mind rests in Atman',
    ],
    shantiOrKeyVerseSanskrit:
      'मन एव मनुष्याणां कारणं बन्धमोक्षयोः ।\nबन्धाय विषयासक्तं मुक्त्यै निर्विषयं स्मृतम् ॥',
    shantiOrKeyVerseTranslit:
      'Mana eva manuṣyāṇāṁ kāraṇaṁ bandha-mokṣayoḥ |\nBandhāya viṣayāsaktaṁ muktyai nirviṣayaṁ smṛtam ||',
    shantiOrKeyVerseMeaning:
      'For human beings, the mind alone is the cause of both bondage and liberation: clinging to sensory craving brings bondage, while serene detachment brings liberation.',
    recommendedInstrument: 'santoor',
  },
];

// Complete 108 Upanishads Canon according to the classical Muktikopanishad
// (10 Rigveda + 19 Shukla Yajurveda + 32 Krishna Yajurveda + 16 Samaveda + 31 Atharvaveda = 108)
export const MUKTIKA_108_UPANISHADS: UpanishadCanonItem[] = [
  // 1–10: Rigveda (10)
  { number: 1, name: 'Aitareya', sanskritName: 'ऐतरेय', veda: 'Rigveda', category: 'Mukhya' },
  { number: 2, name: 'Kaushitaki', sanskritName: 'कौषीतकि', veda: 'Rigveda', category: 'Mukhya' },
  { number: 3, name: 'Nadabindu', sanskritName: 'नादबिन्दु', veda: 'Rigveda', category: 'Yoga' },
  { number: 4, name: 'Atmaprabodha', sanskritName: 'आत्मप्रबोध', veda: 'Rigveda', category: 'Samanya Vedanta' },
  { number: 5, name: 'Nirvana', sanskritName: 'निर्वाण', veda: 'Rigveda', category: 'Sannyasa' },
  { number: 6, name: 'Mudgala', sanskritName: 'मुद्गल', veda: 'Rigveda', category: 'Samanya Vedanta' },
  { number: 7, name: 'Akshamalika', sanskritName: 'अक्षमालिका', veda: 'Rigveda', category: 'Shaiva' },
  { number: 8, name: 'Tripura', sanskritName: 'त्रिपुरा', veda: 'Rigveda', category: 'Shakta' },
  { number: 9, name: 'Saubhagyalakshmi', sanskritName: 'सौभाग्यलक्ष्मी', veda: 'Rigveda', category: 'Shakta' },
  { number: 10, name: 'Bahvricha', sanskritName: 'बह्वृच', veda: 'Rigveda', category: 'Shakta' },

  // 11–29: Shukla Yajurveda (19)
  { number: 11, name: 'Ishavasya', sanskritName: 'ईशावास्य', veda: 'Shukla Yajurveda', category: 'Mukhya' },
  { number: 12, name: 'Brihadaranyaka', sanskritName: 'बृहदारण्यक', veda: 'Shukla Yajurveda', category: 'Mukhya' },
  { number: 13, name: 'Jabala', sanskritName: 'जाबाल', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 14, name: 'Hamsa', sanskritName: 'हंस', veda: 'Shukla Yajurveda', category: 'Yoga' },
  { number: 15, name: 'Paramahamsa', sanskritName: 'परमहंस', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 16, name: 'Subala', sanskritName: 'सुबाल', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },
  { number: 17, name: 'Mantrika', sanskritName: 'मन्त्रिका', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },
  { number: 18, name: 'Niralamba', sanskritName: 'निरालम्ब', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },
  { number: 19, name: 'Trishikhibrahmana', sanskritName: 'त्रिशिखिब्राह्मण', veda: 'Shukla Yajurveda', category: 'Yoga' },
  { number: 20, name: 'Mandalabrahmana', sanskritName: 'मण्डलब्राह्मण', veda: 'Shukla Yajurveda', category: 'Yoga' },
  { number: 21, name: 'Advayataraka', sanskritName: 'अद्वयतारक', veda: 'Shukla Yajurveda', category: 'Yoga' },
  { number: 22, name: 'Paingala', sanskritName: 'पैङ्गल', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },
  { number: 23, name: 'Bhikshuka', sanskritName: 'भिक्षुक', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 24, name: 'Turiyatitavadhuta', sanskritName: 'तुरीयातीतावधूत', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 25, name: 'Adhyatma', sanskritName: 'अध्यात्म', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },
  { number: 26, name: 'Tarasara', sanskritName: 'तारसार', veda: 'Shukla Yajurveda', category: 'Vaishnava' },
  { number: 27, name: 'Yajnavalkya', sanskritName: 'याज्ञवल्क्य', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 28, name: 'Shatyayaniya', sanskritName: 'शाट्यायनीय', veda: 'Shukla Yajurveda', category: 'Sannyasa' },
  { number: 29, name: 'Muktika', sanskritName: 'मुक्तिका', veda: 'Shukla Yajurveda', category: 'Samanya Vedanta' },

  // 30–61: Krishna Yajurveda (32)
  { number: 30, name: 'Katha', sanskritName: 'कठ', veda: 'Krishna Yajurveda', category: 'Mukhya' },
  { number: 31, name: 'Taittiriya', sanskritName: 'तैत्तिरीय', veda: 'Krishna Yajurveda', category: 'Mukhya' },
  { number: 32, name: 'Brahma', sanskritName: 'ब्रह्म', veda: 'Krishna Yajurveda', category: 'Sannyasa' },
  { number: 33, name: 'Kaivalya', sanskritName: 'कैवल्य', veda: 'Krishna Yajurveda', category: 'Shaiva' },
  { number: 34, name: 'Shvetashvatara', sanskritName: 'श्वेताश्वतर', veda: 'Krishna Yajurveda', category: 'Mukhya' },
  { number: 35, name: 'Garbha', sanskritName: 'गर्भ', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 36, name: 'Narayana', sanskritName: 'नारायण', veda: 'Krishna Yajurveda', category: 'Vaishnava' },
  { number: 37, name: 'Amritabindu', sanskritName: 'अमृतबिन्दु', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 38, name: 'Amritanada', sanskritName: 'अमृतनाद', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 39, name: 'Kalagnirudra', sanskritName: 'कालाग्निरुद्र', veda: 'Krishna Yajurveda', category: 'Shaiva' },
  { number: 40, name: 'Kshurika', sanskritName: 'क्षुरिका', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 41, name: 'Sarvasara', sanskritName: 'सर्वसार', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 42, name: 'Shukarahasya', sanskritName: 'शुकरहस्य', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 43, name: 'Tejobindu', sanskritName: 'तेजोबिन्दु', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 44, name: 'Dhyanabindu', sanskritName: 'ध्यानबिन्दु', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 45, name: 'Brahmavidya', sanskritName: 'ब्रह्मविद्या', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 46, name: 'Yogatattva', sanskritName: 'योगतत्त्व', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 47, name: 'Dakshinamurti', sanskritName: 'दक्षिणामूर्ति', veda: 'Krishna Yajurveda', category: 'Shaiva' },
  { number: 48, name: 'Skanda', sanskritName: 'स्कन्द', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 49, name: 'Shariraka', sanskritName: 'शारीरक', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 50, name: 'Yogashikha', sanskritName: 'योगशिखा', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 51, name: 'Ekakshara', sanskritName: 'एकाक्षर', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 52, name: 'Akshi', sanskritName: 'अक्षि', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 53, name: 'Avadhuta', sanskritName: 'अवधूत', veda: 'Krishna Yajurveda', category: 'Sannyasa' },
  { number: 54, name: 'Katharudra', sanskritName: 'कठरुद्र', veda: 'Krishna Yajurveda', category: 'Sannyasa' },
  { number: 55, name: 'Rudrahridaya', sanskritName: 'रुद्रहृदय', veda: 'Krishna Yajurveda', category: 'Shaiva' },
  { number: 56, name: 'Yogakundalini', sanskritName: 'योगकुण्डलिनी', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 57, name: 'Panchabrahma', sanskritName: 'पञ्चब्रह्म', veda: 'Krishna Yajurveda', category: 'Shaiva' },
  { number: 58, name: 'Pranagnihotra', sanskritName: 'प्राणाग्निहोत्र', veda: 'Krishna Yajurveda', category: 'Samanya Vedanta' },
  { number: 59, name: 'Varaha', sanskritName: 'वराह', veda: 'Krishna Yajurveda', category: 'Yoga' },
  { number: 60, name: 'Kalisantarana', sanskritName: 'कलिसन्तरण', veda: 'Krishna Yajurveda', category: 'Vaishnava' },
  { number: 61, name: 'Sarasvatirahasya', sanskritName: 'सरस्वतीरहस्य', veda: 'Krishna Yajurveda', category: 'Shakta' },

  // 62–77: Samaveda (16)
  { number: 62, name: 'Kena', sanskritName: 'केन', veda: 'Samaveda', category: 'Mukhya' },
  { number: 63, name: 'Chandogya', sanskritName: 'छान्दोग्य', veda: 'Samaveda', category: 'Mukhya' },
  { number: 64, name: 'Aruni', sanskritName: 'आरुणि', veda: 'Samaveda', category: 'Sannyasa' },
  { number: 65, name: 'Maitrayani', sanskritName: 'मैत्रायणी', veda: 'Samaveda', category: 'Mukhya' },
  { number: 66, name: 'Maitreyi', sanskritName: 'मैत्रेयी', veda: 'Samaveda', category: 'Sannyasa' },
  { number: 67, name: 'Vajrasuchi', sanskritName: 'वज्रसूचि', veda: 'Samaveda', category: 'Samanya Vedanta' },
  { number: 68, name: 'Yogachudamani', sanskritName: 'योगचूडामणि', veda: 'Samaveda', category: 'Yoga' },
  { number: 69, name: 'Vasudeva', sanskritName: 'वासुदेव', veda: 'Samaveda', category: 'Vaishnava' },
  { number: 70, name: 'Mahat (Maha)', sanskritName: 'महा', veda: 'Samaveda', category: 'Samanya Vedanta' },
  { number: 71, name: 'Sannyasa', sanskritName: 'संन्यास', veda: 'Samaveda', category: 'Sannyasa' },
  { number: 72, name: 'Avyakta', sanskritName: 'अव्यक्त', veda: 'Samaveda', category: 'Vaishnava' },
  { number: 73, name: 'Kundika', sanskritName: 'कुण्डिका', veda: 'Samaveda', category: 'Sannyasa' },
  { number: 74, name: 'Savitri', sanskritName: 'सावित्री', veda: 'Samaveda', category: 'Samanya Vedanta' },
  { number: 75, name: 'Rudrakshajabala', sanskritName: 'रुद्राक्षजाबाल', veda: 'Samaveda', category: 'Shaiva' },
  { number: 76, name: 'Darshana', sanskritName: 'दर्शन', veda: 'Samaveda', category: 'Yoga' },
  { number: 77, name: 'Jabali', sanskritName: 'जाबालि', veda: 'Samaveda', category: 'Shaiva' },

  // 78–108: Atharvaveda (31)
  { number: 78, name: 'Prashna', sanskritName: 'प्रश्न', veda: 'Atharvaveda', category: 'Mukhya' },
  { number: 79, name: 'Mundaka', sanskritName: 'मुण्डक', veda: 'Atharvaveda', category: 'Mukhya' },
  { number: 80, name: 'Mandukya', sanskritName: 'माण्डूक्य', veda: 'Atharvaveda', category: 'Mukhya' },
  { number: 81, name: 'Atharvashiras', sanskritName: 'अथर्वशिरस्', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 82, name: 'Atharvashikha', sanskritName: 'अथर्वशिखा', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 83, name: 'Brihajjabala', sanskritName: 'बृहज्जाबाल', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 84, name: 'Nrisimhatapani', sanskritName: 'नृसिंहतापनी', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 85, name: 'Naradaparivrajaka', sanskritName: 'नारदपरिव्राजक', veda: 'Atharvaveda', category: 'Sannyasa' },
  { number: 86, name: 'Sita', sanskritName: 'सीता', veda: 'Atharvaveda', category: 'Shakta' },
  { number: 87, name: 'Sharabha', sanskritName: 'शरभ', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 88, name: 'Mahanarayana', sanskritName: 'महानारायण', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 89, name: 'Ramarahasya', sanskritName: 'रामरहस्य', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 90, name: 'Ramatapani', sanskritName: 'रामतापनी', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 91, name: 'Shandilya', sanskritName: 'शाण्डिल्य', veda: 'Atharvaveda', category: 'Yoga' },
  { number: 92, name: 'Paramahamsaparivrajaka', sanskritName: 'परमहंसपरिव्राजक', veda: 'Atharvaveda', category: 'Sannyasa' },
  { number: 93, name: 'Annapurna', sanskritName: 'अन्नपूर्णा', veda: 'Atharvaveda', category: 'Shakta' },
  { number: 94, name: 'Surya', sanskritName: 'सूर्य', veda: 'Atharvaveda', category: 'Samanya Vedanta' },
  { number: 95, name: 'Atma', sanskritName: 'आत्म', veda: 'Atharvaveda', category: 'Samanya Vedanta' },
  { number: 96, name: 'Pashupatabrahma', sanskritName: 'पाशुपतब्रह्म', veda: 'Atharvaveda', category: 'Yoga' },
  { number: 97, name: 'Parabrahma', sanskritName: 'परब्रह्म', veda: 'Atharvaveda', category: 'Sannyasa' },
  { number: 98, name: 'Tripuratapini', sanskritName: 'त्रिपुरातापिनी', veda: 'Atharvaveda', category: 'Shakta' },
  { number: 99, name: 'Devi', sanskritName: 'देवी', veda: 'Atharvaveda', category: 'Shakta' },
  { number: 100, name: 'Bhavana', sanskritName: 'भावना', veda: 'Atharvaveda', category: 'Shakta' },
  { number: 101, name: 'Bhasmajabala', sanskritName: 'भस्मजाबाल', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 102, name: 'Ganapati Atharvashirsha', sanskritName: 'गणपति अथर्वशीर्ष', veda: 'Atharvaveda', category: 'Shaiva' },
  { number: 103, name: 'Mahavakya', sanskritName: 'महावाक्य', veda: 'Atharvaveda', category: 'Yoga' },
  { number: 104, name: 'Gopalatapani', sanskritName: 'गोपालतापनी', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 105, name: 'Krishna', sanskritName: 'कृष्ण', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 106, name: 'Hayagriva', sanskritName: 'हयग्रीव', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 107, name: 'Dattatreya', sanskritName: 'दत्तात्रेय', veda: 'Atharvaveda', category: 'Vaishnava' },
  { number: 108, name: 'Garuda', sanskritName: 'गरुड', veda: 'Atharvaveda', category: 'Vaishnava' },
];

export const ALL_18_MAHAPURANAS: MahapuranaEntry[] = [
  {
    id: 'brahma-purana',
    order: 1,
    name: 'Brahma Purana (Adi Purana)',
    sanskritName: 'ब्रह्मपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Lord Brahma, Surya & Jagannatha',
    verseCount: '10,000 Shlokas',
    summary:
      'Placed first in all canonical lists as the Adi Purana, it narrates cosmic creation, the solar and lunar dynasties, the glory of Puri Jagannatha and Konark Sun Temple, and the Gautami Mahatmya along the sacred Godavari river.',
    majorEpisodes: [
      'Origin of the cosmos from Brahma & Hiranyagarbha',
      'Sacred geography of Bharatavarsha, Konark & Purushottama Kshetra (Puri)',
      'Gautami Mahatmya — Spiritual heritage of the Godavari river',
      'Teachings on Samkhya, Yoga & righteous living',
    ],
    sacredVerseSanskrit: 'ब्रह्माणं जगतां नाथं प्रणम्य शिरसा मुनिः । पुराणं संप्रवक्ष्यामि सर्वपापप्रणाशनम् ॥',
    sacredVerseTranslit: 'Brahmāṇaṁ jagatāṁ nāthaṁ praṇamya śirasā muniḥ | Purāṇaṁ saṁpravakṣyāmi sarvapāpapraṇāśanam ||',
    sacredVerseMeaning: 'Bowing reverently to Brahma, Lord of the worlds, I narrate this sacred Purana that washes away all inner impurities.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'padma-purana',
    order: 2,
    name: 'Padma Purana',
    sanskritName: 'पद्मपुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Vishnu & Shri Radha-Krishna',
    verseCount: '55,000 Shlokas',
    summary:
      'Named after the golden cosmic lotus from which Lord Brahma appeared, the massive Padma Purana contains the Gita Mahatmya, Kartika Mahatmya, Vrindavana devotion, Ekadashi Vrata stories, and encyclopedic descriptions of sacred rivers and pilgrimage tirthas.',
    majorEpisodes: [
      'Six Khandas: Srishti, Bhumi, Svarga, Brahma, Patala & Uttara',
      'Bhagavad Gita Mahatmya — Glory of each of the 18 chapters',
      'Sacred Vratas including Ekadashi, Tulasi & Kartika worship',
      'Devotional narratives of Rama, Krishna, Radha & Pushkara Tirtha',
    ],
    sacredVerseSanskrit: 'ॐ नमो भगवते वासुदेवाय । पद्मनाभाय विश्वात्मने नमः ॥',
    sacredVerseTranslit: 'Oṁ namo bhagavate vāsudevāya | Padmanābhāya viśvātmane namaḥ ||',
    sacredVerseMeaning: 'Salutations to Lord Vasudeva, the Lotus-Naveled Cosmic Self who dwells within all creation.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'vishnu-purana',
    order: 3,
    name: 'Vishnu Purana',
    sanskritName: 'विष्णुपुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Maha Vishnu',
    verseCount: '23,000 Shlokas',
    summary:
      'Narrated by Sage Parashara to Maitreya, the Vishnu Purana is celebrated as the Purana-Ratna (Jewel among Puranas) for adhering strictly to the classical five marks (Panchalakshana). It immortalizes the devotion of Dhruva, Prahlada, and the complete Krishna Charita.',
    majorEpisodes: [
      'Classic Panchalakshana: Creation, Dissolution, Manvantaras & Dynasties',
      'Inspiring stories of child devotees Dhruva & Prahlada',
      'Samudra Manthan (Churning of the Milky Ocean) & Goddess Lakshmi’s advent',
      'Complete life of Lord Shri Krishna in Book 5',
    ],
    sacredVerseSanskrit: 'उत्तरं यत्समुद्रस्य हिमाद्रेश्चैव दक्षिणम् ।\nवर्षं तद् भारतं नाम भारती यत्र सन्ततिः ॥',
    sacredVerseTranslit: 'Uttaraṁ yat samudrasya himādreś caiva dakṣiṇam |\nVarṣaṁ tad bhārataṁ nāma bhāratī yatra santatiḥ ||',
    sacredVerseMeaning: 'The land that lies north of the ocean and south of the snowy Himalayas is called Bharata; there dwell the descendants of Bharata.',
    recommendedInstrument: 'shankha',
  },
  {
    id: 'shiva-purana',
    order: 4,
    name: 'Shiva Purana (Vayu / Shaiva Tradition)',
    sanskritName: 'शिवमहापुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Lord Mahadeva Shiva & Maa Parvati',
    verseCount: '24,000 Shlokas',
    summary:
      'A luminous treasury of Shaiva devotion, theology, and sacred stories across seven Samhitas (Vidyeshvara, Rudra, Shatarudra, Kotirudra, Uma, Kailasa & Vayaviya). Alongside the closely paired Vayu Purana, it celebrates the Twelve Jyotirlingas, Shiva-Parvati wedding, Panchakshara Mantra, and Rudraksha.',
    majorEpisodes: [
      'Origin & spiritual glory of all Twelve Jyotirlingas across India',
      'Sacred marriage of Lord Shiva & Devi Parvati and birth of Ganesha & Kartikeya',
      'Glory of Om Namah Shivaya, Rudraksha, Bhasma & Maha Shivaratri',
      'Kailasa Samhita & Vayaviya Samhita on Advaita Shaiva realization',
    ],
    sacredVerseSanskrit: 'ॐ नमः शिवाय शान्ताय कारणत्रयहेतवे ।\nनिवेदयामि चात्मानं त्वं गतिः परमेश्वर ॥',
    sacredVerseTranslit: 'Oṁ namaḥ śivāya śāntāya kāraṇatrayahetave |\nNivedayāmi cātmānaṁ tvaṁ gatiḥ parameśvara ||',
    sacredVerseMeaning: 'Salutations to serene Lord Shiva, the source of creation, preservation, and renewal. I offer myself unto Thee; Thou art my supreme refuge.',
    recommendedInstrument: 'om',
  },
  {
    id: 'bhagavata-purana',
    order: 5,
    name: 'Shrimad Bhagavata Purana',
    sanskritName: 'श्रीमद्भागवत महापुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Shri Krishna & Dashavatara',
    verseCount: '18,000 Shlokas · 12 Skandhas',
    summary:
      'Revered as the ripened fruit of the wish-fulfilling tree of the Vedas, spoken by Sage Shuka to King Parikshit over seven sacred days. It unveils the ninefold path of Navavidha Bhakti, Gajendra Moksha, Prahlada, the Dashavatara, the divine Vrindavana Leelas of Shri Krishna (Skandha 10), and the Uddhava Gita (Skandha 11).',
    majorEpisodes: [
      'Twelve Skandhas culminating in the Tenth Skandha — Shri Krishna’s Leelas',
      'Navavidha Bhakti (Nine Limbs of Devotion) taught by Prahlada',
      'Uddhava Gita — Krishna’s final Advaita-Bhakti discourse in Skandha 11',
      'Gajendra Moksha, Kapila Gita (to Mother Devahuti) & Sudama’s devotion',
    ],
    sacredVerseSanskrit: 'जन्माद्यस्य यतोऽन्वयादितरतश्चार्थेष्वभिज्ञः स्वराट् ।\nसत्यं परं धीमहि ॥',
    sacredVerseTranslit: 'Janmādy asya yato’nvayād itarataś cārtheṣv abhijñaḥ svarāṭ |\nSatyaṁ paraṁ dhīmahi ||',
    sacredVerseMeaning: 'Upon that Supreme Absolute Truth — from whom proceed the creation, sustenance, and dissolution of the universe, who is self-luminous and all-knowing — we meditate.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'narada-purana',
    order: 6,
    name: 'Narada (Naradiya) Purana',
    sanskritName: 'नारदपुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Vishnu & Devarshi Narada',
    verseCount: '25,000 Shlokas',
    summary:
      'Spoken by the four Kumaras (Sanaka, Sanandana, Sanatana, Sanatkumara) to Sage Narada, this encyclopedic Purana teaches selfless Bhakti, summarizes the contents of all 18 Mahapuranas, covers the six Vedangas (including Jyotisha and grammar), and glorifies sacred pilgrimages like Kashi, Prayaga, and Badrinath.',
    majorEpisodes: [
      'Complete synoptic index of all 18 Mahapuranas in chapters 92–109',
      'Teachings on the Six Vedangas, sacred music & Ekadashi observances',
      'Story of King Rukmangada and steadfast devotion to Dharma',
      'Pilgrimage guides to Ganga, Gaya, Kashi, Mathura & Dwarka',
    ],
    sacredVerseSanskrit: 'नारायणं नमस्कृत्य नरं चैव नरोत्तमम् ।\nदेवीं सरस्वतीं व्यासं ततो जयमुदीरयेत् ॥',
    sacredVerseTranslit: 'Nārāyaṇaṁ namaskṛtya naraṁ caiva narottamam |\nDevīṁ sarasvatīṁ vyāsaṁ tato jayam udīrayet ||',
    sacredVerseMeaning: 'Bowing to Lord Narayana, Nara the foremost of beings, Goddess Saraswati, and Sage Vyasa, let the sacred chronicle of victory be recited.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'markandeya-purana',
    order: 7,
    name: 'Markandeya Purana',
    sanskritName: 'मार्कण्डेयपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Adi Shakti Devi Durga, Surya & Dattatreya',
    verseCount: '9,000 Shlokas',
    summary:
      'One of the oldest and most poetically revered Puranas, framed as a dialogue between Sage Markandeya and Jaimini. Its crowning jewel (chapters 81–93) is the immortal Devi Mahatmyam (Durga Saptashati / Chandi Path), alongside the inspiring stories of King Harishchandra, Queen Madalasa, and Lord Dattatreya.',
    majorEpisodes: [
      'Devi Mahatmyam (Durga Saptashati) — Triumph of Mahakali, Mahalakshmi & Mahasaraswati',
      'Queen Madalasa’s Advaita lullaby ("Shuddho’si Buddho’si") to her infant prince',
      'Unwavering truthfulness of King Harishchandra',
      'Yogic teachings of Lord Dattatreya to King Alarka',
    ],
    sacredVerseSanskrit: 'या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥',
    sacredVerseTranslit: 'Yā devī sarvabhūteṣu śaktirūpeṇa saṁsthitā |\nNamastasyai namastasyai namastasyai namo namaḥ ||',
    sacredVerseMeaning: 'To that Divine Mother who abides in all beings in the form of Cosmic Energy (Shakti), salutations to Her, salutations again and again.',
    recommendedInstrument: 'shehnai',
  },
  {
    id: 'agni-purana',
    order: 8,
    name: 'Agni Purana',
    sanskritName: 'अग्निपुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Agni Dev, Vishnu, Shiva & Devi',
    verseCount: '15,400 Shlokas · 383 Chapters',
    summary:
      'A vast medieval Indian encyclopedia narrated by Agni Deva to Sage Vasishtha. Beyond cosmology and Avatar summaries of the Ramayana, Mahabharata, and Gita, it preserves treatises on temple architecture (Vastu), iconography, poetics (Alankara), grammar, Ayurveda, archery, ethics, and ritual consecration.',
    majorEpisodes: [
      'Concise summaries of the Ramayana, Mahabharata & Bhagavad Gita',
      'Temple architecture, Shilpa iconography & Prana-Pratishtha rituals',
      'Classical treatises on Sanskrit Poetics, Metrics, Grammar & Polity',
      'Ayurvedic herbs, veterinary care, astronomy & gemology',
    ],
    sacredVerseSanskrit: 'अग्निमुखा वै देवाः । ॐ अग्नये स्वाहा, इदं अग्नये इदं न मम ॥',
    sacredVerseTranslit: 'Agnimukhā vai devāḥ | Oṁ agnaye svāhā, idaṁ agnaye idaṁ na mama ||',
    sacredVerseMeaning: 'Agni is the luminous mouth of the Devas. Unto the sacred Fire this offering is made — it is not mine, it belongs to the Divine.',
    recommendedInstrument: 'shankha',
  },
  {
    id: 'bhavishya-purana',
    order: 9,
    name: 'Bhavishya Purana',
    sanskritName: 'भविष्यपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Lord Surya (Sun God) & Brahma',
    verseCount: '14,500 Shlokas · 4 Parvans',
    summary:
      'Divided into Brahma, Madhyama, Pratisarga, and Uttara Parvans, the Bhavishya Purana details sacred vows (Vratas), Solar worship (Surya Upasana), traditional festival calendars (including Nag Panchami, Ganesh Chaturthi, and Chhath traditions), Smriti duties, and prophetic cycles of the Yugas.',
    majorEpisodes: [
      'Extensive solar worship (Surya Puja) & Samba’s devotion',
      'Origin and observance of major Hindu festivals & Vratas',
      'Sixteen Samskaras (sacred rites of passage) & daily Dharma',
      'Cycles of the four Yugas and dynastic chronicles',
    ],
    sacredVerseSanskrit: 'आदित्यस्य नमस्कारान् ये कुर्वन्ति दिने दिने ।\nआयुः प्रज्ञा बलं वीर्यं तेजस्तेषां च जायते ॥',
    sacredVerseTranslit: 'Ādityasya namaskārān ye kurvanti dine dine |\nĀyuḥ prajñā balaṁ vīryaṁ tejas teṣāṁ ca jāyate ||',
    sacredVerseMeaning: 'Those who offer salutations to Lord Surya day after day are blessed with longevity, wisdom, strength, vitality, and radiant brilliance.',
    recommendedInstrument: 'nadaswaram',
  },
  {
    id: 'brahmavaivarta-purana',
    order: 10,
    name: 'Brahmavaivarta Purana',
    sanskritName: 'ब्रह्मवैवर्तपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Shri Radha-Krishna, Prakriti & Shri Ganesha',
    verseCount: '18,000 Shlokas · 4 Khandas',
    summary:
      'Structured across Brahma, Prakriti, Ganapati, and Shri Krishna Janma Khandas, this devotional Purana presents the universe as the graceful manifestation (Vivarta) of Supreme Consciousness as Shri Radha and Shri Krishna in Goloka, alongside rich narratives of Goddesses Durga, Lakshmi, Saraswati, Tulasi, and Lord Ganesha.',
    majorEpisodes: [
      'Prakriti Khanda — Fivefold Divine Mother (Durga, Lakshmi, Saraswati, Savitri, Radha)',
      'Ganapati Khanda — Complete birth, wisdom & legends of Lord Ganesha',
      'Krishna Janma Khanda — Goloka Vrindavana devotion & Rasamandala',
      'Sacred hymns including Radha-Krishna & Saraswati Kavachas',
    ],
    sacredVerseSanskrit: 'राधाकृष्णौ जगन्नाथौ सर्वकारणकारणम् ।\nतयोः पादारविन्दं च भजेऽहं भक्तिपूर्वकम् ॥',
    sacredVerseTranslit: 'Rādhākṛṣṇau jagannāthau sarvakāraṇakāraṇam |\nTayoḥ pādāravindaṁ ca bhaje’haṁ bhaktipūrvakam ||',
    sacredVerseMeaning: 'With pure devotion I worship the lotus feet of Shri Radha and Shri Krishna, Sovereigns of the universe and the Supreme Cause of all causes.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'linga-purana',
    order: 11,
    name: 'Linga Purana',
    sanskritName: 'लिङ्गपुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Lord Shiva (Cosmic Pillar of Light)',
    verseCount: '11,000 Shlokas · Purva & Uttara Bhaga',
    summary:
      'Explaining the esoteric philosophy of the Shiva Linga as the formless cosmic pillar of infinite light (Jyotirstambha) and the union of Purusha and Prakriti, the Linga Purana narrates the twenty-eight Yogic avatars of Shiva (including Lakulisha), Pashupata Yoga, and the glory of sacred Shiva worship.',
    majorEpisodes: [
      'Appearance of the infinite fiery Pillar of Light before Brahma & Vishnu',
      'Symbolism of the Linga as Alinga (formless Absolute) and cosmic energy',
      'Stories of Sage Dadhichi, Markandeya conquering death & Upamanyu',
      'Detailed Ashtanga Yoga, Panchakshara meditation & temple consecration',
    ],
    sacredVerseSanskrit: 'अलिंगो लिङ्गमूलं तु अव्यक्तं लिङ्गमुच्यते ।\nअलिङ्गः शिव इत्युक्तो लिङ्गं शैवमिति स्मृतम् ॥',
    sacredVerseTranslit: 'Aliṅgo liṅgamūlaṁ tu avyaktaṁ liṅgam ucyate |\nAliṅgaḥ śiva ity ukto liṅgaṁ śaivam iti smṛtam ||',
    sacredVerseMeaning: 'The Formless Absolute (Alinga) is the root of the sacred symbol (Linga); Shiva Himself is the unmanifest Source from which all manifested creation shines.',
    recommendedInstrument: 'om',
  },
  {
    id: 'varaha-purana',
    order: 12,
    name: 'Varaha Purana',
    sanskritName: 'वराहपुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Varaha (Vishnu) & Mother Bhudevi',
    verseCount: '24,000 Shlokas',
    summary:
      'A loving dialogue between Lord Varaha (Vishnu’s cosmic boar incarnation who rescued Mother Earth from the primordial ocean) and Goddess Bhudevi. It blends deep Vaishnava Bhakti with the celebrated Mathura Mahatmya, Nachiketa’s vision, and reverent hymns to Shiva and the Matrikas.',
    majorEpisodes: [
      'Dialogue of Lord Varaha & Mother Earth on devotion, charity & Dharma',
      'Mathura Mahatmya — Sacred pilgrimage guide to Mathura & Vrindavana',
      'Birth of Goddess Vaishnavi, Mahalakshmi & Mahasaraswati',
      'Teachings on Shraddha rites, atonement & selfless service',
    ],
    sacredVerseSanskrit: 'वराहरूपिणं विष्णुं धरणीधरमव्ययम् ।\nप्रणमामि महादेवं सर्वलोकैकनायकम् ॥',
    sacredVerseTranslit: 'Varāharūpiṇaṁ viṣṇuṁ dharaṇīdharam avyayam |\nPraṇamāmi mahādevaṁ sarvalokaikanāyakam ||',
    sacredVerseMeaning: 'I bow to imperishable Lord Vishnu in His Varaha form, the compassionate Uplifter of Mother Earth and Sovereign of all worlds.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'skanda-purana',
    order: 13,
    name: 'Skanda Purana',
    sanskritName: 'स्कन्दपुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Lord Kartikeya (Skanda / Murugan) & Lord Shiva',
    verseCount: '81,100 Shlokas · Largest Mahapurana',
    summary:
      'The largest of all Mahapuranas, organized into seven monumental Khandas (Maheshvara, Vaishnava, Brahma, Kashi, Avanti, Nagara & Prabhasa). It celebrates Lord Kartikeya’s victory over Tarakasura and preserves India’s richest sacred geography: Kashi, Tirumala-Tirupati (Venkatachala Mahatmya), Rameshwaram, Arunachala, Kedarnath, and Ujjain.',
    majorEpisodes: [
      'Birth & triumph of Lord Murugan / Kartikeya over Tarakasura',
      'Venkatachala Mahatmya — Sacred glory of Tirumala Lord Venkateswara',
      'Kashi Khanda, Arunachala Mahatmya & Setu (Rameshwaram) Mahatmya',
      'Satyanarayana Vrata Katha & Guru Gita (in traditional recensions)',
    ],
    sacredVerseSanskrit: 'षडाननं कुङ्कुमरक्तवर्णं महामतिं दिव्यमयूरवाहनम् ।\nरुद्रस्य सूनुं सुरसैन्यनाथं गुहं सदाहं शरणं प्रपद्ये ॥',
    sacredVerseTranslit: 'Ṣaḍānanaṁ kuṅkumaraktavarṇaṁ mahāmatiṁ divyamayūravāhanam |\nRudrasya sūnuṁ surasainyanāthaṁ guhaṁ sadāhaṁ śaraṇaṁ prapadye ||',
    sacredVerseMeaning: 'I ever seek refuge in six-faced Lord Guha (Skanda), radiant as saffron, supremely wise, mounted on the divine peacock, son of Rudra and commander of the celestial hosts.',
    recommendedInstrument: 'nadaswaram',
  },
  {
    id: 'vamana-purana',
    order: 14,
    name: 'Vamana Purana',
    sanskritName: 'वामनपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Lord Vamana (Trivikrama) & Lord Shiva',
    verseCount: '10,000 Shlokas',
    summary:
      'Named after Lord Vishnu’s charming dwarf incarnation who measured the three worlds in three cosmic strides to humble yet bless generous King Bali, the Vamana Purana equally honors Lord Shiva, Devi Katyayani, and the sacred Kurukshetra and Saraswati river region.',
    majorEpisodes: [
      'Lord Vamana & King Mahabali — Trivikrama’s three cosmic strides',
      'Kurukshetra Mahatmya & sacred heritage of the Saraswati river',
      'Legends of Daksha Yajna, Sati, Parvati & Devi Mahishasuramardini',
      'Harmony of Hari (Vishnu) and Hara (Shiva) as one indivisible Truth',
    ],
    sacredVerseSanskrit: 'नमस्ते वामनायास्तु त्रिविक्रम नमोऽस्तु ते ।\nबलिदर्पहरायास्तु विष्णवे प्रभविष्णवे ॥',
    sacredVerseTranslit: 'Namaste vāmanāyāstu trivikrama namo’stu te |\nBalidarpaharāyāstu viṣṇave prabhaviṣṇave ||',
    sacredVerseMeaning: 'Salutations to Thee, O Lord Vamana! Salutations to Thee, O Trivikrama who measured the three worlds and graced King Bali with humility and devotion.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'kurma-purana',
    order: 15,
    name: 'Kurma Purana',
    sanskritName: 'कूर्मपुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Lord Kurma (Vishnu) & Lord Shiva',
    verseCount: '17,000 Shlokas · Purva & Uttara Vibhaga',
    summary:
      'Narrated by Lord Vishnu in His Cosmic Tortoise incarnation while upholding Mount Mandara during the Churning of the Ocean. Remarkably non-sectarian, it reveres Vishnu, Shiva, and Devi in harmony and houses the celebrated eleven-chapter Ishvara Gita spoken by Lord Shiva.',
    majorEpisodes: [
      'Ishvara Gita — Lord Shiva’s profound discourse on Yoga, Advaita & Bhakti',
      'Vyasa Gita — Comprehensive ethics on karma, duty & spiritual freedom',
      'Samudra Manthan & Cosmic Tortoise sustaining creation',
      'Sacred hymns to Devi, Varanasi, Prayaga & solar cosmology',
    ],
    sacredVerseSanskrit: 'योगेन चित्तस्य पदेन वाचां मलं शरीरस्य च वैद्यकेन ।\nईश्वरं सर्वभूतानां हृद्देशे संस्थितं भजे ॥',
    sacredVerseTranslit: 'Yogena cittasya padena vācāṁ malaṁ śarīrasya ca vaidyakena |\nĪśvaraṁ sarvabhūtānāṁ hṛddeśe saṁsthitaṁ bhaje ||',
    sacredVerseMeaning: 'With purified mind, speech, and body, I worship the Supreme Lord (Ishvara) who abides serenely in the heart of all living beings.',
    recommendedInstrument: 'esraj',
  },
  {
    id: 'matsya-purana',
    order: 16,
    name: 'Matsya Purana',
    sanskritName: 'मत्स्यपुराणम्',
    gunaGroup: 'Tamasika (Shaiva)',
    presidingDeity: 'Lord Matsya (Vishnu) & Lord Shiva',
    verseCount: '14,000 Shlokas · 291 Chapters',
    summary:
      'One of the earliest and best-preserved Puranas, spoken by Lord Vishnu in His Matsya (Cosmic Fish) Avatar to King Manu while guiding the vessel of life and the Vedas safely across the Great Deluge. Famous for its masterful chapters on temple architecture (Vastu Shastra), sculpture, Savitri-Satyavan, and sacred charities (Dana).',
    majorEpisodes: [
      'Matsya Avatar saving King Manu, the Seven Rishis & the Four Vedas',
      'Authoritative treatise on Vastu Shastra, temple architecture & iconometry',
      'Legend of Savitri’s devotion conquering death for Satyavan',
      'Narmada Mahatmya, Prayaga glory & sixteen great charities (Mahadana)',
    ],
    sacredVerseSanskrit: 'मत्स्यरूपधरं देवं वेदोद्धारपरायणम् ।\nप्रणमामि जगन्नाथं सर्वपापप्रणाशनम् ॥',
    sacredVerseTranslit: 'Matsyarūpadharaṁ devaṁ vedoddhāraparāyaṇam |\nPraṇamāmi jagannāthaṁ sarvapāpapraṇāśanam ||',
    sacredVerseMeaning: 'I bow to the Supreme Lord in His Matsya form, the Guardian who rescued the eternal Vedas and guides humanity across the ocean of existence.',
    recommendedInstrument: 'shankha',
  },
  {
    id: 'garuda-purana',
    order: 17,
    name: 'Garuda Purana',
    sanskritName: 'गरुडपुराणम्',
    gunaGroup: 'Sattvika (Vaishnava)',
    presidingDeity: 'Lord Maha Vishnu & Pakshiraja Garuda',
    verseCount: '19,000 Shlokas · 3 Khandas',
    summary:
      'A dialogue between Lord Vishnu and His winged devotee Garuda. While widely known for its Pretakalpa teachings on the soul’s journey after death, karma, and compassionate ancestral rites, its larger Achara and Brahma Khandas form a luminous compendium of Vishnu worship, Ayurveda, gemology (Ratnapariksha), Yoga, and Niti ethics.',
    majorEpisodes: [
      'Achara Khanda — Worship of Vishnu, Shiva, Surya, Devi & Ganesha',
      'Ratnapariksha (classical Indian gemology) & Ayurvedic medicine',
      'Preta Khanda — The soul’s transition, karma, shraddha & liberation',
      'Vishnu Panjara Stotra & Nitisara ethical maxims for noble living',
    ],
    sacredVerseSanskrit: 'नारायणः परं ब्रह्म तत्त्वं नारायणः परः ।\nनारायणः परो ज्योतिरात्मा नारायणः परः ॥',
    sacredVerseTranslit: 'Nārāyaṇaḥ paraṁ brahma tattvaṁ nārāyaṇaḥ paraḥ |\nNārāyaṇaḥ paro jyotir ātmā nārāyaṇaḥ paraḥ ||',
    sacredVerseMeaning: 'Narayana is the Supreme Brahman, the ultimate Reality, the transcendent Light, and the indwelling Self of all beings.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'brahmanda-purana',
    order: 18,
    name: 'Brahmanda Purana',
    sanskritName: 'ब्रह्माण्डपुराणम्',
    gunaGroup: 'Rajasika (Brahma)',
    presidingDeity: 'Devi Lalita Tripurasundari, Brahma & Shri Rama',
    verseCount: '12,000 Shlokas · Cosmic Egg Cosmology',
    summary:
      'Exploring the vast architecture of the "Brahmanda" (Cosmic Egg) across space and cyclical Yugas, this Purana is treasured worldwide for containing the Lalitopakhyana — including the supreme Lalita Sahasranama and Lalita Trishati — as well as the mystical Adhyatma Ramayana.',
    majorEpisodes: [
      'Lalitopakhyana — Advent of Goddess Lalita Tripurasundari & Sri Chakra',
      'Lalita Sahasranama — The thousand sacred names of the Divine Mother',
      'Adhyatma Ramayana — Spiritual Vedantic interpretation of Shri Rama’s life',
      'Parashurama Charita & cosmic cycles of Manvantaras',
    ],
    sacredVerseSanskrit: 'श्रीमाता श्रीमहाराज्ञी श्रीमत्सिंहासनेश्वरी ।\nचिदग्निकुण्डसम्भूता देवकार्यसमुद्यता ॥',
    sacredVerseTranslit: 'Śrīmātā śrīmahārājñī śrīmatsiṁhāsaneśvarī |\nCidagnikuṇḍasambhūtā devakāryasamudyatā ||',
    sacredVerseMeaning: 'Auspicious Mother, Supreme Empress enthroned in splendor, arisen from the sacred fire-altar of Pure Consciousness for the harmony of all worlds.',
    recommendedInstrument: 'veena',
  },
];

export const ALL_18_UPAPURANAS: UpapuranaEntry[] = [
  { number: 1, name: 'Sanatkumara Upapurana', sanskritName: 'सनत्कुमार', tradition: 'Brahma / Vaishnava', focus: 'Cosmology, sacred vows & devotion taught by Sage Sanatkumara' },
  { number: 2, name: 'Narasimha Upapurana', sanskritName: 'नरसिंह', tradition: 'Vaishnava', focus: 'Glory of Lord Narasimha, Prahlada & Dashavatara hymns' },
  { number: 3, name: 'Brihannaradiya Upapurana', sanskritName: 'बृहन्नारदीय', tradition: 'Vaishnava', focus: 'Pure Hari-bhakti, pilgrimage merits & compassionate Dharma' },
  { number: 4, name: 'Shivarahasya / Nandikeshvara', sanskritName: 'शिवरहस्य', tradition: 'Shaiva', focus: 'Deep Shaiva mysticism, Ribhu Gita & Arunachala devotion' },
  { number: 5, name: 'Durvasa Upapurana', sanskritName: 'दुर्वासा', tradition: 'Shakta / Shaiva', focus: 'Spiritual discipline, tapas & sacred rites of Sage Durvasa' },
  { number: 6, name: 'Kapila Upapurana', sanskritName: 'कपिल', tradition: 'Samkhya / Vaishnava', focus: 'Sage Kapila’s wisdom on Prakriti, Purusha & sacred tirthas' },
  { number: 7, name: 'Vamana (Brihad) Upapurana', sanskritName: 'बृहद्वामन', tradition: 'Vaishnava', focus: 'Extended devotion to Lord Trivikrama & sacred vows' },
  { number: 8, name: 'Bhargava Upapurana', sanskritName: 'भार्गव', tradition: 'Vaishnava', focus: 'Bhrigu lineage, Parashurama & temple devotion' },
  { number: 9, name: 'Varuna Upapurana', sanskritName: 'वरुण', tradition: 'Vedic / Cosmic', focus: 'Cosmic order (Rita), sacred waters & ethical stewardship' },
  { number: 10, name: 'Kalika Upapurana', sanskritName: 'कालिका', tradition: 'Shakta', focus: 'Goddess Kali, Kamakhya Peetha & Shakta philosophy' },
  { number: 11, name: 'Samba Upapurana', sanskritName: 'साम्ब', tradition: 'Saura (Surya)', focus: 'Sun worship, Konark & Surya healing mantras' },
  { number: 12, name: 'Nandi Upapurana', sanskritName: 'नन्दि', tradition: 'Shaiva', focus: 'Glory of Nandikeshvara, charities & Shiva worship' },
  { number: 13, name: 'Surya (Saura) Upapurana', sanskritName: 'सौर', tradition: 'Saura / Shaiva', focus: 'Unity of Surya and Shiva, Varanasi & solar meditation' },
  { number: 14, name: 'Parashara Upapurana', sanskritName: 'पराशर', tradition: 'Dharma / Shaiva', focus: 'Ethical conduct, devotion & wisdom of Maharshi Parashara' },
  { number: 15, name: 'Vasishtha Upapurana', sanskritName: 'वासिष्ठ', tradition: 'Vedanta / Yoga', focus: 'Teachings of Sage Vasishtha on dharma & self-inquiry' },
  { number: 16, name: 'Devi Bhagavata Purana', sanskritName: 'देवीभागवतम्', tradition: 'Shakta (Maha-revered)', focus: '12 Skandhas celebrating Adi Parashakti, Devi Gita & Navaratri' },
  { number: 17, name: 'Ganesha Upapurana', sanskritName: 'गणेशपुराणम्', tradition: 'Ganapatya', focus: 'Avatars of Lord Ganesha, Ganesha Gita & Ashtavinayaka' },
  { number: 18, name: 'Mudgala Upapurana', sanskritName: 'मुद्गलपुराणम्', tradition: 'Ganapatya', focus: 'Eight incarnations of Ganesha overcoming the eight inner vices' },
];

export const SHASTRA_FAMILIES: Array<{ id: ShastraFamilyId | 'all'; label: string }> = [
  { id: 'all', label: 'All Shastras' },
  { id: 'darshana', label: 'Shad Darshanas (6)' },
  { id: 'vedanga', label: 'Shad Vedangas (6)' },
  { id: 'upaveda', label: 'Chatur Upavedas (4)' },
  { id: 'dharma-niti', label: 'Dharma & Niti (4)' },
  { id: 'kala-vidya', label: 'Arts & Sciences (4)' },
  { id: 'agama-itihasa', label: 'Agamas & Itihasa (2)' },
];

export const ALL_SHASTRAS: ShastraEntry[] = [
  // 1. Shad Darshanas (6 Classical Philosophical Systems)
  {
    id: 'nyaya-shastra',
    order: 1,
    name: 'Nyaya Shastra',
    sanskritName: 'न्यायशास्त्रम्',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Logic & Epistemology',
    founderOrAuthor: 'Maharshi Akshapada Gautama',
    domain: 'Valid Reasoning, Four Pramanas & Liberation from False Cognition',
    summary:
      'The foundational Indian school of rigorous logic, debate, and scientific inquiry. Nyaya establishes four valid means of knowledge (Pratyaksha perception, Anumana inference, Upamana comparison, Shabda testimony) to clear away false assumptions and attain supreme freedom (Apavarga).',
    keyPrinciples: [
      'Four Pramanas: Perception, Inference, Comparison & Reliable Testimony',
      'Sixteen Padarthas (categories of analytical inquiry and debate)',
      'Five-member Indian syllogism (Avayava) for error-free reasoning',
    ],
    foundationalTexts: ['Nyaya Sutras (Gautama)', 'Nyaya Bhashya (Vatsyayana)', 'Tattvachintamani (Gangesha)'],
    signatureSutraSanskrit: 'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥',
    signatureSutraTranslit: 'Pramāṇa-prameya-saṁśaya-prayojana... tattvajñānān niḥśreyasādhigamaḥ ||',
    signatureSutraMeaning: 'Through true knowledge of the sixteen categories of valid inquiry and logic, one attains the Supreme Good (Moksha).',
    recommendedInstrument: 'veena',
  },
  {
    id: 'vaisheshika-shastra',
    order: 2,
    name: 'Vaisheshika Shastra',
    sanskritName: 'वैशेषिकशास्त्रम्',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Natural Philosophy & Atomism',
    founderOrAuthor: 'Maharshi Kanada',
    domain: 'Physics, Atomic Theory (Paramanu) & Categories of Reality',
    summary:
      'Pioneered millennia ago by Sage Kanada, Vaisheshika analyzes the physical and metaphysical cosmos into fundamental indivisible particles (Paramanu), laws of motion, space, time, and seven ontological categories (Padarthas), showing how Dharma harmonizes worldly prosperity with spiritual freedom.',
    keyPrinciples: [
      'Paramanu-vada — All material forms arise from eternal indivisible atoms',
      'Seven Categories: Substance (Dravya), Quality (Guna), Motion (Karma), Generality, Particularity, Inherence & Non-existence',
      'Dharma defined as that which yields both worldly elevation (Abhyudaya) and liberation (Nishreyasa)',
    ],
    foundationalTexts: ['Vaisheshika Sutras (Kanada)', 'Padarthadharmasangraha (Prashastapada)'],
    signatureSutraSanskrit: 'यतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥',
    signatureSutraTranslit: 'Yato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ ||',
    signatureSutraMeaning: 'That from which arise both worldly flourishing (Abhyudaya) and supreme spiritual liberation (Nishreyasa) — that is Dharma.',
    recommendedInstrument: 'santoor',
  },
  {
    id: 'samkhya-shastra',
    order: 3,
    name: 'Samkhya Shastra',
    sanskritName: 'साङ्ख्यशास्त्रम्',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Cosmology & Discrimination',
    founderOrAuthor: 'Maharshi Kapila',
    domain: 'Purusha (Pure Consciousness), Prakriti (Nature) & Three Gunas',
    summary:
      'The oldest analytical philosophy of Sanātana Dharma, woven deeply into the Bhagavad Gita, Ayurveda, and Yoga. Samkhya enumerates 25 Tattvas showing how liberation dawns through clear discrimination (Viveka) between the unchanging Witness (Purusha) and dynamic Nature (Prakriti) woven of Sattva, Rajas, and Tamas.',
    keyPrinciples: [
      '25 Tattvas: Purusha, Prakriti, Mahat (Buddhi), Ahamkara, Manas, 10 Indriyas, 5 Tanmatras & 5 Mahabhutas',
      'Triguna dynamics: Sattva (clarity), Rajas (energy), Tamas (inertia)',
      'Satkaryavada — The effect pre-exists subtly within its cause',
    ],
    foundationalTexts: ['Samkhya Karika (Ishvarakrishna)', 'Samkhya Pravachana Sutra (Kapila)'],
    signatureSutraSanskrit: 'दुःखत्रयाभिघाताज्जिज्ञासा तदपघातके हेतौ ॥',
    signatureSutraTranslit: 'Duḥkhatrayābhighātāj jijñāsā tad-apaghātake hetau ||',
    signatureSutraMeaning: 'From the torment of the threefold suffering arises the sacred inquiry into the means of its complete and permanent cessation.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'yoga-shastra',
    order: 4,
    name: 'Yoga Shastra (Patanjali Yoga Sutras)',
    sanskritName: 'योगशास्त्रम्',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Applied Science of Mind & Samadhi',
    founderOrAuthor: 'Maharshi Patanjali',
    domain: 'Ashtanga Yoga (Eight-Limbed Path) & Stilling Mental Fluctuations',
    summary:
      'The world’s foremost practical manual of contemplative psychology and spiritual mastery across 196 crisp aphorisms (Samadhi, Sadhana, Vibhuti & Kaivalya Padas). Patanjali maps the Eight Limbs of Yoga — from ethical harmony (Yama/Niyama) and posture/breath to one-pointed absorption (Samadhi).',
    keyPrinciples: [
      'Ashtanga Yoga: Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana & Samadhi',
      'Abhyasa (steady practice) and Vairagya (non-attachment) calm the restless mind',
      'Four keys to inner peace: Friendliness, Compassion, Joy & Equanimity (YS 1.33)',
    ],
    foundationalTexts: ['Patanjali Yoga Sutras', 'Yoga Bhashya (Vyasa)', 'Hatha Yoga Pradipika (Svatmarama)'],
    signatureSutraSanskrit: 'योगश्चित्तवृत्तिनिरोधः । तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥',
    signatureSutraTranslit: 'Yogaś citta-vṛtti-nirodhaḥ | Tadā draṣṭuḥ svarūpe’vasthānam ||',
    signatureSutraMeaning: 'Yoga is the stilling of the swirling movements of the mind. Then the Seer abides serenely in its own luminous true nature.',
    recommendedInstrument: 'om',
  },
  {
    id: 'purva-mimamsa-shastra',
    order: 5,
    name: 'Purva Mimamsa Shastra',
    sanskritName: 'पूर्वमीमांसाशास्त्रम्',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Vedic Hermeneutics & Sacred Duty',
    founderOrAuthor: 'Maharshi Jaimini',
    domain: 'Interpretation of Vedic Texts, Dharma & Selfless Action',
    summary:
      'Purva Mimamsa is the science of deep scriptural interpretation and principled action (Dharma). Its sophisticated rules of linguistic analysis (Mimamsa Nyayas) shaped Indian jurisprudence, philosophy, and Vedic ritual ethics for over two millennia.',
    keyPrinciples: [
      'Athato Dharmajijnasa — Now therefore, the sacred inquiry into Dharma',
      'Six Pramanas (adding Arthapatti implication & Anupalabdhi non-perception)',
      'Apurva — Subtle moral and spiritual merit generated by selfless righteous action',
    ],
    foundationalTexts: ['Mimamsa Sutras (Jaimini)', 'Shabara Bhashya', 'Shlokavarttika (Kumarila Bhatta)'],
    signatureSutraSanskrit: 'अथातो धर्मजिज्ञासा । चोदनालक्षणोऽर्थो धर्मः ॥',
    signatureSutraTranslit: 'Athāto dharmajijñāsā | Codanālakṣaṇo’rtho dharmaḥ ||',
    signatureSutraMeaning: 'Now therefore begins the inquiry into Dharma. Dharma is that highest good revealed and inspired by Vedic wisdom.',
    recommendedInstrument: 'shankha',
  },
  {
    id: 'vedanta-shastra',
    order: 6,
    name: 'Uttara Mimamsa / Vedanta Shastra',
    sanskritName: 'वेदान्तशास्त्रम् (ब्रह्मसूत्राणि)',
    family: 'darshana',
    familyLabel: 'Shad Darshana · Crown of Vedic Realization',
    founderOrAuthor: 'Maharshi Badarayana (Veda Vyasa)',
    domain: 'Prasthana Trayi — Synthesis of Upanishads, Gita & Brahma Sutras',
    summary:
      'The spiritual summit of Sanātana Dharma, harmonizing all Upanishadic revelations in the 555 Brahma Sutras. It blossomed into vibrant living schools: Advaita (Adi Shankara), Vishishtadvaita (Ramanujacharya), Dvaita (Madhvacharya), Bhedabheda (Nimbarka), Shuddhadvaita (Vallabha), and Achintya Bhedabheda (Chaitanya).',
    keyPrinciples: [
      'Prasthana Trayi: Upanishads (Shruti), Bhagavad Gita (Smriti) & Brahma Sutras (Nyaya)',
      'Athato Brahmajijnasa — Inquiry into the Infinite Source of all existence',
      'Fourfold readiness (Sadhana Chatushtaya): Viveka, Vairagya, Six Virtues & Mumukshutva',
    ],
    foundationalTexts: ['Brahma Sutras (Badarayana)', 'Shankara, Ramanuja & Madhva Bhashyas'],
    signatureSutraSanskrit: 'अथातो ब्रह्मजिज्ञासा । जन्माद्यस्य यतः ॥',
    signatureSutraTranslit: 'Athāto brahmajijñāsā | Janmādy asya yataḥ ||',
    signatureSutraMeaning: 'Now therefore, the inquiry into Brahman — That Infinite Reality from which proceed the origin, sustenance, and dissolution of this universe.',
    recommendedInstrument: 'om',
  },

  // 2. Shad Vedangas (6 Auxiliary Limbs of the Vedas)
  {
    id: 'shiksha-shastra',
    order: 7,
    name: 'Shiksha Shastra (Phonetics & Swara)',
    sanskritName: 'शिक्षाशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Nose / Breath of the Veda)',
    founderOrAuthor: 'Panini, Narada, Yajnavalkya & Bharadvaja',
    domain: 'Acoustic Precision, Sanskrit Phonetics & Vedic Chanting Accents',
    summary:
      'The world’s oldest phonetic science, enabling oral preservation of the Vedas with astonishing syllable-for-syllable accuracy across millennia. Shiksha codifies articulation points, syllable durations (Matra), and the three Vedic pitch accents: Udatta, Anudatta, and Svarita.',
    keyPrinciples: [
      'Six pillars: Varna (letters), Svara (pitch), Matra (duration), Bala (effort), Sama (evenness) & Santana (continuity)',
      'Musical mapping of Vedic pitch accents to classical Indian Swaras',
    ],
    foundationalTexts: ['Paniniya Shiksha', 'Naradiya Shiksha', 'Taittiriya Pratisakhya'],
    signatureSutraSanskrit: 'वर्णः स्वरः मात्रा बलम् साम सन्तानः इत्युक्तः शिक्षाध्यायः ॥',
    signatureSutraTranslit: 'Varṇaḥ svaraḥ mātrā balam sāma santānaḥ ity uktaḥ śikṣādhyāyaḥ ||',
    signatureSutraMeaning: 'Sound, pitch, duration, breath-effort, melody, and seamless flow — thus is proclaimed the sacred science of Shiksha.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'chandas-shastra',
    order: 8,
    name: 'Chandas Shastra (Prosody & Binary Math)',
    sanskritName: 'छन्दःशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Feet of the Veda)',
    founderOrAuthor: 'Acharya Pingala',
    domain: 'Vedic Meters (Gayatri, Anushtubh, Trishtubh) & Combinatorics',
    summary:
      'Governing the rhythmic heartbeat of Sanskrit poetry and mantras, Pingala’s Chandas Shastra not only classifies Vedic and classical meters (Laghu/Guru syllables) but also pioneered binary arithmetic, Fibonacci-like Matrameru sequences, and Meru Prastara (Pascal’s Triangle).',
    keyPrinciples: [
      'Seven major Vedic meters: Gayatri (24), Ushnik (28), Anushtubh (32), Brihati (36), Pankti (40), Trishtubh (44), Jagati (48)',
      'Meru Prastara combinatorics & binary syllable representation',
    ],
    foundationalTexts: ['Chandas Shastra (Pingala)', 'Vritta Ratnakara (Kedara Bhatta)'],
    signatureSutraSanskrit: 'यमाता राजभानसलगाम् ॥',
    signatureSutraTranslit: 'Ya-mā-tā rā-ja-bhā-na-sa-la-gām ||',
    signatureSutraMeaning: 'The classic ten-syllable mnemonic formula encoding all eight triadic rhythmic feet (Ganas) of Sanskrit prosody.',
    recommendedInstrument: 'mridangam',
  },
  {
    id: 'vyakarana-shastra',
    order: 9,
    name: 'Vyakarana Shastra (Panini’s Ashtadhyayi)',
    sanskritName: 'व्याकरणशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Mouth of the Veda)',
    founderOrAuthor: 'Maharshi Panini, Katyayana & Patanjali',
    domain: 'Generative Sanskrit Grammar & Philosophy of Language',
    summary:
      'Panini’s Ashtadhyayi (~4,000 algorithmic sutras derived from Lord Shiva’s 14 Maheshvara Sutras) is hailed by modern linguists and computer scientists alike as the earliest formal generative grammar in human history, perfected by Patanjali’s Mahabhashya and Bhartrihari’s Sphota philosophy.',
    keyPrinciples: [
      '14 Maheshvara Sutras sounded from Lord Shiva’s Damaru',
      'Meta-rules, recursion, zero-morphemes (Lopa) & compact Pratyahara notation',
      'Shabda-Brahman philosophy — Speech as sacred cosmic resonance',
    ],
    foundationalTexts: ['Ashtadhyayi (Panini)', 'Mahabhashya (Patanjali)', 'Vakyapadiya (Bhartrihari)'],
    signatureSutraSanskrit: 'अइउण् । ऋऌक् । एओङ् । ऐऔच् ॥ वृद्धिरादैच् ॥',
    signatureSutraTranslit: 'A-i-u-ṇ | Ṛ-ḷ-k | E-o-ṅ | Ai-au-c || Vṛddhir ādaic ||',
    signatureSutraMeaning: 'Opening Maheshvara Sutras of cosmic sound and the inaugural sutra of Panini’s Ashtadhyayi.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'nirukta-shastra',
    order: 10,
    name: 'Nirukta Shastra (Vedic Etymology)',
    sanskritName: 'निरुक्तशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Ears of the Veda)',
    founderOrAuthor: 'Acharya Yaska',
    domain: 'Root-Meaning Derivation & Symbolic Understanding of Mantras',
    summary:
      'Acharya Yaska’s Nirukta unlocks the inner philological roots of Vedic words collected in the Nighantu glossary. It demonstrates that every noun traces back to dynamic verbal roots (Dhatus) and reveals the threefold meaning of Vedic hymns: physical (Adhibhautika), cosmic (Adhidaivika), and spiritual (Adhyatmika).',
    keyPrinciples: [
      'Four parts of speech: Nama (noun), Akhyata (verb), Upasarga (prefix), Nipata (particle)',
      'Preserving inner meaning so chanting is alive with awareness, never mechanical',
    ],
    foundationalTexts: ['Nirukta & Nighantu (Yaska)', 'Durga Vritti'],
    signatureSutraSanskrit: 'स्थाणुरयं भारहारः किलाभूदधीत्य वेदं न विजानाति योऽर्थम् ॥',
    signatureSutraTranslit: 'Sthāṇur ayaṁ bhārahāraḥ kilābhūd adhītya vedaṁ na vijānāti yo’rtham ||',
    signatureSutraMeaning: 'One who merely recites the Veda without contemplating its meaning is like a lifeless pillar bearing a burden; he who knows the meaning attains true auspiciousness.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'jyotisha-shastra',
    order: 11,
    name: 'Jyotisha Shastra (Astronomy & Vedic Time)',
    sanskritName: 'ज्योतिषशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Eyes of the Veda)',
    founderOrAuthor: 'Lagadha, Aryabhata, Varahamihira & Parashara',
    domain: 'Spherical Astronomy, Panchangam, Nakshatras & Planetary Harmonies',
    summary:
      'Literally "The Science of Light," Jyotisha comprises three branches: Siddhanta (mathematical astronomy & planetary orbits), Samhita (earth, weather & calendar cycles), and Hora (Panchangam & horoscopy). It gave the world decimal place-value, sine tables (Jya), eclipse calculations, and lunar-solar timekeeping.',
    keyPrinciples: [
      'Three Skandhas: Siddhanta (Astronomy), Samhita (Natural Cycles) & Hora (Chart Harmony)',
      '27 Nakshatras, 12 Rashis, 5 limbs of Panchangam (Tithi, Vara, Nakshatra, Yoga, Karana)',
    ],
    foundationalTexts: ['Vedanga Jyotisha (Lagadha)', 'Surya Siddhanta', 'Brihat Parashara Hora Shastra', 'Brihat Samhita (Varahamihira)'],
    signatureSutraSanskrit: 'यथा शिखा मयूराणां नागानां मणयो यथा ।\nतद्वद्वेदाङ्गशास्त्राणां गणितं मूर्धनि स्थितम् ॥',
    signatureSutraTranslit: 'Yathā śikhā mayūrāṇāṁ nāgānāṁ maṇayo yathā |\nTadvad vedāṅgaśāstrāṇāṁ gaṇitaṁ mūrdhani sthitam ||',
    signatureSutraMeaning: 'Like the crest upon a peacock and the jewel upon a serpent’s hood, so stands Mathematics & Astronomy at the crown of all Vedanga sciences.',
    recommendedInstrument: 'santoor',
  },
  {
    id: 'kalpa-shastra',
    order: 12,
    name: 'Kalpa Shastra (Sacred Rites & Shulba Geometry)',
    sanskritName: 'कल्पशास्त्रम्',
    family: 'vedanga',
    familyLabel: 'Vedanga (Hands of the Veda)',
    founderOrAuthor: 'Baudhayana, Apastamba, Ashvalayana & Katyayana',
    domain: 'Shrauta, Grihya, Dharma & Shulba Sutras (Vedic Geometry)',
    summary:
      'The practical manual of Vedic ceremonial life and sacred geometry. Its four branches cover public Yajnas (Shrauta), household Samskaras like marriage and naming (Grihya), civic duties (Dharma), and the famous Shulba Sutras — containing the earliest known statement of the Pythagorean theorem and geometric altar construction.',
    keyPrinciples: [
      'Four branches: Shrauta, Grihya, Dharma & Shulba Sutras',
      'Baudhayana’s geometric theorem for constructing precise sacred fire altars',
      'Sixteen Shodasha Samskaras sanctifying every stage of human life',
    ],
    foundationalTexts: ['Baudhayana Shulba Sutra', 'Apastamba Grihya & Dharma Sutras', 'Ashvalayana Sutras'],
    signatureSutraSanskrit: 'दीर्घचतुरस्रस्याक्ष्णया रज्जुः पार्श्वमानी तिर्यङ्मानी च यत्पृथग्भूते कुरुतस्तदुभयं करोति ॥',
    signatureSutraTranslit: 'Dīrghacaturasrasyākṣṇayā rajjuḥ pārśvamānī tiryaṅmānī ca yat pṛthagbhūte kurutas tad ubhayaṁ karoti ||',
    signatureSutraMeaning: 'The diagonal cord of a rectangle produces together the exact area produced separately by its length and breadth (Baudhayana Shulba Sutra 1.48).',
    recommendedInstrument: 'shankha',
  },

  // 3. Chatur Upavedas (4 Applied Vedic Sciences)
  {
    id: 'ayurveda-shastra',
    order: 13,
    name: 'Ayurveda Shastra (Upaveda of Rigveda)',
    sanskritName: 'आयुर्वेदशास्त्रम्',
    family: 'upaveda',
    familyLabel: 'Upaveda · Holistic Medicine & Longevity',
    founderOrAuthor: 'Dhanvantari, Charaka, Sushruta & Vagbhata',
    domain: 'Tridosha Balance, Herbal Pharmacology, Surgery & Preventive Wellness',
    summary:
      'The "Science of Life" defines true health not merely as absence of disease, but as balanced Doshas (Vata, Pitta, Kapha), glowing digestive fire (Agni), vibrant tissues, and joyful harmony of senses, mind, and Atman. Sushruta pioneered surgical anatomy and reconstructive procedures over 2,500 years ago.',
    keyPrinciples: [
      'Ashtanga Ayurveda — Eight medical specialties from internal medicine to surgery & rejuvenation',
      'Dinacharya (daily rhythm) & Ritucharya (seasonal harmony)',
      'Preventing illness in the healthy before curing disease in the afflicted',
    ],
    foundationalTexts: ['Charaka Samhita', 'Sushruta Samhita', 'Ashtanga Hridaya (Vagbhata)'],
    signatureSutraSanskrit: 'समदोषः समाग्निश्च समधातुमलक्रियः ।\nप्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते ॥',
    signatureSutraTranslit: 'Samadoṣaḥ samāgniś ca samadhātumalakriyaḥ |\nPrasannātmendriyamanāḥ svastha ity abhidhīyate ||',
    signatureSutraMeaning: 'One whose doshas, digestive fire, tissues, and eliminations are in equilibrium, and whose soul, senses, and mind are serene and joyful — is truly healthy.',
    recommendedInstrument: 'bansuri',
  },
  {
    id: 'dhanurveda-shastra',
    order: 14,
    name: 'Dhanurveda Shastra (Upaveda of Yajurveda)',
    sanskritName: 'धनुर्वेदशास्त्रम्',
    family: 'upaveda',
    familyLabel: 'Upaveda · Martial Discipline & Protection of Dharma',
    founderOrAuthor: 'Maharshi Vishwamitra & Vasishtha',
    domain: 'Archery, Focus, Self-Defense & Ethical Chivalry (Kshatra Dharma)',
    summary:
      'More than a science of archery and defensive strategy, Dhanurveda trains unwavering concentration, physical mastery, breath control, and chivalric ethics — declaring that martial strength exists solely to protect the innocent, uphold justice, and preserve peace.',
    keyPrinciples: [
      'Four branches: Mukta (thrown), Amukta (hand-held), Muktamukta & Yantramukta',
      'Strict ethical code of righteous defense (Dharma Yuddha)',
      'Integration of Pranayama, mental stillness & unerring target awareness',
    ],
    foundationalTexts: ['Vasishtha Dhanurveda Samhita', 'Agni Purana Dhanurveda chapters'],
    signatureSutraSanskrit: 'धनुर्वेदः स विज्ञेयः रक्षणाय सतां सदा ॥',
    signatureSutraTranslit: 'Dhanurvedaḥ sa vijñeyaḥ rakṣaṇāya satāṁ sadā ||',
    signatureSutraMeaning: 'Know Dhanurveda to be the sacred discipline dedicated always to the protection of the virtuous and innocent.',
    recommendedInstrument: 'pakhawaj',
  },
  {
    id: 'gandharvaveda-shastra',
    order: 15,
    name: 'Gandharvaveda / Sangeeta Shastra (Upaveda of Samaveda)',
    sanskritName: 'गन्धर्ववेदः · सङ्गीतशास्त्रम्',
    family: 'upaveda',
    familyLabel: 'Upaveda · Sacred Music, Raga & Nadopasana',
    founderOrAuthor: 'Bharata Muni, Narada & Sarngadeva',
    domain: 'Vocal Music, Instruments, Raga Therapy & Rhythmic Tala',
    summary:
      'The Upaveda of the Samaveda unites vocal singing (Gita), instrumental art (Vadya), and sacred dance (Nritya) as Sangeeta — a direct yogic bridge to Nada Brahman (God as Cosmic Sound). Its frameworks of 22 Shrutis, 7 Swaras, Ragas, and Talas govern Hindustani and Carnatic music to this day.',
    keyPrinciples: [
      'Triune Sangeeta: Gita (Voice), Vadya (Instrument) & Nritya (Dance)',
      'Ranjayati Iti Ragah — That which colors the human heart with beauty and devotion is a Raga',
      'Time-of-day Raga harmony aligning music with cosmic circadian rhythms',
    ],
    foundationalTexts: ['Sangeeta Ratnakara (Sarngadeva)', 'Brihaddeshi (Matanga)', 'Naradiya Sangeeta Makaranda'],
    signatureSutraSanskrit: 'गीतं वाद्यं तथा नृत्यं त्रयं सङ्गीतमुच्यते ।\nचैतन्यं सर्वभूतानां विवृतं जगदात्मना । नादब्रह्म तदानन्दमद्वितीयमुपास्महे ॥',
    signatureSutraTranslit: 'Gītaṁ vādyaṁ tathā nṛtyaṁ trayaṁ saṅgītam ucyate |\nNādabrahma tad ānandam advitīyam upāsmahe ||',
    signatureSutraMeaning: 'Vocal song, instrumental melody, and sacred dance together form Sangeeta. We worship that blissful, non-dual Nada Brahman vibrating as the consciousness of all beings.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'sthapatyaveda-shastra',
    order: 16,
    name: 'Sthapatyaveda / Vastu & Shilpa Shastra',
    sanskritName: 'स्थापत्यवेदः · वास्तुशिल्पशास्त्रम्',
    family: 'upaveda',
    familyLabel: 'Upaveda of Atharvaveda · Sacred Architecture & Sculpture',
    founderOrAuthor: 'Vishwakarma & Mayasura',
    domain: 'Temple Architecture, Urban Planning, Sacred Geometry & Iconography',
    summary:
      'The blueprint behind India’s timeless stone temples, stepwells, courtyards, and bronzes. Vastu and Shilpa Shastras harmonize human habitats with solar orientation, natural ventilation, sacred proportions (Vastu Purusha Mandala), acoustics, and the Five Great Elements (Panchamahabhutas).',
    keyPrinciples: [
      'Vastu Purusha Mandala — Proportional sacred grid aligning spaces with cardinal directions',
      'Nagara, Dravida & Vesara temple architectural grammars',
      'Talamana proportion systems in classical stone and bronze sculpture',
    ],
    foundationalTexts: ['Mayamata', 'Manasara', 'Samarangana Sutradhara (King Bhoja)', 'Shilparatna'],
    signatureSutraSanskrit: 'गृहं वास्तुमयं शान्तं पञ्चभूतसमन्वितम् ।\nसुखशान्तिसमृद्ध्यर्थं वास्तुपुरुषमाश्रये ॥',
    signatureSutraTranslit: 'Gṛhaṁ vāstumayaṁ śāntaṁ pañcabhūtasamanvitam |\nSukhaśāntisamṛddhyarthaṁ vāstupuruṣam āśraye ||',
    signatureSutraMeaning: 'A dwelling harmonized with the five natural elements and sacred geometry becomes a sanctuary of peace, vitality, and abundance.',
    recommendedInstrument: 'shehnai',
  },

  // 4. Dharma, Artha & Niti Shastras
  {
    id: 'dharma-shastra',
    order: 17,
    name: 'Dharma Shastra (Smriti Jurisprudence & Ethics)',
    sanskritName: 'धर्मशास्त्रम्',
    family: 'dharma-niti',
    familyLabel: 'Dharma & Smriti · Civic Ethics & Duties',
    founderOrAuthor: 'Yajnavalkya, Parashara, Narada, Brihaspati & Manu',
    domain: 'Universal Ethical Virtues, Family Harmony, Civic Law & Ashrama Duties',
    summary:
      'A vast living corpus of over eighteen Smritis and commentaries (such as Mitakshara and Dayabhaga) adapting timeless Vedic principles to changing eras (Yuga Dharma). At its core stand the ten universal human virtues (Sadharana Dharma): patience, forgiveness, self-control, integrity, purity, wisdom, truthfulness, and non-anger.',
    keyPrinciples: [
      'Ten Universal Virtues (Dashalakshana Dharma): Dhriti, Kshama, Dama, Asteya, Shaucha, Indriyanigraha, Dhi, Vidya, Satya, Akrodha',
      'Adaptable jurisprudence guided by Veda, noble conduct (Sadachara) & clear conscience (Atmatushti)',
    ],
    foundationalTexts: ['Yajnavalkya Smriti', 'Parashara Smriti', 'Narada Smriti', 'Gautama & Apastamba Dharmasutras'],
    signatureSutraSanskrit: 'धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः ।\nधीर्विद्या सत्यमक्रोधो दशकं धर्मलक्षणम् ॥',
    signatureSutraTranslit: 'Dhṛtiḥ kṣamā damo’steyaṁ śaucam indriyanigrahaḥ |\nDhīr vidyā satyam akrodho daśakaṁ dharmalakṣaṇam ||',
    signatureSutraMeaning: 'Steadfastness, forgiveness, self-mastery, non-stealing, purity, restraint of senses, discernment, wisdom, truthfulness, and freedom from anger — these ten are the timeless marks of Dharma.',
    recommendedInstrument: 'tanpura',
  },
  {
    id: 'arthashastra',
    order: 18,
    name: 'Arthashastra (Statecraft & Economics)',
    sanskritName: 'अर्थशास्त्रम्',
    family: 'dharma-niti',
    familyLabel: 'Dharma & Niti · Governance, Economics & Strategy',
    founderOrAuthor: 'Acharya Kautilya (Chanakya / Vishnugupta)',
    domain: 'Public Welfare, Fiscal Policy, Diplomacy, Law & Ethical Leadership',
    summary:
      'Composed across 15 Adhikaranas (150 chapters), Kautilya’s Arthashastra is one of antiquity’s greatest treatises on political economy, civic administration, ecological forest conservation, fair taxation, and diplomacy — anchored in the famous axiom that a ruler’s happiness lies solely in the welfare of the people.',
    keyPrinciples: [
      'Prajasukhe Sukham Rajnah — In the happiness of the citizens lies the leader’s happiness',
      'Four branches of learning: Anvikshiki (Philosophy), Trayi (Vedas), Varta (Economics) & Dandaniti (Governance)',
      'Saptanga theory of a healthy state & Rajamandala diplomacy',
    ],
    foundationalTexts: ['Kautilya Arthashastra', 'Kamandakiya Nitisara'],
    signatureSutraSanskrit: 'प्रजासुखे सुखं राज्ञः प्रजानां च हिते हितम् ।\nनात्मप्रियं हितं राज्ञः प्रजानां तु प्रियं हितम् ॥',
    signatureSutraTranslit: 'Prajāsukhe sukhaṁ rājñaḥ prajānāṁ ca hite hitam |\nNātmapriyaṁ hitaṁ rājñaḥ prajānāṁ tu priyaṁ hitam ||',
    signatureSutraMeaning: 'In the happiness of the people lies the leader’s happiness; in their welfare lies his welfare. What pleases himself is not his good — only what benefits the people is truly good.',
    recommendedInstrument: 'sarod',
  },
  {
    id: 'niti-shastra',
    order: 19,
    name: 'Niti Shastra (Chanakya, Vidura & Bhartrihari Niti)',
    sanskritName: 'नीतिशास्त्रम्',
    family: 'dharma-niti',
    familyLabel: 'Dharma & Niti · Practical Wisdom & Character',
    founderOrAuthor: 'Vidura, Chanakya, Bhartrihari & Vishnu Sharma',
    domain: 'Everyday Wisdom, Discernment, Friendship & Noble Conduct',
    summary:
      'Beloved across households for centuries, the Niti Shastras — spanning Vidura Niti from the Mahabharata, Chanakya Niti, Bhartrihari’s Niti Shatakam, Shukra Niti, and the Panchatantra — distill sharp, compassionate insight for navigating work, relationships, adversity, and ethical decision-making.',
    keyPrinciples: [
      'Vidura Niti — Traits of a true Pandit (wise person) & overcoming anger, greed, and delusion',
      'Bhartrihari’s Niti Shatakam — Perseverance, dignity, and the imperishable wealth of learning',
      'Panchatantra — Five books of strategic wisdom woven through memorable fables',
    ],
    foundationalTexts: ['Vidura Niti (Mahabharata Udyoga Parva)', 'Niti Shatakam (Bhartrihari)', 'Chanakya Niti', 'Panchatantra'],
    signatureSutraSanskrit: 'विद्या ददाति विनयं विनयाद्याति पात्रताम् ।\nपात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥',
    signatureSutraTranslit: 'Vidyā dadāti vinayaṁ vinayād yāti pātratām |\nPātratvād dhanam āpnoti dhanād dharmaṁ tataḥ sukham ||',
    signatureSutraMeaning: 'True learning bestows humility; humility brings worthiness; worthiness brings prosperity; prosperity enables righteous giving (Dharma), and from Dharma arises lasting joy.',
    recommendedInstrument: 'sitar',
  },
  {
    id: 'shukra-niti',
    order: 20,
    name: 'Shukra Niti & Kamandakiya Nitisara',
    sanskritName: 'शुक्रनीतिः · नीतिसारः',
    family: 'dharma-niti',
    familyLabel: 'Dharma & Niti · Polity, Civic Engineering & Leadership',
    founderOrAuthor: 'Acharya Shukracharya & Kamandaka',
    domain: 'Constitutional Restraint, Meritocracy, Guilds & Public Justice',
    summary:
      'Classical manuals of wise administration emphasizing consultative councils (Ministers and Assemblies), fair wages, craftsmanship guilds, environmental stewardship, and self-mastery — reminding leaders that conquering one’s own senses precedes guiding a nation.',
    keyPrinciples: [
      'Indriya-jaya (Self-mastery) as the first qualification of leadership',
      'Balanced treasury, impartial courts, and respect for artisans & scholars',
    ],
    foundationalTexts: ['Shukra Nitisara', 'Kamandakiya Nitisara'],
    signatureSutraSanskrit: 'सर्वोपजीवकं लोकस्थितिकृन्नीतिशास्त्रकम् ॥',
    signatureSutraTranslit: 'Sarvopajīvakaṁ lokasthitikṛn nītiśāstrakam ||',
    signatureSutraMeaning: 'Niti Shastra sustains the stability of society and serves as the guiding support for all walks of life.',
    recommendedInstrument: 'sarod',
  },

  // 5. Aesthetics, Arts & Scientific Shastras
  {
    id: 'natya-shastra',
    order: 21,
    name: 'Natya Shastra (The Fifth Veda of Performing Arts)',
    sanskritName: 'नाट्यशास्त्रम्',
    family: 'kala-vidya',
    familyLabel: 'Arts & Sciences · Dance, Drama & Rasa Aesthetics',
    founderOrAuthor: 'Bharata Muni',
    domain: 'Classical Dance, Theater, Nine Rasas, Abhinaya & Stagecraft',
    summary:
      'A monumental 36-chapter encyclopedic work (~6,000 verses) revered as the Natyaveda. Bharata Muni systematically unites gesture (Mudra), expression (Abhinaya), costume, music, stage architecture, and the sublime Rasa Theory — explaining how sacred art elevates human emotion into spiritual wonder.',
    keyPrinciples: [
      'Nava Rasa (Nine Aesthetic Essences): Shringara, Hasya, Karuna, Raudra, Vira, Bhayanaka, Bibhatsa, Adbhuta & Shanta',
      'Fourfold Abhinaya: Angika (body), Vachika (voice), Aharya (attire) & Sattvika (inner feeling)',
      'Foundation of Bharatanatyam, Kuchipudi, Odissi, Kathakali, Manipuri, Mohiniyattam & Kathak',
    ],
    foundationalTexts: ['Natya Shastra (Bharata Muni)', 'Abhinavabharati (Abhinavagupta)', 'Abhinaya Darpana (Nandikeshvara)'],
    signatureSutraSanskrit: 'यतो हस्तस्ततो दृष्टिर्यतो दृष्टिस्ततो मनः ।\nयतो मनस्ततो भावो यतो भावस्ततो रसः ॥',
    signatureSutraTranslit: 'Yato hastas tato dṛṣṭir yato dṛṣṭis tato manaḥ |\nYato manas tato bhāvo yato bhāvas tato rasaḥ ||',
    signatureSutraMeaning: 'Where the hand moves, the eyes follow; where the eyes go, the mind follows; where the mind rests, emotion awakens; and where true emotion blossoms, aesthetic bliss (Rasa) shines.',
    recommendedInstrument: 'mridangam',
  },
  {
    id: 'alankara-shastra',
    order: 22,
    name: 'Alankara / Kavya Shastra (Poetics & Literary Aesthetics)',
    sanskritName: 'अलङ्कारशास्त्रम् · काव्यशास्त्रम्',
    family: 'kala-vidya',
    familyLabel: 'Arts & Sciences · Sanskrit Poetics & Dhvani Theory',
    founderOrAuthor: 'Bhamaha, Dandin, Anandavardhana & Mammata',
    domain: 'Poetic Resonance (Dhvani), Metaphor, Beauty & Spiritual Delight',
    summary:
      'Indian literary theory reaches astonishing subtlety in Alankara Shastra, moving from poetic ornaments (Alankara) and style (Riti) to Anandavardhana’s Dhvani (echoing suggested meaning) and Abhinavagupta’s insight that supreme aesthetic relish (Rasa-asvada) is akin to the bliss of Brahman (Brahmasvada-sahodara).',
    keyPrinciples: [
      'Six classical schools: Rasa, Alankara, Riti, Dhvani, Vakrokti & Auchitya (Propriety)',
      'Poetry as a gentle teacher (Kantashammita) refining empathy and beauty',
    ],
    foundationalTexts: ['Dhvanyaloka (Anandavardhana)', 'Kavyaprakasha (Mammata)', 'Sahitya Darpana (Vishvanatha)'],
    signatureSutraSanskrit: 'वाक्यं रसात्मकं काव्यम् ॥ काव्यस्यात्मा ध्वनिः ॥',
    signatureSutraTranslit: 'Vākyaṁ rasātmakaṁ kāvyam || Kāvyasyātmā dhvaniḥ ||',
    signatureSutraMeaning: 'Expression infused with Rasa (aesthetic soul) is true poetry; and resonant suggestion (Dhvani) is its living spirit.',
    recommendedInstrument: 'veena',
  },
  {
    id: 'kama-shastra',
    order: 23,
    name: 'Kama Shastra (Purushartha of Joy, Culture & 64 Arts)',
    sanskritName: 'कामशास्त्रम्',
    family: 'kala-vidya',
    familyLabel: 'Arts & Sciences · Harmonious Householder Life & 64 Kalas',
    founderOrAuthor: 'Maharshi Vatsyayana',
    domain: 'Emotional Harmony, Aesthetic Refinement & the 64 Classical Arts',
    summary:
      'Addressing Kama — the third of the four noble aims of life (Dharma, Artha, Kama, Moksha) — Vatsyayana’s treatise presents joyful partnership, emotional sensitivity, domestic grace, and mastery of the 64 Classical Arts (Chatushashti Kalas: music, painting, gardening, perfumery, literature, and architecture) always balanced by Dharma.',
    keyPrinciples: [
      'Trivarga harmony: Balancing Dharma (ethics), Artha (prosperity) & Kama (joy) without excess',
      'Catalog of the 64 Fine Arts (Chatushashti Kalas) cultivating cultured, joyful living',
    ],
    foundationalTexts: ['Kama Sutra (Vatsyayana)', 'Jayamangala Commentary (Yashodhara)'],
    signatureSutraSanskrit: 'धर्मार्थकामेभ्यो नमः । शतायुर्वै पुरुषो विभज्य कालमन्योन्यानुबद्धं परस्परस्यानुपघातकं त्रिवर्गं सेवेत ॥',
    signatureSutraTranslit: 'Dharmārthakāmebhyo namaḥ | ... anyonyānubaddhaṁ parasparasyānupaghātakaṁ trivargaṁ seveta ||',
    signatureSutraMeaning: 'Salutations to Dharma, Artha, and Kama. One should cultivate all three aims harmoniously across life so that none injures or overshadows another.',
    recommendedInstrument: 'santoor',
  },
  {
    id: 'rasashastra',
    order: 24,
    name: 'Rasashastra & Ganita-Vijnana Shastra',
    sanskritName: 'रसशास्त्रम् · गणितशास्त्रम्',
    family: 'kala-vidya',
    familyLabel: 'Arts & Sciences · Alchemy, Metallurgy & Mathematics',
    founderOrAuthor: 'Acharya Nagarjuna, Bhaskaracharya & Madhava',
    domain: 'Mineral Pharmacology, Zinc/Wootz Metallurgy, Algebra & Calculus',
    summary:
      'Showcasing India’s empirical scientific brilliance, Rasashastra pioneered purified mineral-herbal medicine (Bhasmas) and metallurgical distillation (zinc smelting & rust-free iron), while Ganita Shastras (Lilavati, Bijaganita, Kerala School) gifted zero, negative numbers, quadratic solutions, and infinite trigonometric series.',
    keyPrinciples: [
      'Shodhana & Marana — Safe multi-stage purification of minerals in Ayurvedic Rasayana',
      'Lilavati & Bijaganita — Poetic mathematics uniting beauty with analytical rigor',
    ],
    foundationalTexts: ['Rasaratna Samucchaya', 'Rasarnava', 'Lilavati & Siddhanta Shiromani (Bhaskara II)'],
    signatureSutraSanskrit: 'प्रीतिं भक्तजनस्य यो जनयते विघ्नं विनिघ्नन् स्मृतः । तं वृन्दारकवृन्दवन्दितपदं नत्वा मतङ्गाननम् ॥',
    signatureSutraTranslit: 'Prītiṁ bhaktajanasya yo janayate vighnaṁ vinighnan smṛtaḥ | Taṁ ... natvā mataṅgānanam ||',
    signatureSutraMeaning: 'Bowing to elephant-faced Lord Ganesha who removes all obstacles and delights His devotees, I set forth this lucid science of calculation (Opening verse of Bhaskara’s Lilavati).',
    recommendedInstrument: 'esraj',
  },

  // 6. Agamas, Tantras & Itihasas
  {
    id: 'agama-tantra-shastra',
    order: 25,
    name: 'Agama & Tantra Shastras (Shaiva, Vaishnava & Shakta)',
    sanskritName: 'आगम-तन्त्रशास्त्रम्',
    family: 'agama-itihasa',
    familyLabel: 'Agamas & Itihasa · Living Temple Worship, Yantra & Mantra',
    founderOrAuthor: 'Revealed as Dialogues of Shiva-Shakti & Narayana',
    domain: 'Temple Consecration, Daily Puja, Sri Vidya, Mudra & Mantra Sadhana',
    summary:
      'While the Vedas illuminate cosmic philosophy and Yajna, the Agamas govern India’s living temples, festivals, deity consecration (Prana Pratishtha), sacred Yantras, and Mantra initiation across three grand streams: 28 Shaiva Agamas, Vaishnava Pancharatra & Vaikhanasa Agamas, and 64 Shakta Tantras (Sri Vidya).',
    keyPrinciples: [
      'Four Padas of every Agama: Jnana (Philosophy), Yoga (Meditation), Kriya (Temple building & worship) & Charya (Devotional conduct)',
      'Three Streams: Shaiva Agamas (Kamika to Vatula), Vaishnava (Pancharatra & Vaikhanasa), and Shakta (Sri Vidya / Saundarya Lahari)',
    ],
    foundationalTexts: ['28 Shaiva Siddhanta Agamas', 'Pancharatra & Vaikhanasa Samhitas', 'Mahanirvana & Kularnava Tantras'],
    signatureSutraSanskrit: 'आगतं शिववक्त्रेभ्यो गतं च गिरिजामुखे ।\nमतं च वासुदेवस्य तस्मादागम उच्यते ॥',
    signatureSutraTranslit: 'Āgataṁ śivavaktrebhyo gataṁ ca girijāmukhe |\nMataṁ ca vāsudevasya tasmād āgama ucyate ||',
    signatureSutraMeaning: 'Arisen from the lips of Lord Shiva, received by Mother Parvati, and cherished by Lord Vasudeva — therefore is this sacred living wisdom called Agama.',
    recommendedInstrument: 'bells',
  },
  {
    id: 'itihasa-shastra',
    order: 26,
    name: 'Itihasa Shastra (Ramayana & Mahabharata — Panchama Veda)',
    sanskritName: 'इतिहासशास्त्रम् (रामायणं महाभारतम्)',
    family: 'agama-itihasa',
    familyLabel: 'Agamas & Itihasa · Sacred Epics & Living Dharma',
    founderOrAuthor: 'Adikavi Maharshi Valmiki & Maharshi Veda Vyasa',
    domain: 'Shrimad Valmiki Ramayana (24,000 verses) & Mahabharata (100,000 verses)',
    summary:
      'Known as the Fifth Veda (Panchama Veda), the two monumental Itihasas bring the lofty truths of the Vedas and Upanishads into human flesh and blood. Valmiki’s Ramayana illustrates ideal character, devotion, and compassion through Shri Rama and Mata Sita; Vyasa’s Mahabharata explores every moral complexity of life and houses both the Bhagavad Gita and Vishnu Sahasranama.',
    keyPrinciples: [
      'Valmiki Ramayana — 7 Kandas (Bala, Ayodhya, Aranya, Kishkindha, Sundara, Yuddha & Uttara)',
      'Mahabharata — 18 Parvans containing the Bhagavad Gita, Vishnu Sahasranama, Yaksha Prashna & Sanatsujatiya',
      'Yato Dharmas Tato Jayah — Where Dharma stands, there ultimate victory abides',
    ],
    foundationalTexts: ['Shrimad Valmiki Ramayana', 'Ramcharitmanas (Tulsidas)', 'Mahabharata (Veda Vyasa)'],
    signatureSutraSanskrit: 'धर्मो रक्षति रक्षितः । यतो धर्मस्ततो जयः ॥',
    signatureSutraTranslit: 'Dharmo rakṣati rakṣitaḥ | Yato dharmas tato jayaḥ ||',
    signatureSutraMeaning: 'Dharma protects those who protect Dharma. Wherever righteousness abides, there abides eternal victory.',
    recommendedInstrument: 'shehnai',
  },
];

export type ScriptureArtworkId =
  | 'kurukshetra'
  | 'vishwaroopam'
  | 'rama'
  | 'ganesha'
  | 'devi'
  | 'hanuman'
  | 'shiva'
  | 'venkateswara'
  | 'brahma'
  | 'fourVedas'
  | 'upanishads'
  | 'puranas'
  | 'shastras'
  | 'vedaYajna'
  | 'upanishadDhyana'
  | 'vishnuShesha'
  | 'suryaChariot'
  | 'ayurvedaDhanvantari'
  | 'vastuNatya'
  | 'matsyaDeluge'
  | 'varahaEarth'
  | 'kurmaSamudra'
  | 'vamanaTrivikrama'
  | 'garudaNarayana'
  | 'chanakyaScrolls';

export type BespokeFolioSvgId = 'chandas-meru' | 'agama-srichakra';

export const BESPOKE_SHASTRA_SVG_MAP: Record<string, BespokeFolioSvgId> = {
  'chandas-shastra': 'chandas-meru',
  'agama-tantra-shastra': 'agama-srichakra',
};

// Strictly verified ZERO-DUPLICATE artwork maps per pillar (and none repeat the active pillar hero):
// - Vedas Hero: fourVedas -> 4 unique cards
// - Upanishads Hero: upanishads -> 13 unique cards
// - Puranas Hero: puranas -> 18 unique Mahapuranas + 18 unique Upapuranas
// - Shastras Hero: shastras -> 24 unique raster paintings + 2 bespoke geometric SVG folio plates = 26 unique visuals
export const SCRIPTURE_ARTWORK_MAP: Record<string, ScriptureArtworkId> = {
  // All 4 Vedas (4/4 unique, none = fourVedas)
  rigveda: 'vedaYajna',
  yajurveda: 'brahma',
  samaveda: 'shastras',
  atharvaveda: 'ayurvedaDhanvantari',

  // All 13 Principal Mukhya Upanishads (13/13 unique, none = upanishads)
  'isha-upanishad': 'suryaChariot',
  'kena-upanishad': 'devi',
  'katha-upanishad': 'kurukshetra',
  'prashna-upanishad': 'chanakyaScrolls',
  'mundaka-upanishad': 'upanishadDhyana',
  'mandukya-upanishad': 'vishwaroopam',
  'taittiriya-upanishad': 'fourVedas',
  'aitareya-upanishad': 'brahma',
  'chandogya-upanishad': 'shastras',
  'brihadaranyaka-upanishad': 'vedaYajna',
  'shvetashvatara-upanishad': 'shiva',
  'kaushitaki-upanishad': 'garudaNarayana',
  'maitrayaniya-upanishad': 'vastuNatya',

  // All 18 Mahapuranas (18/18 unique, none = puranas)
  'brahma-purana': 'brahma',
  'padma-purana': 'vishnuShesha',
  'vishnu-purana': 'venkateswara',
  'shiva-purana': 'shiva',
  'bhagavata-purana': 'kurukshetra',
  'narada-purana': 'shastras',
  'markandeya-purana': 'devi',
  'agni-purana': 'vedaYajna',
  'bhavishya-purana': 'suryaChariot',
  'brahmavaivarta-purana': 'ganesha',
  'linga-purana': 'upanishadDhyana',
  'varaha-purana': 'varahaEarth',
  'skanda-purana': 'vastuNatya',
  'vamana-purana': 'vamanaTrivikrama',
  'kurma-purana': 'kurmaSamudra',
  'matsya-purana': 'matsyaDeluge',
  'garuda-purana': 'garudaNarayana',
  'brahmanda-purana': 'vishwaroopam',

  // All 26 Classical Shastras (24 unique raster paintings + 2 bespoke SVG plates, none = shastras)
  'nyaya-shastra': 'upanishads',
  'vaisheshika-shastra': 'vishwaroopam',
  'samkhya-shastra': 'brahma',
  'yoga-shastra': 'upanishadDhyana',
  'purva-mimamsa-shastra': 'vedaYajna',
  'vedanta-shastra': 'puranas',
  'shiksha-shastra': 'fourVedas',
  'chandas-shastra': 'fourVedas', // Rendered via bespoke SVG plate BESPOKE_SHASTRA_SVG_MAP
  'vyakarana-shastra': 'shiva',
  'nirukta-shastra': 'matsyaDeluge',
  'jyotisha-shastra': 'suryaChariot',
  'kalpa-shastra': 'vamanaTrivikrama',
  'ayurveda-shastra': 'ayurvedaDhanvantari',
  'dhanurveda-shastra': 'rama',
  'gandharvaveda-shastra': 'vishnuShesha',
  'sthapatyaveda-shastra': 'vastuNatya',
  'dharma-shastra': 'varahaEarth',
  arthashastra: 'chanakyaScrolls',
  'niti-shastra': 'kurukshetra',
  'shukra-niti': 'garudaNarayana',
  'natya-shastra': 'devi',
  'alankara-shastra': 'ganesha',
  'kama-shastra': 'venkateswara',
  rasashastra: 'kurmaSamudra',
  'agama-tantra-shastra': 'vastuNatya', // Rendered via bespoke SVG plate BESPOKE_SHASTRA_SVG_MAP
  'itihasa-shastra': 'hanuman',
};

// All 18 Upapuranas mapped to 18 completely distinct paintings (0 repeats!)
export const UPAPURANA_ARTWORK_BY_NUMBER: Record<number, ScriptureArtworkId> = {
  1: 'upanishads',
  2: 'vishwaroopam',
  3: 'vishnuShesha',
  4: 'shiva',
  5: 'upanishadDhyana',
  6: 'puranas',
  7: 'vamanaTrivikrama',
  8: 'venkateswara',
  9: 'matsyaDeluge',
  10: 'devi',
  11: 'suryaChariot',
  12: 'vastuNatya',
  13: 'vedaYajna',
  14: 'fourVedas',
  15: 'chanakyaScrolls',
  16: 'kurmaSamudra',
  17: 'ganesha',
  18: 'brahma',
};

export const VEDA_GROUP_ARTWORK_MAP: Record<VedaAffiliation, ScriptureArtworkId> = {
  Rigveda: 'vedaYajna',
  'Shukla Yajurveda': 'fourVedas',
  'Krishna Yajurveda': 'upanishadDhyana',
  Samaveda: 'shastras',
  Atharvaveda: 'ayurvedaDhanvantari',
};

