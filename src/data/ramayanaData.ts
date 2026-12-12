import type { SoundPreset } from '../types';
import type { SacredArtworkKey } from './sacredArtwork';

export type EpicPillarId = 'ramayana' | 'mahabharata' | 'other-epics';

export interface EpicEpisode {
  id: string;
  chapterRange: string;
  title: string;
  narrative: string;
  dharmaLesson: string;
}

export interface EpicBookEntry {
  id: string;
  pillar: EpicPillarId;
  order: number;
  title: string;
  sanskritTitle: string;
  subtitle: string;
  composer: string;
  sargasOrChapters: string;
  approximateVerses: string;
  artworkKey: SacredArtworkKey;
  recommendedInstrument: SoundPreset;
  keyCharacters: string[];
  sacredGeography: string;
  overview: string;
  featuredShlokaSanskrit: string;
  featuredShlokaTransliteration: string;
  featuredShlokaMeaning: string;
  episodes: EpicEpisode[];
  coreTeachings: string[];
}

export const RAMAYANA_KANDAS: EpicBookEntry[] = [
  {
    id: 'ramayana-bala-kanda',
    pillar: 'ramayana',
    order: 1,
    title: '1. Bala Kanda — The Book of Childhood & Divine Advent',
    sanskritTitle: 'बालकाण्डम्',
    subtitle: 'Advent of Shri Rama in Ayodhya, Vishwamitra’s Yajna & Sita Swayamvara',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '77 Sargas',
    approximateVerses: '2,280 Shlokas',
    artworkKey: 'rama',
    recommendedInstrument: 'veena',
    keyCharacters: [
      'Shri Rama',
      'Mother Sita',
      'Lakshmana, Bharata & Shatrughna',
      'King Dasharatha',
      'Maharshi Vishwamitra',
      'King Janaka',
      'Sage Vasishtha',
      'Ahalya',
    ],
    sacredGeography: 'Ayodhya · Sarayu River · Siddhashrama · Ganga · Mithila',
    overview:
      'Bala Kanda opens with Maharshi Valmiki asking Sage Narada whether any living person embodies all sixteen ideal human virtues—truth, courage, compassion, self-restraint, and steadfast Dharma. Narada reveals the radiant story of Shri Rama, and Brahma blesses Valmiki to compose the 24,000-verse Adi Kavya. The book recounts the Putrakameshti Yajna of King Dasharatha, the sacred birth of Rama, Bharata, Lakshmana, and Shatrughna, Rama’s apprenticeship under Maharshi Vishwamitra, the liberation of Ahalya, the breaking of Lord Shiva’s mighty bow Pinaka in Mithila, and the joyous celestial wedding of Shri Rama and Mother Sita.',
    featuredShlokaSanskrit:
      'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।\nनारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥\nको न्वस्मिन्साम्प्रतं लोके गुणवान्कश्च वीर्यवान् ।\nधर्मज्ञश्च कृतज्ञश्च सत्यवाक्यो दृढव्रतः ॥',
    featuredShlokaTransliteration:
      'Tapaḥ-Svādhyāya-Nirataṁ Tapasvī Vāgvidāṁ Varam | Nāradaṁ Paripapraccha Vālmīkir-Munipuṅgavam || Ko Nvasmin Sāmprataṁ Loke Guṇavān Kaśca Vīryavān | Dharmajñaśca Kṛtajñaśca Satyavākyo Dṛḍhavrataḥ ||',
    featuredShlokaMeaning:
      'The ascetic Maharshi Valmiki asked the great Sage Narada, foremost among masters of speech and Vedic study: “Who in this world today is truly endowed with noble virtues, valor, knowledge of Dharma, gratitude, truthfulness, and firm resolve?”',
    episodes: [
      {
        id: 'bala-1',
        chapterRange: 'Sargas 1–4',
        title: 'Valmiki’s Inquiry to Narada & The Birth of the First Shloka',
        narrative:
          'Walking along the serene banks of the Tamasa river, Sage Valmiki witnesses a hunter strike one of a pair of loving Krauncha birds. Deep compassion overflows from his heart as the first metered Sanskrit shloka ("Ma Nishada"). Lord Brahma appears and reveals that this poetic meter was inspired so Valmiki may narrate the complete life of Shri Rama, which will endure as long as mountains stand and rivers flow on earth.',
        dharmaLesson:
          'True art and scripture are born from karuna (compassion) witnessing the sorrow of living beings.',
      },
      {
        id: 'bala-2',
        chapterRange: 'Sargas 5–18',
        title: 'Putrakameshti Yajna & Sacred Advent of Shri Rama in Ayodhya',
        narrative:
          'Guided by Sage Vasishtha and Sage Rishyashringa, King Dasharatha performs the Ashvamedha and Putrakameshti Yajnas. A celestial being emerges from the sacred fire bearing a golden vessel of divine Payasam. Distributed among Queens Kausalya, Kaikeyi, and Sumitra, the offering heralds the incarnation of Lord Maha Vishnu as four radiant princes—Rama (born on Chaitra Shukla Navami), Bharata, Lakshmana, and Shatrughna.',
        dharmaLesson:
          'When leadership is rooted in humility, prayer, and service to Dharma, divine grace descends for the welfare of all.',
      },
      {
        id: 'bala-3',
        chapterRange: 'Sargas 19–30',
        title: 'Gurukul of Action: Vishwamitra’s Yajna, Bala-Atibala & Tataka',
        narrative:
          'Sage Vishwamitra arrives in Ayodhya and requests young Rama and Lakshmana to protect his forest sacrifice at Siddhashrama. Along the river Sarayu, Vishwamitra initiates the princes into the sacred Bala and Atibala mantras (dispelling fatigue and hunger) and bestows divine astras. Overcoming the fierce demoness Tataka and defeating Subahu while casting Maricha across the sea, Rama safeguards the sages’ peaceful yajna.',
        dharmaLesson:
          'Youthful strength achieves its highest purpose when placed under wise mentorship to protect the peaceful and vulnerable.',
      },
      {
        id: 'bala-4',
        chapterRange: 'Sargas 48–49',
        title: 'Ahalya Uddhara — Redemption Through Compassion',
        narrative:
          'Approaching Mithila, Vishwamitra leads Rama into the deserted ashrama of Sage Gautama where Ahalya had endured ages of solitary penance. As Shri Rama steps gently into the hermitage with reverent grace, Ahalya is restored to luminous purity and reunited with Sage Gautama, demonstrating that divine grace heals even the deepest past sorrow.',
        dharmaLesson:
          'True righteousness uplifts and forgives the repentant rather than condemning them forever.',
      },
      {
        id: 'bala-5',
        chapterRange: 'Sargas 66–77',
        title: 'Breaking Shiva’s Bow, Sita Kalyana & Parashurama’s Blessing',
        narrative:
          'In King Janaka’s grand court at Mithila, no prince can lift Lord Shiva’s colossal bow Pinaka. With quiet serenity, young Rama lifts, strings, and snaps the bow with a thunderous resonance. Janaka joyfully offers Earth-born Mother Sita to Rama, while Lakshmana weds Urmila, Bharata weds Mandavi, and Shatrughna weds Shrutakirti. On the return to Ayodhya, fiery sage Parashurama tests Rama with Vishnu’s bow, recognizes the Supreme Lord in him, and departs peacefully to Mahendragiri.',
        dharmaLesson:
          'Genuine power is calm, courteous, and free from arrogance—even in moments of supreme triumph.',
      },
    ],
    coreTeachings: [
      'True nobility combines courage with gentleness, gratitude (kritajnata), and unshakable truthfulness.',
      'Reverence toward teachers, parents, and sages forms the living foundation of inner mastery.',
      'Divine grace redeems all beings who turn toward truth with sincerity and humility.',
    ],
  },
  {
    id: 'ramayana-ayodhya-kanda',
    pillar: 'ramayana',
    order: 2,
    title: '2. Ayodhya Kanda — The Book of Renunciation & Filial Dharma',
    sanskritTitle: 'अयोध्याकाण्डम्',
    subtitle: 'Kaikeyi’s Two Boons, Forest Departure, Guha & Bharata’s Paduka Rajya',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '119 Sargas',
    approximateVerses: '4,300 Shlokas',
    artworkKey: 'epicRamayana',
    recommendedInstrument: 'bansuri',
    keyCharacters: [
      'Shri Rama',
      'Mother Sita',
      'Lakshmana',
      'Bharata',
      'King Dasharatha',
      'Queen Kausalya',
      'Queen Kaikeyi',
      'Guha (Nishada Chief)',
    ],
    sacredGeography: 'Ayodhya · Tamasa · Shringaverapura · Prayaga · Chitrakoot',
    overview:
      'Ayodhya Kanda is revered as the emotional and ethical heart of the Ramayana. On the very eve of Shri Rama’s joyous coronation as Yuvaraja, Manthara poisons Queen Kaikeyi’s mind to claim two ancient boons from King Dasharatha: Bharata’s enthronement and Rama’s fourteen-year forest exile. Without a shadow of anger or grief on his face, Rama accepts his father’s vow as sacred truth. Accompanied by steadfast Sita and devoted Lakshmana, Rama departs for Chitrakoot, where Bharata arrives in tears—refusing the crown and placing Rama’s wooden sandals (Padukas) upon Ayodhya’s throne.',
    featuredShlokaSanskrit:
      'न वनं गन्तुकामस्य त्यजतश्च वसुन्धराम् ।\nसर्वलोकातिगस्येव लक्ष्यते चित्तविक्रिया ॥',
    featuredShlokaTransliteration:
      'Na Vanaṁ Gantukāmasya Tyajataśca Vasundharām | Sarvalokātigasyeva Lakṣyate Cittavikriyā ||',
    featuredShlokaMeaning:
      'In Shri Rama, who was relinquishing a vast kingdom to depart for the forest, not the slightest agitation of mind could be seen—like a realized sage who has transcended worldly attachment.',
    episodes: [
      {
        id: 'ayodhya-1',
        chapterRange: 'Sargas 1–19',
        title: 'Coronation Announcement, Kaikeyi’s Two Boons & Rama’s Equanimity',
        narrative:
          'All of Ayodhya celebrates King Dasharatha’s decision to crown Shri Rama. Stirred by Manthara’s fear, Kaikeyi enters the chamber of wrath and invokes two boons Dasharatha had granted her years earlier on the battlefield. Heartbroken and bound by truthfulness, Dasharatha collapses in anguish. Summoned the next morning, Shri Rama hears Kaikeyi’s demand with complete serenity—declaring that honoring his father’s promise is infinitely higher than ruling any kingdom.',
        dharmaLesson:
          'True equanimity means meeting sudden gain and sudden loss with the exact same calm dignity.',
      },
      {
        id: 'ayodhya-2',
        chapterRange: 'Sargas 20–40',
        title: 'Sita’s Unwavering Devotion & Lakshmana’s Vow of Service',
        narrative:
          'Shri Rama gently urges Sita to remain safely in the palace, describing the hardships of forest life. Mother Sita replies with radiant clarity that a palace without Rama is a barren wilderness, whereas the forest beside him is heaven itself. Lakshmana likewise renounces comfort to serve his elder brother day and night. Together, dressed in simple bark robes, the three leave Ayodhya while citizens weep in sorrow.',
        dharmaLesson:
          'Love grounded in Dharma does not shrink from hardship; it transforms adversity into shared sacred pilgrimage.',
      },
      {
        id: 'ayodhya-3',
        chapterRange: 'Sargas 50–64',
        title: 'Guha’s Friendship at the Ganga & King Dasharatha’s Passing',
        narrative:
          'At Shringaverapura on the banks of the sacred Ganga, the Nishada boatman-king Guha embraces Rama with pure love, offering his kingdom and ferrying the trio across the river. Meanwhile in Ayodhya, Dasharatha recalls the ancient curse of Shravana Kumara’s blind parents and breathes his last crying out "Ha Rama!" before dawn.',
        dharmaLesson:
          'Divine love sees no caste, wealth, or status—only sincerity of heart, as shown in Rama’s brotherhood with Guha.',
      },
      {
        id: 'ayodhya-4',
        chapterRange: 'Sargas 82–115',
        title: 'Bharata Milap at Chitrakoot & Paduka Pattabhisheka',
        narrative:
          'Returning from Kekaya, noble Bharata is devastated upon learning of his father’s death and Rama’s exile. Refusing the throne, he marches barefoot with the royal family and citizens to Chitrakoot to implore Rama to return. Rama teaches Bharata the sacred principles of Rajadharma (Kachchit Sarga) and explains why Dasharatha’s word must stand unbroken. Bharata places Rama’s golden-trimmed sandals (Padukas) on his head, enthrones them at Nandigrama, and governs Ayodhya for fourteen years as a humble hermit-trustee.',
        dharmaLesson:
          'When brothers compete to sacrifice for each other rather than compete for power, a family becomes an immortal beacon of Dharma.',
      },
    ],
    coreTeachings: [
      'A promise given in truth (Satya) is the foundation of all Dharma and social trust.',
      'Equanimity in both coronation and exile reveals true spiritual sovereignty.',
      'Leadership is selfless trusteeship (Bharata’s Paduka Rajya), never personal possession.',
    ],
  },
  {
    id: 'ramayana-aranya-kanda',
    pillar: 'ramayana',
    order: 3,
    title: '3. Aranya Kanda — The Book of the Forest & The Turning Point',
    sanskritTitle: 'अरण्यकाण्डम्',
    subtitle: 'Dandakaranya Sages, Panchavati, Jatayu’s Sacrifice & Shabari’s Bhakti',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '75 Sargas',
    approximateVerses: '2,440 Shlokas',
    artworkKey: 'rama',
    recommendedInstrument: 'tanpura',
    keyCharacters: [
      'Shri Rama',
      'Mother Sita',
      'Lakshmana',
      'Sage Agastya',
      'Jatayu',
      'Ravana',
      'Maricha',
      'Shabari',
    ],
    sacredGeography: 'Dandakaranya · Godavari · Panchavati (Nashik) · Pampa Lake',
    overview:
      'In the deep forests of Dandakaranya, Shri Rama visits revered sages including Atri, Anasuya, Sharabhanga, Sutikshna, and Agastya—pledging to protect peaceful forest hermits from predatory rakshasas. Settling beside the sparkling Godavari at Panchavati, tranquil years unfold until Shurpanakha’s humiliation ignites Ravana’s vengeance. Using Maricha disguised as a golden deer, Ravana abducts Mother Sita. The aged eagle-king Jatayu fights heroically to save her, and grieving Rama later receives the pure, loving hospitality of the elderly devotee Shabari beside Pampa Lake.',
    featuredShlokaSanskrit:
      'अप्यहं जीवितं जह्यां त्वां वा सीते सलक्ष्मणाम् ।\nन तु प्रतिज्ञां संश्रुत्य ब्राह्मणेभ्यो विशेषतः ॥',
    featuredShlokaTransliteration:
      'Apyahaṁ Jīvitaṁ Jahyāṁ Tvāṁ Vā Sīte Salakṣmaṇām | Na Tu Pratijñāṁ Saṁśrutya Brāhmaṇebhyo Viśeṣataḥ ||',
    featuredShlokaMeaning:
      'Shri Rama declares to Sita: “Sooner would I surrender my own life than break a sacred vow of protection given to peaceful seekers of truth.”',
    episodes: [
      {
        id: 'aranya-1',
        chapterRange: 'Sargas 1–15',
        title: 'Sage Agastya’s Sanctuary & Peaceful Hermitage at Panchavati',
        narrative:
          'Guided deeper into Dandakaranya, Rama receives divine celestial weapons and timeless blessings from Maharshi Agastya, who directs the trio to build a serene thatched cottage at Panchavati along the Godavari river. There they meet the noble vulture-king Jatayu, an old friend of King Dasharatha, who lovingly promises to watch over Sita.',
        dharmaLesson:
          'Even in exile, gratitude and reverence toward wise elders turn any simple dwelling into a sanctuary.',
      },
      {
        id: 'aranya-2',
        chapterRange: 'Sargas 17–49',
        title: 'The Golden Deer Illusion & Abduction of Mother Sita',
        narrative:
          'After Rama single-handedly defeats Khara, Dushana, and their fourteen-thousand-strong army to defend Panchavati, Ravana forces the reluctant Maricha to assume the form of a dazzling golden deer. Drawn by its beauty, Sita asks Rama to catch it. When Maricha mimics Rama’s voice crying for help, Lakshmana reluctantly goes to aid his brother, allowing Ravana disguised as a mendicant to abduct Sita in his aerial chariot.',
        dharmaLesson:
          'Temptation often disguises itself in glittering illusion; vigilance and patience guard us from hasty choices.',
      },
      {
        id: 'aranya-3',
        chapterRange: 'Sargas 50–68',
        title: 'Jatayu’s Heroic Sacrifice & Last Rites by Shri Rama',
        narrative:
          'Hearing Sita’s cries, elderly Jatayu fearlessly intercepts Ravana’s chariot in midair, shattering his bow and chariot before Ravana severs Jatayu’s wings. Holding onto life solely to inform Rama that Ravana carried Sita southward, Jatayu breathes his last in Rama’s tender embrace. Rama performs funeral rites for Jatayu with the same love and honors due to his own father.',
        dharmaLesson:
          'Heroism is not measured by victory alone, but by refusing to stand silent when innocence is harmed.',
      },
      {
        id: 'aranya-4',
        chapterRange: 'Sargas 73–75',
        title: 'Shabari’s Pure Devotion at Pampa Lake',
        narrative:
          'Reaching the tranquil ashrama of Sage Matanga near Pampa Lake, Rama and Lakshmana meet the aged tribal ascetic Shabari, who had waited decades with unwavering faith for Rama’s darshan. Offering sweet forest berries gathered with boundless love, Shabari wins Rama’s deepest praise—showing that pure bhakti transcends all outer rituals—and attains liberation in luminous peace.',
        dharmaLesson:
          'The smallest offering given with pure, humble devotion is infinitely dearer to the Divine than grand displays.',
      },
    ],
    coreTeachings: [
      'Courageous resistance against injustice (Jatayu) ennobles the soul eternally.',
      'Pure, patient devotion (Shabari) directly draws the presence of the Divine.',
      'Beware the allure of illusion (the golden deer) that separates the mind from wisdom.',
    ],
  },
  {
    id: 'ramayana-kishkindha-kanda',
    pillar: 'ramayana',
    order: 4,
    title: '4. Kishkindha Kanda — The Book of Sacred Friendship & Alliance',
    sanskritTitle: 'किष्किन्धाकाण्डम्',
    subtitle: 'Meeting Shri Hanuman, Alliance with Sugriva & Search Parties for Sita',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '67 Sargas',
    approximateVerses: '2,450 Shlokas',
    artworkKey: 'hanuman',
    recommendedInstrument: 'mridangam',
    keyCharacters: [
      'Shri Rama',
      'Lakshmana',
      'Shri Hanuman',
      'Sugriva',
      'Vali',
      'Queen Tara',
      'Angada',
      'Jambavan',
      'Sampati',
    ],
    sacredGeography: 'Rishyamukha Mountain · Kishkindha (Hampi) · Prasravana · Southern Ocean Shore',
    overview:
      'Kishkindha Kanda marks the auspicious meeting of Shri Rama and Shri Hanuman at Rishyamukha mountain—a meeting celebrated across India as the pinnacle of selfless devotion and eloquence. Forging a sacred fire-witnessed alliance with exiled Vanara prince Sugriva, Rama restores Sugriva to the throne of Kishkindha after the fateful Vali-Sugriva duel. Following the monsoon retreat on Prasravana hill, Sugriva dispatches four mighty Vanara search armies across the globe. In the south, aged eagle Sampati reveals that Mother Sita is held in Lanka across the hundred-yojana sea, and Jambavan awakens Hanuman’s forgotten cosmic strength.',
    featuredShlokaSanskrit:
      'नानृग्वेदविनीतस्य नायजुर्वेदधारिणः ।\nनासामवेदविदुषः शक्यमेवं विभाषितुम् ॥',
    featuredShlokaTransliteration:
      'Nānṛgveda-Vinītasya Nāyajurveda-Dhāriṇaḥ | Nāsāmaveda-Viduṣaḥ Śakyamevaṁ Vibhāṣitum ||',
    featuredShlokaMeaning:
      'Amazed by Hanuman’s first greeting, Shri Rama tells Lakshmana: “No one who has not mastered the Rigveda, Yajurveda, and Samaveda—and grammar completely—could ever speak with such flawless grace and clarity.”',
    episodes: [
      {
        id: 'kishkindha-1',
        chapterRange: 'Sargas 1–5',
        title: 'The Sacred Meeting of Shri Rama & Shri Hanuman',
        narrative:
          'Disguised as a humble scholar, Hanuman approaches Rama and Lakshmana near Rishyamukha to discern their intent. His refined speech, modesty, and wisdom immediately win Rama’s admiration. Carrying the two brothers upon his shoulders to Sugriva, Hanuman lights a sacred fire before which Rama and Sugriva clasp hands in an eternal covenant of mutual loyalty.',
        dharmaLesson:
          'Wise, humble communication builds bridges of trust that can move mountains.',
      },
      {
        id: 'kishkindha-2',
        chapterRange: 'Sargas 11–25',
        title: 'The Vali-Sugriva Duel & Tara’s Noble Wisdom',
        narrative:
          'To prove his strength to Sugriva, Rama pierces seven towering Sala trees with a single arrow. In the duel between the brothers, Rama slays Vali for unjustly seizing Sugriva’s wife Ruma and driving him from home. Before departing, Vali reconciles with Rama and entrusts his son Angada to Sugriva’s care, while wise Queen Tara exemplifies grace and counsel in grief.',
        dharmaLesson:
          'Even the mightiest warrior falls when pride overrides fairness and compassion toward one’s own kin.',
      },
      {
        id: 'kishkindha-3',
        chapterRange: 'Sargas 40–67',
        title: 'The Southern Search, Sampati’s Vision & Awakening Hanuman’s Power',
        narrative:
          'After the monsoon rains, Angada, Hanuman, and Jambavan lead the southern search party through the enchanted Svayamprabha cave to the ocean shore. Exhausted and despondent, they meet Jatayu’s elder brother Sampati, whose keen eyesight beholds Sita weeping in Lanka’s Ashoka grove across 100 yojanas of sea. When the Vanaras wonder who can cross the vast ocean, wise Jambavan reminds silent Hanuman of his divine parentage as son of Vayu and awakens his boundless strength.',
        dharmaLesson:
          'Often our greatest strength lies quietly asleep within us until a wise mentor reminds us who we truly are.',
      },
    ],
    coreTeachings: [
      'True friendship (Maitri) stands steadfast in adversity and honors every promise.',
      'Eloquence paired with humility (Hanuman) is the mark of genuine learning.',
      'Self-doubt dissolves when we remember our higher spiritual heritage and act in service of Dharma.',
    ],
  },
  {
    id: 'ramayana-sundara-kanda',
    pillar: 'ramayana',
    order: 5,
    title: '5. Sundara Kanda — The Book of Beauty, Courage & Hanuman’s Triumph',
    sanskritTitle: 'सुन्दरकाण्डम्',
    subtitle: 'Ocean Leap, Finding Sita in Ashoka Vatika, Lanka Dahana & “Drishta Sita”',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '68 Sargas',
    approximateVerses: '2,885 Shlokas',
    artworkKey: 'hanuman',
    recommendedInstrument: 'bells',
    keyCharacters: [
      'Shri Hanuman',
      'Mother Sita',
      'Trijata',
      'Ravana',
      'Indrajit (Meghanada)',
      'Aksha Kumara',
      'Vibhishana',
    ],
    sacredGeography: 'Mahendragiri · Southern Ocean · Golden Lanka · Ashoka Vatika · Madhuvana',
    overview:
      'Sundara Kanda ("The Auspicious & Beautiful Book") is the most widely recited Kanda of the Ramayana for daily Parayana, invoking hope, fearlessness, and triumph over insurmountable odds. It celebrates Shri Hanuman’s glorious solo mission: ascending Mahendragiri, soaring across the hundred-yojana ocean, overcoming Surasa, Simhika, and Lankini with wit and valor, discovering Mother Sita in Ashoka Vatika, handing her Rama’s signet ring, receiving her Chudamani crest jewel, delivering a fearless warning to Ravana in court, and returning to proclaim the joyous words "Drishta Sita"—"Sita has been seen!"',
    featuredShlokaSanskrit:
      'नमोऽस्तु रामाय सलक्ष्मणाय देव्यै च तस्यै जनकात्मजायै ।\nनमोऽस्तु रुद्रेन्द्रयमानिलेभ्यो नमोऽस्तु चन्द्रार्कमरुद्गणेभ्यः ॥',
    featuredShlokaTransliteration:
      'Namo’stu Rāmāya Salakṣmaṇāya Devyai Ca Tasyai Janakātmajāyai | Namo’stu Rudrendra-Yamānilebhyo Namo’stu Candrārka-Marudgaṇebhyaḥ ||',
    featuredShlokaMeaning:
      'Hanuman prays before searching Lanka: “Salutations to Shri Rama, to Lakshmana, and to Goddess Sita, daughter of Janaka! Salutations to Rudra, Indra, Yama, Vayu, the Moon, the Sun, and the celestial hosts!”',
    episodes: [
      {
        id: 'sundara-1',
        chapterRange: 'Sargas 1–4',
        title: 'The Great Ocean Leap — Mainaka, Surasa, Simhika & Lankini',
        narrative:
          'Bowing to Surya, Vayu, and Shri Rama, Hanuman expands into a mountain-like form atop Mahendragiri and leaps across the ocean like a blazing meteor. He courteously honors Mount Mainaka without delaying his mission, outwits the giant serpent-mother Surasa by shrinking to thumb-size and emerging from her mouth, slays shadow-catching Simhika, and humbles Lanka’s guardian spirit Lankini at the city gates.',
        dharmaLesson:
          'Obstacles are overcome by matching the right tool to each test: courtesy for comfort (Mainaka), intelligence for rigid challenges (Surasa), and courage for malice (Simhika).',
      },
      {
        id: 'sundara-2',
        chapterRange: 'Sargas 14–38',
        title: 'Ashoka Vatika: Signet Ring of Hope & Sita’s Chudamani',
        narrative:
          'After an exhaustive night search across golden Lanka, Hanuman refuses despair, prays to Rama, and enters the lush Ashoka Vatika. Seated beneath a Shimshupa tree, Mother Sita gleams like a flame veiled in smoke. Witnessing her fearless rejection of Ravana’s threats, Hanuman softly chants Rama’s sweet story from the branches, descends reverently, presents Rama’s engraved ring, reassures her of imminent rescue, and receives her luminous Chudamani jewel as token.',
        dharmaLesson:
          'When hope seems dimmest, refusing to quit and offering a single prayer opens the hidden door to grace.',
      },
      {
        id: 'sundara-3',
        chapterRange: 'Sargas 41–55',
        title: 'Ravana’s Court, Counsel of Dharma & Lanka Dahana',
        narrative:
          'To measure Lanka’s strength and address Ravana directly, Hanuman uproots the garden, defeats the Kinkaras and Prince Aksha, and voluntarily submits to Indrajit’s Brahmastra out of respect for Lord Brahma. Brought before Ravana, Hanuman delivers a fearless speech urging him to return Sita and save Lanka. When Ravana orders Hanuman’s tail set ablaze, Mother Sita prays to Agni so the fire remains cool to Hanuman—who leaps across Lanka’s palaces burning arrogant Lanka while sparing pious Vibhishana’s home.',
        dharmaLesson:
          'A fearless messenger of truth speaks with calm clarity even in the heart of an adversary’s palace.',
      },
      {
        id: 'sundara-4',
        chapterRange: 'Sargas 56–68',
        title: '“Drishta Sita!” — The Joyous Return to Shri Rama',
        narrative:
          'Leaping back across the sea to his jubilant companions, Hanuman arrives before Shri Rama and opens with the most comforting two words first: "Drishta Sita"—"I have seen Sita!" Placing Sita’s Chudamani in Rama’s hands, Hanuman recounts her steadfast devotion, inspiring Rama to declare that the debt owed to Hanuman’s selfless service can only be repaid with his own loving embrace.',
        dharmaLesson:
          'Thoughtful compassion puts good news first to immediately lift another’s anxious heart.',
      },
    ],
    coreTeachings: [
      'Reciting Sundara Kanda instills unshakable optimism, clarity, and triumph over despair.',
      'True greatness pairs titanic power with total humility—giving all credit to the Lord.',
      'Perseverance (Utsaha) is the secret energy behind every noble achievement.',
    ],
  },
  {
    id: 'ramayana-yuddha-kanda',
    pillar: 'ramayana',
    order: 6,
    title: '6. Yuddha Kanda (Lanka Kanda) — The Book of War, Victory & Coronation',
    sanskritTitle: 'युद्धकाण्डम्',
    subtitle: 'Vibhishana Sharanagati, Rama Setu, Sanjeevani, Aditya Hridayam & Pattabhisheka',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '128 Sargas',
    approximateVerses: '5,700 Shlokas',
    artworkKey: 'epicRamayana',
    recommendedInstrument: 'shankha',
    keyCharacters: [
      'Shri Rama',
      'Mother Sita',
      'Lakshmana',
      'Shri Hanuman',
      'Vibhishana',
      'Sugriva',
      'Nala & Nila',
      'Ravana',
      'Kumbhakarna',
      'Indrajit',
      'Sage Agastya',
    ],
    sacredGeography: 'Rameshwaram · Rama Setu · Suvela Peak · Lanka Battlefield · Ayodhya',
    overview:
      'Yuddha Kanda is the grand climax of the Ramayana. It begins with Vibhishana seeking refuge at Rama’s lotus feet—prompting Rama’s immortal vow of Sharanagati (unconditional shelter to all who surrender). Guided by Nala, the Vanara army constructs the miraculous floating stone bridge Rama Setu across the sea. Across epic battles against Kumbhakarna, Indrajit (when Hanuman brings the entire Sanjeevani mountain to revive Lakshmana), and ten-headed Ravana—illuminated by Sage Agastya teaching the sacred Aditya Hridayam hymn—Dharma triumphs, Sita emerges radiant from Agni Pariksha, and Shri Rama returns to Ayodhya for the glorious Pattabhisheka coronation.',
    featuredShlokaSanskrit:
      'सकृदेव प्रपन्नाय तवास्मीति च याचते ।\nअभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम ॥',
    featuredShlokaTransliteration:
      'Sakṛdeva Prapannāya Tavāsmīti Ca Yācate | Abhayaṁ Sarvabhūtebhyo Dadāmyetad-Vrataṁ Mama ||',
    featuredShlokaMeaning:
      'Shri Rama’s eternal vow of refuge: “To anyone who even once seeks my shelter and says ‘I am Yours,’ I grant complete fearlessness from all beings—this is My sacred vow.”',
    episodes: [
      {
        id: 'yuddha-1',
        chapterRange: 'Sargas 17–22',
        title: 'Vibhishana Sharanagati & Building the Sacred Rama Setu',
        narrative:
          'Expelled by Ravana for speaking righteous counsel, Vibhishana crosses the ocean to seek Rama’s refuge. Overriding cautious doubts, Rama pronounces the supreme doctrine of Sharanagati and crowns Vibhishana future king of Lanka. After three days of humble prayer to Ocean-lord Varuna, the architect Nala directs the Vanaras to build the floating stone bridge Rama Setu across the sea in five days.',
        dharmaLesson:
          'Grace never turns away a sincere seeker, and united devotion builds bridges across seemingly impossible seas.',
      },
      {
        id: 'yuddha-2',
        chapterRange: 'Sargas 59–74',
        title: 'Kumbhakarna, Indrajit & Hanuman Carrying the Sanjeevani Mountain',
        narrative:
          'Massive Kumbhakarna fights loyally despite reproaching Ravana’s adharma and falls with honor. When Indrajit’s celestial Shakti weapon strikes Lakshmana unconscious, the physician Sushena calls for four luminous Himalayan healing herbs before sunrise. Flying northward with wind-like speed and unable to pause to single out the herbs, Hanuman uproots the entire glowing Dronagiri (Sanjeevani) peak and carries it back to Lanka, reviving Lakshmana and the fallen heroes.',
        dharmaLesson:
          'When a loved one’s life or Dharma is at stake, decisive selfless action overcomes every delay.',
      },
      {
        id: 'yuddha-3',
        chapterRange: 'Sargas 105–111',
        title: 'Aditya Hridayam & The Final Triumph Over Ravana',
        narrative:
          'Before the decisive duel with Ravana, Sage Agastya appears upon the battlefield and imparts the luminous Aditya Hridayam hymn to Shri Rama—invoking the indwelling radiance of Lord Surya. Renewed with cosmic serenity, Rama neutralizes Ravana’s final illusions and releases the sacred Brahmastra. As Ravana falls, Rama gently reminds Vibhishana that enmity ends at death ("Maranantani Vairani") and orders full royal funeral honors.',
        dharmaLesson:
          'True victory conquers adharma without hatred; enmity ends the moment conflict concludes.',
      },
      {
        id: 'yuddha-4',
        chapterRange: 'Sargas 115–128',
        title: 'Agni Pariksha, Pushpaka Return & Shri Rama Pattabhisheka',
        narrative:
          'Emergent from sacred Agni radiant and untouched, Mother Sita is celebrated by all the Devas and reunited with Shri Rama. Boarding the celestial Pushpaka Vimana with Vibhishana, Sugriva, and Hanuman, Rama flies back to Ayodhya—halting to bless Guha and Sage Bharadwaja—and reunites in tears of joy with Bharata at Nandigrama. Sage Vasishtha anoints Shri Rama and Mother Sita with waters from all sacred oceans and rivers, inaugurating the golden age of Rama Rajya.',
        dharmaLesson:
          'Truth and righteousness may walk through fire and exile, yet their ultimate destiny is universal peace and harmony.',
      },
    ],
    coreTeachings: [
      'Sharanagati (complete surrender to the Divine) grants absolute fearlessness.',
      'Aditya Hridayam awakens inner solar strength, clarity, and steadiness during life’s fiercest trials.',
      'Even in victory, nobility honors the fallen and establishes compassionate justice.',
    ],
  },
  {
    id: 'ramayana-uttara-kanda',
    pillar: 'ramayana',
    order: 7,
    title: '7. Uttara Kanda — Rama Rajya, Lava-Kusha & The Eternal Return',
    sanskritTitle: 'उत्तरकाण्डम्',
    subtitle: 'Golden Era of Rama Rajya, Valmiki’s Ashrama, Lava-Kusha & Sarayu Ascent',
    composer: 'Maharshi Valmiki',
    sargasOrChapters: '111 Sargas',
    approximateVerses: '3,500 Shlokas',
    artworkKey: 'rama',
    recommendedInstrument: 'veena',
    keyCharacters: [
      'Shri Rama',
      'Mother Sita',
      'Lava & Kusha',
      'Maharshi Valmiki',
      'Lakshmana, Bharata & Shatrughna',
      'Shri Hanuman',
    ],
    sacredGeography: 'Ayodhya · Valmiki Ashrama (Tamasā / Bithoor) · Naimisharanya · Sarayu River',
    overview:
      'Uttara Kanda illuminates the golden governance of Rama Rajya—where every citizen lives free from fear, poverty, and sorrow—alongside the poignant final chapter of Rama and Sita’s earthly lila. Raised in Maharshi Valmiki’s serene hermitage, twin princes Lava and Kusha learn the entire 24,000-verse Ramayana set to classical music and sing it in Ayodhya’s Ashvamedha assembly, bringing tears to all. After Mother Sita returns with majestic dignity into Mother Earth Bhudevi, Shri Rama completes His eleven-thousand-year reign and ascends via the holy Sarayu river to Vaikuntha—blessing Shri Hanuman to remain immortally upon earth wherever Rama’s name is sung.',
    featuredShlokaSanskrit:
      'यावत्स्थास्यन्ति गिरयः सरितश्च महीतले ।\nतावद्रामायणकथा लोकेषु प्रचरिष्यति ॥',
    featuredShlokaTransliteration:
      'Yāvat-Sthāsyanti Girayaḥ Saritaśca Mahītale | Tāvad-Rāmāyaṇa-Kathā Lokeṣu Pracariṣyati ||',
    featuredShlokaMeaning:
      'As long as the mountains stand and rivers flow upon the face of the earth, so long shall the sacred story of the Ramayana shine and inspire humanity across all worlds.',
    episodes: [
      {
        id: 'uttara-1',
        chapterRange: 'Sargas 41–50',
        title: 'Rama Rajya & The Painful Sacrifice for Public Duty',
        narrative:
          'Under Shri Rama’s compassionate rule, crops flourish, rains fall in season, and truth governs every household. Yet when whispered doubts arise among citizens regarding Sita’s stay in Lanka, Rama—placing the austere standard of public duty above his own private happiness—makes the agonizing decision to send Sita to Sage Valmiki’s peaceful ashrama, keeping a golden statue of Sita beside him at every sacred yajna and never remarrying.',
        dharmaLesson:
          'Leadership carries heavy personal sacrifices; Rama’s lifelong fidelity to Sita alone honors her purity even in separation.',
      },
      {
        id: 'uttara-2',
        chapterRange: 'Sargas 66–97',
        title: 'Lava & Kusha Singing the Immortal Ramayana in Ayodhya',
        narrative:
          'Born in Valmiki’s sanctuary, twin boys Lava and Kusha grow in valor, humility, and mastery of classical music. During Rama’s grand Ashvamedha Yajna at Naimisharanya, the two young minstrels sing Valmiki’s complete Ramayana in enchanting harmony. Captivated, Rama recognizes his own sons; Valmiki attests to Mother Sita’s spotless purity before the entire assembly, and Mother Sita invokes Mother Earth Bhudevi, who rises on a golden throne to embrace her daughter back into eternity.',
        dharmaLesson:
          'Dignity, inner purity, and sacred song outlive every rumor and sorrow.',
      },
      {
        id: 'uttara-3',
        chapterRange: 'Sargas 105–110',
        title: 'Mahaprasthana at Sarayu & Hanuman’s Immortal Blessing',
        narrative:
          'Entrusting the kingdoms to his sons and nephews, Shri Rama walks serenely into the luminous waters of the Sarayu river accompanied by his brothers and devoted citizens, returning to His eternal cosmic form as Lord Maha Vishnu. Before departing, Rama blesses Shri Hanuman as Chiranjeevi—immortal upon earth—so that wherever the Ramayana is read or Rama’s holy name is chanted, Hanuman sits listening with tears of love.',
        dharmaLesson:
          'Yatra Yatra Raghunatha Kirtanam—wherever the sacred story of Dharma and devotion is remembered, divine grace is eternally present.',
      },
    ],
    coreTeachings: [
      'Rama Rajya is not only a historical memory—it is an inner kingdom of truthfulness, justice, and compassion.',
      'Pure devotion (Hanuman) asks for nothing except eternal remembrance of the Divine.',
      'Sacred music and storytelling keep timeless wisdom alive across generations.',
    ],
  },
];
