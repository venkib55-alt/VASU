import type { ScriptureEpisodeItem } from './vedasUpanishadsEpisodes';
import {
  SHASTRA_ADDITIONAL_EPISODES_A,
  SHASTRA_DEEP_DETAILS_A,
  type ShastraDeepDetail,
  type ShastraPrincipleItem,
} from './shastrasFullDetailsA';

export type { ShastraDeepDetail, ShastraPrincipleItem };

const SHASTRA_DEEP_DETAILS_B: Record<string, ShastraDeepDetail> = {
  'ayurveda-shastra': {
    lineageAndEra:
      'Upaveda of the Atharvaveda & Rigveda; transmitted from Lord Dhanvantari and Sage Bharadvaja through Atreya, Agnivesha, Charaka, Sushruta, and Vagbhata (the Brihattrayi).',
    canonicalTexts:
      'Charaka Samhita, Sushruta Samhita, Ashtanga Hridaya, Ashtanga Samgraha, Madhava Nidana, Bhavaprakasha.',
    corePrinciples: [
      {
        concept: 'Tridosha & Panchamahabhuta Balance',
        sanskrit: 'वात · पित्त · कफ · पञ्चमहाभूतम्',
        detail:
          'Diagnoses individual constitution (Prakriti) and imbalance (Vikriti) through Vata (movement/air-space), Pitta (metabolism/fire-water), and Kapha (structure/earth-water).',
      },
      {
        concept: 'Ashtanga Ayurveda (Eight Clinical Specialties)',
        sanskrit: 'अष्टाङ्ग आयुर्वेदः',
        detail:
          'Encompasses internal medicine (Kayachikitsa), surgery (Shalya), ENT & eye care (Shalakya), pediatrics, toxicology, rejuvenation (Rasayana), vitality, and holistic mental care.',
      },
      {
        concept: 'Swasthavritta (Daily & Seasonal Prevention)',
        sanskrit: 'दिनचर्या एवं ऋतुचर्या',
        detail:
          'Emphasizes preventive living through mindful food, strong digestive fire (Agni), restorative sleep, daily routine, and joyful ethical conduct (Achara Rasayana).',
      },
    ],
    modernRelevance:
      'Inspires preventive lifestyle medicine, personalized nutrition, herbal wellness, gut-brain balance, and compassionate patient-centered healing.',
  },

  'dhanurveda-shastra': {
    lineageAndEra:
      'Upaveda of the Yajurveda; preserved through sages Vishwamitra, Parashurama, Dronacharya, and Vasishtha’s Dhanurveda Samhita.',
    canonicalTexts:
      'Vasishtha Dhanurveda Samhita, Agni Purana (Dhanurveda chapters), Shiva Dhanurveda, Nitiprakashika.',
    corePrinciples: [
      {
        concept: 'Dharma-Yuddha (Chivalrous Ethical Defense)',
        sanskrit: 'धर्मयुद्ध नीतिः',
        detail:
          'Permits strength solely to shield the innocent and uphold justice — strictly forbidding attacks on unarmed, retreating, or non-combatant persons.',
      },
      {
        concept: 'Ekagrata & Prana-Samyama (Breath & Focus)',
        sanskrit: 'एकाग्रता एवं स्थिरलक्ष्यम्',
        detail:
          'Trains unshakeable posture, steady breath control, and single-pointed concentration — exemplified by Arjuna seeing only the bird’s eye.',
      },
      {
        concept: 'Chatur-Vidha Mastery (Physical, Mental, Strategic, Moral)',
        sanskrit: 'बलं धैर्यं धर्मश्च',
        detail:
          'Holds that physical skill without self-restraint is dangerous; true valor unites physical discipline with calm fearlessness and compassion.',
      },
    ],
    modernRelevance:
      'Cultivates martial arts ethics, calm composure under pressure, breath-coordinated focus, and protective civic courage.',
  },

  'gandharvaveda-shastra': {
    lineageAndEra:
      'Upaveda of the Samaveda; developed from Narada’s Sangita Makaranda and Bharata’s Natyashastra to Sarngadeva’s Sangita Ratnakara, Venkatamakhin, and Saint Tyagaraja.',
    canonicalTexts:
      'Sangita Ratnakara, Brihaddeshi (Matanga), Naradiya Shiksha, Chaturdandi Prakashika, Swaramelakalanidhi.',
    corePrinciples: [
      {
        concept: 'Nada-Brahman (Sound as Divine Presence)',
        sanskrit: 'नादब्रह्म उपासना',
        detail:
          'Reveres pure musical vibration (Ahata Nada) as a joyful bridge leading the listening heart into silent cosmic resonance (Anahata Nada).',
      },
      {
        concept: 'Raga, Tala & 22 Shrutis',
        sanskrit: 'सप्तस्वर · २२ श्रुतयः · राग · ताल',
        detail:
          'Weaves seven foundational notes (Sa-Ri-Ga-Ma-Pa-Dha-Ni) across 22 microtones (Shrutis) and cyclical rhythm (Tala) tuned to moods and hours of the day.',
      },
      {
        concept: 'Sangita-Traya (Vocal, Instrumental & Dance)',
        sanskrit: 'गीतं वाद्यं तथा नृत्यम्',
        detail:
          'Unites singing, sacred solo instruments (Veena, Bansuri, Tanpura, Mridangam, Tabla), and graceful movement as complete devotional offering.',
      },
    ],
    modernRelevance:
      'Nurtures Hindustani and Carnatic classical music, sound therapy, emotional healing, and meditative bhajan singing.',
  },

  'sthapatyaveda-shastra': {
    lineageAndEra:
      'Upaveda of the Atharvaveda; codified by Vishwakarma, Maya Danava, Manasara, and King Bhoja (Samarangana Sutradhara).',
    canonicalTexts:
      'Mayamata, Manasara Shilpa Shastra, Vishwakarma Prakasha, Samarangana Sutradhara, Kashyapa Shilpa.',
    corePrinciples: [
      {
        concept: 'Vastu Purusha Mandala (Harmonic Spatial Grid)',
        sanskrit: 'वास्तुपुरुषमण्डलम्',
        detail:
          'Aligns homes, gardens, and temple sanctums with cardinal solar orientation, airflow, daylight, and balanced geometric proportions.',
      },
      {
        concept: 'Temple as Cosmic Body (Devalaya Architecture)',
        sanskrit: 'नागर · द्रविड · वेसर शैली',
        detail:
          'Designs Garbhagriha (womb-sanctum), Shikhara/Vimana spire, Mandapa halls, and water tanks (Pushkarinis) to mirror the ascent of consciousness.',
      },
      {
        concept: 'Panchabhuta Ecological Harmony',
        sanskrit: 'पञ्चभूत सामञ्जस्यम्',
        detail:
          'Integrates rainwater harvesting, passive thermal cooling, natural stone/timber, open courtyards (Brahmasthana), and sacred groves.',
      },
    ],
    modernRelevance:
      'Guides sustainable biophilic architecture, passive solar daylighting, acoustic temple design, and serene living spaces.',
  },

  'dharma-shastra': {
    lineageAndEra:
      'Rooted in Vedic Dharma Sutras (Apastamba, Gautama, Baudhayana) and Smriti literature (Yajnavalkya, Parashara, Narada, Brihaspati), continually adapted to changing ages (Yuga-Dharma).',
    canonicalTexts:
      'Yajnavalkya Smriti, Parashara Smriti, Narada Smriti, Mitakshara (Vijnaneshvara), Dharmasindhu.',
    corePrinciples: [
      {
        concept: 'Sadharana Dharma (Ten Universal Virtues)',
        sanskrit: 'धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः · धीर्विद्या सत्यमक्रोधः',
        detail:
          'Teaches ten universal human duties binding on every person: patience, forgiveness, self-control, non-stealing, purity, sensory poise, discernment, learning, truthfulness, and freedom from anger.',
      },
      {
        concept: 'Four Sources of Ethical Discernment',
        sanskrit: 'श्रुति · स्मृति · सदाचार · आत्मतुष्टिः',
        detail:
          'Balances timeless scripture, living tradition, the conduct of compassionate exemplars (Sadachara), and the clear voice of a purified conscience (Atma-tushti).',
      },
      {
        concept: 'Pancha-Mahayajna (Five Daily Gratitudes)',
        sanskrit: 'ब्रह्म · देव · पितृ · मनुष्य · भूतयज्ञः',
        detail:
          'Encourages daily gratitude toward wisdom/teachers, nature’s forces, ancestors, fellow humans (hospitality), and animals/birds/plants.',
      },
    ],
    modernRelevance:
      'Offers an enduring ethic of conscientious duty, civic responsibility, environmental stewardship, and restorative harmony.',
  },

  arthashastra: {
    lineageAndEra:
      'Composed by Acharya Kautilya (Chanakya / Vishnugupta) of Takshashila, mentor to Emperor Chandragupta Maurya (c. 4th century BCE).',
    canonicalTexts:
      'Kautilya’s Arthashastra (15 Adhikaranas / Books, 150 Chapters, 6,000 Shlokas), Kamandaka’s Nitisara.',
    corePrinciples: [
      {
        concept: 'Prajasukhe Sukham Rajnah (Citizen-First Governance)',
        sanskrit: 'प्रजासुखे सुखं राज्ञः प्रजानां च हिते हितम्',
        detail:
          'Declares that a ruler’s happiness rests solely in the welfare of citizens; leaders must serve public good rather than personal whim.',
      },
      {
        concept: 'Saptanga Rajya (Seven Pillars of a Strong State)',
        sanskrit: 'स्वामी · अमात्य · जनपद · दुर्ग · कोष · दण्ड · मित्र',
        detail:
          'Systematizes governance across leadership, capable ministers, prosperous citizens/territory, infrastructure, fair treasury, rule of law, and peaceful alliances.',
      },
      {
        concept: 'Anvikshiki & Fair Taxation',
        sanskrit: 'आन्वीक्षिकी · कोषमूलो दण्डः',
        detail:
          'Places philosophical critical thinking (Anvikshiki) as the lamp of all sciences, advocating gentle, sustainable taxation like a gardener plucking only ripe fruit.',
      },
    ],
    modernRelevance:
      'Remains a landmark treatise in public administration, economics, anti-corruption accountability, ecological forestry, and ethical leadership.',
  },

  'niti-shastra': {
    lineageAndEra:
      'Distilled by Vidura (Mahabharata Udyoga Parva), Acharya Chanakya, Vishnu Sharma (Panchatantra), Narayana Pandita (Hitopadesha), and Saint Bhartrihari (Nitishataka).',
    canonicalTexts:
      'Vidura Niti, Chanakya Niti, Bhartrihari’s Nitishataka, Panchatantra, Hitopadesha, Tirukkural.',
    corePrinciples: [
      {
        concept: 'Viveka in Everyday Relationships & Decisions',
        sanskrit: 'विवेक एवं समयोचित कर्म',
        detail:
          'Applies practical wisdom to friendship, trustworthy speech, calm negotiation, financial prudence, and recognizing character through actions rather than flattery.',
      },
      {
        concept: 'Satsanga (Power of Noble Company)',
        sanskrit: 'सत्सङ्गतिः कथय किं न करोति पुंसाम्',
        detail:
          'Bhartrihari celebrates noble companionship as a quiet alchemy that clears confusion, elevates speech, honors integrity, and opens peace in every direction.',
      },
      {
        concept: 'Courage With Humility',
        sanskrit: 'विद्या ददाति विनयम्',
        detail:
          'True learning brings humility; humility earns worthiness; worthiness brings honest prosperity; prosperity supports Dharma and lasting happiness.',
      },
    ],
    modernRelevance:
      'Provides timeless, crisp life-mentorship for families, students, leaders, and ethical problem-solving.',
  },

  'shukra-niti': {
    lineageAndEra:
      'Attributed to Acharya Shukracharya (Ushanas) — celebrated master of statecraft, civic welfare, engineering guilds, and self-reliance.',
    canonicalTexts:
      'Shukranitisara (4–5 Chapters covering royal duties, ministers, public works, crafts, and jurisprudence).',
    corePrinciples: [
      {
        concept: 'Merit & Craftsmanship Over Birth',
        sanskrit: 'न जात्या केवलं पूज्यः · गुणकर्मविभागशः',
        detail:
          'Emphasizes evaluating ministers, artisans, and officials by proven integrity, skill, courage, and fairness rather than privilege alone.',
      },
      {
        concept: '64 Kalas & 32 Vidyas (Holistic Education)',
        sanskrit: 'चतुष्षष्टि कलाः · द्वात्रिंशत् विद्याः',
        detail:
          'Catalogs sixty-four practical arts and thirty-two sciences — from agriculture, waterworks, and metallurgy to music, weaving, and diplomacy.',
      },
      {
        concept: 'Public Infrastructure & Rest-Houses',
        sanskrit: 'प्रजाहित निर्माण नीतिः',
        detail:
          'Directs administrations to build wide roads, shaded avenues, clean water reservoirs, fair courts, and traveler shelters for public welfare.',
      },
    ],
    modernRelevance:
      'Champions merit-based administration, vocational skill dignity, civic infrastructure planning, and balanced social welfare.',
  },

  'natya-shastra': {
    lineageAndEra:
      'Composed by Maharshi Bharata Muni as the "Panchama Veda" (Fifth Veda accessible to all); illuminated by Acharya Abhinavagupta’s Abhinavabharati.',
    canonicalTexts:
      'Bharata’s Natyashastra (36 Chapters, ~6,000 verses), Abhinavabharati, Abhinaya Darpana (Nandikeshvara).',
    corePrinciples: [
      {
        concept: 'Navarasa & Rasa-Sutra (Aesthetic Emotional Transformation)',
        sanskrit: 'विभावानुभावव्यभिचारिसंयोगाद्रसनिष्पत्तिः',
        detail:
          'Maps nine universal emotions (Love, Joy, Compassion, Courage, Wonder, Fury, Fear, Revulsion, Peace) elevated through art into serene, selfless aesthetic bliss (Rasa).',
      },
      {
        concept: 'Chaturvidha Abhinaya (Fourfold Sacred Expression)',
        sanskrit: 'आङ्गिक · वाचिक · आहार्य · सात्त्विक अभिनयः',
        detail:
          'Unites body/mudra gesture (Angika), vocal poetry/music (Vachika), costume/stagecraft (Aharya), and genuine inner emotional presence (Sattvika).',
      },
      {
        concept: 'Universal Inclusivity of Art',
        sanskrit: 'नाट्यं लोकवृत्तानुकरणम्',
        detail:
          'Created so wisdom, solace, laughter, and Dharma could uplift every person regardless of background, age, or scholarship.',
      },
    ],
    modernRelevance:
      'Foundational manual behind Bharatanatyam, Kuchipudi, Odissi, Kathak, Kathakali, Manipuri, Mohiniyattam, Sattriya, theater, and cinematic storytelling.',
  },

  'alankara-shastra': {
    lineageAndEra:
      'Developed by luminaries Bhamaha, Dandin, Vamana, Anandavardhana (Dhvanyaloka), Abhinavagupta, Mammata (Kavyaprakasha), and Vishwanatha (Sahityadarpana).',
    canonicalTexts:
      'Dhvanyaloka, Kavyaprakasha, Sahityadarpana, Kavyadarsha, Rasagangadhara (Jagannatha Panditaraja).',
    corePrinciples: [
      {
        concept: 'Dhvani (Luminous Suggested Meaning)',
        sanskrit: 'काव्यस्यात्मा ध्वनिः',
        detail:
          'Anandavardhana showed that supreme poetry resonates beyond literal words like the lingering overtone of a temple bell, awakening unspoken insight in the listener.',
      },
      {
        concept: 'Sahridaya (The Attuned Heart)',
        sanskrit: 'सहृदय संवादः',
        detail:
          'Great art blossoms in dialogue between poet and Sahridaya — a sensitive, open-hearted reader whose heart beats in resonance with beauty and truth.',
      },
      {
        concept: 'Auchitya (Graceful Proportion & Elegance)',
        sanskrit: 'औचित्यं रससिद्धस्य स्थिरं काव्यस्य जीवितम्',
        detail:
          'Kshemendra declared propriety and proportion (Auchitya) the living soul of elegance — ornament serves feeling, never overwhelms it.',
      },
    ],
    modernRelevance:
      'Refines literary craftsmanship, devotional lyric composition, respectful persuasive speech, and aesthetic sensitivity.',
  },

  'kama-shastra': {
    lineageAndEra:
      'Grounded in the Vedic Purushartha framework (Dharma, Artha, Kama, Moksha); codified by Acharya Vatsyayana as a dignified guide to cultured household harmony and the 64 fine arts.',
    canonicalTexts:
      'Vatsyayana’s Kamasutra (7 Parts), Yashodhara’s Jayamangala commentary, Kalidasa’s aesthetic treatises.',
    corePrinciples: [
      {
        concept: 'Trivarga Harmony (Kama Guided by Dharma & Artha)',
        sanskrit: 'धर्मार्थकामानां समवायः',
        detail:
          'Teaches that joy, beauty, affection, and sensory delight flourish genuinely only when anchored in Dharma (ethics) and Artha (responsible livelihood).',
      },
      {
        concept: 'Grihastha Grace & Mutual Respect',
        sanskrit: 'गृहस्थ सौहार्दम् · चतुष्षष्टि कलाः',
        detail:
          'Celebrates cultured household life enriched by gardening, music, cooking, hospitality, conversation, and tender lifelong companionship.',
      },
      {
        concept: 'Aesthetic Refinement Without Indulgence',
        sanskrit: 'संयमयुक्त सौन्दर्यबोधः',
        detail:
          'Explicitly warns against compulsion or harm; refined joy elevates emotional warmth and gratitude rather than enslaving the senses.',
      },
    ],
    modernRelevance:
      'Honors healthy emotional intimacy, artistic culture at home, and balanced appreciation of life’s beauty within ethical integrity.',
  },

  rasashastra: {
    lineageAndEra:
      'Pioneered by Siddha Nagarjuna, Vagbhata (Rasaratna Samucchaya), and Nityanatha Siddha — India’s classical tradition of iatrochemistry, mineral purification, and metallurgy.',
    canonicalTexts:
      'Rasarnava, Rasaratna Samucchaya, Rasahridaya Tantra, Rasendra Chudamani, Rasaprakasha Sudhakara.',
    corePrinciples: [
      {
        concept: 'Shodhana & Marana (Purification & Transformation)',
        sanskrit: 'शोधन · मारण · संस्कारः',
        detail:
          'Developed meticulous multi-stage herbal washing, calcination (Puta), and apparatus engineering (Yantras like Dola, Patana, Tiryak-Patana) to transform raw minerals into safe micro-fine Bhasmas.',
      },
      {
        concept: 'Rasashala (Classical Indian Laboratory Design)',
        sanskrit: 'रसशाला · यन्त्रविधानम्',
        detail:
          'Described clean, ventilated laboratories with specialized furnaces (Koshthi), crucibles (Musha), and strict practitioner ethics of truthfulness and non-greed.',
      },
      {
        concept: 'Dehavada (Rejuvenation & Longevity Service)',
        sanskrit: 'देहवाद · रसायन चिकित्सा',
        detail:
          'Oriented classical alchemy not toward gold-hoarding, but toward healing stubborn illnesses, restoring vitality, and supporting contemplative longevity.',
      },
    ],
    modernRelevance:
      'Highlights India’s historic innovations in zinc distillation, rust-resistant metallurgy (Delhi Iron Pillar), laboratory apparatus, and herbal-mineral pharmacology.',
  },

  'agama-tantra-shastra': {
    lineageAndEra:
      'Encompasses the three great living temple & sadhana streams — Shaiva Agamas (28 Siddhanta + Kashmir Trika), Vaishnava Agamas (Pancharatra & Vaikhanasa), and Shakta Tantras (Sri Vidya & 64 Tantras).',
    canonicalTexts:
      'Kamikagama, Vijnana Bhairava Tantra, Shiva Sutras, Ahirbudhnya Samhita, Mahanirvana Tantra, Saundarya Lahari.',
    corePrinciples: [
      {
        concept: 'Chatushpada (Four Pillars of Agama)',
        sanskrit: 'ज्ञान · योग · क्रिया · चर्या',
        detail:
          'Integrates philosophy (Jnana), inner meditation (Yoga), temple/mudra/mantra consecration (Kriya), and daily compassionate living (Charya).',
      },
      {
        concept: 'Mantra, Yantra & Mudra Synergy',
        sanskrit: 'मन्त्र · यन्त्र · मुद्रा · प्राणप्रतिष्ठा',
        detail:
          'Harmonizes sacred sound (Mantra), geometric energy diagram (Yantra like Sri Chakra), and conscious hand gesture (Mudra) to awaken living devotion.',
      },
      {
        concept: 'Embodied Sacredness (Devo Bhutva Devam Yajet)',
        sanskrit: 'देवो भूत्वा देवं यजेत्',
        detail:
          'Teaches that one worships the Divine by first recognizing the Divine within oneself — honoring the body, breath, and world as sacred temple.',
      },
    ],
    modernRelevance:
      'Sustains daily puja, temple architecture and festivals across India, meditative visualization (Vijnana Bhairava’s 112 meditations), and sacred mantra practice.',
  },

  'itihasa-shastra': {
    lineageAndEra:
      'Composed by Adikavi Maharshi Valmiki (Shrimad Ramayana — 24,000 verses) and Maharshi Krishna Dvaipayana Veda Vyasa (Mahabharata — 100,000 verses including the Bhagavad Gita).',
    canonicalTexts:
      'Valmiki Ramayana (7 Kandas), Vyasa Mahabharata (18 Parvas), Bhagavad Gita, Vishnu Sahasranama, Harivamsha, Ramcharitmanas.',
    corePrinciples: [
      {
        concept: 'Dharma in Real-World Complexity',
        sanskrit: 'यतो धर्मस्ततो जयः · रामो विग्रहवान् धर्मः',
        detail:
          'Illustrates timeless Vedic ethics not in abstract theory, but through vivid human choices — Sri Rama’s steadfast compassion and promise-keeping, and the Mahabharata’s nuanced dilemmas of duty.',
      },
      {
        concept: 'Chatur-Purushartha Integration',
        sanskrit: 'धर्म · अर्थ · काम · मोक्ष',
        detail:
          'Shows how every human aspiration — ethics, livelihood, love, and spiritual freedom — must remain anchored in Dharma ("What is found here is found everywhere").',
      },
      {
        concept: 'Living Transmission Across Generations',
        sanskrit: 'इतिहास पुराणाभ्यां वेदं समुपबृंहयेत्',
        detail:
          'Carries the deepest Upanishadic insights into every village, family, dance, song, and heart through unforgettable stories and sacred characters.',
      },
    ],
    modernRelevance:
      'Offers enduring mentorship in family loyalty, courageous leadership, ethical conflict resolution, forgiveness, and devotion.',
  },
};

