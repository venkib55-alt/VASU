import type { ScriptureEpisodeItem } from './vedasUpanishadsEpisodes';

export interface ShastraPrincipleItem {
  concept: string;
  sanskrit: string;
  detail: string;
}

export interface ShastraDeepDetail {
  lineageAndEra: string;
  canonicalTexts: string;
  corePrinciples: ShastraPrincipleItem[];
  modernRelevance: string;
}

export const SHASTRA_DEEP_DETAILS_A: Record<string, ShastraDeepDetail> = {
  'nyaya-shastra': {
    lineageAndEra:
      'Founded by Maharshi Akshapada Gautama; expanded by Vatsyayana (Nyaya Bhashya), Uddyotakara, Udayana (Nyaya-Kusumanjali), and Gangesha Upadhyaya (Navya-Nyaya school of Mithila & Navadvipa).',
    canonicalTexts:
      'Nyaya Sutras (5 Adhyayas, 528 Sutras), Nyaya Bhashya, Nyaya Varttika, Tattvachintamani, Tarkasamgraha.',
    corePrinciples: [
      {
        concept: 'Chatur-Pramana (Four Valid Means of Knowledge)',
        sanskrit: 'प्रत्यक्ष · अनुमान · उपमान · शब्द',
        detail:
          'Rigorous epistemology grounded in direct perception, logical inference, valid comparison, and trustworthy expert testimony.',
      },
      {
        concept: 'Panchavayava Nyaya (Five-Step Indian Syllogism)',
        sanskrit: 'प्रतिज्ञा · हेतु · उदाहरण · उपनय · निगमन',
        detail:
          'Structured proof combining thesis, reason, verifiable real-world example, application, and conclusion — uniting deductive logic with empirical observation.',
      },
      {
        concept: 'Shodasha Padartha (Sixteen Categories of Inquiry)',
        sanskrit: 'षोडश पदार्थाः',
        detail:
          'Maps doubt, purpose, evidence, debate rules (Vada, Jalpa, Vitanda), and logical fallacies (Hetvabhasa) to protect truth from sophistry.',
      },
    ],
    modernRelevance:
      'Sharpens critical thinking, ethical civil discourse, scientific verification, and legal reasoning without sacrificing spiritual purpose.',
  },

  'vaisheshika-shastra': {
    lineageAndEra:
      'Founded by Maharshi Kanada (Kashyapa); systematized by Prashastapada (Padarthadharmasamgraha) and later harmonized with Nyaya into the Nyaya-Vaisheshika tradition.',
    canonicalTexts:
      'Vaisheshika Sutras (10 Adhyayas, ~370 Sutras), Prashastapada Bhashya, Nyayakandali, Kiranavali.',
    corePrinciples: [
      {
        concept: 'Sapta Padartha (Seven Categories of Reality)',
        sanskrit: 'द्रव्य · गुण · कर्म · सामान्य · विशेष · समवाय · अभाव',
        detail:
          'Classifies everything knowable into Substance (9 Dravyas including earth, water, fire, air, space, time, direction, mind, soul), Quality, Action, Universality, Particularity, Inherence, and Absence.',
      },
      {
        concept: 'Paramanu-Vada (Atomic Cosmology)',
        sanskrit: 'परमाणु सिद्धान्तः',
        detail:
          'Proposes that physical matter consists of eternal, indivisible spherical atoms (Paramanu) combining into dyads (Dvyanuka) and triads (Tryanuka) under cosmic law.',
      },
      {
        concept: 'Abhyudaya & Nihshreyasa (Balanced Dharma)',
        sanskrit: 'अभ्युदय एवं निःश्रेयस',
        detail:
          'Defines true Dharma as that which secures both dignified material well-being and ultimate spiritual liberation.',
      },
    ],
    modernRelevance:
      'Offers an inspiring classical foundation for ontology, physics-friendly realism, systems classification, and balanced ethical prosperity.',
  },

  'samkhya-shastra': {
    lineageAndEra:
      'Revealed by Maharshi Kapila; crystallized in Ishvarakrishna’s Samkhya Karika and revered throughout the Bhagavad Gita, Mahabharata, and Bhagavata Purana.',
    canonicalTexts:
      'Samkhya Karika (72 verses), Samkhya Pravachana Sutra, Tattvasamasa, Yuktidipika, Samkhyatattvakaumudi.',
    corePrinciples: [
      {
        concept: 'Purusha & Prakriti (Consciousness & Dynamic Nature)',
        sanskrit: 'पुरुष एवं प्रकृतिः',
        detail:
          'Distinguishes pure, silent, unchanging Witness-Consciousness (Purusha) from creative, ever-evolving cosmic Nature (Prakriti) composed of the Three Gunas.',
      },
      {
        concept: 'Triguna Dynamics (Sattva, Rajas, Tamas)',
        sanskrit: 'सत्त्व · रजस् · तमस्',
        detail:
          'Explains all psychological moods and natural processes through the interplay of luminous balance (Sattva), restless activity (Rajas), and heavy inertia (Tamas).',
      },
      {
        concept: 'Panchavimshati Tattvas (25 Principles of Evolution)',
        sanskrit: 'पञ्चविंशति तत्त्वानि',
        detail:
          'Maps human and cosmic evolution from Buddhi (intellect), Ahamkara (ego), and Manas (mind) through the 10 senses, 5 subtle essences (Tanmatras), and 5 gross elements (Mahabhutas).',
      },
    ],
    modernRelevance:
      'Provides extraordinary psychological clarity for Ayurveda, Yoga therapy, emotional self-regulation, and witnessing mental habits without over-identifying with them.',
  },

  'yoga-shastra': {
    lineageAndEra:
      'Codified by Maharshi Patanjali in the Yoga Sutras; commented upon by Sage Vyasa (Yoga Bhashya), Vachaspati Mishra, King Bhoja, and Swami Vivekananda.',
    canonicalTexts:
      'Patanjali Yoga Sutras (196 Sutras across Samadhi, Sadhana, Vibhuti, and Kaivalya Padas), Vyasa Bhashya, Hatha Yoga Pradipika, Gheranda Samhita.',
    corePrinciples: [
      {
        concept: 'Chitta-Vritti-Nirodha (Stilling Mental Ripples)',
        sanskrit: 'योगश्चित्तवृत्तिनिरोधः',
        detail:
          'When restless eddies of memory, craving, fantasy, and distraction quiet down, the Seer abides effortlessly in its own serene radiance.',
      },
      {
        concept: 'Ashtanga Yoga (Eightfold Holistic Path)',
        sanskrit: 'यम · नियम · आसन · प्राणायाम · प्रत्याहार · धारणा · ध्यान · समाधि',
        detail:
          'Integrates ethical integrity (Ahimsa, Satya), personal clarity, steady posture, conscious breath, sensory calm, concentration, meditation, and unitive absorption.',
      },
      {
        concept: 'Abhyasa & Vairagya (Practice & Non-Attachment)',
        sanskrit: 'अभ्यासवैराग्याभ्यां तन्निरोधः',
        detail:
          'Mastery of mind arises through patient, loving daily practice paired with calm non-attachment to outcomes and distractions.',
      },
    ],
    modernRelevance:
      'World-renowned blueprint for nervous-system calm, ethical resilience, breath health, deep focus, and inner spiritual realization.',
  },

  'purva-mimamsa-shastra': {
    lineageAndEra:
      'Systematized by Maharshi Jaimini; enriched by Shabara Swami’s Bhashya and the two celebrated schools of Kumarila Bhatta (Bhatta) and Prabhakara Mishra (Prabhakara).',
    canonicalTexts:
      'Mimamsa Sutras (12 Adhyayas, ~2,700 Sutras), Shabara Bhashya, Shlokavarttika, Tantravarttika, Arthasamgraha.',
    corePrinciples: [
      {
        concept: 'Dharma Jijnasa (Inquiry Into Righteous Duty)',
        sanskrit: 'अथातो धर्मजिज्ञासा',
        detail:
          'Examines how sacred injunctions (Vidhi), ethical responsibility, and selfless Yajna weave harmony between humans, community, and the natural elements.',
      },
      {
        concept: 'Vakya-Shastra (Science of Textual Interpretation)',
        sanskrit: 'वाक्यशास्त्रम् · षड्लिङ्गम्',
        detail:
          'Formulated the six classical principles of reading any text accurately — opening-closing harmony, repetition, novelty, fruit, praise, and logical coherence — later adopted by Indian jurisprudence.',
      },
      {
        concept: 'Apurva & Svatah-Pramanya (Unseen Moral Merit)',
        sanskrit: 'अपूर्व सिद्धान्तः',
        detail:
          'Explains how selfless righteous action leaves a subtle, enduring moral resonance (Apurva) that bears harmonious fruit across time.',
      },
    ],
    modernRelevance:
      'Directly informs modern statutory/legal interpretation, disciplined civic duty, environmental reciprocity (Yajna spirit), and careful reading of complex texts.',
  },

  'vedanta-shastra': {
    lineageAndEra:
      'Codified by Maharshi Badarayana (Veda Vyasa) in the Brahma Sutras; flowered into Advaita (Adi Shankaracharya), Vishishtadvaita (Ramanujacharya), Dvaita (Madhvacharya), Shuddhadvaita (Vallabhacharya), and Achintya Bhedabheda (Chaitanya Mahaprabhu).',
    canonicalTexts:
      'Prasthanatrayi (Upanishads, Bhagavad Gita, Brahma Sutras), Vivekacudamani, Sri Bhashya, Anuvyakhyana, Panchadashi.',
    corePrinciples: [
      {
        concept: 'Prasthanatrayi (Triple Canonical Foundation)',
        sanskrit: 'प्रस्थानत्रयी · श्रुति · स्मृति · न्याय',
        detail:
          'Harmonizes revealed experience (Upanishads), lived devotional guidance (Bhagavad Gita), and logical synthesis (Brahma Sutras) into one cohesive worldview.',
      },
      {
        concept: 'Sadhana Chatushtaya (Fourfold Inner Readiness)',
        sanskrit: 'विवेक · वैराग्य · षट्सम्पत्ति · मुमुक्षुत्वम्',
        detail:
          'Cultivates discernment between eternal and fleeting, gentle detachment, six inner strengths (calmness, restraint, forbearance, focus, faith, poise), and sincere longing for freedom.',
      },
      {
        concept: 'Shravana, Manana & Nididhyasana',
        sanskrit: 'श्रवण · मनन · निदिध्यासनम्',
        detail:
          'Threefold realization method: attentive listening to truth, deep fearless reflection to clear doubts, and steady contemplative living until unity shines directly.',
      },
    ],
    modernRelevance:
      'Unites universal compassion, interfaith harmony, fearlessness, and deep inner stillness applicable to every walk of modern life.',
  },

  'shiksha-shastra': {
    lineageAndEra:
      'Rooted in the Taittiriya Upanishad’s Shiksha Valli and Pratisakhyas of the four Vedas; codified in Paniniya Shiksha, Naradiya Shiksha, and Yajnavalkya Shiksha.',
    canonicalTexts:
      'Paniniya Shiksha, Naradiya Shiksha, Taittiriya Pratisakhya, Rik-Pratisakhya.',
    corePrinciples: [
      {
        concept: 'Shad-Anga of Articulation (Six Pillars of Sound)',
        sanskrit: 'वर्ण · स्वर · मात्रा · बल · साम · सन्तान',
        detail:
          'Governs exact phoneme placement (Varna), Vedic pitch accents (Udatta, Anudatta, Svarita), vowel duration (Matra), breath force (Bala), even rhythm (Sama), and seamless continuity (Santana).',
      },
      {
        concept: 'Sthana & Prayatna (Acoustic Anatomy)',
        sanskrit: 'अष्टौ स्थानानि वर्णानाम्',
        detail:
          'Maps all eight resonance zones of the human vocal tract — chest, throat, palate, roof, teeth, lips, nose, and tongue root — millennia before modern phonetics.',
      },
      {
        concept: 'Mantra Purity & Vibration',
        sanskrit: 'मन्त्रो हीनः स्वरतो वर्णतो वा',
        detail:
          'Preserves Vedic hymns orally without a single lost syllable across thousands of years through scientific breath and pitch discipline.',
      },
    ],
    modernRelevance:
      'Foundation of modern linguistic phonetics, classical Indian vocal training, mindful breath-speech resonance, and authentic Sanskrit chanting.',
  },

  'chandas-shastra': {
    lineageAndEra:
      'Systematized by Acharya Pingala in the Chandahshastra; celebrated by mathematicians Halayudha, Kedara Bhatta (Vrittaratnakara), and Hemachandra.',
    canonicalTexts:
      'Pingala Chandahshastra (8 Adhyayas), Vrittaratnakara, Halayudha’s Mritasanjivani.',
    corePrinciples: [
      {
        concept: 'Laghu & Guru (Binary Syllable Architecture)',
        sanskrit: 'लघु एवं गुरु मात्रा',
        detail:
          'Analyzes every poetic line through short (Laghu) and long (Guru) syllables grouped in eight triads (Ganas: Ya-Ma-Ta-Ra-Ja-Bha-Na-Sa) — the earliest documented binary system.',
      },
      {
        concept: 'Meru Prastara (Combinatorial Triangle)',
        sanskrit: 'मेरु प्रस्तारः',
        detail:
          'Pingala’s method for enumerating poetic meter permutations created Pascal’s Triangle ("Meru Prastara") and Fibonacci sequences centuries before Europe.',
      },
      {
        concept: 'Seven Principal Vedic Meters',
        sanskrit: 'गायत्री · उष्णिक् · अनुष्टुप् · बृहती · पङ्क्ति · त्रिष्टुप् · जगती',
        detail:
          'Matches sacred emotional moods and rhythmic breathing to distinct syllable counts from 24-syllable Gayatri to 48-syllable Jagati.',
      },
    ],
    modernRelevance:
      'Bridges poetry, music rhythm, mnemonic retention, binary mathematics, and combinatorial computer science.',
  },

  'vyakarana-shastra': {
    lineageAndEra:
      'Perfected by Maharshi Panini in the Ashtadhyayi; completed by the Munitraya ("Three Sages"): Katyayana (Varttika) and Maharshi Patanjali (Mahabhashya), plus Bhartrihari’s Vakyapadiya.',
    canonicalTexts:
      'Panini’s Ashtadhyayi (~3,959 Sutras), Maheshvara Sutras (14 aphorisms), Patanjali’s Mahabhashya, Bhartrihari’s Vakyapadiya, Siddhanta Kaumudi.',
    corePrinciples: [
      {
        concept: 'Maheshvara Sutras (14 Cosmic Sound Aphorisms)',
        sanskrit: 'अइउण् · ऋऌक् · एओङ् · ऐऔच् ...',
        detail:
          'Tradition celebrates fourteen concise sound patterns sounded on Lord Shiva’s Damaru, encoding compact phonological sets (Pratyaharas) with mathematical elegance.',
      },
      {
        concept: 'Generative Meta-Rules & Karaka Semantics',
        sanskrit: 'अष्टाध्यायी सूत्रपद्धतिः · कारकम्',
        detail:
          'Uses formal meta-rules, recursion, and zero-markers (Lopa) to generate every valid Sanskrit word from verbal roots (Dhatus) and semantic roles (Karakas).',
      },
      {
        concept: 'Shabda-Brahman & Sphota Philosophy',
        sanskrit: 'शब्दब्रह्म एवं स्फोटः',
        detail:
          'Bhartrihari reveals speech as a sacred mirror of Consciousness — passing from silent intuition (Para) to subtle thought (Pashyanti), mental phrasing (Madhyama), and spoken sound (Vaikhari).',
      },
    ],
    modernRelevance:
      'Hailed as the world’s first formal generative grammar (Panini-Backus Form in computer science) and a model of crystal-clear communication.',
  },

  'nirukta-shastra': {
    lineageAndEra:
      'Composed by Acharya Yaska (c. 7th–5th century BCE) as a luminous commentary on the ancient Vedic glossary Nighantu.',
    canonicalTexts:
      'Yaska’s Nirukta (12 Adhyayas + 2 Appendices), Nighantu (5 chapters of rare Vedic vocabulary), Durga’s commentary.',
    corePrinciples: [
      {
        concept: 'Dhatuja Etymology (Verbal Root Derivation)',
        sanskrit: 'नाम आख्यात उपसर्ग निपाताः',
        detail:
          'Analyzes all speech into four categories (nouns, verbs, prefixes, particles) and traces nouns back to living action-roots so archaic Vedic words reveal their dynamic meaning.',
      },
      {
        concept: 'Threefold Vedic Interpretation',
        sanskrit: 'अधिदैवत · अधियज्ञ · अध्यात्म',
        detail:
          'Shows how every Vedic hymn illuminates three layered dimensions simultaneously: cosmic natural powers, outer sacred ritual, and inner spiritual awakening.',
      },
      {
        concept: 'Sthanu Critique (Meaning Over Mechanical Repetition)',
        sanskrit: 'स्थाणुरयं भारहारः किलाभूत्',
        detail:
          'Yaska famously warns that one who recites scripture without understanding its meaning is like a tree stump carrying a load of sandalwood without smelling its fragrance.',
      },
    ],
    modernRelevance:
      'Encourages deep semantic understanding, root-level literacy, and reading wisdom texts thoughtfully rather than by rote.',
  },

  'jyotisha-shastra': {
    lineageAndEra:
      'Originating in Vedanga Jyotisha (Lagadha); expanded into Siddhanta astronomy & Hora traditions by Aryabhata, Varahamihira, Brahmagupta, Parashara, and Bhaskaracharya.',
    canonicalTexts:
      'Vedanga Jyotisha, Surya Siddhanta, Brihat Parashara Hora Shastra, Brihat Samhita, Aryabhatiya, Siddhanta Shiromani.',
    corePrinciples: [
      {
        concept: 'Three Skandhas (Siddhanta, Samhita, Hora)',
        sanskrit: 'सिद्धान्त · संहिता · होरा',
        detail:
          'Unites mathematical planetary astronomy (Siddhanta), seasonal/environmental cycles (Samhita), and contemplative time-guidance (Hora & Muhurta).',
      },
      {
        concept: 'Panchanga (Five Limbs of Sacred Time)',
        sanskrit: 'तिथि · वार · नक्षत्र · योग · करण',
        detail:
          'Tracks lunar phase, solar weekday, 27 lunar mansions (Nakshatras), luni-solar Yoga, and Karana to harmonize festivals, agriculture, and daily mindfulness with cosmic rhythms.',
      },
      {
        concept: 'Karma & Free Will Balance',
        sanskrit: 'दैवं पुरुषकारश्च',
        detail:
          'Classical Jyotisha acts as a lamp in darkness — revealing tendencies and opportune seasons while affirming that ethical effort (Purushartha) and grace uplift destiny.',
      },
    ],
    modernRelevance:
      'Preserves India’s rich astronomical heritage, luni-solar festival calendars, agricultural timekeeping, and reflective awareness of life’s seasons.',
  },

  'kalpa-shastra': {
    lineageAndEra:
      'Preserved across the Vedic schools of Baudhayana, Apastamba, Ashvalayana, Katyayana, Gobhila, and Paraskara — renowned both for sacred rites and ancient Indian geometry.',
    canonicalTexts:
      'Shrauta Sutras, Grihya Sutras, Dharma Sutras, and Shulba Sutras (Baudhayana, Apastamba, Katyayana, Manava).',
    corePrinciples: [
      {
        concept: 'Four Branches of Kalpa',
        sanskrit: 'श्रौत · गृह्य · धर्म · शुल्ब सूत्राणि',
        detail:
          'Covers public Vedic Yajnas (Shrauta), sixteen family rites of passage (Grihya Samskaras), civic ethics (Dharma), and altar geometry (Shulba).',
      },
      {
        concept: 'Shodasha Samskara (Sixteen Life Sanctifications)',
        sanskrit: 'षोडश संस्काराः',
        detail:
          'Celebrates every milestone from naming (Namakarana), first solid food (Annaprashana), and beginning education (Vidyarambha) to marriage (Vivaha) with community blessings.',
      },
      {
        concept: 'Shulba Geometry (Baudhayana’s Diagonal Theorem)',
        sanskrit: 'दीर्घचतुरस्रस्याक्ष्णया रज्जुः',
        detail:
          'Using taut measuring cords (Shulba), Baudhayana stated the Pythagorean diagonal relation, square-to-circle area transformations, and accurate approximations of √2.',
      },
    ],
    modernRelevance:
      'Sanctifies family milestones with gratitude, community bonding, and showcases India’s earliest geometric engineering.',
  },
};

