import type { ScriptureFullStudy } from './vedasUpanishadsEpisodes';

export const SHASTRAS_STUDIES: Record<string, ScriptureFullStudy> = {
  /* ===================== 1. SHAD DARSHANAS (6) ===================== */
  'nyaya-shastra': {
    introNote:
      'Founded by Maharshi Akshapada Gautama through the Nyaya Sutras — India’s luminous science of valid reasoning, debate ethics, and clear perception serving spiritual liberation (Apavarga).',
    episodes: [
      {
        title: 'Episode 1 · Maharshi Gautama’s Four Pillars of Valid Knowledge (Pramanas)',
        sanskritHeading: 'प्रमाण मीमांसा · Direct Logic Toward Truth',
        narrative: [
          'In classical Indian debates held in royal halls and forest academies, Maharshi Gautama established a rigorous yet compassionate compass for distinguishing truth from illusion: four Pramanas — Pratyaksha (direct observation), Anumana (sound inference, illustrated by deducing fire upon a misty mountain from rising smoke), Upamana (analogy), and Shabda (trustworthy testimony).',
          'Far from dry argument, Nyaya declares its supreme purpose right in Sutra 1.1.1: dispelling false assumptions (Mithya Jnana) removes anger and craving, leading directly to inner peace and liberation (Nihshreyasa).',
        ],
        spiritualTakeaway:
          'Clear thinking and honest evidence are sacred allies of spiritual freedom.',
      },
      {
        title: 'Episode 2 · Vada vs. Vitanda · The Noble Ethics of Truth-Seeking Dialogue',
        sanskritHeading: 'वाद संवाद नीतिः · Disagreement Without Ego',
        narrative: [
          'Nyaya distinguishes sharply between Vada (collaborative truth-seeking dialogue between teacher and student or honest scholars) and Jalpa/Vitanda (ego-driven wrangling merely to win). By training minds to spot logical fallacies (Hetvabhasa) calmly without personal hostility, Nyaya elevated Indian scholarship to legendary rigor.',
        ],
        spiritualTakeaway:
          'Debate to discover truth together, never merely to defeat another person.',
      },
    ],
    shlokas: [
      {
        citation: 'Nyaya Sutra 1.1.1',
        title: 'Knowledge of Truth Leads to Supreme Good',
        sanskrit:
          'प्रमाणप्रमेयसंशयप्रयोजनदृष्टान्तसिद्धान्तावयवतर्कनिर्णयवादजल्पवितण्डाहेत्वाभासच्छलजातिनिग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥',
        transliteration:
          'pramāṇa-prameya-saṁśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-cchala-jāti-nigraha-sthānānāṁ tattva-jñānān niḥśreyasādhigamaḥ ||',
        meaning:
          'Through accurate understanding of the sixteen categories of valid inquiry, evidence, and reasoned dialogue, one attains the Supreme Good (Liberation).',
      },
      {
        citation: 'Nyaya Sutra 1.1.2',
        title: 'Ending Falsehood Ends Sorrow',
        sanskrit:
          'दुःखजन्मप्रवृत्तिदोषमिथ्याज्ञानानामुत्तरोत्तरापाये तदनन्तरापायादपवर्गः ॥',
        transliteration:
          'duḥkha-janma-pravṛtti-doṣa-mithyā-jñānānām uttarottarāpāye tad-anantarāpāyād apavargaḥ ||',
        meaning:
          'When false knowledge dissolves, inner flaws vanish; when flaws vanish, compulsive action, rebirth, and sorrow cease — that is Liberation (Apavarga).',
      },
      {
        citation: 'Nyaya Sutra 1.1.3',
        title: 'The Four Valid Means of Knowing',
        sanskrit:
          'प्रत्यक्षानुमानोपमानशब्दाः प्रमाणानि ॥',
        transliteration:
          'pratyakṣānumānopamāna-śabdāḥ pramāṇāni ||',
        meaning:
          'Direct perception, sound inference, comparison, and trustworthy testimony are the four valid means of knowledge.',
      },
    ],
  },

  'vaisheshika-shastra': {
    introNote:
      'Authored by Maharshi Kanada — the visionary sage who formulated atomic theory (Parama-Anu) and the six fundamental categories of physical and metaphysical reality millennia ago.',
    episodes: [
      {
        title: 'Episode 1 · Maharshi Kanada & the Discovery of Paramanu (Indivisible Atoms)',
        sanskritHeading: 'परमाणु सिद्धान्तः · Ancient Indian Physics',
        narrative: [
          'Tradition relates that Sage Kashyapa earned the affectionate name "Kanada" ("eater of tiny grains") both for his humble asceticism and his piercing contemplation of the smallest indivisible building blocks of matter. Breaking a morsel of food in thought again and again until no further division was possible, Kanada intuited Paramanu (atoms) combining in dyads and triads to form earth, water, fire, and air.',
        ],
        spiritualTakeaway:
          'Deep contemplative stillness uncovers subtle laws governing both the outer atom and inner Dharma.',
      },
      {
        title: 'Episode 2 · Abhyudaya & Nihshreyasa · Prosperity United With Liberation',
        sanskritHeading: 'अभ्युदय एवं निःश्रेयस धर्मः · Vaisheshika Sutra 1.1.2',
        narrative: [
          'Kanada opens his treatise with one of Sanātana Dharma’s grandest definitions of Dharma itself: "Yato’bhyudaya-nihshreyasa-siddhih sa Dharmah — That which brings both worldly flourishing (Abhyudaya) and supreme spiritual liberation (Nihshreyasa) is true Dharma."',
        ],
        spiritualTakeaway:
          'True spirituality honors both dignified material flourishing and inner freedom.',
      },
    ],
    shlokas: [
      {
        citation: 'Vaisheshika Sutra 1.1.2',
        title: 'Kanada’s Timeless Definition of Dharma',
        sanskrit:
          'यतोऽभ्युदयनिःश्रेयससिद्धिः स धर्मः ॥',
        transliteration:
          'yato’bhyudaya-niḥśreyasa-siddhiḥ sa dharmaḥ ||',
        meaning:
          'That from which arise both worldly flourishing (Abhyudaya) and supreme spiritual liberation (Nihshreyasa) is verily Dharma.',
      },
      {
        citation: 'Vaisheshika Sutra 1.1.4',
        title: 'The Six Fundamental Categories (Padarthas)',
        sanskrit:
          'धर्मविशेषप्रसूताद्द्रव्यगुणकर्मसामान्यविशेषसमवायानां पदार्थानां साधर्म्यवैधर्म्याभ्यां तत्त्वज्ञानान्निःश्रेयसम् ॥',
        transliteration:
          'dharma-viśeṣa-prasūtād dravya-guṇa-karma-sāmānya-viśeṣa-samavāyānāṁ padārthānāṁ sādharmya-vaidharmyābhyāṁ tattva-jñānān niḥśreyasam ||',
        meaning:
          'Supreme freedom arises from clear insight into substance, quality, action, generality, particularity, and inherence.',
      },
      {
        citation: 'Vaisheshika Sutra 7.1.20',
        title: 'Eternal Nature of Ultimate Atoms',
        sanskrit:
          'नित्यं परिमण्डलम् ॥',
        transliteration:
          'nityaṁ parimaṇḍalam ||',
        meaning:
          'The subtle spherical ultimate atom (Paramanu) is eternal and indivisible.',
      },
    ],
  },

  'samkhya-shastra': {
    introNote:
      'Expounded by Maharshi Kapila (and codified in Ishvarakrishna’s Samkhya Karika), mapping the twenty-five Tattvas of creation and liberating Pure Consciousness (Purusha) from misidentification with Nature (Prakriti).',
    episodes: [
      {
        title: 'Episode 1 · Sage Kapila Teaching His Mother Devahuti the 25 Tattvas',
        sanskritHeading: 'कपिल-देवहूति संवादः · Purusha & Prakriti',
        narrative: [
          'In one of India’s most tender philosophical episodes (preserved across Samkhya lore and the Bhagavata Purana), Maharshi Kapila gently answers his mother Devahuti’s longing for peace beyond sorrow. Unfolding the twenty-five Tattvas — from silent Purusha (Pure Witness) and vibrant Prakriti (dynamic Nature woven of Sattva, Rajas, and Tamas) down through Buddhi, Ahamkara, Manas, senses, and elements — Kapila reveals how all suffering stems from mistaking the changeless Witness for the changing mind-body.',
        ],
        spiritualTakeaway:
          'Suffering loosens the instant you realize you are the peaceful Witness (Purusha), not the passing storm.',
      },
      {
        title: 'Episode 2 · The Parable of the Dancer & the Spectator (Kaivalya)',
        sanskritHeading: 'नर्तकी दृष्टान्तः · Samkhya Karika 59',
        narrative: [
          'Just as a graceful classical dancer retires quietly from the stage once she has presented her complete performance to the attentive audience, Prakriti steps gently back the moment Purusha sees her clearly with non-attached discernment — leaving the soul shining in effortless freedom (Kaivalya).',
        ],
        spiritualTakeaway:
          'Awareness itself — without force or struggle — liberates the heart from compulsive patterns.',
      },
    ],
    shlokas: [
      {
        citation: 'Samkhya Karika 1',
        title: 'Inquiry Into Freedom From Threefold Suffering',
        sanskrit:
          'दुःखत्रयाभिघाताज्जिज्ञासा तदपघातके हेतौ ।\nदृष्टे सापार्था चेन्नैकान्तात्यन्ततोऽभावात् ॥',
        transliteration:
          'duḥkha-trayābhighātāj jijñāsā tad-apaghātake hetau |\ndṛṣṭe sāpārthā cen naikāntātyantato’bhāvāt ||',
        meaning:
          'Struck by the three kinds of human suffering (inner, external, and cosmic), arises the sincere inquiry into its complete and permanent removal.',
      },
      {
        citation: 'Samkhya Karika 13',
        title: 'The Three Gunas of Prakriti',
        sanskrit:
          'सत्त्वं लघु प्रकाशकमिष्टमुपष्टम्भकं चलं च रजः ।\nगुरु वरणकमेव तमः प्रदीपवच्चार्थतो वृत्तिः ॥',
        transliteration:
          'sattvaṁ laghu prakāśakam iṣṭam upaṣṭambhakaṁ calaṁ ca rajaḥ |\nguru varaṇakam eva tamaḥ pradīpavac cārthato vṛttiḥ ||',
        meaning:
          'Sattva is buoyant and illuminating; Rajas is dynamic and stimulating; Tamas is heavy and veiling — yet like oil, wick, and flame in one lamp, all three cooperate for the soul’s awakening.',
      },
      {
        citation: 'Samkhya Karika 64',
        title: 'I Am Neither Bound Nor Possessed',
        sanskrit:
          'एवं तत्त्वाभ्यासान्नास्मि न मे नाहमित्यपरिशेषम् ।\nअविपर्ययाद्विशुद्धं केवलमुत्पद्यते ज्ञानम् ॥',
        transliteration:
          'evaṁ tattvābhyāsān nāsmi na me nāham ity apariśeṣam |\naviparyayād viśuddhaṁ kevalam utpadyate jñānam ||',
        meaning:
          'Through steady contemplation of truth dawns pure, spotless, absolute knowledge free from narrow ego-clinging.',
      },
    ],
  },

  'yoga-shastra': {
    introNote:
      'Codified by Maharshi Patanjali in 196 jewel-like Yoga Sutras — the world’s premier handbook on quieting mental turbulence (Chitta Vritti Nirodha) through the Eight Limbs of Ashtanga Yoga.',
    episodes: [
      {
        title: 'Episode 1 · Stilling the Ripples of the Mind Lake (Chitta Vritti Nirodha)',
        sanskritHeading: 'समाधि पादः · Yoga Sutras 1.1–1.14',
        narrative: [
          'Opening with the crisp summons "Atha Yoganushasanam — Now begins the living discipline of Yoga," Patanjali defines Yoga in four unforgettable Sanskrit words: "Yogash Chitta-Vritti-Nirodhah" — stilling the restless eddies of the mind. Just as a crystal lake reveals the gleaming jewels resting on its bed only when wind-ripples subside, the Seer abides in their own serene brilliance the moment mental chatter grows still.',
          'Echoing the Bhagavad Gita, Patanjali teaches the twin wings of mastery: consistent, joyful Practice (Abhyasa) nourished over a long time with reverence, paired with serene Letting Go (Vairagya).',
        ],
        spiritualTakeaway:
          'Peace is not something you build from scratch — it shines naturally when restless ripples subside.',
      },
      {
        title: 'Episode 2 · The Eight Limbs (Ashtanga) & the Four Keys to a Serene Heart',
        sanskritHeading: 'अष्टाङ्ग योग एवं चित्तप्रसादनम् · Sutras 1.33 & 2.29',
        narrative: [
          'Before teaching a single posture or breath technique, Patanjali grounds Yoga in five universal ethical vows (Yamas: Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha) and five inner observances (Niyamas: purity, contentment, discipline, study, and surrender). Above all shines Sutra 1.33 — the four golden keys to emotional peace: friendliness toward the happy, compassion toward the suffering, joy for the virtuous, and calm equanimity toward the unkind.',
        ],
        spiritualTakeaway:
          'Cultivate friendliness, compassion, appreciative joy, and calm poise — your mind becomes instantly clear.',
      },
    ],
    shlokas: [
      {
        citation: 'Patanjali Yoga Sutra 1.2–3',
        title: 'Yoga Is Stilling the Mind’s Ripples',
        sanskrit:
          'योगश्चित्तवृत्तिनिरोधः ।\nतदा द्रष्टुः स्वरूपेऽवस्थानम् ॥',
        transliteration:
          'yogaś citta-vṛtti-nirodhaḥ |\ntadā draṣṭuḥ svarūpe’vasthānam ||',
        meaning:
          'Yoga is the tranquil quieting of the fluctuating ripples of the mind; then the Seer rests effortlessly in their own true radiant nature.',
      },
      {
        citation: 'Patanjali Yoga Sutra 1.33',
        title: 'Four Keys to a Serene Mind (Chitta Prasadana)',
        sanskrit:
          'मैत्रीकरुणामुदितोपेक्षाणां सुखदुःखपुण्यापुण्यविषयाणां भावनात्तश्चित्तप्रसादनम् ॥',
        transliteration:
          'maitrī-karuṇā-muditopekṣāṇāṁ sukha-duḥkha-puṇyāpuṇya-viṣayāṇāṁ bhāvanātaś citta-prasādanam ||',
        meaning:
          'By cultivating friendliness toward the joyful, compassion toward the suffering, delight in the virtuous, and calm equanimity toward the flawed, the mind becomes luminous and serene.',
      },
      {
        citation: 'Patanjali Yoga Sutra 2.46',
        title: 'Sthira Sukham Asanam · Steady & Comfortable Posture',
        sanskrit:
          'स्थिरसुखमासनम् ॥',
        transliteration:
          'sthira-sukham āsanam ||',
        meaning:
          'Posture should be steady, grounded, and filled with ease.',
      },
    ],
  },

  'purva-mimamsa-shastra': {
    introNote:
      'Founded by Maharshi Jaimini — the masterful science of Vedic hermeneutics, linguistic precision, and sacred Dharma action whose interpretive rules still shape classical Indian jurisprudence.',
    episodes: [
      {
        title: 'Episode 1 · Maharshi Jaimini’s Inquiry Into Dharma (Athato Dharma Jijnasa)',
        sanskritHeading: 'धर्म जिज्ञासा · Mimamsa Sutras 1.1',
        narrative: [
          'Opening with "Athato Dharma Jijnasa — Now therefore begins the inquiry into Dharma," Jaimini demonstrates that sacred texts must be interpreted with disciplined context, consistency, and purpose rather than cherry-picked whims. Through six principles of textual interpretation (Shruti, Linga, Vakya, Prakarana, Sthana, Samakhya), Mimamsa became the gold standard of Indian legal and philosophical reasoning.',
        ],
        spiritualTakeaway:
          'Read sacred wisdom in full context with reverence, discipline, and practical responsibility.',
      },
      {
        title: 'Episode 2 · Apurva & Nishkama Yajna · How Noble Action Shapes Subtle Harmony',
        sanskritHeading: 'अपूर्व सिद्धान्त एवं यज्ञ भावना',
        narrative: [
          'Explaining how selfless sacred acts generate a subtle unseen spiritual potency (Apurva) that matures into harmony long after the physical act ends, Mimamsa honors ethical duty performed for its own righteousness — bridging naturally into Karma Yoga.',
        ],
        spiritualTakeaway:
          'Every honest, selfless deed leaves an enduring invisible resonance of grace.',
      },
    ],
    shlokas: [
      {
        citation: 'Jaimini Mimamsa Sutra 1.1.1',
        title: 'The Inquiry Into Sacred Duty',
        sanskrit:
          'अथातो धर्मजिज्ञासा ॥',
        transliteration:
          'athāto dharma-jijñāsā ||',
        meaning:
          'Now, therefore, begins the earnest inquiry into Dharma (righteous duty).',
      },
      {
        citation: 'Jaimini Mimamsa Sutra 1.1.2',
        title: 'Dharma Illuminated by Sacred Injunction',
        sanskrit:
          'चोदनालक्षणोऽर्थो धर्मः ॥',
        transliteration:
          'codanā-lakṣaṇo’rtho dharmaḥ ||',
        meaning:
          'Dharma is that supreme beneficial good revealed and inspired by Vedic wisdom.',
      },
      {
        citation: 'Mimamsa Maxim',
        title: 'Dharma Protects Its Protector',
        sanskrit:
          'धर्मो रक्षति रक्षितः ॥',
        transliteration:
          'dharmo rakṣati rakṣitaḥ ||',
        meaning:
          'Dharma lovingly protects the one who protects and lives by Dharma.',
      },
    ],
  },

  'vedanta-shastra': {
    introNote:
      'Crowned by the Prasthanatrayi (Upanishads, Bhagavad Gita, and Badarayana Vyasa’s Brahma Sutras) and illuminated by Adi Shankaracharya (Advaita), Ramanujacharya (Vishishtadvaita), and Madhvacharya (Dvaita).',
    episodes: [
      {
        title: 'Episode 1 · Maharshi Badarayana’s Brahma Sutras · Harmonizing All Upanishads',
        sanskritHeading: 'अथातो ब्रह्मजिज्ञासा · Brahma Sutra 1.1.1–4',
        narrative: [
          'In 555 razor-sharp aphorisms, Maharshi Badarayana (Veda Vyasa) wove every Upanishad into a single cohesive tapestry opening with "Athato Brahma Jijnasa — Now therefore begins the inquiry into Brahman." Defining Brahman as That from which the entire cosmos originates, abides, and dissolves (Janmadyasya Yatah), Vedanta crowns Sanātana philosophy with direct, joyful Self-realization.',
        ],
        spiritualTakeaway:
          'Inquiry into Brahman is the joyous quest to discover your own limitless Source.',
      },
      {
        title: 'Episode 2 · The Three Great Acharyas · Advaita, Vishishtadvaita & Dvaita',
        sanskritHeading: 'वेदान्त त्रिवेणी · Non-Dual, Qualified & Devotional Realization',
        narrative: [
          'Across India’s centuries blossomed three majestic Vedanta lineages sharing the exact same Upanishads: Adi Shankaracharya’s Advaita ("Brahman alone is Real; the soul is non-different from Brahman"), Shri Ramanujacharya’s Vishishtadvaita (living souls and nature as the luminous body of loving Narayana), and Shri Madhvacharya’s Dvaita (eternal loving service of the soul to Supreme Hari). Together they form a golden spectrum honoring every seeker’s temperament.',
        ],
        spiritualTakeaway:
          'Whether realizing non-dual Oneness or offering eternal loving devotion, every Vedanta river flows to the same Infinite Ocean.',
      },
    ],
    shlokas: [
      {
        citation: 'Brahma Sutra 1.1.1–2',
        title: 'The Inquiry Into Supreme Brahman',
        sanskrit:
          'अथातो ब्रह्मजिज्ञासा ।\nजन्माद्यस्य यतः ॥',
        transliteration:
          'athāto brahma-jijñāsā |\njanmādy asya yataḥ ||',
        meaning:
          'Now therefore begins the inquiry into Brahman — That from which the origin, sustenance, and dissolution of this universe proceed.',
      },
      {
        citation: 'Adi Shankaracharya · Half-Verse Essence of Advaita',
        title: 'Brahma Satyam Jagan Mithya',
        sanskrit:
          'श्लोकार्धेन प्रवक्ष्यामि यदुक्तं ग्रन्थकोटिभिः ।\nब्रह्म सत्यं जगन्मिथ्या जीवो ब्रह्मैव नापरः ॥',
        transliteration:
          'ślokārdhena pravakṣyāmi yad uktaṁ grantha-koṭibhiḥ |\nbrahma satyaṁ jagan mithyā jīvo brahmaiva nāparaḥ ||',
        meaning:
          'In half a verse I declare what ten million volumes teach: Brahman alone is absolute Reality; the shifting world is appearance; the individual Soul is verily Brahman and nothing other.',
      },
      {
        citation: 'Brahma Sutra 4.4.22',
        title: 'Anavrittih Shabdat · Eternal Freedom',
        sanskrit:
          'अनावृत्तिः शब्दादनावृत्तिः शब्दात् ॥',
        transliteration:
          'anāvṛttiḥ śabdād anāvṛttiḥ śabdāt ||',
        meaning:
          'There is no return to bondage, as declared by sacred scripture — truly no return to sorrow!',
      },
    ],
  },

  /* ===================== 2. SHAD VEDANGAS (6) ===================== */
  'shiksha-shastra': {
    introNote:
      'The Vedanga of Phonetics & Acoustic Precision (Paniniya & Taittiriya Shiksha), preserving exact Vedic chant pronunciation, pitch accents (Udatta, Anudatta, Svarita), and resonant breath across millennia.',
    episodes: [
      {
        title: 'Episode 1 · The Science of Sacred Sound & Unbroken Oral Preservation',
        sanskritHeading: 'शिक्षा वल्ली · Six Elements of Sacred Pronunciation',
        narrative: [
          'Long before digital recordings existed, Shiksha Shastra preserved the exact syllables and musical pitch of the Vedas without losing a single accent over thousands of years. Analyzing six acoustic pillars — Varnah (letters), Svarah (pitch), Matra (duration), Balam (effort), Sama (evenness), and Santana (continuity) — Shiksha revealed how speech emerges from breath, chest, throat, palate, and lips in sacred vibration.',
        ],
        spiritualTakeaway:
          'Speak and chant with clear, unhurried breath — sound shapes the quiet atmosphere of your mind.',
      },
      {
        title: 'Episode 2 · Treating Every Mantra With the Tenderness of a Mother Tigress',
        sanskritHeading: 'व्याघ्री दृष्टान्तः · Paniniya Shiksha',
        narrative: [
          'Paniniya Shiksha offers an unforgettable simile for chanting: hold each Sanskrit syllable like a mother tigress carries her newborn cub between her teeth — firm enough never to drop it, yet gentle enough never to hurt it.',
        ],
        spiritualTakeaway:
          'True discipline combines crisp precision with gentle care.',
      },
    ],
    shlokas: [
      {
        citation: 'Taittiriya Upanishad 1.2 (Shiksha)',
        title: 'The Six Pillars of Vedic Phonetics',
        sanskrit:
          'शिक्षां व्याख्यास्यामः । वर्णः स्वरः । मात्रा बलम् । साम सन्तानः । इत्युक्तः शिक्षाध्यायः ॥',
        transliteration:
          'śikṣāṁ vyākhyāsyāmaḥ | varṇaḥ svaraḥ | mātrā balam | sāma santānaḥ | ity uktaḥ śikṣādhyāyaḥ ||',
        meaning:
          'We now expound Shiksha (Phonetics): sound-letters, pitch accents, vowel duration, vocal articulation, melody, and seamless continuity.',
      },
      {
        citation: 'Paniniya Shiksha 25',
        title: 'Like a Mother Tigress Carrying Her Cub',
        sanskrit:
          'व्याघ्री यथा हरेत्पुत्रान्दंष्ट्राभ्यां न च पीडयेत् ।\nभीता पतनभेदाभ्यां तद्वद्वर्णान्प्रयोजयेत् ॥',
        transliteration:
          'vyāghrī yathā haret putrān daṁṣṭrābhyāṁ na ca pīḍayet |\nbhītā patana-bhedābhyāṁ tadvad varṇān prayojayet ||',
        meaning:
          'Just as a mother tigress carries her cubs gently yet firmly in her jaws, guarding against both dropping and bruising them, so should one articulate every sacred syllable.',
      },
      {
        citation: 'Paniniya Shiksha 32',
        title: 'Sweet, Clear & Measured Chanting',
        sanskrit:
          'माधुर्यमक्षरव्यक्तिः पदच्छेदस्तु सुस्वरः ।\nधैर्यं लयसमर्थं च षडेते पाठका गुणाः ॥',
        transliteration:
          'mādhuryam akṣara-vyaktiḥ pada-cchedas tu su-svaraḥ |\ndhairyaṁ laya-samarthaṁ ca ṣaḍ ete pāṭhakā guṇāḥ ||',
        meaning:
          'Sweetness, clarity of syllables, proper word phrasing, harmonious pitch, composure, and rhythmic poise are the six graces of a sacred reciter.',
      },
    ],
  },

  'chandas-shastra': {
    introNote:
      'Composed by Acharya Pingala — the poetic science of Vedic & classical prosody (Gayatri, Anushtubh, Trishtubh) that also discovered binary notation (Laghu-Guru) and Meru Prastara (Pascal’s Triangle) over two millennia ago.',
    episodes: [
      {
        title: 'Episode 1 · Acharya Pingala’s Meru Prastara & Binary Prosody',
        sanskritHeading: 'मेरु प्रस्तार एवं लघु-गुरु गणितम्',
        narrative: [
          'Mapping every possible poetic rhythm of light (Laghu) and heavy (Guru) syllables, Acharya Pingala invented a binary numbering system and constructed the "Meru Prastara" — a geometric mountain of numbers identical to what Europe named Pascal’s Triangle 1,800 years later — alongside the Matrameru sequence (Fibonacci numbers) explored by Virahanka and Hemachandra.',
        ],
        spiritualTakeaway:
          'Poetry and mathematics dance together to the same cosmic heartbeat.',
      },
      {
        title: 'Episode 2 · Sacred Meters · From 24-Syllable Gayatri to 32-Syllable Anushtubh',
        sanskritHeading: 'गायत्री एवं अनुष्टुभ् छन्दः',
        narrative: [
          'Vedic Rishis called Chandas the "feet of the Veda" — because rhythm carries wisdom effortlessly across centuries. Whether the radiant 24-syllable Gayatri or the flowing 32-syllable Anushtubh of the Ramayana and Bhagavad Gita, sacred meter turns philosophy into unforgettable song.',
        ],
        spiritualTakeaway:
          'Rhythm harmonizes breath, memory, and heart into living devotion.',
      },
    ],
    shlokas: [
      {
        citation: 'Pingala Chandas Sutra 1.1',
        title: 'Opening Binary Notation of Meter',
        sanskrit:
          'मयरसतजभनलगसम्मितं भ्रमति वाङ्मयं जगति यस्य ।\nस जयति पिङ्गलनागः शिवप्रसादविशुद्धमतिः ॥',
        transliteration:
          'ma-ya-ra-sa-ta-ja-bha-na-la-ga-sammitaṁ bhramati vāṅmayaṁ jagati yasya |\nsa jayati piṅgala-nāgaḥ śiva-prasāda-viśuddha-matiḥ ||',
        meaning:
          'Victorious is sage Pingala of pure Shiva-blessed intellect, through whose eight rhythmic triads and binary Laghu-Guru symbols all sacred poetry flows across the world.',
      },
      {
        citation: 'Classical Anushtubh Definition',
        title: 'Meter of the Epics & Bhagavad Gita',
        sanskrit:
          'श्लोके षष्ठं गुरु ज्ञेयं सर्वत्र लघु पञ्चमम् ।\nद्विचतुष्पादयोर्ह्रस्वं सप्तमं दीर्घमन्ययोः ॥',
        transliteration:
          'śloke ṣaṣṭhaṁ guru jñeyaṁ sarvatra laghu pañcamam |\ndvi-catuṣ-pādayor hrasvaṁ saptamaṁ dīrgham anyayoḥ ||',
        meaning:
          'In the classic Anushtubh shloka, the sixth syllable is heavy and the fifth is light in every quarter, while the seventh alternates short and long to create its timeless melodic cadence.',
      },
      {
        citation: 'Vedic Chandas Homage',
        title: 'The Seven Sacred Vedic Meters',
        sanskrit:
          'गायत्र्युष्णिगनुष्टुब्बृहती पङ्क्तिस्त्रिष्टुब्जगत्यः सप्त छन्दांसि ॥',
        transliteration:
          'gāyatry-uṣṇig-anuṣṭub-bṛhatī paṅktis-triṣṭub-jagatyaḥ sapta chandāṁsi ||',
        meaning:
          'Gayatri, Ushnik, Anushtubh, Brihati, Pankti, Trishtubh, and Jagati are the seven foundational sacred Vedic meters.',
      },
    ],
  },

  'vyakarana-shastra': {
    introNote:
      'Crowned by Maharshi Panini’s astonishing 3,995-sutra Ashtadhyayi (enriched by Katyayana and Patanjali’s Mahabhashya) — revered globally as the world’s first generative formal language grammar.',
    episodes: [
      {
        title: 'Episode 1 · Lord Shiva’s Damaru & the 14 Maheshvara Sutras',
        sanskritHeading: 'माहेश्वर सूत्राणि एवं अष्टाध्यायी',
        narrative: [
          'Tradition celebrates that at the culmination of His cosmic Tandava dance, Lord Nataraja struck His sacred hourglass drum (Damaru) fourteen times — releasing fourteen luminous phonetic chords (A-I-U-N, R-L-K...) that Maharshi Panini captured as the Maheshvara Sutras, launching the entire mathematical architecture of the Ashtadhyayi.',
        ],
        spiritualTakeaway:
          'Language itself is sacred cosmic music structured with breathtaking order.',
      },
      {
        title: 'Episode 2 · Patanjali’s Mahabhashya · One Pure Word Opens Heaven',
        sanskritHeading: 'शब्दब्रह्म एवं महाभाष्यम्',
        narrative: [
          'In the Great Commentary (Mahabhashya), Sage Patanjali teaches that studying grammar purifies speech, guards sacred texts from distortion, and honors "Shabda Brahman" — reminding us that even a single word understood well and spoken cleanly bestows auspiciousness in this world and beyond.',
        ],
        spiritualTakeaway:
          'Clean, mindful speech reflects a clear and disciplined mind.',
      },
    ],
    shlokas: [
      {
        citation: 'Nandikeshvara Kashika 1',
        title: 'Fourteen Beats of Shiva’s Damaru',
        sanskrit:
          'नृत्तावसाने नटराजराजो ननाद ढक्कां नवपञ्चवारम् ।\nउद्धर्तुकामः सनकादिसिद्धानेतद्विमर्शे शिवसूत्रजालम् ॥',
        transliteration:
          'nṛttāvasāne naṭarāja-rājo nanāda ḍhakkāṁ nava-pañca-vāram |\nuddhartu-kāmaḥ sanakādi-siddhān etad vimarśe śiva-sūtra-jālam ||',
        meaning:
          'At the close of His cosmic dance, Lord Nataraja sounded His Damaru fourteen times to uplift the sages — revealing the luminous web of the fourteen Shiva Sutras.',
      },
      {
        citation: 'Panini Ashtadhyayi 1.1.1',
        title: 'Opening Sutra of Sanskrit Grammar',
        sanskrit:
          'वृद्धिरादैच् । अदेङ् गुणः ॥',
        transliteration:
          'vṛddhir ādaic | adeṅ guṇaḥ ||',
        meaning:
          'The long vowels ā, ai, au are designated Vriddhi (auspicious growth); a, e, o are designated Guna.',
      },
      {
        citation: 'Patanjali Mahabhashya · Paspaśāhnika',
        title: 'The Power of One Well-Spoken Word',
        sanskrit:
          'एकः शब्दः सम्यग्ज्ञातः सुप्रयुक्तः स्वर्गे लोके कामधुग्भवति ॥',
        transliteration:
          'ekaḥ śabdaḥ samyag-jñātaḥ su-prayuktaḥ svarge loke kāma-dhug bhavati ||',
        meaning:
          'Even a single word thoroughly understood and gracefully spoken fulfills noble aspirations in this world and the next.',
      },
    ],
  },

  'nirukta-shastra': {
    introNote:
      'Authored by Acharya Yaska as a luminous commentary on the ancient Nighantu lexicon — the world’s earliest systematic science of etymology and deep semantic meaning.',
    episodes: [
      {
        title: 'Episode 1 · Yaska’s Insight · Every Noun Springs From Dynamic Action',
        sanskritHeading: 'धातुज व्युत्पत्तिः · Uncovering Living Roots',
        narrative: [
          'Acharya Yaska demonstrated that ancient Sanskrit nouns are not dead arbitrary labels, but living portraits grown from vibrant verbal roots (Dhatus) — showing how names like Agni, Surya, Indra, and Dharma encode layered physical, poetic, and spiritual truths simultaneously.',
        ],
        spiritualTakeaway:
          'Looking into the roots of sacred words reveals a universe alive with movement and meaning.',
      },
      {
        title: 'Episode 2 · Do Not Be a Pillar Carrying a Load · Understand What You Chant',
        sanskritHeading: 'स्थाणुरयं भारहारः · Nirukta 1.18',
        narrative: [
          'In a celebrated wake-up call to rote memorizers, Yaska declared that one who merely recites the Vedas mechanically without grasping their meaning is like a wooden post carrying a heavy bundle — whereas one who understands the deep meaning shines with clarity and joy.',
        ],
        spiritualTakeaway:
          'Unite devotional chanting with joyful understanding so wisdom illuminates your heart.',
      },
    ],
    shlokas: [
      {
        citation: 'Yaska Nirukta 1.18',
        title: 'Chanting With Understanding Shines Brightly',
        sanskrit:
          'स्थाणुरयं भारहारः किलाभूदधीत्य वेदं न विजानाति योऽर्थम् ।\nयोऽर्थज्ञ इत्सकलं भद्रमश्नुते नाकमेति ज्ञानविधूतपाप्मा ॥',
        transliteration:
          'sthāṇur ayaṁ bhāra-hāraḥ kilābhūd adhītya vedaṁ na vijānāti yo’rtham |\nyo’rtha-jña it sakalaṁ bhadram aśnute nākam eti jñāna-vidhūta-pāpmā ||',
        meaning:
          'Like a wooden post bearing a load is one who recites the Veda without knowing its meaning; one who knows its meaning attains every blessing and rises purified by wisdom.',
      },
      {
        citation: 'Yaska Nirukta 1.1',
        title: 'The Four Parts of Sacred Speech',
        sanskrit:
          'चत्वारि पदजातानि नामाख्याते चोपसर्गनिपाताश्च ॥',
        transliteration:
          'catvāri pada-jātāni nāmākhyāte copasarga-nipātāś ca ||',
        meaning:
          'Four are the classes of words: nouns, verbs, prefixes, and particles — weaving all human expression.',
      },
      {
        citation: 'Yaska Nirukta 7.4',
        title: 'One Cosmic Spirit Expressed as Many Devas',
        sanskrit:
          'माहाभाग्याद्देवताया एक आत्मा बहुधा स्तूयते ॥',
        transliteration:
          'māhābhāgyād devatāyā eka ātmā bahudhā stūyate ||',
        meaning:
          'Because of the boundless majesty of the Supreme Reality, the One Cosmic Self is praised in manifold radiant forms.',
      },
    ],
  },

  'jyotisha-shastra': {
    introNote:
      'Known as the "Eyes of the Veda" — spanning Vedanga Jyotisha, Aryabhata’s Aryabhatiya, Surya Siddhanta, and Varahamihira’s Brihat Samhita uniting mathematical astronomy, Panchanga timekeeping, and cosmic rhythm.',
    episodes: [
      {
        title: 'Episode 1 · Lagadha, Aryabhata & the Rotation of Earth',
        sanskritHeading: 'वेदाङ्ग ज्योतिष एवं आर्यभटीयम्',
        narrative: [
          'From Sage Lagadha’s ancient Vedanga Jyotisha tracking solstices and lunar mansions (27 Nakshatras) to young Acharya Aryabhata (499 CE) calculating pi to four decimal places, explaining solar/lunar eclipses geometrically through shadows, and comparing Earth’s daily spin to a passenger in a moving boat watching stationary trees glide backward — Indian Jyotisha shone as a crown jewel of mathematical astronomy.',
        ],
        spiritualTakeaway:
          'Contemplating the silent precision of stars and seasons humbles the ego into awe.',
      },
      {
        title: 'Episode 2 · Panchanga · Living in Harmony With Lunar, Solar & Seasonal Time',
        sanskritHeading: 'पञ्चाङ्ग एवं मुहूर्त विज्ञानम्',
        narrative: [
          'Through the five-limbed Panchanga (Tithi, Vara, Nakshatra, Yoga, Karana), Jyotisha connects daily human rhythms — planting, festivals, dawn meditation, and gratitude — with the grand astronomical clockwork of Sun, Moon, and constellations.',
        ],
        spiritualTakeaway:
          'Aligning daily rhythms with sunrise and natural cycles brings quiet vitality.',
      },
    ],
    shlokas: [
      {
        citation: 'Vedanga Jyotisha 4',
        title: 'Like a Peacock’s Crest Among All Sciences',
        sanskrit:
          'यथा शिखा मयूराणां नागानां मणयो यथा ।\nतद्वद्वेदाङ्गशास्त्राणां गणितं मूर्धनि स्थितम् ॥',
        transliteration:
          'yathā śikhā mayūrāṇāṁ nāgānāṁ maṇayo yathā |\ntadvad vedāṅga-śāstrāṇāṁ gaṇitaṁ mūrdhani sthitam ||',
        meaning:
          'Like the crest crowning a peacock and the jewel upon a serpent’s hood, astronomical mathematics stands at the summit of all Vedanga sciences.',
      },
      {
        citation: 'Aryabhatiya · Golapada 9',
        title: 'Earth’s Rotation & Apparent Motion of Stars',
        sanskrit:
          'अनुलोमगतिर्नौस्थः पश्यत्यचलं विलोमगं यद्वत् ।\nअचलानि भानि तद्वत्समपश्चिमगानि लङ्कायाम् ॥',
        transliteration:
          'anuloma-gatir nausthaḥ paśyaty acalaṁ viloma-gaṁ yadvat |\nacalāni bhāni tadvat sama-paścima-gāni laṅkāyām ||',
        meaning:
          'Just as a traveler in a forward-moving boat sees stationary trees on shore drifting backward, so do the fixed stars appear to move westward as Earth rotates.',
      },
      {
        citation: 'Navagraha Peace Invocation',
        title: 'Harmony With the Nine Celestial Luminaries',
        sanskrit:
          'नमः सूर्याय सोमाय मङ्गलाय बुधाय च ।\nगुरुशुक्रशनिभ्यश्च राहवे केतवे नमः ॥',
        transliteration:
          'namaḥ sūryāya somāya maṅgalāya budhāya ca |\nguru-śukra-śanibhyaś ca rāhave ketave namaḥ ||',
        meaning:
          'Salutations to Surya, Chandra, Mangala, Budha, Brihaspati, Shukra, Shani, Rahu, and Ketu — may celestial harmony bless all worlds.',
      },
    ],
  },

  'kalpa-shastra': {
    introNote:
      'The hands of the Veda — comprising Shrauta Sutras, Grihya Sutras (the 16 Samskaras), Dharma Sutras, and the remarkable Shulba Sutras (Baudhayana & Apastamba), home to the earliest statement of the Pythagorean theorem.',
    episodes: [
      {
        title: 'Episode 1 · Baudhayana Shulba Sutra · Sacred Altar Geometry & the Diagonal Theorem',
        sanskritHeading: 'बौधायन शुल्बसूत्रम् · Geometric Precision',
        narrative: [
          'Constructing intricate Vedic fire altars shaped like falcons, tortoises, and wheels using only measuring cords (Shulba) and pegs, Rishis Baudhayana, Apastamba, and Katyayana discovered exact geometric constructions — recording the diagonal-of-a-rectangle theorem centuries before Pythagoras and calculating the square root of two to five decimal places.',
        ],
        spiritualTakeaway:
          'Precision in geometry and beauty in craftsmanship turn human work into sacred architecture.',
      },
      {
        title: 'Episode 2 · Grihya Sutras · Sanctifying Life’s Milestones Through the 16 Samskaras',
        sanskritHeading: 'गृह्यसूत्र एवं षोडश संस्काराः',
        narrative: [
          'The tender Grihya Sutras consecrate every chapter of human life — naming a newborn, first solid food, beginning education (Vidyarambha), the seven sacred wedding steps of friendship (Saptapadi), and honoring ancestors — weaving mindfulness and gratitude through family life.',
        ],
        spiritualTakeaway:
          'Sacred rituals mark life’s milestones with warmth, community, and lifelong vows of friendship.',
      },
    ],
    shlokas: [
      {
        citation: 'Baudhayana Shulba Sutra 1.48',
        title: 'The Geometric Diagonal Theorem',
        sanskrit:
          'दीर्घचतुरस्रस्याक्ष्णया रज्जुः पार्श्वमानी तिर्यङ्मानी च यत्पृथग्भूते कुरुतस्तदुभयं करोति ॥',
        transliteration:
          'dīrgha-caturasrasyākṣṇayā rajjuḥ pārśva-mānī tiryaṅ-mānī ca yat pṛthag-bhūte kurutas tad ubhayaṁ karoti ||',
        meaning:
          'A rope stretched along the diagonal of a rectangle produces an area equal to the sum of the areas produced separately by its length and breadth.',
      },
      {
        citation: 'Grihya Sutra · Vivaha Saptapadi',
        title: 'Seven Steps of Lifelong Friendship',
        sanskrit:
          'सखा सप्तपदा भव सखायौ सप्तपदा बभूव ।\nसख्यं ते गमेयं सख्यात्ते मा योषम् ॥',
        transliteration:
          'sakhā saptapadā bhava sakhāyau saptapadā babhūva |\nsakhyaṁ te gameyaṁ sakhyāt te mā yoṣam ||',
        meaning:
          'Having walked seven steps together, we have become lifelong friends; may our friendship deepen forever and never diminish.',
      },
      {
        citation: 'Apastamba Dharma Sutra',
        title: 'Panchamahayajna · Five Daily Gratitudes',
        sanskrit:
          'अध्यापनं ब्रह्मयज्ञः पितृयज्ञस्तु तर्पणम् ।\nहोमो दैवो बलिर्भौतो नृयज्ञोऽतिथिपूजनम् ॥',
        transliteration:
          'adhyāpanaṁ brahma-yajñaḥ pitṛ-yajñas tu tarpaṇam |\nhomo daivo balir bhauto nṛ-yajño’tithi-pūjanam ||',
        meaning:
          'Learning honors the sages, gratitude honors ancestors, prayer honors the cosmic powers, feeding creatures honors nature, and welcoming guests honors humanity.',
      },
    ],
  },

  /* ===================== 3. CHATUR UPAVEDAS (4) ===================== */
  'ayurveda-shastra': {
    introNote:
      'The Upaveda of Life & Longevity taught by Lord Dhanvantari, Charaka, Sushruta, and Vagbhata — balancing Doshas (Vata, Pitta, Kapha), digestive fire (Agni), seasonal diet, surgical artistry, and serene mind.',
    episodes: [
      {
        title: 'Episode 1 · Acharyas Charaka & Sushruta · Prevention, Healing & Compassion',
        sanskritHeading: 'चरक एवं सुश्रुत संहिता · Science of Complete Health',
        narrative: [
          'Charaka Samhita and Sushruta Samhita established a timeless definition of true wellness (Svasthya): not merely the absence of disease, but balanced Doshas, vibrant digestive fire (Agni), healthy tissues, and a joyful soul, senses, and mind (Prasannatmendriya-Manah). Sushruta pioneered over a hundred precision surgical instruments and compassionate reconstructive care, while Charaka emphasized food as daily medicine.',
        ],
        spiritualTakeaway:
          'Radiant health unites wholesome food, balanced daily rhythm, and a cheerful, peaceful mind.',
      },
      {
        title: 'Episode 2 · Dinacharya & Ritucharya · Harmonizing With Dawn & Seasons',
        sanskritHeading: 'दिनचर्या एवं ऋतुचर्या · Daily Rhythms of Vitality',
        narrative: [
          'Ayurveda teaches gentle daily habits — rising near Brahma Muhurta before sunrise, drinking pure water, mindful breathing, eating fresh warm meals peacefully without rushing, and adapting diet gently across summer, monsoon, and winter.',
        ],
        spiritualTakeaway:
          'When diet and daily rhythm are aligned, medicine is rarely needed.',
      },
    ],
    shlokas: [
      {
        citation: 'Sushruta Samhita · Sutrasthana 15.41',
        title: 'Ayurveda’s Immortal Definition of Complete Health',
        sanskrit:
          'समदोषः समाग्निश्च समधातुमलक्रियः ।\nप्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते ॥',
        transliteration:
          'sama-doṣaḥ samāgniś ca sama-dhātu-mala-kriyaḥ |\nprasannātmendriya-manāḥ svastha ity abhidhīyate ||',
        meaning:
          'One whose Doshas are balanced, digestive fire is steady, tissues and elimination function harmoniously, and whose soul, senses, and mind are serene and joyful is truly healthy (Svastha).',
      },
      {
        citation: 'Charaka Samhita · Sutrasthana 30.26',
        title: 'The Twin Aim of Ayurveda',
        sanskrit:
          'प्रयोजनं चास्य स्वस्थस्य स्वास्थ्यरक्षणमातुरस्य विकारप्रशमनं च ॥',
        transliteration:
          'prayojanaṁ cāsya svasthasya svāsthya-rakṣaṇam āturasya vikāra-praśamanaṁ ca ||',
        meaning:
          'The twofold purpose of Ayurveda is to safeguard the vibrant health of the healthy and gently soothe the ailments of the ill.',
      },
      {
        citation: 'Dhanvantari Invocation',
        title: 'Prayer to Lord Dhanvantari, Divine Healer',
        sanskrit:
          'नमामि धन्वन्तरिमादिदेवं सुरासुरैर्वन्दितपादपद्मम् ।\nलोके जरारुग्भयमृत्युनाशं धातारमीशं विविधौषधीनाम् ॥',
        transliteration:
          'namāmi dhanvantarim ādi-devaṁ surāsurair vandita-pāda-padmam |\nloke jarā-rug-bhaya-mṛtyu-nāśaṁ dhātāram īśaṁ vividhauṣadhīnām ||',
        meaning:
          'I bow to primordial Lord Dhanvantari, Lord of all healing herbs, who dispels illness, frailty, and fear.',
      },
    ],
  },

  'dhanurveda-shastra': {
    introNote:
      'The Upaveda of Martial Discipline, Archery & Protective Chivalry (attributed to Vishwamitra, Vasishtha, and Dronacharya), training physical mastery strictly in service of Dharma and protecting the defenseless.',
    episodes: [
      {
        title: 'Episode 1 · Arjuna’s Focus on the Bird’s Eye · Single-Pointed Ekagrata',
        sanskritHeading: 'एकाग्रता एवं धनुर्विद्या · Focus Beyond Distraction',
        narrative: [
          'When Guru Dronacharya asked his royal students what they saw while aiming at a wooden bird atop a tree, others saw branches, leaves, sky, and comrades — only Arjuna replied calmly: "I see nothing but the eye of the bird." Dhanurveda reveals that outer precision flows entirely from breath steadiness, stillness of eye, and inner meditative concentration.',
        ],
        spiritualTakeaway:
          'Single-pointed calm focus turns ordinary effort into effortless mastery.',
      },
      {
        title: 'Episode 2 · Kshatra Dharma · Strength Bound Strictly by Compassion & Restraint',
        sanskritHeading: 'क्षत्रिय धर्म नीतिः · Protection Without Cruelty',
        narrative: [
          'Classical Dhanurveda treatises (Vasishtha & Shiva Dhanurveda) bind martial strength under strict ethical laws (Dharma Yuddha): never strike the unarmed, the frightened, the surrendered, or civilians; use strength solely to protect peace and shelter the vulnerable.',
        ],
        spiritualTakeaway:
          'True strength is measured by restraint and whom you protect, never by domination.',
      },
    ],
    shlokas: [
      {
        citation: 'Vasishtha Dhanurveda · Opening Ethos',
        title: 'Wisdom & Protective Strength Together',
        sanskrit:
          'अग्रतः चतुरो वेदाः पृष्ठतः सशरं धनुः ।\nइदं ब्राह्ममिदं क्षात्रं शापादपि शरादपि ॥',
        transliteration:
          'agrataḥ caturo vedāḥ pṛṣṭhataḥ saśaraṁ dhanuḥ |\nidaṁ brāhmam idaṁ kṣātraṁ śāpād api śarād api ||',
        meaning:
          'In front shine the Four Vedas of wisdom; behind stands protective resolve — spiritual knowledge and righteous courage safeguard Dharma together.',
      },
      {
        citation: 'Dhanurveda · Mastery of Steadiness',
        title: 'Breath, Posture & Unwavering Sight',
        sanskrit:
          'दृष्टिं स्थिरं प्रकुर्वीत लक्ष्ये प्राणसमायुतः ।\nचित्तैकाग्र्येण सिद्ध्यन्ति सर्वशास्त्राणि नान्यथा ॥',
        transliteration:
          'dṛṣṭiṁ sthiraṁ prakurvīta lakṣye prāṇa-samāyutaḥ |\ncittaikāgryeṇa siddhyanti sarva-śāstrāṇi nānyathā ||',
        meaning:
          'Steady the gaze upon the aim in harmony with calm breath; through single-pointed clarity of mind all disciplines reach perfection.',
      },
      {
        citation: 'Kshatra Dharma Maxim',
        title: 'Shielding the Vulnerable From Harm',
        sanskrit:
          'क्षतात्किल त्रायत इत्युदग्रः क्षत्रस्य शब्दो भुवनेषु रूढः ॥',
        transliteration:
          'kṣatāt kila trāyata ity udagraḥ kṣatrasya śabdo bhuvaneṣu rūḍhaḥ ||',
        meaning:
          'True nobility (Kshatra) is known throughout the worlds solely by one vow: shielding the vulnerable from injury and fear.',
      },
    ],
  },

  'gandharvaveda-shastra': {
    introNote:
      'The Upaveda of Classical Sacred Music (Narada Sangita Makaranda & Sharngadeva’s Sangita Ratnakara), exploring Nada Brahma, 22 microtones (Shrutis), Raga therapy, and Tala rhythm as direct portals to meditation.',
    episodes: [
      {
        title: 'Episode 1 · Nada Brahma · The Entire Universe Vibrates as Sacred Song',
        sanskritHeading: 'नादब्रह्म उपासना · Sangita Ratnakara',
        narrative: [
          'Acharya Sharngadeva opens his monumental Sangita Ratnakara by bowing to Lord Shiva as Nada-Tanu (embodied sacred sound). In Gandharvaveda, music is twofold: Ahata Nada (audible music played on Veena, Bansuri, Mridangam, or voice) and Anahata Nada (the unstruck cosmic hum heard in deep meditative silence). Through pure Ragas aligned with dawn, noon, and twilight, audible melody gently tunes the heart to inner stillness.',
        ],
        spiritualTakeaway:
          'Devotional Raga and Tala lift the restless mind smoothly into meditative peace.',
      },
      {
        title: 'Episode 2 · Where My Devotees Sing, There I Dwell (Narada Bhakti & Song)',
        sanskritHeading: 'गायन भक्ति माहात्म्यम्',
        narrative: [
          'In beloved musical lore, Lord Vishnu told Devarshi Narada: "I dwell neither solely in Vaikuntha nor only in the hearts of silent yogis — wherever My devotees gather and sing with pure hearts, right there I stand!"',
        ],
        spiritualTakeaway:
          'Singing sacred melodies with love immediately turns any space into a temple.',
      },
    ],
    shlokas: [
      {
        citation: 'Sangita Ratnakara 1.3.1–2',
        title: 'Worshiping Nada Brahma, the Soul of Music',
        sanskrit:
          'चैतन्यं सर्वभूतानां विवृत्तं जगदात्मना ।\nनादब्रह्म तदानन्दमद्वितीयमुपास्महे ॥',
        transliteration:
          'caitanyaṁ sarva-bhūtānāṁ vivṛttaṁ jagad-ātmanā |\nnāda-brahma tad ānandam advitīyam upāsmahe ||',
        meaning:
          'We worship Nada Brahma — that non-dual, blissful Consciousness of all beings unfolding across creation as luminous sacred sound.',
      },
      {
        citation: 'Padma / Narada Musical Lore',
        title: 'Where Devotees Sing, There the Lord Dwells',
        sanskrit:
          'नाहं वसामि वैकुण्ठे योगिनां हृदये न च ।\nमद्भक्ता यत्र गायन्ति तत्र तिष्ठामि नारद ॥',
        transliteration:
          'nāhaṁ vasāmi vaikuṇṭhe yogināṁ hṛdaye na ca |\nmad-bhaktā yatra gāyanti tatra tiṣṭhāmi nārada ||',
        meaning:
          'I dwell neither solely in Vaikuntha nor solely in yogis’ hearts, O Narada — wherever My devotees sing with pure love, right there I abide!',
      },
      {
        citation: 'Classical Saptasvara Invocation',
        title: 'The Seven Sacred Musical Notes',
        sanskrit:
          'षड्जर्षभगान्धारमध्यमपञ्चमधैवतनिषादाः सप्त स्वराः ॥',
        transliteration:
          'ṣaḍjarṣabha-gāndhāra-madhyama-pañcama-dhaivata-niṣādāḥ sapta svarāḥ ||',
        meaning:
          'Shadja (Sa), Rishabha (Re), Gandhara (Ga), Madhyama (Ma), Panchama (Pa), Dhaivata (Dha), and Nishada (Ni) are the seven luminous pillars of Indian melody.',
      },
    ],
  },

  'sthapatyaveda-shastra': {
    introNote:
      'The Upaveda of Sacred Architecture, Temple Design & Environmental Harmony (Mayamata, Manasara, Samaranganasutradhara) — aligning homes, courtyards, water tanks, and granite temples with sunlight, airflow, and Vastu Purusha Mandala.',
    episodes: [
      {
        title: 'Episode 1 · Vishwakarma, Maya & the Vastu Purusha Mandala',
        sanskritHeading: 'वास्तुपुरुष मण्डल एवं प्रासाद निर्माणम्',
        narrative: [
          'Envisioning every home and temple as a living microcosm mirroring the cosmos, Sthapatyaveda maps space onto the harmonious 64- or 81-square Vastu Purusha Mandala — leaving the center (Brahmasthana) open to sky, sunlight, and fresh breeze while aligning entrances with morning solar energy.',
        ],
        spiritualTakeaway:
          'When our living spaces welcome natural light, breeze, and symmetry, the mind settles into ease.',
      },
      {
        title: 'Episode 2 · Shilpa Shastra · Granite Temples Built as Frozen Music',
        sanskritHeading: 'शिल्पशास्त्र · Proportions of Grace',
        narrative: [
          'From Brihadishvara’s soaring granite vimana to serene stepwells and sunlit mandapas, Shilpa Shastra united structural physics, acoustics, rainwater harvesting, and devotional sculpture so stone itself uplifts the human spirit for a thousand years.',
        ],
        spiritualTakeaway:
          'Architecture succeeds when beauty, ecological wisdom, and quiet reverence harmonize seamlessly.',
      },
    ],
    shlokas: [
      {
        citation: 'Mayamata · Vastu Opening',
        title: 'Salutation to Cosmic Architect Vishwakarma',
        sanskrit:
          'विश्वकर्मन् नमस्तुभ्यं विश्वात्मन् विश्वसम्भव ।\nप्रसन्नो भव मे नित्यं वास्तुशिल्पप्रवर्तक ॥',
        transliteration:
          'viśvakarman namas tubhyaṁ viśvātman viśva-sambhava |\nprasanno bhava me nityaṁ vāstu-śilpa-pravartaka ||',
        meaning:
          'Salutations to Lord Vishwakarma, cosmic architect and inspirer of sacred proportion and craft — bless every shelter we build with peace.',
      },
      {
        citation: 'Samaranganasutradhara · Bhoja',
        title: 'Harmony of Space Brings Joy & Peace',
        sanskrit:
          'धर्मादिसाधनं वास्तु यत्र तिष्ठन्ति मानवाः ।\nसुखशान्तिसमृद्ध्यर्थं प्रासादं कारयेद्बुधः ॥',
        transliteration:
          'dharmādi-sādhanaṁ vāstu yatra tiṣṭhanti mānavāḥ |\nsukha-śānti-samṛddhy-arthaṁ prāsādaṁ kārayed budhaḥ ||',
        meaning:
          'A well-harmonized dwelling supports Dharma and well-being; let the wise design homes and temples for shared joy, peace, and serenity.',
      },
      {
        citation: 'Vastu Peace Prayer',
        title: 'Blessing Upon the Home & Earth',
        sanskrit:
          'वास्तोष्पते प्रति जानीह्यस्मान् स्वावेशो अनमीवो भवा नः ॥',
        transliteration:
          'vāstoṣpate prati jānīhy asmān svāveśo anamīvo bhavā naḥ ||',
        meaning:
          'O Guardian Spirit of this home (Rigveda 7.54.1), recognize us lovingly, grant us harmonious entrance, and keep this household free from affliction.',
      },
    ],
  },

  /* ===================== 4. DHARMA & NITI SHASTRAS (4) ===================== */
  'dharma-shastra': {
    introNote:
      'Classical codes of civic ethics, truthfulness, compassion, and social responsibility (Yajnavalkya Smriti, Parashara, Gautama, and Dharmasutras) — anchored in the ten universal human virtues (Dashalakshana Dharma).',
    episodes: [
      {
        title: 'Episode 1 · The Ten Universal Virtues of Dharma (Dashalakshana Dharma)',
        sanskritHeading: 'दशलक्षण धर्मः · Timeless Ethical Compass',
        narrative: [
          'Distilling thousands of civic reflections into ten timeless virtues applicable to every human being in every century, classical Dharma Shastra defines righteous living as Patience (Dhriti), Forgiveness (Kshama), Self-Control (Dama), Non-Stealing (Asteya), Purity (Shaucha), Mastery of Senses, Discernment, Knowledge, Truthfulness (Satya), and Freedom from Anger (Akrodha).',
        ],
        spiritualTakeaway:
          'True Dharma is never rigid dogma — it is living with patience, forgiveness, honesty, and freedom from anger.',
      },
      {
        title: 'Episode 2 · Yajnavalkya’s Compassionate Rule · Do Not Inflict on Others What Pains You',
        sanskritHeading: 'आत्मनः प्रतिकूलानि · Universal Empathy',
        narrative: [
          'Echoing across Dharma Shastras and the Mahabharata stands the Golden Rule of universal empathy: "Listen to the essence of all Dharma and hold it close — never do unto another what would feel painful if done unto yourself."',
        ],
        spiritualTakeaway:
          'Empathy is the clearest test of every ethical choice.',
      },
    ],
    shlokas: [
      {
        citation: 'Classical Dharma Shastra · Dashalakshana',
        title: 'Ten Universal Signs of Righteousness',
        sanskrit:
          'धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः ।\nधीर्विद्या सत्यमक्रोधो दशकं धर्मलक्षणम् ॥',
        transliteration:
          'dhṛtiḥ kṣamā damo’steyaṁ śaucam indriya-nigrahaḥ |\ndhīr vidyā satyam akrodho daśakaṁ dharma-lakṣaṇam ||',
        meaning:
          'Fortitude, forgiveness, self-restraint, honesty, purity, mastery of senses, wisdom, learning, truthfulness, and freedom from anger are the ten enduring marks of Dharma.',
      },
      {
        citation: 'Padma / Dharma Essence',
        title: 'The Golden Rule of Sanātana Ethics',
        sanskrit:
          'श्रूयतां धर्मसर्वस्वं श्रुत्वा चैवावधार्यताम् ।\nआत्मनः प्रतिकूलानि परेषां न समाचरेत् ॥',
        transliteration:
          'śrūyatāṁ dharma-sarvasvaṁ śrutvā caivāvadhāryatām |\nātmanaḥ pratikūlāni pareṣāṁ na samācaret ||',
        meaning:
          'Hear the entire essence of Dharma and hold it close to your heart: never do to others what you would find hurtful if done to yourself.',
      },
      {
        citation: 'Yajnavalkya Smriti 1.122',
        title: 'Universal Virtues for All Humanity',
        sanskrit:
          'अहिंसा सत्यमस्तेयं शौचमिन्द्रियनिग्रहः ।\nदानं दमो दया क्षान्तिः सर्वेषां धर्मसाधनम् ॥',
        transliteration:
          'ahiṁsā satyam asteyaṁ śaucam indriya-nigrahaḥ |\ndānaṁ damo dayā kṣāntiḥ sarveṣāṁ dharma-sādhanam ||',
        meaning:
          'Non-violence, truth, integrity, purity, generosity, self-control, compassion, and forbearance are the universal path of Dharma for all people.',
      },
    ],
  },

  arthashastra: {
    introNote:
      'Authored by Acharya Kautilya (Chanakya) of Takshashila — a landmark treatise on just governance, public welfare, economic vitality, diplomacy, and ecological protection rooted in ethical self-mastery.',
    episodes: [
      {
        title: 'Episode 1 · Acharya Kautilya’s Sovereign Charter · Citizens’ Joy Is the Ruler’s Joy',
        sanskritHeading: 'प्रजासुखे सुखं राज्ञः · Book 1, Chapter 19',
        narrative: [
          'Guiding young Chandragupta Maurya from Takshashila to unite a prosperous, stable empire, Acharya Kautilya laid down an unforgettable principle of servant leadership: "In the happiness of the citizens lies the leader’s happiness; in their welfare lies the leader’s welfare. What pleases the ruler personally is not the standard — what truly benefits the people is the highest good."',
        ],
        spiritualTakeaway:
          'True leadership serves the flourishing of everyone entrusted to its care.',
      },
      {
        title: 'Episode 2 · Indriya-Jaya & Forest Sanctuaries · Self-Mastery Before Ruling Others',
        sanskritHeading: 'इन्द्रियजय एवं अभयारण्य संरक्षणम्',
        narrative: [
          'Kautilya devotes an entire opening foundation to Indriya-Jaya (conquering six inner enemies: craving, anger, greed, pride, arrogance, and envy), warning that no ruler who cannot govern their own mind can ever govern a nation. Remarkably, the Arthashastra also establishes protected wildlife sanctuaries (Abhayaranya), fair consumer weights, disaster famine relief, and transparent accounting.',
        ],
        spiritualTakeaway:
          'Ethical prosperity (Artha) thrives only when anchored in self-mastery and fairness (Dharma).',
      },
    ],
    shlokas: [
      {
        citation: 'Kautilya Arthashastra 1.19.34',
        title: 'In the Welfare of the People Lies True Happiness',
        sanskrit:
          'प्रजासुखे सुखं राज्ञः प्रजानां च हिते हितम् ।\nनात्मप्रियं हितं राज्ञः प्रजानां तु प्रियं हितम् ॥',
        transliteration:
          'prajā-sukhe sukhaṁ rājñaḥ prajānāṁ ca hite hitam |\nnātma-priyaṁ hitaṁ rājñaḥ prajānāṁ tu priyaṁ hitam ||',
        meaning:
          'In the happiness of the people lies the leader’s happiness; in their welfare lies the leader’s true welfare — not merely what pleases oneself, but what truly uplifts the people.',
      },
      {
        citation: 'Chanakya Sutra 1.1–2',
        title: 'Dharma Is the Root of Lasting Happiness',
        sanskrit:
          'सुखस्य मूलं धर्मः । धर्मस्य मूलमर्थः ।\nअर्थस्य मूलं राज्यम् । राज्यस्य मूलमिन्द्रियजयः ॥',
        transliteration:
          'sukhasya mūlaṁ dharmaḥ | dharmasya mūlam arthaḥ |\narthasya mūlaṁ rājyam | rājyasya mūlam indriya-jayaḥ ||',
        meaning:
          'The root of lasting happiness is Dharma; the support of Dharma is honest prosperity; the safeguard of prosperity is fair governance; and the root of governance is self-mastery.',
      },
      {
        citation: 'Arthashastra 1.2.12',
        title: 'Anvikshiki · The Lamp of Reasoned Philosophy',
        sanskrit:
          'प्रदीपः सर्वविद्यानामुपायः सर्वकर्मणाम् ।\nआश्रयः सर्वधर्माणां शश्वदान्वीक्षिकी मता ॥',
        transliteration:
          'pradīpaḥ sarva-vidyānām upāyaḥ sarva-karmaṇām |\nāśrayaḥ sarva-dharmāṇāṁ śaśvad ānvīkṣikī matā ||',
        meaning:
          'Clear philosophical inquiry (Anvikshiki) has ever been honored as the lamp of all sciences, the guide of all enterprises, and the shelter of all righteous duties.',
      },
    ],
  },

  'niti-shastra': {
    introNote:
      'Timeless practical wisdom distilled across Vidura Niti, Chanakya Niti, Bhartrihari’s Niti Shatakam, Panchatantra, and Hitopadesha — illuminating character, discernment, resilience, and true friendship.',
    episodes: [
      {
        title: 'Episode 1 · Pandit Vishnu Sharma’s Panchatantra & Wise Vidura’s Midnight Counsel',
        sanskritHeading: 'पञ्चतन्त्र एवं विदुर नीतिः · Practical Wisdom Through Story',
        narrative: [
          'Tasked with educating three restless princes in six months, eighty-year-old Pandit Vishnu Sharma created the immortal Panchatantra — weaving timeless human psychology into sparkling animal fables that traveled across Persia, Arabia, and Europe. Beside it stands Vidura Niti in the Mahabharata, where wise Vidura counsels sleepless King Dhritarashtra on why integrity, calm discernment, and noble friendships outlast every palace intrigue.',
        ],
        spiritualTakeaway:
          'Wise stories and grounded practical judgment protect us far better than cynicism.',
      },
      {
        title: 'Episode 2 · Bhartrihari’s Niti Shatakam · Steadfastness Through Every Storm',
        sanskritHeading: 'नीतिशतकम् · Character Unshaken by Praise or Blame',
        narrative: [
          'Poet-king Bhartrihari’s hundred-verse Niti Shatakam celebrates inner dignity: true scholars wear humility as their richest ornament, noble minds never abandon a worthy task halfway due to obstacles, and generous hearts bend down gently like fruit-laden trees.',
        ],
        spiritualTakeaway:
          'Persevere steadily in worthy endeavors regardless of passing applause or criticism.',
      },
    ],
    shlokas: [
      {
        citation: 'Hitopadesha · Preface 6',
        title: 'Learning Gives Humility & Worth',
        sanskrit:
          'विद्या ददाति विनयं विनयाद्याति पात्रताम् ।\nपात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥',
        transliteration:
          'vidyā dadāti vinayaṁ vinayād yāti pātratām |\npātratvād dhanam āpnoti dhanād dharmaṁ tataḥ sukham ||',
        meaning:
          'True knowledge bestows humility; from humility grows worthiness; from worthiness comes honest abundance; from abundance flows charitable Dharma, and thence lasting joy.',
      },
      {
        citation: 'Bhartrihari Niti Shatakam 27',
        title: 'The Steadfast Never Quit Midway',
        sanskrit:
          'प्रारभ्यते न खलु विघ्नभयेन नीचैः प्रारभ्य विघ्नविहता विरमन्ति मध्याः ।\nविघ्नैः पुनः पुनरपि प्रतिहन्यमानाः प्रारब्धमुत्तमजना न परित्यजन्ति ॥',
        transliteration:
          'prārabhyate na khalu vighna-bhayena nīcaiḥ prārabhya vighna-vihatā viramanti madhyāḥ |\nvighnaiḥ punaḥ punar api pratihanyamānāḥ prārabdham uttama-janā na parityajanti ||',
        meaning:
          'Timid minds never begin for fear of obstacles; middling minds begin and quit when trials appear; noble souls, though struck by obstacles again and again, never abandon a worthy mission.',
      },
      {
        citation: 'Hitopadesha 1.71',
        title: 'Vasudhaiva Kutumbakam · The Whole World Is One Family',
        sanskrit:
          'अयं निजः परो वेति गणना लघुचेतसाम् ।\nउदारचरितानां तु वसुधैव कुटुम्बकम् ॥',
        transliteration:
          'ayaṁ nijaḥ paro veti gaṇanā laghu-cetasām |\nudāra-caritānāṁ tu vasudhaiva kuṭumbakam ||',
        meaning:
          '"This person is mine, that one is a stranger" — such is the tally of narrow hearts; for magnanimous souls, the entire Earth is one family.',
      },
    ],
  },

  'shukra-niti': {
    introNote:
      'Attributed to Acharya Shukracharya — a remarkably thorough classical compendium on civic governance, fair taxation, skilled craftsmanship, artisan dignity, environmental care, and institutional ethics.',
    episodes: [
      {
        title: 'Episode 1 · Shukracharya’s Balance of Effort (Purushartha) & Fair Civic Stewardship',
        sanskritHeading: 'पुरुषार्थ एवं न्यायपूर्ण शासनम्',
        narrative: [
          'Shukra Niti champions courageous human effort (Purushartha) over passive fatalism, teaching that fair administration rests on transparent consultation with wise ministers, modest taxation collected gently "like a bee sipping nectar without bruising the flower," and swift, impartial justice.',
        ],
        spiritualTakeaway:
          'Fairness, thoughtful consultation, and courageous effort build resilient communities.',
      },
      {
        title: 'Episode 2 · Celebrating the 64 Arts (Chatushashti Kalas) & Artisan Dignity',
        sanskritHeading: 'चतुःषष्टि कला एवं शिल्प सम्मानम्',
        narrative: [
          'Uniquely honoring practical skill alongside scholarship, Shukra Niti catalogs the sixty-four classical arts and insists on fair wages, safe working conditions, and respect for farmers, weavers, builders, metallurgists, and artists.',
        ],
        spiritualTakeaway:
          'Every honest craft that serves society deserves dignity, fair reward, and gratitude.',
      },
    ],
    shlokas: [
      {
        citation: 'Shukra Niti 1.121',
        title: 'Listening to Wise Counsel',
        sanskrit:
          'न हि सर्वज्ञः कश्चिदस्ति लोके नरः क्वचित् ।\nतस्माद्बहुमतां नीतिं समालोच्य समाचरेत् ॥',
        transliteration:
          'na hi sarvajñaḥ kaścid asti loke naraḥ kvacit |\ntasmād bahu-matāṁ nītiṁ samālocya samācaret ||',
        meaning:
          'No single individual in this world knows everything; therefore act after thoughtful reflection and counsel with wise, honest advisors.',
      },
      {
        citation: 'Shukra Niti · Civic Fairness',
        title: 'Collecting Resources Gently Like a Gardener',
        sanskrit:
          'मालाकार इवारामे न यथाङ्गारकारकः ।\nप्रजानां रक्षणं कृत्वा करं गृह्णीत पार्थिवः ॥',
        transliteration:
          'mālākāra ivārāme na yathāṅgāra-kārakaḥ |\nprajānāṁ rakṣaṇaṁ kṛtvā karaṁ gṛhṇīta pārthivaḥ ||',
        meaning:
          'Like a gentle florist gathering blossoms without hurting the garden — never like a charcoal burner felling trees — should just leadership nurture prosperity.',
      },
      {
        citation: 'Shukra Niti · Effort Over Fatalism',
        title: 'Courageous Effort Shapes Destiny',
        sanskrit:
          'दैवं पुरुषकारश्च द्वावेतौ फलसाधकौ ।\nतत्रापि पौरुषं श्रेष्ठं कर्मणा हि फलं भवेत् ॥',
        transliteration:
          'daivaṁ puruṣa-kāraś ca dvāv etau phala-sādhakau |\ntatrāpi pauruṣaṁ śreṣṭhaṁ karmaṇā hi phalaṁ bhavet ||',
        meaning:
          'Both past fortune and present courageous effort bring results; yet resolute righteous effort stands foremost, for through action destiny ripens.',
      },
    ],
  },

  /* ===================== 5. ARTS & SCIENCES (4) ===================== */
  'natya-shastra': {
    introNote:
      'Authored by Bharata Muni and celebrated as the "Fifth Veda" (Natyaveda) — the 6,000-verse foundation of Indian classical dance, theater, music, Mudras, and the immortal Nine Aesthetic Emotions (Navarasa).',
    episodes: [
      {
        title: 'Episode 1 · Lord Brahma Creating the Fifth Veda of Sacred Performing Art',
        sanskritHeading: 'पञ्चमवेद नाट्योत्पत्तिः · Adhyaya 1',
        narrative: [
          'Asking for a joyous art accessible to every single person in society without barrier, the Devas approached Lord Brahma, who distilled recitation from the Rigveda, melody from the Samaveda, expressive movement (Abhinaya) from the Yajurveda, and emotional depth (Rasa) from the Atharvaveda — entrusting this luminous Fifth Veda to Bharata Muni and his disciples, while Lord Shiva gifted cosmic Tandava and Goddess Parvati gifted graceful Lasya.',
        ],
        spiritualTakeaway:
          'Sacred art heals weary hearts and opens spiritual insight to everyone through beauty and empathy.',
      },
      {
        title: 'Episode 2 · The Rasa Sutra & Navarasa · Turning Human Emotion Into Pure Joy',
        sanskritHeading: 'रस सूत्र एवं नवरस दर्शनम् · Adhyaya 6',
        narrative: [
          'Bharata Muni’s celebrated Rasa theory explains how theater, dance, and music refine raw personal emotions — love, wonder, courage, sorrow, humor, awe — into universal aesthetic savoring (Rasa), culminating in Shanta Rasa (serene peace), which Abhinavagupta compared directly to a tasting of Brahmananda.',
        ],
        spiritualTakeaway:
          'Where the hand goes, the eyes follow; where the eyes go, the mind follows — art trains total presence.',
      },
    ],
    shlokas: [
      {
        citation: 'Natya Shastra · Abhinaya Darpana Lineage',
        title: 'Yato Hasta Tato Drishti · Complete Presence in Movement',
        sanskrit:
          'यतो हस्तस्ततो दृष्टिर्यतो दृष्टिस्ततो मनः ।\nयतो मनस्ततो भावो यतो भावस्ततो रसः ॥',
        transliteration:
          'yato hastas tato dṛṣṭir yato dṛṣṭis tato manaḥ |\nyato manas tato bhāvo yato bhāvas tato rasaḥ ||',
        meaning:
          'Where the hand moves, there the gaze follows; where the gaze rests, there the mind abides; where the mind abides, feeling awakens; and where pure feeling awakens, supreme aesthetic bliss (Rasa) blossoms.',
      },
      {
        citation: 'Natya Shastra 1.114',
        title: 'Sacred Art Comforts the Weary & Illuminates All',
        sanskrit:
          'दुःखार्तानां श्रमार्तानां शोकार्तानां तपस्विनाम् ।\nविश्रान्तिजननं काले नाट्यमेतद्भविष्यति ॥',
        transliteration:
          'duḥkhārtānāṁ śramārtānāṁ śokārtānāṁ tapasvinām |\nviśrānti-jananaṁ kāle nāṭyam etad bhaviṣyati ||',
        meaning:
          'To the sorrowful, the weary, the grieving, and earnest seekers alike, sacred dramatic art shall bring solace, renewal, and uplifting wisdom.',
      },
      {
        citation: 'Natya Shastra · Adhyaya 6 (Rasa Sutra)',
        title: 'The Birth of Aesthetic Rasa',
        sanskrit:
          'विभावानुभावव्यभिचारिसंयोगाद्रसनिष्पत्तिः ॥',
        transliteration:
          'vibhāvānubhāva-vyabhicāri-saṁyogād rasa-niṣpattiḥ ||',
        meaning:
          'From the harmonious confluence of poetic setting, expressive gesture, and nuanced moods blossoms pure aesthetic savor (Rasa).',
      },
    ],
  },

  'alankara-shastra': {
    introNote:
      'India’s luminous science of Poetics, Literary Suggestion (Dhvani), and Aesthetics — graced by Bhamaha, Dandin, Anandavardhana (Dhvanyaloka), Abhinavagupta, and Mammata (Kavyaprakasha).',
    episodes: [
      {
        title: 'Episode 1 · Anandavardhana’s Dhvani · Meaning That Resonates Like a Temple Bell',
        sanskritHeading: 'ध्वन्यालोक एवं व्यञ्जना · Suggested Resonance',
        narrative: [
          'In his revolutionary treatise Dhvanyaloka, Kashmiri philosopher-poet Anandavardhana unveiled "Dhvani" — the luminous resonance of poetry that lingers softly in the heart after literal words fade, just like the shimmering overtone of a struck temple bell. Great poetry never shouts; it suggests vast worlds of beauty and compassion in a single quiet image.',
        ],
        spiritualTakeaway:
          'The deepest truths often shimmer gently between words rather than inside noisy declarations.',
      },
      {
        title: 'Episode 2 · Vakya Rasatmakam Kavyam · Poetry as Joyful Wisdom',
        sanskritHeading: 'काव्यप्रकाश · Sweet Counsel Like a Beloved Friend',
        narrative: [
          'Acharya Mammata noted that scriptures command like a sovereign and histories advise like a friend, while luminous poetry (Kavya) transforms the heart effortlessly through delight — uniting truth, grace, and empathy.',
        ],
        spiritualTakeaway:
          'Beauty and gracious expression open doors that harsh lectures leave closed.',
      },
    ],
    shlokas: [
      {
        citation: 'Sahityadarpana 1.3 (Vishvanatha)',
        title: 'Poetry Is Speech Filled With Living Soul (Rasa)',
        sanskrit:
          'वाक्यं रसात्मकं काव्यम् ॥',
        transliteration:
          'vākyaṁ rasātmakam kāvyam ||',
        meaning:
          'Speech infused with the living soul of aesthetic delight (Rasa) is truly Poetry.',
      },
      {
        citation: 'Anandavardhana Dhvanyaloka 1.1',
        title: 'Dhvani Is the Soul of Poetry',
        sanskrit:
          'काव्यस्यात्मा ध्वनिरिति बुधैर्यः समाम्नातपूर्वः ॥',
        transliteration:
          'kāvyasyātmā dhvanir iti budhair yaḥ samāmnāta-pūrvaḥ ||',
        meaning:
          'Luminous suggested resonance (Dhvani) has long been celebrated by the wise as the very soul of sublime poetry.',
      },
      {
        citation: 'Mammata Kavyaprakasha 1.2',
        title: 'The Noble Gifts of Sacred Literature',
        sanskrit:
          'काव्यं यशसेऽर्थकृते व्यवहारविदे शिवेतरक्षतये ।\nसद्यः परनिर्वृतये कान्तासम्मिततयोपदेशयुजे ॥',
        transliteration:
          'kāvyaṁ yaśase’rtha-kṛte vyavahāra-vide śivetara-kṣataye |\nsadyaḥ para-nirvṛtaye kāntā-sammita-tayopadeśa-yuje ||',
        meaning:
          'Great literature brings grace, worldly understanding, protection from sorrow, instant serene joy, and tender wisdom spoken as gently as a beloved.',
      },
    ],
  },

  'kama-shastra': {
    introNote:
      'Exploring Kama as one of the four sacred human aims (Purusharthas: Dharma, Artha, Kama, Moksha) — celebrating refined aesthetics, emotional companionship, household harmony, music, and gracious living guided by Dharma.',
    episodes: [
      {
        title: 'Episode 1 · Kama Harmonized Within the Four Purusharthas',
        sanskritHeading: 'चतुर्वर्ग समन्वयः · Joy Guided by Dharma',
        narrative: [
          'In Sanātana philosophy, Lord Krishna declares in the Bhagavad Gita (7.11): "Dharmaviruddho Bhuteshu Kamo’smi — I am noble desire that stands in harmony with Dharma." Kama Shastra frames affection, artistic refinement, garden beauty, music, and marital companionship as sacred joys of the Grihastha (householder) stage — never reckless indulgence, always anchored in mutual respect and Dharma.',
        ],
        spiritualTakeaway:
          'Wholesome joy, artistry, and tender companionship are blessed when anchored in respect and Dharma.',
      },
      {
        title: 'Episode 2 · Refined Arts (Nagaraka Culture) & Mutuality in Companionship',
        sanskritHeading: 'ललित कला एवं दम्पति सौहार्दम्',
        narrative: [
          'Classical Kama treatises encourage cultivating music, poetry, flower-arranging, gracious hospitality, empathy, and emotional sensitivity — fostering joyful, trusting partnerships that sustain peaceful families.',
        ],
        spiritualTakeaway:
          'Tenderness, attentive listening, and shared beauty turn a house into a peaceful sanctuary.',
      },
    ],
    shlokas: [
      {
        citation: 'Bhagavad Gita 7.11',
        title: 'Sacred Desire Aligned With Dharma',
        sanskrit:
          'धर्माविरुद्धो भूतेषु कामोऽस्मि भरतर्षभ ॥',
        transliteration:
          'dharmāviruddho bhūteṣu kāmo’smi bharatarṣabha ||',
        meaning:
          'I am wholesome longing and joy in all beings that harmonizes faithfully with Dharma, O best of Bharatas.',
      },
      {
        citation: 'Vatsyayana Kama Sutra 1.2.1',
        title: 'Balancing Dharma, Artha & Kama Through Life',
        sanskrit:
          'शतायुर्वै पुरुषो विभज्य कालमन्योन्यानुबद्धं परस्परस्यानुपघातकं त्रिवर्गं सेवेत ॥',
        transliteration:
          'śatāyur vai puruṣo vibhajya kālam anyonyānubaddhaṁ parasparasyānupaghātakaṁ tri-vargaṁ seveta ||',
        meaning:
          'Across a full life of a hundred years, let a person harmonize Dharma, honest prosperity (Artha), and wholesome joy (Kama) so each uplifts rather than harms the others.',
      },
      {
        citation: 'Classical Grihastha Blessing',
        title: 'Harmony of Heart in the Household',
        sanskrit:
          'सन्तुष्टो भार्यया भर्ता भर्त्रा भार्या तथैव च ।\nयस्मिन्नेव कुले नित्यं कल्याणं तत्र वै ध्रुवम् ॥',
        transliteration:
          'santuṣṭo bhāryayā bhartā bhartrā bhāryā tathaiva ca |\nyasminn eva kule nityaṁ kalyāṇaṁ tatra vai dhruvam ||',
        meaning:
          'In whichever home husband and wife cherish and delight in one another with mutual respect, there auspicious harmony abides forever.',
      },
    ],
  },

  rasashastra: {
    introNote:
      'Pioneered by Siddha Nagarjuna (Rasaratnakara) and Vagbhata (Rasaratna Samucchaya) — ancient India’s sophisticated laboratory science of alchemy, metallurgy, mineral purification (Shodhana), and rejuvenative Ayurvedic Rasayana.',
    episodes: [
      {
        title: 'Episode 1 · Acharya Nagarjuna’s Laboratory (Rasashala) & Metallurgic Mastery',
        sanskritHeading: 'रसशाला एवं भस्म निर्माण विज्ञानम्',
        narrative: [
          'Inside carefully designed ancient laboratories (Rasashalas) equipped with crucibles, distillation stills (Patanayantra), and controlled furnaces, Siddha Nagarjuna and Indian metallurgists mastered zinc smelting, rust-free ironwork (seen still gleaming in Delhi’s Iron Pillar), and multi-stage herbal purification (Shodhana and Marana) transforming raw minerals into gentle, ultra-fine Ayurvedic healing Bhasmas.',
        ],
        spiritualTakeaway:
          'Just as fire and patient purification refine crude ore into healing gold, inner discipline refines human character.',
      },
      {
        title: 'Episode 2 · Rasayana · Inner Rejuvenation Serving Health & Contemplation',
        sanskritHeading: 'रसायन एवं देहवादः · Vitality for Liberation',
        narrative: [
          'Far from chasing mere gold, Rasashastra’s highest ideal (Dehavada) sought vibrant vitality and longevity (Kayakalpa) so the seeker could serve humanity and realize supreme spiritual freedom (Jivanmukti) in a healthy body.',
        ],
        spiritualTakeaway:
          'True alchemy transforms our own vitality into clarity, resilience, and compassionate service.',
      },
    ],
    shlokas: [
      {
        citation: 'Rasaratna Samucchaya 1.1',
        title: 'Salutation to Lord Shiva, Source of Healing Alchemy',
        sanskrit:
          'यस्यान्दलवाच्चराचरमिदं विश्वं समुज्जृम्भते ।\nतं वन्दे रसतन्त्रमूलपुरुषं श्रीपार्वतीवल्लभम् ॥',
        transliteration:
          'yasyānanda-lavāc carācaram idaṁ viśvaṁ samujjṛmbhate |\ntaṁ vande rasa-tantra-mūla-puruṣaṁ śrī-pārvatī-vallabham ||',
        meaning:
          'I bow to Lord Shiva, beloved of Mother Parvati and primordial inspirer of Rasashastra, from a single spark of whose bliss the entire universe blossoms.',
      },
      {
        citation: 'Rasarnava · Purpose of Vitality',
        title: 'A Healthy Body Sustains Liberation in Life',
        sanskrit:
          'पिण्डे स्थिरे भवेन्मुक्तिर्निश्चितं जीवतां सताम् ॥',
        transliteration:
          'piṇḍe sthire bhaven muktir niścitaṁ jīvatāṁ satām ||',
        meaning:
          'When the living body is kept steady, balanced, and strong, earnest seekers surely realize freedom right within this lifetime.',
      },
      {
        citation: 'Charaka / Rasayana Ideal',
        title: 'Fruits of True Rejuvenation',
        sanskrit:
          'दीर्घमायुः स्मृतिं मेधामारोग्यं तरुणं वयः ।\nप्रभावर्णस्वरौदार्यं रसायनात्समश्नुते ॥',
        transliteration:
          'dīrgham āyuḥ smṛtiṁ medhām ārogyaṁ taruṇaṁ vayaḥ |\nprabhā-varṇa-svaraudāryaṁ rasāyanāt samaśnute ||',
        meaning:
          'Longevity, clear memory, bright intellect, vibrant health, youthful vigor, radiant voice, and vitality blossom through harmonious Rasayana.',
      },
    ],
  },

  /* ===================== 6. AGAMAS & ITIHASA (2) ===================== */
  'agama-tantra-shastra': {
    introNote:
      'The three great sacred streams — Shaiva Agamas (28 Siddhanta & Kashmir Trika), Vaishnava Agamas (Pancharatra & Vaikhanasa), and Shakta Tantras (64 Shri Vidya Tantras) — uniting temple consecration, sacred geometry (Yantra), Mantra, and living Bhakti.',
    episodes: [
      {
        title: 'Episode 1 · The Three Luminous Streams · Shaiva, Vaishnava & Shakta Agamas',
        sanskritHeading: 'आगम त्रिवेणी · Temple Worship, Yantra & Mantra',
        narrative: [
          'Structured across four timeless quarters — Jnana (philosophy), Yoga (inner meditation), Kriya (temple construction and Prana Pratishtha consecration), and Charya (daily ethical worship and festivals) — the Agamas transformed Vedic wisdom into India’s vibrant living temple heritage from Tirumala and Chidambaram to Kamakhya and Madurai.',
        ],
        spiritualTakeaway:
          'Outer temple worship is a mirror teaching us to worship the living Divine inside our own heart.',
      },
      {
        title: 'Episode 2 · Shri Chakra & Shiva-Shakti Union · Seeing the Whole World as Sacred',
        sanskritHeading: 'श्रीचक्र एवं प्रत्यभिज्ञा दर्शनम् · Non-Dual Awareness',
        narrative: [
          'In Shri Vidya and Kashmir Shaivism (Vijnana Bhairava Tantra’s 112 meditation doors), the world is celebrated not as a trap to flee, but as the shimmering, joyful expression of Shiva and Shakti — visualized through the nine interlocking triangles of the sacred Shri Yantra converging at the tranquil central Bindu.',
        ],
        spiritualTakeaway:
          'Every breath, sight, and sound can become a quiet doorway to recognizing sacred Presence.',
      },
    ],
    shlokas: [
      {
        citation: 'Agama Etymology · Pingalamata',
        title: 'Sacred Meaning of "Agama"',
        sanskrit:
          'आगतं शिववक्त्रेभ्यो गतं च गिरिजानने ।\nमतं च वासुदेवस्य तस्मादागम उच्यते ॥',
        transliteration:
          'āgataṁ śiva-vaktrebhyo gataṁ ca girijānane |\nmataṁ ca vāsudevasya tasmād āgama ucyate ||',
        meaning:
          'Come forth (A-gata) from Lord Shiva, cherished (Ga-ta) by Mother Girija, and honored (Ma-ta) by Lord Vasudeva — therefore this timeless wisdom is called Agama.',
      },
      {
        citation: 'Saundarya Lahari 1 (Shri Vidya Tradition)',
        title: 'Shiva United With Shakti Creates All Harmony',
        sanskrit:
          'शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुं ।\nन चेदेवं देवो न खलु कुशलः स्पन्दितुमपि ॥',
        transliteration:
          'śivaḥ śaktyā yukto yadi bhavati śaktaḥ prabhavitum |\nna ced evaṁ devo na khalu kuśalaḥ spanditum api ||',
        meaning:
          'Only when united with Shakti does Shiva manifest the cosmos; without Her radiant grace, Consciousness itself does not even stir.',
      },
      {
        citation: 'Vijnana Bhairava Tantra 155',
        title: 'Every Place Is a Living Temple',
        sanskrit:
          'सर्वत्र भैरवो भावः सामान्येष्वपि गोचरः ।\nन च तद्व्यतिरेकेण परोऽस्तीत्यद्वया गतिः ॥',
        transliteration:
          'sarvatra bhairavo bhāvaḥ sāmānyeṣv api gocaraḥ |\nna ca tad-vyatirekeṇa paro’stīty advayā gatiḥ ||',
        meaning:
          'Sacred Divine Presence shines everywhere, even in ordinary daily moments; recognizing nothing separate from That is the supreme non-dual path.',
      },
    ],
  },

  'itihasa-shastra': {
    introNote:
      'The two colossal pillars of Indian civilization — Adi Kavi Valmiki’s 24,000-verse Shrimad Ramayana and Maharshi Veda Vyasa’s 100,000-verse Mahabharata (enshrining the Bhagavad Gita and Vishnu Sahasranama) — embodying eternal Dharma through living human drama.',
    episodes: [
      {
        title: 'Episode 1 · Shrimad Ramayana · Shri Rama’s Living Dharma & Hanuman’s Devotion',
        sanskritHeading: 'श्रीमद्रामायणम् · Adi Kavi Valmiki',
        narrative: [
          'Born from Sage Valmiki’s spontaneous compassion (Shoka becoming Shloka), the Ramayana walks beside Maryada Purushottama Shri Rama, luminous Mother Sita, devoted Lakshmana, selfless Bharata, and fearless Shri Hanuman across seven radiant Kandas — from Ayodhya’s joyful renunciation of the throne to honor a father’s promise, through Hanuman’s leap across the ocean in Sundara Kanda, to the triumph of righteousness and Rama Rajya.',
        ],
        spiritualTakeaway:
          'Shri Rama shows how unshakable integrity, humility, and compassion look in real human relationships.',
      },
      {
        title: 'Episode 2 · Mahabharata · Dharma’s Subtleties, the Gita & Bhishma’s Vishnu Sahasranama',
        sanskritHeading: 'महाभारतम् · Maharshi Veda Vyasa',
        narrative: [
          'Declared the "Fifth Veda" of which it is said "Whatever exists anywhere is found here," Maharshi Vyasa’s eighteen-Parva Mahabharata explores every nuance of human ambition, loyalty, forgiveness, and conscience — crowned by Shri Krishna’s Bhagavad Gita at Kurukshetra and Grandsire Bhishma’s serene transmission of the Vishnu Sahasranama and Shanti Parva wisdom to Yudhishthira.',
        ],
        spiritualTakeaway:
          'Raise your arms with Maharshi Vyasa: hold steadfastly to Dharma — for from Dharma alone flow lasting prosperity and joy.',
      },
    ],
    shlokas: [
      {
        citation: 'Valmiki Ramayana · Sundara Kanda (Hanuman’s Salute)',
        title: 'Victory to Righteous Shri Rama & Mother Sita',
        sanskrit:
          'रामो विग्रहवान्धर्मः साधुः सत्यपराक्रमः ।\nराजा सर्वस्य लोकस्य देवानामिव वासवः ॥',
        transliteration:
          'rāmo vigrahavān dharmaḥ sādhuḥ satya-parākramaḥ |\nrājā sarvasya lokasya devānām iva vāsavaḥ ||',
        meaning:
          'Shri Rama is Dharma embodied in living form — noble, gentle, and invincible in Truth.',
      },
      {
        citation: 'Mahabharata · Svargarohana Parva (Vyasa’s Cry)',
        title: 'Never Abandon Dharma',
        sanskrit:
          'ऊर्ध्वबाहुर्विरौम्येष न च कश्चिच्छृणोति मे ।\nधर्मादर्थश्च कामश्च स किमर्थं न सेव्यते ॥',
        transliteration:
          'ūrdhva-bāhur viraumy eṣa na ca kaścic chṛṇoti me |\ndharmād arthaś ca kāmaś ca sa kim-arthaṁ na sevyate ||',
        meaning:
          'With uplifted arms I cry out: from Dharma alone flow true prosperity and lasting joy — why then do people hesitate to live by Dharma?',
      },
      {
        citation: 'Mahabharata · Shanti Parva',
        title: 'Yato Dharmas Tato Jayah · Where Dharma Is, There Is Victory',
        sanskrit:
          'यतो धर्मस्ततः कृष्णो यतः कृष्णस्ततो जयः ॥',
        transliteration:
          'yato dharmas tataḥ kṛṣṇo yataḥ kṛṣṇas tato jayaḥ ||',
        meaning:
          'Where righteousness (Dharma) stands, there abides Lord Shri Krishna; and where Krishna abides, there dwells ultimate victory.',
      },
    ],
  },
};