const SHASTRA_ADDITIONAL_EPISODES_B: Record<string, ScriptureEpisodeItem[]> = {
  'ayurveda-shastra': [
    {
      title: 'Episode 3 · Acharya Sushruta · Pioneer of Compassionate Surgery & Healing',
      sanskritHeading: 'सुश्रुत संहिता · Ancient Surgical Excellence',
      narrative: [
        'Along the sacred banks of the Ganga in Varanasi, Acharya Sushruta trained physicians not only in over 120 precision surgical instruments and reconstructive procedures (including rhinoplasty and cataract care), but also in relentless gentleness and clinical observation.',
        'Sushruta defined true health (Swastha) holistically: balanced Doshas, vibrant digestion (Agni), healthy tissues, clean elimination, and above all "Prasannatmendriya-manah" — a cheerful, tranquil soul, senses, and mind.',
      ],
      spiritualTakeaway:
        'True health is never just the absence of illness — it is vibrant body harmony united with a joyful, peaceful mind.',
    },
    {
      title: 'Episode 4 · Achara Rasayana · How Kindness & Truth Rejuvenate the Body',
      sanskritHeading: 'आचार रसायनम् · Charaka Samhita Chikitsa 1.4',
      narrative: [
        'After describing precious rejuvenating herbs like Amalaki, Ashwagandha, and Brahmi, Maharshi Charaka reveals the supreme Rasayana (elixir of longevity) that costs nothing at all: speaking truth, letting go of anger, honoring elders, sleeping peacefully, practicing compassion, and keeping calm daily rhythm.',
      ],
      spiritualTakeaway:
        'A calm, truthful, compassionate heart is the finest daily medicine for long, radiant life.',
    },
  ],

  'dhanurveda-shastra': [
    {
      title: 'Episode 3 · Arjuna and the Wooden Bird · The Art of Unbroken Focus',
      sanskritHeading: 'लक्ष्यवेध एकाग्रता · Mastery of Attention',
      narrative: [
        'When Guru Dronacharya asked his royal students what they saw while aiming at a clay bird perched on a high tree branch, most described the tree, leaves, sky, and fellow princes. Only Arjuna answered softly: "Guruji, I see nothing but the eye of the bird."',
        'Dhanurveda reveals that outer precision flows directly from inner stillness — when distracting mental chatter falls silent, action becomes effortless and exact.',
      ],
      spiritualTakeaway:
        'Great skill in any field comes from gentle, complete presence with the single task before you.',
    },
    {
      title: 'Episode 4 · Shielding the Vulnerable · The Code of Noble Strength',
      sanskritHeading: 'क्षत्रिय धर्मः · Strength Guided by Mercy',
      narrative: [
        'Across Vasishtha’s Dhanurveda and the epics, strength without compassion is condemned as mere cruelty. True martial discipline trains calm restraint, respect for elders and civilians, and readiness to stand courageously whenever justice and the helpless need protection.',
      ],
      spiritualTakeaway:
        'Real courage protects life gently and refuses ever to bully or exploit the weak.',
    },
  ],

  'gandharvaveda-shastra': [
    {
      title: 'Episode 3 · Time Theory of Ragas · Harmonizing Music With Dawn, Noon & Dusk',
      sanskritHeading: 'राग समय चक्रम् · Musical Ecology',
      narrative: [
        'Gandharvaveda discovered that human consciousness shifts subtly with the turning of the sun. Dawn Ragas like Bhairav and Bhupalam awaken serene reverence at sunrise; luminous afternoon Ragas like Bhimpalasi steady active focus; and evening Ragas like Yaman and Kalyani soothe the heart into tranquil devotion at dusk.',
        'Listening to or chanting even a single pure drone on the Tanpura realigns breath and heart rhythm with natural peace.',
      ],
      spiritualTakeaway:
        'Music is not mere entertainment — pure melody tuned to the hour becomes direct meditation.',
    },
    {
      title: 'Episode 4 · Saint Tyagaraja & Nada-Upasana · Singing Straight to the Divine',
      sanskritHeading: 'नादलोलुडै · Sangita Ratnakara',
      narrative: [
        'Sarngadeva opens the Sangita Ratnakara bowing to Nada-Brahman — the Supreme Spirit shining as living musical vibration. Saint-composers like Tyagaraja, Muthuswami Dikshitar, Purandara Dasa, Mirabai, and Tansen proved that a single note offered without ego can melt stones and carry the listener directly into bliss.',
      ],
      spiritualTakeaway:
        'Sing with heartfelt devotion rather than pride, and every melody turns into prayer.',
    },
  ],

  'sthapatyaveda-shastra': [
    {
      title: 'Episode 3 · From Sacred Courtyard to Temple Spire · Architecture as Meditation',
      sanskritHeading: 'देवालय वास्तुशास्त्रम् · Sacred Space',
      narrative: [
        'Walking into a classical Indian temple designed by Sthapatyaveda is a quiet physical journey inward: from the wide sunlit Gopuram gateway through breezy pillared Mandapas into the hushed, candle-lit Garbhagriha sanctum. Sound softens, outer rush fades, and the vertical Shikhara above lifts awareness heavenward.',
        'In homes too, open central courtyards (Brahmasthana), morning eastern light, cool cross-ventilation, and natural earth materials create calm sanctuary for the whole family.',
      ],
      spiritualTakeaway:
        'Thoughtful, sunlit, clutter-free spaces quietly nurture a peaceful mind.',
    },
    {
      title: 'Episode 4 · Water Temples & Stepwells · Engineering in Harmony With Nature',
      sanskritHeading: 'पुष्करिणी एवं वापी निर्माणम्',
      narrative: [
        'Ancient Sthapatis never designed temples or towns without Pushkarinis (temple tanks), stepwells (Vapis), and tree-lined reservoirs. By harvesting monsoon rains into carved stone basins that cooled summer breezes and nourished entire villages year-round, Sthapatyaveda united breathtaking beauty with ecological stewardship.',
      ],
      spiritualTakeaway:
        'True architecture gives back to earth, water, and community instead of exhausting them.',
    },
  ],

  'dharma-shastra': [
    {
      title: 'Episode 3 · Five Daily Gratitudes (Pancha-Mahayajna) · Sacred Household Living',
      sanskritHeading: 'पञ्चमहायज्ञाः · Daily Living Dharma',
      narrative: [
        'Rather than confining spirituality to temple holidays, Dharma Shastra woven five gentle daily acts of gratitude right into ordinary home life: Brahma-Yajna (reading or sharing a few lines of wisdom), Deva-Yajna (lighting a lamp in gratitude to nature’s forces), Pitri-Yajna (honoring parents and ancestors), Manushya-Yajna (welcoming guests and feeding the hungry), and Bhuta-Yajna (leaving water or grain for birds, cows, and creatures).',
      ],
      spiritualTakeaway:
        'Small daily habits of gratitude toward teachers, family, strangers, and nature make home life deeply sacred.',
    },
    {
      title: 'Episode 4 · Yuga-Dharma · How Eternal Ethics Adapts Compassionate Wisdom Over Time',
      sanskritHeading: 'देशकालपात्र विवेकः · Living Tradition',
      narrative: [
        'Great jurists like Parashara and Yajnavalkya explicitly recognized that while universal virtues — truth, non-harm, compassion, and fairness — are eternal (Sanatana), outer social customs evolve thoughtfully with time, place, and circumstance (Desha-Kala-Patra), always guided by empathy and purified conscience.',
      ],
      spiritualTakeaway:
        'Hold firmly to timeless compassion and truth while applying them thoughtfully to the needs of our era.',
    },
  ],

  arthashastra: [
    {
      title: 'Episode 3 · Kautilya’s Gardener Rule · Fair Prosperity Without Exploitation',
      sanskritHeading: 'पक्वफल न्यायः · Sustainable Economics',
      narrative: [
        'Acharya Chanakya compared wise public revenue to a caring orchard-keeper who gently gathers only ripe fruits while nurturing the trees so the garden flourishes for generations — warning that plucking unripe fruit destroys the orchard itself.',
        'He also outlined consumer protection, fair weights and measures, famine grain reserves, wildlife sanctuaries (Abhayaranya), and strict accountability for public officials.',
      ],
      spiritualTakeaway:
        'Honest wealth grows by nourishing the people and ecosystems that create it, never by draining them.',
    },
    {
      title: 'Episode 4 · Anvikshiki · Why Philosophy Guides Statecraft',
      sanskritHeading: 'प्रदीपः सर्वविद्यानाम् · Arthashastra 1.2',
      narrative: [
        'Before discussing treasury or diplomacy, Kautilya opens the Arthashastra by crowning Anvikshiki (philosophical critical inquiry: Samkhya, Yoga, and Logic) as "the lamp of all sciences, the tool of all wise actions, and the shelter of all duties." Clear ethics and calm self-mastery must precede power.',
      ],
      spiritualTakeaway:
        'Self-mastery and clear ethical discernment are the first qualifications of any trustworthy leader.',
    },
  ],

  'niti-shastra': [
    {
      title: 'Episode 3 · Vidura’s Midnight Counsel · Calm Wisdom When Pride Clouds Judgment',
      sanskritHeading: 'विदुर नीतिः · Speaking Truth Gently',
      narrative: [
        'On the sleepless night before the Mahabharata crisis deepened, distressed King Dhritarashtra summoned his wise brother Vidura. With serene candor, Vidura shared timeless truths on self-restraint, recognizing true friends, controlling anger, avoiding deceit, and guarding mental peace ("He who is not elated by praise nor shattered by insult is truly wise").',
      ],
      spiritualTakeaway:
        'A true friend tells you the gentle truth that protects your character rather than the sweet flattery that harms you.',
    },
    {
      title: 'Episode 4 · Vishnu Sharma’s Panchatantra · Teaching Life Wisdom Through Joyful Stories',
      sanskritHeading: 'पञ्चतन्त्र एवं हितोपदेशः · Storytelling Ethics',
      narrative: [
        'Tasked with educating three restless young princes in six months, eighty-year-old scholar Vishnu Sharma threw away dull lectures and created the Panchatantra — weaving unforgettable fables of clever jackals, loyal doves, cranes, and elephants that traveled across Asia and Europe to become one of the most translated books in human history.',
      ],
      spiritualTakeaway:
        'Stories spoken with warmth and humor plant ethical wisdom far deeper than harsh scolding ever could.',
    },
  ],

  'shukra-niti': [
    {
      title: 'Episode 3 · Dignity of Every Craft · The Sixty-Four Arts of a Thriving Society',
      sanskritHeading: 'चतुष्षष्टि कला सम्मानम्',
      narrative: [
        'Shukra Niti celebrates a remarkably balanced vision of civilization where poets, farmers, physicians, weavers, sculptors, water-engineers, musicians, and teachers are all honored as vital limbs of society. Fair wages, safe guilds, and recognition of skill uplift both dignity and community harmony.',
      ],
      spiritualTakeaway:
        'Honor every honest craft and worker — a healthy society flourishes when skill and integrity are respected everywhere.',
    },
    {
      title: 'Episode 4 · Fair Justice & Listening to Both Sides',
      sanskritHeading: 'न्यायसभा मर्यादा · Impartial Fairness',
      narrative: [
        'Shukracharya insists that no judgment should ever be passed hastily in anger or in private. Courts must hear witnesses openly, weigh evidence patiently, protect the weak against powerful abuse, and remember that justice serves peace rather than vengeance.',
      ],
      spiritualTakeaway:
        'Listen calmly to every side before judging — patience and fairness preserve trust in family and community alike.',
    },
  ],

  'natya-shastra': [
    {
      title: 'Episode 3 · How Lord Brahma Created the Fifth Veda for Every Heart',
      sanskritHeading: 'पञ्चम वेद उत्पत्तिः · Natyashastra Chapter 1',
      narrative: [
        'Natyashastra opens with the Devas requesting Lord Brahma for an uplifting sacred art that could be seen and heard joyfully by every person in society. Drawing speech from the Rigveda, music from the Samaveda, expressive gesture from the Yajurveda, and deep emotion (Rasa) from the Atharvaveda, Brahma gifted Natya to Sage Bharata.',
        'Its mission was declared timeless: "To offer rest to the weary, solace to the grieving, wisdom to the curious, and joy to the noble."',
      ],
      spiritualTakeaway:
        'Sacred art heals weary hearts and conveys high spiritual truth through beauty, rhythm, and empathy.',
    },
    {
      title: 'Episode 4 · Shanta Rasa · When All Eight Emotions Dissolve Into Still Peace',
      sanskritHeading: 'शान्तो रसः · Abhinavagupta’s Aesthetic Crown',
      narrative: [
        'Commenting on Bharata’s eight dramatic Rasas, the great Kashmir master Abhinavagupta crowned Shanta Rasa (Serene Peace) as the quiet canvas on which every human emotion — love, humor, sorrow, courage, and wonder — appears and gracefully subsides, leaving the viewer refreshed and expanded beyond ego.',
      ],
      spiritualTakeaway:
        'Great art lets us experience the full spectrum of human feeling safely and return home to tranquil peace.',
    },
  ],

  'alankara-shastra': [
    {
      title: 'Episode 3 · Anandavardhana & Dhvani · The Bell’s Lingering Resonance in Poetry',
      sanskritHeading: 'ध्वन्यालोकः · Soul of Sacred Literature',
      narrative: [
        'When a bronze temple bell is struck, first comes the crisp direct chime (literal meaning), and then shimmers the long, sweet resonance that fills the air and touches the heart. Kashmir aesthetician Anandavardhana called this lingering poetry Dhvani (suggestion) — showing why Valmiki’s spontaneous grief for a grieving crane bird birthed the first shloka of the Ramayana.',
      ],
      spiritualTakeaway:
        'Words spoken from genuine empathy carry a quiet resonance far deeper than their dictionary meaning.',
    },
    {
      title: 'Episode 4 · Kavya-Prakasha · How Literature Refines Character',
      sanskritHeading: 'कान्तासम्मित तयोपदेशयुजे · Mammata',
      narrative: [
        'Acharya Mammata humorously compared three ways people learn ethics: scripture commands like a master, history advises like a friend, while sublime poetry (Kavya) inspires gently like a beloved partner — charming the heart so naturally that nobility feels effortless.',
      ],
      spiritualTakeaway:
        'Gentle beauty and inspiring stories awaken goodness far more gracefully than rigid commands.',
    },
  ],

  'kama-shastra': [
    {
      title: 'Episode 3 · Balanced Purushartha · Harmony of Duty, Livelihood, Joy & Freedom',
      sanskritHeading: 'चतुर्विध पुरुषार्थ सामरस्यम्',
      narrative: [
        'Unlike philosophies that either reject all joy or chase pleasure recklessly, Sanātana Dharma’s Kama Shastra frames life around balanced harmony: youthful learning, responsible household flourishing enriched with art, music, gardens, and affection, and gradual deepening into spiritual serenity.',
      ],
      spiritualTakeaway:
        'Celebrate wholesome beauty, laughter, and affection as sacred gifts when anchored in respect and Dharma.',
    },
    {
      title: 'Episode 4 · Cultivating the Art of Gracious Home & Hospitality',
      sanskritHeading: 'सौजन्य एवं कलासंस्कृतिः',
      narrative: [
        'Large portions of classical Kama Shastra actually celebrate everyday household refinement — floral rangoli, pleasant conversation, fragrant gardens, musical gatherings, graceful manners, and heartfelt kindness between partners across changing seasons of life.',
      ],
      spiritualTakeaway:
        'Kind speech, small daily courtesies, and shared beauty turn an ordinary home into a loving sanctuary.',
    },
  ],

  rasashastra: [
    {
      title: 'Episode 3 · Siddha Nagarjuna & the Science of Careful Transformation',
      sanskritHeading: 'रसरत्नसमुच्चयः · Ancient Indian Chemistry',
      narrative: [
        'In classical Indian Rasashalas, scholars like Nagarjuna and Vagbhata pioneered distillation, sublimation, controlled calcination, and metallic zinc extraction at Zawar centuries before modern industrial chemistry — always stressing that raw elements must undergo patient purification (Shodhana) with healing herbs before serving medicine.',
      ],
      spiritualTakeaway:
        'Just as raw ore becomes pure medicine through patient refinement, steady inner discipline transforms raw emotion into wisdom.',
    },
    {
      title: 'Episode 4 · The Rustless Iron Pillar & Ethics of the Classical Scientist',
      sanskritHeading: 'रसवैद्य आचारः · Science With Conscience',
      narrative: [
        'Standing in Delhi for over sixteen centuries under sun and monsoon without rusting, India’s famous Iron Pillar testifies to the metallurgical genius documented in Rasashastra texts — which simultaneously required every practitioner to cultivate truthfulness, cleanliness, humility, and compassion for patients.',
      ],
      spiritualTakeaway:
        'Scientific ingenuity reaches its highest nobility when paired with clean conscience and compassion.',
    },
  ],

  'agama-tantra-shastra': [
    {
      title: 'Episode 3 · Vijnana Bhairava · 112 Everyday Doorways Into Present Awareness',
      sanskritHeading: 'विज्ञानभैरव तन्त्रम् · Shiva & Devi Dialogue',
      narrative: [
        'When Goddess Devi lovingly asks Lord Bhairava for simple, direct ways to taste Ultimate Reality amid daily life, Shiva does not offer dry theory — He shares 112 radiant contemplative practices! Pause in the tiny stillness between an inhale and exhale; listen deeply to the fade of a flute note; behold a vast mountain horizon without naming it; feel gratitude fill the heart — every ordinary instant opens onto infinity.',
      ],
      spiritualTakeaway:
        'Sacred realization is available right inside the pause between two breaths and the beauty of this very moment.',
    },
    {
      title: 'Episode 4 · Sri Chakra & Temple Consecration · Geometry as Living Prayer',
      sanskritHeading: 'श्रीयन्त्र एवं प्राणप्रतिष्ठा',
      narrative: [
        'In Agama tradition, nine interlocking triangles around a central Bindu form the Sri Chakra — symbolizing the serene union of Shiva (Consciousness) and Shakti (Dynamic Grace). Whether contemplated in temple worship or quietly in the lotus of the heart, Agama turns color, incense, flower, bell, and breath into living communion.',
      ],
      spiritualTakeaway:
        'When offered with love and awareness, a single flower, candle, or quiet breath becomes complete worship.',
    },
  ],

  'itihasa-shastra': [
    {
      title: 'Episode 3 · Maharshi Valmiki’s Ramayana · Compassion Awakening Dharma',
      sanskritHeading: 'मा निषाद प्रतिष्ठाम् · Birth of the First Shloka',
      narrative: [
        'Walking beside the crystal-clear Tamasa river, Sage Valmiki witnessed a hunter strike one of a pair of loving Krauncha cranes. Out of spontaneous sorrow (Shoka) for the weeping mate burst forth the world’s first classical Sanskrit verse (Shloka) — leading Sage Narada and Lord Brahma to inspire the Ramayana, celebrating Sri Rama as the living embodiment of compassion, promise-keeping, and steadfast Dharma.',
      ],
      spiritualTakeaway:
        'True poetry and true Dharma both begin in tender empathy for every living being.',
    },
    {
      title: 'Episode 4 · Maharshi Vyasa’s Mahabharata · The Mirror of Every Human Choice',
      sanskritHeading: 'यदिहास्ति तदन्यत्र · Encyclopedia of Life',
      narrative: [
        'Dictated by Veda Vyasa and inscribed by Lord Ganesha, the 100,000-verse Mahabharata conceals no human weakness and leaves no ethical dilemma unexamined — gifting humanity both the Bhagavad Gita and the Vishnu Sahasranama, while proclaiming at its close: "Never abandon Dharma out of desire, fear, or greed — for Dharma alone endures."',
      ],
      spiritualTakeaway:
        'Even in life’s most tangled dilemmas, standing calmly with truth and compassion brings lasting peace.',
    },
  ],
};

export const SHASTRA_DEEP_DETAILS: Record<string, ShastraDeepDetail> = {
  ...SHASTRA_DEEP_DETAILS_A,
  ...SHASTRA_DEEP_DETAILS_B,
};

export const SHASTRA_ADDITIONAL_EPISODES: Record<string, ScriptureEpisodeItem[]> = {
  ...SHASTRA_ADDITIONAL_EPISODES_A,
  ...SHASTRA_ADDITIONAL_EPISODES_B,
};