export const SHASTRA_ADDITIONAL_EPISODES_A: Record<string, ScriptureEpisodeItem[]> = {
  'nyaya-shastra': [
    {
      title: 'Episode 3 · Smoke on the Mountain · The Five-Step Indian Syllogism in Action',
      sanskritHeading: 'पञ्चावयव न्यायः · Empirical Logic',
      narrative: [
        'In Nyaya classrooms, students mastered inference (Anumana) through a vivid landscape example: (1) Proposition: "That distant mountain has fire." (2) Reason: "Because it has rising smoke." (3) Universal Example: "Wherever there is smoke, there is fire, as in a kitchen hearth." (4) Application: "This mountain has smoke invariably linked to fire." (5) Conclusion: "Therefore, this mountain has fire."',
        'Notice how Nyaya insists on an observed real-world example (Drishtanta) inside every proof! Logic in India was never divorced from lived reality — it insisted that reason and real-world experience verify each other.',
      ],
      spiritualTakeaway:
        'Unite sharp logic with humble real-world observation so beliefs stay grounded in truth rather than assumption.',
    },
    {
      title: 'Episode 4 · Navya-Nyaya of Mithila · Precision Language for Clear Thought',
      sanskritHeading: 'नव्यन्याय परम्परा · Clarity of Mind',
      narrative: [
        'Centuries after Gautama, Acharya Gangesha Upadhyaya of Mithila founded Navya-Nyaya ("New Logic") with his monumental Tattvachintamani. Scholars traveled from Kashmir to Kanchipuram to learn its razor-sharp analytical vocabulary capable of expressing nuanced distinctions without ambiguity.',
        'Yet even the sharpest logicians bowed daily to Shiva and Narayana, remembering that clearing mental confusion exists ultimately to clear the path toward inner peace and liberation.',
      ],
      spiritualTakeaway:
        'Precision in thought and language is an act of respect toward truth and toward every listener.',
    },
  ],

  'vaisheshika-shastra': [
    {
      title: 'Episode 3 · Nine Eternal Substances · Mapping Space, Time, Mind & Soul',
      sanskritHeading: 'नव द्रव्याणि · Cosmic Architecture',
      narrative: [
        'Maharshi Kanada arranged the entire physical and mental cosmos into nine fundamental Substances (Dravyas): Earth, Water, Fire, Air, Akasha (Space/Ether), Kala (Time), Dik (Direction), Atman (Soul), and Manas (Mind).',
        'Strikingly, Kanada noticed that even though the infinite Soul is all-pervading, human beings experience only one focused thought at a time — proving the existence of an atomic inner instrument, the Mind (Manas), which channels attention from sense to sense like a focused beam.',
      ],
      spiritualTakeaway:
        'Because the mind handles one focused intention at a time, choosing where to place your attention shapes your entire inner world.',
    },
    {
      title: 'Episode 4 · Kanada’s Laws of Motion & Samavaya (Inseparable Connection)',
      sanskritHeading: 'वेगः संस्कारः · Laws of Motion',
      narrative: [
        'In the fifth chapter of the Vaisheshika Sutras, Kanada carefully analyzed motion (Karma), gravity (Gurutva causing objects to fall), fluidity (Dravatva), and momentum (Vega — an impressed force keeping an arrow flying until counteracted by air resistance and gravity).',
        'He also identified Samavaya (Inherence) — the intimate bond uniting cloth with its threads and fragrance with a flower — showing how wholes and parts exist in harmonious interdependence.',
      ],
      spiritualTakeaway:
        'Observing nature attentively reveals quiet order and harmony woven into every falling leaf and flowing stream.',
    },
  ],

  'samkhya-shastra': [
    {
      title: 'Episode 3 · The Dancer and the Witness · How Prakriti Frees Purusha',
      sanskritHeading: 'प्रकृति पुरुष विवेकः · Samkhya Karika 59–61',
      narrative: [
        'Ishvarakrishna paints one of India’s most graceful philosophical metaphors: Dynamic Nature (Prakriti) is like a devoted classical dancer performing a rich tapestry of colors, seasons, emotions, and melodies on the stage of life for the Witness (Purusha).',
        'The moment Purusha realizes "I have seen her dance — I am the peaceful Witness, not the passing drama of stress and ego," Prakriti bows gracefully and steps back, leaving the soul untouched in radiant freedom (Kaivalya).',
      ],
      spiritualTakeaway:
        'When you watch your emotions like a serene spectator rather than getting swept away, even stormy moods lose their grip.',
    },
    {
      title: 'Episode 4 · The Three Gunas as a Living Oil Lamp',
      sanskritHeading: 'त्रिगुण सामरस्यम् · Samkhya Karika 13',
      narrative: [
        'How can three seemingly opposite qualities — bright calm Sattva, active fiery Rajas, and heavy steady Tamas — work together to sustain life? Samkhya points to an ordinary earthen oil lamp: the oil, the cotton wick, and the flame appear opposed to one another, yet united in harmony they produce steady golden light.',
        'Similarly, healthy rest (Tamas), purposeful energy (Rajas), and clear awareness (Sattva) cooperate beautifully when guided toward clarity and service.',
      ],
      spiritualTakeaway:
        'Honor rest, channel active energy constructively, and let calm Sattva illuminate every decision.',
    },
  ],

  'yoga-shastra': [
    {
      title: 'Episode 3 · Chitta Prasadana · Four Keys to an Unshakeably Peaceful Heart',
      sanskritHeading: 'मैत्री करुणा मुदितोपेक्षाणाम् · Yoga Sutra 1.33',
      narrative: [
        'Before describing advanced Samadhi, Maharshi Patanjali gifts humanity four practical emotional keys to keep the heart crystal-clear every day: cultivate Maitri (warm friendliness) toward the happy, Karuna (active compassion) toward the suffering, Mudita (sincere joy) toward the virtuous, and Upeksha (calm equanimity) toward those acting foolishly.',
        'Practicing these four attitudes daily prevents jealousy, bitterness, cynicism, and anger from clouding the clear lake of consciousness.',
      ],
      spiritualTakeaway:
        'Rejoice sincerely in others’ happiness, comfort the hurting, and keep serene poise when provoked — peace follows immediately.',
    },
    {
      title: 'Episode 4 · Sthira Sukham Asanam · Ease and Steadiness as the Secret of Yoga',
      sanskritHeading: 'स्थिरसुखमासनम् · Yoga Sutra 2.46–48',
      narrative: [
        'In just three Sanskrit words — "Sthira-sukham asanam" — Patanjali defines true Yoga posture: steady, grounded stability united with gentle, unforced ease. When needless tension relaxes and the breath rests in the infinite (Ananta-samapatti), the dualities of heat and cold, praise and blame, cease to disturb the practitioner.',
        'Whether seated on a meditation cushion or walking through a busy workday, balancing steadiness with ease transforms every posture into living Yoga.',
      ],
      spiritualTakeaway:
        'True strength is never tense — unite quiet steadiness with relaxed ease in body, breath, and speech.',
    },
  ],

  'purva-mimamsa-shastra': [
    {
      title: 'Episode 3 · Six Keys of Accurate Reading (Shad-Linga) · India’s Science of Meaning',
      sanskritHeading: 'उपक्रमोपसंहारौ · Hermeneutic Discipline',
      narrative: [
        'Long before modern literary criticism or constitutional law, Purva Mimamsa scholars established six rigorous criteria for discovering the true intent of any text without cherry-picking isolated quotes: harmony between opening and closing (Upakrama-Upasamhara), consistent repetition (Abhyasa), unique contribution (Apurvata), stated benefit (Phala), illustrative praise (Arthavada), and logical support (Upapatti).',
        'Centuries later, Vedanta Acharyas and Indian Supreme Court jurists alike used Mimamsa principles to interpret complex scriptures and laws with fairness and coherence.',
      ],
      spiritualTakeaway:
        'Always read sacred teachings and human words in their complete context rather than isolating a single line.',
    },
    {
      title: 'Episode 4 · Yajna as Ecological & Social Reciprocity',
      sanskritHeading: 'इदं न मम · "Not Mine Alone"',
      narrative: [
        'At the climax of every Vedic offering in Mimamsa, the offerer speaks the humble words "Idam Na Mama" — "This offering is not for my selfish possession alone." Offering grain, ghee, hymns, and gratitude back to fire, rain, rivers, elders, and guests trains the heart out of hoarding into cosmic partnership.',
        'Daily life itself becomes a quiet Yajna whenever work is performed cleanly for the nourishment of family, society, and nature.',
      ],
      spiritualTakeaway:
        'Transform routine duties into sacred offerings by releasing small-minded possessiveness and serving the greater good.',
    },
  ],

  'vedanta-shastra': [
    {
      title: 'Episode 3 · One Summit, Luminous Paths · Advaita, Vishishtadvaita & Dvaita Harmony',
      sanskritHeading: 'प्रस्थानत्रयी समन्वयः · Living Vedanta',
      narrative: [
        'Across India’s centuries, towering saints interpreted the Brahma Sutras, Upanishads, and Bhagavad Gita from complementary spiritual perspectives: Adi Shankaracharya illuminated Non-Dual Advaita (the individual wave is nothing other than the infinite Ocean of Brahman); Sri Ramanujacharya revealed Vishishtadvaita (all souls and nature form the luminous living body of Sri Narayana); and Sri Madhvacharya sang Dvaita (eternal loving devotion of the soul serving the Supreme Lord).',
        'Far from contradicting one another, the famous verse attributed to Hanuman harmonizes all three: "When I see myself as the body, I am Your servant (Dvaita); as the living soul, I am Your part (Vishishtadvaita); as the pure Self, You and I are One (Advaita)."',
      ],
      spiritualTakeaway:
        'Respect every authentic path of devotion and wisdom — service, loving relationship, and non-dual union are stages of one sacred ascent.',
    },
    {
      title: 'Episode 4 · The Rope & the Snake · Awakening From Misperception Into Peace',
      sanskritHeading: 'रज्जुसर्प दृष्टान्तः · Direct Realization',
      narrative: [
        'In twilight dusk, a traveler sees a coiled rope on the path and panics, mistaking it for a venomous snake — heart racing, sweating in terror. Yet no stick, spell, or battle is needed to kill the snake: a single calm lamp reveals the truth, "It was always only a rope!"',
        'Similarly, Vedanta teaches that fear, unworthiness, and existential loneliness are like that twilight snake; the gentle lamp of Self-knowledge reveals that you were always whole, luminous, and resting in Brahman.',
      ],
      spiritualTakeaway:
        'You do not need to fight shadows in the dark — switch on the quiet lamp of clear awareness, and illusion vanishes effortlessly.',
    },
  ],

  'shiksha-shastra': [
    {
      title: 'Episode 3 · How Vedic Recitation Survived Three Thousand Years Unbroken',
      sanskritHeading: 'जटा घन पाठ पद्धतिः · Oral Preservation',
      narrative: [
        'Long before printing presses or audio recordings, Vedic Shiksha masters engineered mathematical recitation patterns — Pada, Krama, Jata, and Ghana Patha — weaving adjacent words forward and backward like interlocking golden links. If even a single short vowel or pitch accent slipped, the error stood out instantly.',
        'Because of Shiksha’s loving precision, the Rigveda chanted today in Kanchipuram, Varanasi, and Udupi preserves the exact tonal cadence revealed to the ancient Rishis.',
      ],
      spiritualTakeaway:
        'Careful attention to small details preserves priceless wisdom across generations.',
    },
    {
      title: 'Episode 4 · The Tigress Carrying Her Cub · Gentle Precision in Speech',
      sanskritHeading: 'व्याघ्री यथा हरेत्पुत्रान् · Paniniya Shiksha 25',
      narrative: [
        'Paniniya Shiksha gives a charming image for how a sacred syllable should be spoken: "Like a mother tigress carrying her cub gently between her teeth — neither biting so hard that she hurts it, nor holding so loosely that she drops it."',
        'Chanting and everyday conversation alike become healing music when neither rushed nor stiff, neither mumbled nor harsh, but clear, warm, and unhurried.',
      ],
      spiritualTakeaway:
        'Speak and chant with balanced gentleness — neither harsh nor careless — so your voice carries calm clarity.',
    },
  ],

  'chandas-shastra': [
    {
      title: 'Episode 3 · Acharya Pingala’s Binary Code & Mount Meru Triangle',
      sanskritHeading: 'लघु गुरु प्रस्तारः · Ancient Combinatorics',
      narrative: [
        'Around the 3rd century BCE, Acharya Pingala systematically mapped all possible patterns of short (Laghu) and long (Guru) syllables for any verse length. In doing so, he discovered binary numbering (Prastara), fast exponentiation, and Meru Prastara — the symmetrical number triangle known in the West centuries later as Pascal’s Triangle!',
        'Poetry and mathematics were never rival subjects in ancient India; musicians, poets, and mathematicians danced together in Chandas.',
      ],
      spiritualTakeaway:
        'Beauty and mathematical precision belong together — rhythm harmonizes both intellect and heart.',
    },
    {
      title: 'Episode 4 · Heartbeat of Sacred Meters · Gayatri to Shardulavikridita',
      sanskritHeading: 'छन्दः पादौ तु वेदस्य · Breath & Rhythm',
      narrative: [
        'Called the "two feet of the Veda," Chandas regulates the natural breath of the reciter. The brisk, sunlit 24-syllable Gayatri meter awakens dawn alertness; the steady 32-syllable Anushtubh carries the vast narratives of the Ramayana, Mahabharata, and Bhagavad Gita; and stately classical meters like Mandakranta ("slow-stepping") evoke longing and majesty.',
      ],
      spiritualTakeaway:
        'Chanting in traditional meter naturally steadies the breath and soothes the nervous system.',
    },
  ],

  'vyakarana-shastra': [
    {
      title: 'Episode 3 · Fourteen Beats of Shiva’s Damaru · Birth of the Maheshvara Sutras',
      sanskritHeading: 'नृत्तावसाने नटराजराजः · Cosmic Grammar',
      narrative: [
        'Sacred legend recounts that at the close of Lord Nataraja’s cosmic dance in Chidambaram, He struck His Damaru drum fourteen times to bless the gathered sages Sanaka and Panini. From those fourteen crisp rhythmic sound-sets arose the Maheshvara Sutras — allowing Panini to compress the entire grammar of Sanskrit into under 4,000 crystalline rules.',
        'Linguists today marvel that Panini’s rule-engine anticipated formal computer syntax and context-sensitive grammars by over two thousand years.',
      ],
      spiritualTakeaway:
        'Clean, well-structured language reflects a clear, harmonious mind.',
    },
    {
      title: 'Episode 4 · Four Levels of Speech · From Silent Intuition to Spoken Word',
      sanskritHeading: 'परा · पश्यन्ती · मध्यमा · वैखरी',
      narrative: [
        'Grammarian-philosopher Bhartrihari revealed that audible words (Vaikhari) are only the outermost tip of speech. Before a word reaches the lips, it forms as mental phrasing (Madhyama), earlier as a luminous whole flash of insight (Pashyanti), and deepest of all as pure silent Consciousness (Para Vak) resting in the heart.',
      ],
      spiritualTakeaway:
        'Pause briefly before speaking so your words rise from silent clarity rather than reactive noise.',
    },
  ],

  'nirukta-shastra': [
    {
      title: 'Episode 3 · Beyond Blind Recitation · Acharya Yaska’s Plea for Understanding',
      sanskritHeading: 'अर्थज्ञ इत्सकलं भद्रमश्नुते · Nirukta 1.18',
      narrative: [
        'In a wonderfully candid passage, Acharya Yaska answered critics who claimed Vedic mantras were too ancient to decipher. He declared that someone who chants words mechanically without seeking their meaning is like a dry post carrying fragrant weight — whereas one who contemplates the inner meaning enjoys every blessing of wisdom.',
        'Yaska’s method of tracing words like Agni ("foremost leader"), Surya ("inspirer of life"), and Rudra ("remover of tears") revealed living poetry hidden inside ancient syllables.',
      ],
      spiritualTakeaway:
        'Always pair devotion with curiosity — understanding the deeper meaning of a prayer multiplies its power in your heart.',
    },
    {
      title: 'Episode 4 · Three Windows Into One Hymn · Cosmic, Ritual & Inner Meaning',
      sanskritHeading: 'त्रैविध्य अर्थदर्शनम्',
      narrative: [
        'Nirukta taught India how to read sacred hymns multi-dimensionally: Surya is simultaneously the physical Sun warming the earth (Adhidaivata), the auspicious timing of dawn prayer (Adhiyajna), and the illuminating Intellect shining inside the human heart (Adhyatma).',
      ],
      spiritualTakeaway:
        'Every wonder in outer nature mirrors a sacred power quietly awake inside human consciousness.',
    },
  ],

  'jyotisha-shastra': [
    {
      title: 'Episode 3 · Eye of the Veda · Aryabhata, Varahamihira & Indian Astronomy',
      sanskritHeading: 'ज्योतिषामयनं चक्षुः · Celestial Mathematics',
      narrative: [
        'Called the "Eyes of the Veda," Jyotisha inspired some of humanity’s finest early astronomers. Aryabhata calculated Earth’s axial rotation, accurately explained lunar and solar eclipses as celestial shadows, and computed π to four decimal places; Varahamihira’s Brihat Samhita synthesized astronomy, meteorology, hydrology, and botany into one encyclopedic guide.',
      ],
      spiritualTakeaway:
        'Gazing thoughtfully at the sky unites scientific wonder with humble reverence for cosmic time.',
    },
    {
      title: 'Episode 4 · Living in Tune With the Panchanga & Sacred Seasons',
      sanskritHeading: 'पञ्चाङ्ग समयज्ञानम् · Rhythm of Dharma',
      narrative: [
        'Through the five limbs of the Panchanga — Tithi (lunar phase), Vara (weekday), Nakshatra (star mansion), Yoga, and Karana — Jyotisha turns ordinary calendar days into mindful milestones. Ekadashi fasting, Purnima meditation, Sankranti gratitude, and Uttarayana renewal keep families aligned with sun, moon, and seasonal balance.',
      ],
      spiritualTakeaway:
        'Honor the natural cycles of dawn, season, and lunar rhythm rather than rushing blindly through mechanical time.',
    },
  ],

  'kalpa-shastra': [
    {
      title: 'Episode 3 · Baudhayana’s Sacred Cord · Geometry Born on the Yajna Altar',
      sanskritHeading: 'शुल्बसूत्र गणितम् · Precision & Sacred Space',
      narrative: [
        'To construct falcon-shaped, lotus-shaped, and square fire altars of identical exact area using only wooden pegs and measuring cords (Shulba), Rishis Baudhayana and Apastamba discovered profound geometric truths — stating clearly centuries before Pythagoras that "the diagonal of a rectangle produces the combined areas of both its sides."',
        'Sacred geometry turned architecture and mathematics into meditative precision.',
      ],
      spiritualTakeaway:
        'Craftsmanship, measurement, and precision become spiritual offerings when done with mindful care.',
    },
    {
      title: 'Episode 4 · Sixteen Samskaras · Blessing Every Chapter of Human Life',
      sanskritHeading: 'गृह्यसूत्र संस्काराः · Sacred Family Life',
      narrative: [
        'Through the Grihya Sutras, Kalpa brings Vedic warmth directly into the family home: welcoming a newborn with honey and whispered blessings (Jatakarma), celebrating a child’s first steps into learning (Vidyarambha), honoring marriage as seven shared steps of friendship (Saptapadi), and remembering ancestors with gratitude (Shraddha).',
      ],
      spiritualTakeaway:
        'Mark life’s transitions with gratitude, community, and blessing so every milestone becomes sacred memory.',
    },
  ],
};
