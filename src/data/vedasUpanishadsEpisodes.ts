export interface ScriptureEpisodeItem {
  title: string;
  sanskritHeading: string;
  narrative: string[];
  spiritualTakeaway: string;
}

export interface ScriptureShlokaItem {
  citation: string;
  title: string;
  sanskrit: string;
  transliteration: string;
  meaning: string;
}

export interface ScriptureFullStudy {
  introNote: string;
  episodes: ScriptureEpisodeItem[];
  shlokas: ScriptureShlokaItem[];
}

export const VEDAS_AND_UPANISHADS_STUDIES: Record<string, ScriptureFullStudy> = {
  /* ===================== ALL FOUR VEDAS ===================== */
  rigveda: {
    introNote:
      'Composed across Ten Mandalas and 1,028 Suktas revealed to Rishi lineages including Vishwamitra, Vasishtha, Vamadeva, Atri, Bharadvaja, and Dirghatamas, the Rigveda is humanity’s oldest unbroken sacred hymn treasury.',
    episodes: [
      {
        title: 'Episode 1 · Agni, the First Flame & the Awakening of Cosmic Order (Rta)',
        sanskritHeading: 'अग्निमीळे पुरोहितम् · Mandala 1, Sukta 1',
        narrative: [
          'The Rigveda opens at the threshold of dawn with Maharshi Madhucchandas invoking Agni — the luminous Sacred Fire — as Purohita (the foremost priest), Ritvij (the master of sacred seasons), and Hotar (the caller of the Devas). In the Vedic vision, Agni is far more than physical flame: He is the golden messenger who carries human aspiration heavenward and brings divine grace down into the hearth.',
          'Across the hymns of Mandala 1, Agni stands beside Surya (the Sun), Ushas (the radiant Dawn), and Varuna (the guardian of Rta — cosmic moral harmony). Just as dawn returns unfailingly each morning along the path of Rta, the Vedic seers realized that truth, gratitude, and sacred offering align human life with the hidden music governing sun, rivers, and stars.',
        ],
        spiritualTakeaway:
          'Light the inner flame of sincerity first; when intention is pure, every act becomes an offering that connects earth and heaven.',
      },
      {
        title: 'Episode 2 · Maharshi Vishwamitra & the Revelation of the Gayatri Mantra',
        sanskritHeading: 'गायत्री महामन्त्रः · Mandala 3, Sukta 62',
        narrative: [
          'Through decades of fierce discipline, compassion, and inner mastery, royal sage Vishwamitra rose from kingly ambition to become a Brahmarshi. In deep meditative stillness beside the sacred rivers of Sapta Sindhu, he beheld the supreme radiance of Savitr — the luminous Divine Solar Intelligence that awakens all creation.',
          'From that vision crystallized the twenty-four-syllable Gayatri Mantra (Rigveda 3.62.10), praying not for gold, conquest, or sensory pleasure, but for the single highest blessing: "May that supreme divine light inspire and illumine our intellect." Revered as Veda-Mata (Mother of the Vedas), this hymn has been chanted at sunrise for millennia as an invocation for universal clarity.',
        ],
        spiritualTakeaway:
          'The noblest prayer asks not to change the outer world first, but to illumine one’s own intellect with truth.',
      },
      {
        title: 'Episode 3 · Nasadiya & Purusha Suktas · The Wonder of Creation & Unity',
        sanskritHeading: 'नासदीय एवं पुरुष सूक्तम् · Mandala 10',
        narrative: [
          'In the Tenth Mandala, the Rigveda reaches breathtaking philosophical heights in two celebrated cosmic hymns. The Purusha Sukta (10.90) envisions the entire cosmos as a single living Divine Being — thousand-headed, thousand-eyed, encompassing earth and surpassing it beyond all measure — teaching that creation unfolds through voluntary cosmic self-giving (Yajna).',
          'Beside it stands the sublime Nasadiya Sukta (10.129), the Hymn of Creation, which contemplates the stillness before existence and non-existence, when "That One breathed windless by its own inherent power." Closing with humble wonder — asking how creation emerged — it establishes Sanātana Dharma’s hallmark union of fearless inquiry and deep reverence, culminating in the final hymn (10.191), the Samjnana Sukta, calling all humanity to walk together and speak in harmony.',
        ],
        spiritualTakeaway:
          'Truth is One, though the wise call it by many names — humility before cosmic mystery opens the heart to universal unity.',
      },
    ],
    shlokas: [
      {
        citation: 'Rigveda 1.1.1',
        title: 'Opening Invocation to Sacred Agni',
        sanskrit:
          'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥',
        transliteration:
          'agnim īḷe purohitaṁ yajñasya devam ṛtvijam |\nhotāraṁ ratna-dhātamam ||',
        meaning:
          'I adore Agni, the foremost priest, the luminous minister of sacred offering, the invoker who bestows supreme spiritual treasures.',
      },
      {
        citation: 'Rigveda 3.62.10',
        title: 'Savitri Gayatri Mahamantra',
        sanskrit:
          'ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
        transliteration:
          'oṁ bhūr bhuvaḥ svaḥ | tat savitur vareṇyaṁ\nbhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt ||',
        meaning:
          'We meditate upon the adorable spiritual radiance of the Divine Creator Savitr; may that supreme light inspire and illumine our intellect.',
      },
      {
        citation: 'Rigveda 1.164.46',
        title: 'Ekam Sat · Truth Is One',
        sanskrit:
          'इन्द्रं मित्रं वरुणमग्निमाहुरथो दिव्यः स सुपर्णो गरुत्मान् ।\nएकं सद्विप्रा बहुधा वदन्त्यग्निं यमं मातरिश्वानमाहुः ॥',
        transliteration:
          'indraṁ mitraṁ varuṇam agnim āhur atho divyaḥ sa suparṇo garutmān |\nekaṁ sad viprā bahudhā vadanty agniṁ yamaṁ mātariśvānam āhuḥ ||',
        meaning:
          'They call Him Indra, Mitra, Varuna, Agni, and the celestial winged Garutman; Truth is One, though the wise speak of It by many names.',
      },
      {
        citation: 'Rigveda 10.191.2',
        title: 'Samjnana Sukta · Hymn of Universal Harmony',
        sanskrit:
          'संगच्छध्वं संवदध्वं सं वो मनांसि जानताम् ।\nदेवा भागं यथा पूर्वे सञ्जानाना उपासते ॥',
        transliteration:
          'saṁgacchadhvaṁ saṁvadadhvaṁ saṁ vo manāṁsi jānatām |\ndevā bhāgaṁ yathā pūrve sañjānānā upāsate ||',
        meaning:
          'Walk together in harmony, speak together with one voice, and let your minds understand one another in unity, even as the ancient Devas share their offering in concord.',
      },
    ],
  },

  yajurveda: {
    introNote:
      'Preserved in two luminous streams — Shukla Yajurveda (Vajasaneyi Samhita received from Surya by Sage Yajnavalkya) and Krishna Yajurveda (Taittiriya Samhita) — the Yajurveda is the living liturgy of sacred action, inner purification, and cosmic peace.',
    episodes: [
      {
        title: 'Episode 1 · Sage Yajnavalkya & the Revelation of Shukla Yajurveda from Lord Surya',
        sanskritHeading: 'शुक्लयजुर्वेद प्रादुर्भावः · Vajasaneyi Lineage',
        narrative: [
          'According to sacred tradition, the brilliant scholar Yajnavalkya mastered the Yajurveda under his preceptor Vaishampayana. Following an honorable disagreement regarding penance, Yajnavalkya respectfully returned the knowledge he had learned — which his fellow disciples gathered in the form of partridges (Tittiri), giving the Taittiriya branch its cherished name.',
          'Determined to receive fresh revelation directly from the source of light, Yajnavalkya performed intense Tapasya meditating upon Lord Surya, the Sun God. Appearing in the radiant form of a celestial steed (Vajin), Surya imparted the pure, unmixed Mantras of the Shukla (White) Yajurveda, culminating in the majestic Ishavasya Upanishad in its fortieth chapter.',
        ],
        spiritualTakeaway:
          'Sacred knowledge is never static; sincere devotion and intellectual courage continually renew the timeless tradition.',
      },
      {
        title: 'Episode 2 · Shri Rudram (Namakam & Chamakam) · Beholding Shiva in Every Atom',
        sanskritHeading: 'श्रीरुद्रप्रश्नः · Krishna Yajurveda Taittiriya Samhita 4.5 & 4.7',
        narrative: [
          'At the very heart of the Krishna Yajurveda stands Shri Rudram — composed of eleven Anuvakas of Namakam (salutations) and eleven Anuvakas of Chamakam (prayers for abundance). Beginning with reverence to the fierce, awe-inspiring power of Lord Rudra, the hymn gently transforms into a soaring vision of Shiva as the compassionate healer (Prathamo Daivyo Bhishak) and indweller of all creation.',
          'In unforgettable poetic cadence, the seer bows to Shiva not only in temples and peaks, but in carpenters and potters, hunters and travelers, green leaves, flowing rivers, falling rain, pebbles, and dust — revealing that the sacred Panchakshari Mantra "Namah Shivaya" rests at the exact center of the entire Vedic canon.',
        ],
        spiritualTakeaway:
          'True worship honors Divinity in every craft, landscape, and humble human being without exception.',
      },
      {
        title: 'Episode 3 · Shivashankalpa Sukta · Cultivating a Noble, Benevolent Mind',
        sanskritHeading: 'शिवसङ्कल्प सूक्तम् · Shukla Yajurveda Adhyaya 34',
        narrative: [
          'In six sublime verses, the Shivashankalpa Sukta turns the outer fire altar inward to examine the most powerful instrument in creation: the human mind. Comparing the mind to a swift charioteer who steers wild horses with firm reins, the Rishi recognizes that memory, intention, foresight, and sacred resolve all spring from this luminous inner flame.',
          'Each stanza ends with the unforgettable prayer: "Tan Me Manah Shivasankalpam Astu — May this mind of mine ever hold auspicious, noble, and benevolent resolves." Together with the cosmic Shanti Mantra of Adhyaya 36, it consecrates both inner thought and outer cosmos into peace.',
        ],
        spiritualTakeaway:
          'When our inner intentions become auspicious (Shiva-Sankalpa), our actions naturally become instruments of peace.',
      },
    ],
    shlokas: [
      {
        citation: 'Shukla Yajurveda 34.1',
        title: 'Shivashankalpa · Prayer for an Auspicious Mind',
        sanskrit:
          'यज्जाग्रतो दूरमुदैति दैवं तदु सुप्तस्य तथैवैति ।\nदूरङ्गमं ज्योतिषां ज्योतिरेकं तन्मे मनः शिवसङ्कल्पमस्तु ॥',
        transliteration:
          'yaj jāgrato dūram udaiti daivaṁ tad u suptasya tathaivaiti |\ndūraṅgamaṁ jyotiṣāṁ jyotir ekaṁ tan me manaḥ śiva-saṅkalpam astu ||',
        meaning:
          'That divine mind which travels far when awake and returns likewise in sleep, the far-ranging light of lights — may that mind of mine be filled with noble, auspicious resolve.',
      },
      {
        citation: 'Krishna Yajurveda · Shri Rudram 4.5.8',
        title: 'Panchakshari Heart of the Vedas',
        sanskrit:
          'नमः शम्भवाय च मयोभवाय च नमः शङ्कराय च मयस्कराय च ।\nनमः शिवाय च शिवतराय च ॥',
        transliteration:
          'namaḥ śambhavāya ca mayobhavāya ca namaḥ śaṅkarāya ca mayaskarāya ca |\nnamaḥ śivāya ca śivatarāya ca ||',
        meaning:
          'Salutations to the Source of Peace and Bliss; salutations to the Maker of Harmony and Joy; salutations to Lord Shiva, the Auspicious and Most Auspicious One.',
      },
      {
        citation: 'Shukla Yajurveda 36.17',
        title: 'Dyaush Shanti · Universal Peace Invocation',
        sanskrit:
          'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः ॥',
        transliteration:
          'oṁ dyauḥ śāntir antarikṣaṁ śāntiḥ pṛthivī śāntir āpaḥ śāntir oṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntir viśve-devāḥ śāntir brahma śāntiḥ sarvaṁ śāntiḥ śāntir eva śāntiḥ ||',
        meaning:
          'May peace pervade the heavens, the sky, the earth, the waters, the healing herbs, the forests, the luminous Devas, Brahman, and all existence; may peace itself be peace.',
      },
      {
        citation: 'Shukla Yajurveda 40.1',
        title: 'Ishavasya Opening Declaration',
        sanskrit:
          'ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥',
        transliteration:
          'īśāvāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat |\ntena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||',
        meaning:
          'All that moves in this moving universe is pervaded by the Lord. Enjoy life through grateful non-attachment; do not covet anyone’s wealth.',
      },
    ],
  },

  samaveda: {
    introNote:
      'Celebrated by Lord Krishna in the Bhagavad Gita ("Among the Vedas, I am the Samaveda"), the Samaveda transforms sacred Rigvedic verses into soaring seven-note melodies (Saptasvara), giving birth to Indian classical music and devotional Nada Yoga.',
    episodes: [
      {
        title: 'Episode 1 · The Birth of Saptasvara & Nada Brahma · Music as Sacred Offering',
        sanskritHeading: 'सामगान एवं नादब्रह्म · Archika & Gana Tradition',
        narrative: [
          'In the ancient Vedic sacrificial hall, the Udgatar priest would rise and sing the Samans — elongated, shimmering musical improvisations woven around sacred Mantras, adorned with vocal flourishes called Stobhas ("Hau, Ho-i, O-va"). Through this living art, the sages discovered the seven foundational musical notes (Sa, Re, Ga, Ma, Pa, Dha, Ni) and revealed that sound itself is a direct vehicle to Divinity (Nada Brahma).',
          'Organized into the Purvarchika (songs to Agni, Indra, and Soma) and Uttararchika, the Samaveda is rendered in four grand songbooks: Gramageya (for village assemblies), Aranyageya (for forest contemplation), Uha, and Uhya. Every melody is designed to quiet scattered thinking and lift the listener’s breath into harmony with cosmic vibration.',
        ],
        spiritualTakeaway:
          'Devotional melody bypasses intellectual resistance and opens the heart directly to stillness and joy.',
      },
      {
        title: 'Episode 2 · The Soma Pavamana Hymns · Purifying the Inner Stream',
        sanskritHeading: 'पवमान सोमगानम् · Purification of Consciousness',
        narrative: [
          'A sweeping portion of the Samaveda is devoted to Soma Pavamana — the flowing golden nectar strained through pure wool into glowing vessels. On the outer plane, Soma is the sacred botanical offering of Vedic ritual; on the deeper mystical plane illuminated by the seers, Soma is the pure bliss of an unclouded heart flowing steadily toward the Infinite.',
          'As the Udgatar chants the shimmering cadences of Soma Pavamana, the listener contemplates inner purification: letting anger, envy, and heaviness be strained away until only clear, luminous delight remains.',
        ],
        spiritualTakeaway:
          'True bliss is not manufactured outside; it flows naturally when inner impurities are gently filtered away.',
      },
      {
        title: 'Episode 3 · Chandogya Bridge · From Sacred Song to "Tat Tvam Asi"',
        sanskritHeading: 'उद्गीथ विद्या · Udgitha Meditation on Om',
        narrative: [
          'Flowing straight out of the Samaveda’s Tandyamaha Brahmana is the great Chandogya Upanishad, which begins by teaching Udgitha Vidya — meditating upon the sacred syllable Om as the very essence of all song. Just as the essence of earth is water, of water is plants, of humanity is speech, of speech is Rig, and of Rig is Saman, the quintessence of all Samans is Om.',
          'Thus the Samaveda bridges outer musical beauty with supreme Advaitic realization: the very melody chanted by the voice leads seamlessly into the great Mahavakya "Tat Tvam Asi" — That Thou Art.',
        ],
        spiritualTakeaway:
          'Behind every sacred chant vibrates the silent syllable Om — the bridge between music and Self-realization.',
      },
    ],
    shlokas: [
      {
        citation: 'Samaveda 1.1.1 (Agneya Kanda)',
        title: 'Opening Samaveda Hymn to Agni',
        sanskrit:
          'अग्न आ याहि वीतये गृणानो हव्यदातये ।\nनि होता सत्सि बर्हिषि ॥',
        transliteration:
          'agna ā yāhi vītaye gṛṇāno havya-dātaye |\nni hotā satsi barhiṣi ||',
        meaning:
          'Come, O radiant Agni, praised in sacred song, to grace our offering; take Your seat upon the sacred altar as our luminous invoker.',
      },
      {
        citation: 'Samaveda · Chandogya Upanishad 1.1.1',
        title: 'Meditation on Om as Udgitha',
        sanskrit:
          'ओमित्येतदक्षरमुद्गीथमुपासीत ।\nओमिति ह्युद्गायति तस्योपव्याख्यानम् ॥',
        transliteration:
          'om ity etad akṣaram udgītham upāsīta |\nom iti hy udgāyati tasyopavyākhyānam ||',
        meaning:
          'Let one meditate upon the imperishable syllable Om as the Udgitha, the supreme sacred song; for with Om the singer raises the cosmic chant.',
      },
      {
        citation: 'Samaveda · Shanti Patha',
        title: 'Samavedic Harmony of Limbs & Vitality',
        sanskrit:
          'ॐ आप्यायन्तु ममाङ्गानि वाक्प्राणश्चक्षुः श्रोत्रमथो बलमिन्द्रियाणि च सर्वाणि ।\nसर्वं ब्रह्मौपनिषदं माहं ब्रह्म निराकुर्यां मा मा ब्रह्म निराकरोत् ॥',
        transliteration:
          'oṁ āpyāyantu mamāṅgāni vāk prāṇaś cakṣuḥ śrotram atho balam indriyāṇi ca sarvāṇi |\nsarvaṁ brahmaupaniṣadaṁ māhaṁ brahma nirākuryāṁ mā mā brahma nirākarot ||',
        meaning:
          'May my limbs, speech, breath, sight, hearing, vitality, and all senses grow luminous and strong; all existence is the Brahman of the Upanishads — may I never turn away from Truth.',
      },
      {
        citation: 'Samaveda · Mahavakya',
        title: 'Tat Tvam Asi · That Thou Art',
        sanskrit:
          'स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा तत्त्वमसि श्वेतकेतो ॥',
        transliteration:
          'sa ya eṣo’ṇimaitad ātmyam idaṁ sarvaṁ tat satyaṁ sa ātmā tat tvam asi śvetaketo ||',
        meaning:
          'That subtle Essence is the Self of all that exists; That is Reality, That is Atman, and That Thou Art, O Shvetaketu.',
      },
    ],
  },

  atharvaveda: {
    introNote:
      'Revealed to the fire-sages Atharvan and Angiras across 20 Kandas and 730 hymns, the Atharvaveda blends everyday wellness, Ayurvedic healing, ecological reverence for Mother Earth, peaceful household harmony, and towering Upanishadic philosophy.',
    episodes: [
      {
        title: 'Episode 1 · Prithvi Sukta (Bhumi Sukta) · Humanity’s First Ecological Hymn',
        sanskritHeading: 'पृथिवी सूक्तम् · Atharvaveda Kanda 12, Sukta 1',
        narrative: [
          'In sixty-three breathtaking verses revealed to Maharshi Atharvan, the Prithvi Sukta celebrates Mother Earth not as inert property to be exploited, but as a living, generous Mother ("Mata Bhumih Putro’ham Prithivyah — Earth is my Mother, and I am Her child"). The hymn reveres snowy peaks, fragrant soil, medicinal forests, flowing oceans, birds, and the rich diversity of human languages and faiths dwelling harmoniously upon Her lap.',
          'Strikingly modern in ecological conscience, the sage prays: "Whatever I dig from you, O Earth, may it quickly grow back again; may I never pierce your vital organs or wound your heart." It remains one of the world’s most sublime charters for environmental stewardship and universal brotherhood.',
        ],
        spiritualTakeaway:
          'Treat the earth with the tenderness owed to a mother — take only what heals and leave every place richer than you found it.',
      },
      {
        title: 'Episode 2 · Bhaishajya Suktas · The Roots of Ayurveda & Holistic Healing',
        sanskritHeading: 'भैषज्य सूक्तानि · Sacred Herbs, Prana & Inner Balance',
        narrative: [
          'The Atharvaveda is revered as the direct Vedic fountainhead of Ayurveda. Its healing hymns honor medicinal plants, sunlight, pure mountain waters, vital breath (Prana), and gentle touch as manifestations of Divine restorative grace. Diseases are understood not merely as physical malfunctions, but as disharmonies of vitality, thought, and environment.',
          'In the celebrated Prana Sukta (11.4), the Rishi bows to the universal Life-Force that moves the clouds, ripens the grain, and beats gently inside every living heart — teaching that mindful breathing and gratitude are among humanity’s oldest medicines.',
        ],
        spiritualTakeaway:
          'True healing harmonizes body, breath, herbs, and tranquil awareness together.',
      },
      {
        title: 'Episode 3 · Samanasya & Kala Suktas · Family Concord & Sovereign Time',
        sanskritHeading: 'सामनस्य एवं काल सूक्तम् · Peace in the Home & Cosmos',
        narrative: [
          'With intimate warmth, the Samanasya Sukta (3.30) invokes harmony inside families and communities: "May the son follow his father’s noble vision and be of one mind with his mother; may spouse speak sweet, honeyed words to spouse; may brother never hate brother, nor sister hate sister."',
          'Balancing this domestic tenderness with cosmic grandeur, the Skambha and Kala Suktas gaze into the infinite Pillar of Cosmic Support and Eternal Time, culminating in the Atharvaveda’s three crown jewels: the Prashna, Mundaka, and Mandukya Upanishads.',
        ],
        spiritualTakeaway:
          'World peace begins at the dining table — in gentle speech, shared purpose, and freedom from bitterness inside the home.',
      },
    ],
    shlokas: [
      {
        citation: 'Atharvaveda 12.1.12',
        title: 'Earth Is My Mother',
        sanskrit:
          'माता भूमिः पुत्रो अहं पृथिव्याः ।\nपर्जन्यः पिता स उ नः पिपर्तु ॥',
        transliteration:
          'mātā bhūmiḥ putro ahaṁ pṛthivyāḥ |\nparjanyaḥ pitā sa u naḥ pipartu ||',
        meaning:
          'The Earth is my Mother, and I am Her child; the rain-cloud is my Father — may He nourish and sustain us.',
      },
      {
        citation: 'Atharvaveda 12.1.1',
        title: 'The Seven Pillars Upholding Earth',
        sanskrit:
          'सत्यं बृहदृतमुग्रं दीक्षा तपो ब्रह्म यज्ञः पृथिवीं धारयन्ति ।\nसा नो भूतस्य भव्यस्य पत्न्युरुं लोकं पृथिवी नः कृणोतु ॥',
        transliteration:
          'satyaṁ bṛhad ṛtam ugraṁ dīkṣā tapo brahma yajñaḥ pṛthivīṁ dhārayanti |\nsā no bhūtasya bhavyasya patny uruṁ lokaṁ pṛthivī naḥ kṛṇotu ||',
        meaning:
          'Great Truth, steadfast Cosmic Order, dedication, inner discipline, sacred wisdom, and selfless offering uphold the Earth; may Mother Earth grant us wide, peaceful space.',
      },
      {
        citation: 'Atharvaveda 3.30.1–2',
        title: 'Samanasya · Prayer for Family Unity',
        sanskrit:
          'सहृदयं सांमनस्यमविद्वेषं कृणोमि वः ।\nअन्यो अन्यमभि हर्यत वत्सं जातमिवाघ्न्या ॥',
        transliteration:
          'sahṛdayaṁ sāṁmanasyam avidveṣaṁ kṛṇomi vaḥ |\nanyo anyam abhi haryata vatsaṁ jātam ivāghnyā ||',
        meaning:
          'I bestow upon you unity of heart, concord of mind, and freedom from malice; love one another as warmly as a mother cow cherishes her newborn calf.',
      },
      {
        citation: 'Atharvaveda · Shanti Patha',
        title: 'Bhadram Karnebhih · Hearing & Seeing the Auspicious',
        sanskrit:
          'ॐ भद्रं कर्णेभिः शृणुयाम देवा भद्रं पश्येमाक्षभिर्यजत्राः ।\nस्थिरैरङ्गैस्तुष्टुवांसस्तनूभिर्व्यशेम देवहितं यदायुः ॥',
        transliteration:
          'oṁ bhadraṁ karṇebhiḥ śṛṇuyāma devā bhadraṁ paśyemākṣabhir yajatrāḥ |\nsthirair aṅgais tuṣṭuvāṁsas tanūbhir vyaśema devahitaṁ yad āyuḥ ||',
        meaning:
          'O luminous Ones, may we hear with our ears what is auspicious, behold with our eyes what is auspicious, and live our full allotted span in steady health and gratitude.',
      },
    ],
  },

  /* ===================== 13 MUKHYA UPANISHADS ===================== */
  'isha-upanishad': {
    introNote:
      'Forming the closing 40th chapter of the Shukla Yajurveda, the 18-verse Isha Upanishad is revered by Mahatma Gandhi and Adi Shankaracharya alike as the distilled essence of all Sanātana wisdom.',
    episodes: [
      {
        title: 'Episode 1 · Enjoying the World Through Renunciation (Tena Tyaktena Bhunjitha)',
        sanskritHeading: 'ईशावास्य दर्शनम् · Mantras 1–8',
        narrative: [
          'In its thunderbolt opening verse, the Isha Upanishad dissolves the false wall between worldly life and monastic spirituality. Do not run away from the universe, nor cling greedily to it — instead, see the entire changing cosmos draped and inhabited by the Lord (Ishavasyam Idam Sarvam). When you recognize everything as sacred trust rather than private possession, you enjoy life deeply without anxiety or greed.',
          'From this vision blooms fearless unity (Mantras 6–7): whoever beholds all living beings within the Self, and the Self shining inside all beings, can never again feel hatred, disgust, or lonely sorrow.',
        ],
        spiritualTakeaway:
          'Live actively for a hundred years in joyful service, holding possessions lightly as sacred trusts.',
      },
      {
        title: 'Episode 2 · Unveiling the Golden Lid of Truth (Hiranmayena Patrena)',
        sanskritHeading: 'हिरण्मयपात्र प्रार्थना · Mantras 15–18',
        narrative: [
          'In its poetic finale, a serene seeker stands facing the radiant sunrise — symbolizing both outer illumination and life’s ultimate threshold. The seeker prays to Pushan, the Nourishing Sun: "The face of Truth is veiled by a dazzling golden lid; unveil it, O Lord, so that I, devoted to Truth, may behold it directly!"',
          'As the blinding glare softens, the seeker recognizes a stunning truth: "The luminous Person shining yonder in the Sun — That very Spirit am I (So’ham Asmi)!" Surrendering the breath to the immortal cosmic wind and praying to Agni to guide them along the straight path, the sage rests in total peace.',
        ],
        spiritualTakeaway:
          'Look past glittering surface appearances until you recognize the same eternal radiance shining in the sun and in your own heart.',
      },
    ],
    shlokas: [
      {
        citation: 'Isha Upanishad · Shanti Mantra',
        title: 'Purnamadah · The Infinite Completeness',
        sanskrit:
          'ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ।\nपूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥',
        transliteration:
          'oṁ pūrṇam adaḥ pūrṇam idaṁ pūrṇāt pūrṇam udacyate |\npūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate ||',
        meaning:
          'That Infinite is Whole, this manifest world is Whole; from the Whole arises the Whole. Taking the Whole from the Whole, the Whole alone remains.',
      },
      {
        citation: 'Isha Upanishad · Mantra 6',
        title: 'Beyond Hatred & Sorrow',
        sanskrit:
          'यस्तु सर्वाणि भूतान्यात्मन्येवानुपश्यति ।\nसर्वभूतेषु चात्मानं ततो न विजुगुप्सते ॥',
        transliteration:
          'yas tu sarvāṇi bhūtāny ātmany evānupaśyati |\nsarva-bhūteṣu cātmānaṁ tato na vijugupsate ||',
        meaning:
          'Whoever sees all beings in the Self and the Self in all beings no longer shrinks in hatred or repulsion from anyone.',
      },
      {
        citation: 'Isha Upanishad · Mantra 15',
        title: 'Unveil the Golden Lid of Truth',
        sanskrit:
          'हिरण्मयेन पात्रेण सत्यस्यापिहितं मुखम् ।\nतत्त्वं पूषन्नपावृणु सत्यधर्माय दृष्टये ॥',
        transliteration:
          'hiraṇmayena pātreṇa satyasyāpihitaṁ mukham |\ntat tvaṁ pūṣann apāvṛṇu satya-dharmāya dṛṣṭaye ||',
        meaning:
          'The face of Truth is covered by a dazzling golden disc; unveil it, O Nourishing Sun, that I who love Truth may behold it.',
      },
    ],
  },

  'kena-upanishad': {
    introNote:
      'Belonging to the Talavakara Brahmana of the Samaveda, the Kena Upanishad asks the piercing question "By whom (Kena)?" and unfolds the iconic parable of Goddess Uma Haimavati humbling the pride of the Devas.',
    episodes: [
      {
        title: 'Episode 1 · The Unseen Seer Behind Every Thought & Breath',
        sanskritHeading: 'केनेषितं पतति प्रेषितं मनः · Parts 1–2',
        narrative: [
          'A thoughtful disciple asks the Guru: "By whose unseen power does the mind fly toward objects, the breath rise, speech utter words, and eyes see?" The master answers with breathtaking elegance: Brahman is not what the eye sees, but That by which the eye sees; not what the mind thinks, but That by which the mind is able to think.',
          'Warning against intellectual arrogance, the sage adds the famous paradox: "Whoever thinks they have fully grasped Brahman does not know It; only one who recognizes It beyond all limited concepts truly knows It — awakened in every single moment of awareness (Pratibodha-viditam)."',
        ],
        spiritualTakeaway:
          'Consciousness is never an object you can pin down; it is the silent radiance illuminating every experience.',
      },
      {
        title: 'Episode 2 · The Parable of the Yaksha, the Blade of Grass & Goddess Uma Haimavati',
        sanskritHeading: 'उमा हैमवती आख्यानम् · Parts 3–4',
        narrative: [
          'Once, after Brahman won a great cosmic victory on behalf of the Devas, the gods grew proud and boasted, "Ours is this triumph, ours is this glory!" Sensing their vanity, Brahman appeared before them as a mysterious, radiant Yaksha. Curious, the gods sent mighty Agni (Fire) first. Asked what power he possessed, Agni declared he could burn everything on earth. The Yaksha placed a single dry blade of grass before him — Agni rushed upon it with all his blazing might, yet could not singe even its tip, and returned humbled.',
          'Next went swift Vayu (Wind), boasting he could blow away everything on earth — yet he could not budge that single blade of grass by a hair’s breadth! Finally Indra, king of the gods, approached humbly; the Yaksha vanished, and in the glowing sky appeared resplendent Goddess Uma Haimavati (Divine Wisdom). She gently revealed: "That was Brahman — through Brahman’s power alone did you triumph." Humility restored, Indra attained supreme wisdom.',
        ],
        spiritualTakeaway:
          'Without the silent grace of the Divine, even fire cannot burn a blade of grass; humility is the gateway to true mastery.',
      },
    ],
    shlokas: [
      {
        citation: 'Kena Upanishad 1.1',
        title: 'The Opening Inquiry: By Whom?',
        sanskrit:
          'केनेषितं पतति प्रेषितं मनः केन प्राणः प्रथमः प्रैति युक्तः ।\nकेनेषितां वाचमिमां वदन्ति चक्षुः श्रोत्रं क उ देवो युनक्ति ॥',
        transliteration:
          'keneṣitaṁ patati preṣitaṁ manaḥ kena prāṇaḥ prathamaḥ praiti yuktaḥ |\nkeneṣitāṁ vācam imāṁ vadanti cakṣuḥ śrotraṁ ka u devo yunakti ||',
        meaning:
          'Willed and directed by whom does the mind speed forth? Commanded by whom does the vital breath move? By whom are speech, sight, and hearing awakened?',
      },
      {
        citation: 'Kena Upanishad 1.2',
        title: 'The Ear of the Ear, the Mind of the Mind',
        sanskrit:
          'श्रोत्रस्य श्रोत्रं मनसो मनो यद्वाचो ह वाचं स उ प्राणस्य प्राणः ।\nचक्षुषश्चक्षुरतिमुच्य धीराः प्रेत्यास्माल्लोकादमृता भवन्ति ॥',
        transliteration:
          'śrotrasya śrotraṁ manaso mano yad vāco ha vācaṁ sa u prāṇasya prāṇaḥ |\ncakṣuṣaś cakṣur atimucya dhīrāḥ pretyāsmāl lokād amṛtā bhavanti ||',
        meaning:
          'It is the Ear of the ear, the Mind of the mind, the Speech of speech, the Breath of breath, and the Eye of the eye. Realizing this, the wise become immortal.',
      },
      {
        citation: 'Kena Upanishad 4.8',
        title: 'The Three Pillars of Wisdom',
        sanskrit:
          'तस्यै तपो दमः कर्मेति प्रतिष्ठा वेदाः सर्वाङ्गानि सत्यमायतनम् ॥',
        transliteration:
          'tasyai tapo damaḥ karmeti pratiṣṭhā vedāḥ sarvāṅgāni satyam āyatanam ||',
        meaning:
          'Inner discipline (Tapas), self-restraint (Dama), and selfless action (Karma) are its foundation; the Vedas are its limbs; and Truth is its eternal abode.',
      },
    ],
  },

  'katha-upanishad': {
    introNote:
      'Set in the Krishna Yajurveda, the Katha Upanishad dramatizes the fearless boy Nachiketa’s dialogue with Lord Yama, the sovereign of Death and Dharma — inspiring both the Bhagavad Gita and Swami Vivekananda’s timeless clarion call.',
    episodes: [
      {
        title: 'Episode 1 · Young Nachiketa’s Fearless Journey & Three Boons from Lord Yama',
        sanskritHeading: 'नचिकेतोपाख्यानम् · Valli 1',
        narrative: [
          'Watching his father Vajashravasa offer frail, barren cows during a grand Vishwajit sacrifice, tender-hearted young Nachiketa felt Shraddha (spiritual sincerity) awaken within him. Gently asking "Father, to whom will you give me?" three times, he provoked his father’s exasperated cry: "To Death I give you!" True to his father’s word, Nachiketa calmly walked straight to the abode of Lord Yama.',
          'Yama was away for three days, and Nachiketa waited faithfully without food or water. Returning deeply moved, Yama granted him three boons. For his first boon, Nachiketa asked for his father’s peace of mind and loving welcome upon his return; for his second, he requested the sacred fire ritual leading to heaven (which Yama lovingly named the Nachiketa Agni). For his third boon, Nachiketa asked the ultimate mystery: "What becomes of the Soul beyond death?" Yama offered him centuries of life, kingdoms, gold, and celestial music to tempt him away — yet Nachiketa refused every fleeting luxury, insisting only on the eternal Truth.',
        ],
        spiritualTakeaway:
          'Choose the enduring Good (Shreyas) over fleeting pleasant distractions (Preyas); fearless sincerity unlocks the deepest mysteries.',
      },
      {
        title: 'Episode 2 · The Chariot of the Self & the Razor’s Edge Awakening',
        sanskritHeading: 'रथकल्पना एवं उत्तिष्ठत जाग्रत · Valli 2–3',
        narrative: [
          'Overjoyed to find so worthy a student, Yama imparts the timeless Chariot Metaphor: know the Atman as the Master riding within the chariot, the body as the chariot, the discerning intellect (Buddhi) as the charioteer, the mind (Manas) as the reins, the five senses as spirited horses, and worldly objects as the roads they run upon. When the charioteer is attentive and holds the reins firmly, the chariot arrives smoothly at the Supreme Abode of Vishnu.',
          'Declaring the path of self-mastery sharp as a razor’s edge, Yama issues the electrifying call that echoed down the centuries: "Uttishthata Jagrata — Arise! Awake! Approach the illumined teachers and realize the deathless Self hidden quietly within the heart."',
        ],
        spiritualTakeaway:
          'Master the reins of the mind with steady discernment, and the senses carry you swiftly toward peace instead of chaos.',
      },
    ],
    shlokas: [
      {
        citation: 'Katha Upanishad 1.2.1–2',
        title: 'Shreyas (The Good) vs. Preyas (The Pleasant)',
        sanskrit:
          'अन्यच्छ्रेयोऽन्यदुतैव प्रेयस्ते उभे नानार्थे पुरुषं सिनीतः ।\nतयोः श्रेय आददानस्य साधु भवति हीयतेऽर्थाद्य उ प्रेयो वृणीते ॥',
        transliteration:
          'anyac chreyo’nyad utaiva preyas te ubhe nānārthe puruṣaṁ sinītaḥ |\ntayoḥ śreya ādadānasya sādhu bhavati hīyate’rthād ya u preyo vṛṇīte ||',
        meaning:
          'One thing is the truly Good (Shreyas) and another is the merely Pleasant (Preyas); both approach every person. Blessed is the wise one who chooses the Good; one who chooses only the Pleasant misses life’s true aim.',
      },
      {
        citation: 'Katha Upanishad 1.3.3–4',
        title: 'The Chariot of the Self',
        sanskrit:
          'आत्मानं रथिनं विद्धि शरीरं रथमेव तु ।\nबुद्धिं तु सारथिं विद्धि मनः प्रग्रहमेव च ॥',
        transliteration:
          'ātmānaṁ rathinaṁ viddhi śarīraṁ ratham eva tu |\nbuddhiṁ tu sārathiṁ viddhi manaḥ pragraham eva ca ||',
        meaning:
          'Know the Atman to be the Lord of the chariot, and the body to be the chariot itself; know the intellect to be the charioteer, and the mind to be the reins.',
      },
      {
        citation: 'Katha Upanishad 1.3.14',
        title: 'Arise! Awake! Realize the Goal',
        sanskrit:
          'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत ।\nक्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति ॥',
        transliteration:
          'uttiṣṭhata jāgrata prāpya varān nibodhata |\nkṣurasya dhārā niśitā duratyayā durgaṁ pathas tat kavayo vadanti ||',
        meaning:
          'Arise! Awake! Seeking out the illumined masters, awaken to the Truth. Sharp as a razor’s edge and hard to tread is that noble path, say the wise.',
      },
    ],
  },

  'prashna-upanishad': {
    introNote:
      'From the Pippalada recension of the Atharvaveda, the Prashna Upanishad unfolds as six systematic philosophical questions posed by six sincere seekers to Maharshi Pippalada after a year of quiet preparation.',
    episodes: [
      {
        title: 'Episode 1 · A Year of Preparation & the Sovereignty of Prana (Life-Force)',
        sanskritHeading: 'षट्प्रश्न संवादः · Questions 1–3',
        narrative: [
          'Six devoted seekers — Sukesha, Satyakama, Gargya, Kausalya, Bhargava, and Kabandhin — arrived at the forest hermitage of Maharshi Pippalada carrying sacred firewood in token of humility. Before answering a single question, Pippalada asked them to live peacefully in the ashram for one full year practicing Tapas, Brahmacharya, and Shraddha — teaching that clarity of inquiry requires a tranquil heart.',
          'Answering their first three questions, Pippalada reveals how creation springs from the interplay of Prana (vital energy, symbolized by the Sun) and Rayi (matter, symbolized by the Moon). To illustrate Prana’s supremacy, he narrates a charming parable: when the senses argued over who upheld the body, Prana began to depart — and immediately eyes, ears, speech, and mind began to lift off like bees following their queen! Recognizing Prana as their sovereign, all the senses bowed in harmony.',
        ],
        spiritualTakeaway:
          'Every breath (Prana) is a sacred gift uniting our body with the living solar cosmos.',
      },
      {
        title: 'Episode 2 · Dream, Deep Sleep, Om & the Sixteen-Part Person',
        sanskritHeading: 'ओङ्कार उपासना एवं षोडशकल पुरुषः · Questions 4–6',
        narrative: [
          'In the final three questions, Pippalada unveils the inner states of consciousness — waking, dreaming, and the healing rest of deep sleep where all senses gather peacefully back into the radiant Self, just as birds return at dusk to their home tree. He then teaches meditation on the three syllables of Om (A-U-M), leading smoothly to the serene Supreme Spirit.',
          'Closing with the sixth question, Pippalada compares the sixteen components of individual life to flowing rivers merging into the vast ocean: losing narrow names and boundaries, they become one timeless, deathless sea of Being. Grateful, the six disciples honor Pippalada as their spiritual father who carried them across ignorance to the farther shore.',
        ],
        spiritualTakeaway:
          'Deep inquiry ripened by patience dissolves all boundaries like rivers uniting with the boundless ocean.',
      },
    ],
    shlokas: [
      {
        citation: 'Prashna Upanishad 2.13',
        title: 'Prana Protects Like a Mother',
        sanskrit:
          'प्राणस्येदं वशे सर्वं त्रिदिवे यत्प्रतिष्ठितम् ।\nमातेव पुत्रान् रक्षस्व श्रीश्च प्रज्ञां च विधेहि न इति ॥',
        transliteration:
          'prāṇasyedaṁ vaśe sarvaṁ tridive yat pratiṣṭhitam |\nmāteva putrān rakṣasva śrīś ca prajñāṁ ca vidhehi na iti ||',
        meaning:
          'All that rests in the three worlds abides under the sway of Prana. Protect us as a mother guards her children, and bestow upon us grace and wisdom.',
      },
      {
        citation: 'Prashna Upanishad 5.2',
        title: 'Om Is Both Higher & Lower Brahman',
        sanskrit:
          'एतद्वै सत्यकाम परं चापरं च ब्रह्म यदोङ्कारः ।\nतस्माद्विद्वानेतेनैवायतनेनैकतरमन्वेति ॥',
        transliteration:
          'etad vai satyakāma paraṁ cāparaṁ ca brahma yad oṅkāraḥ |\ntasmād vidvān etenaivāyatanenaikataram anveti ||',
        meaning:
          'Verily, O Satyakama, the sacred syllable Om is both the Supreme and the Manifest Brahman; through this radiant anchor the wise attain either.',
      },
      {
        citation: 'Prashna Upanishad 6.5',
        title: 'Rivers Merging Into the Ocean',
        sanskrit:
          'स यथेमा नद्यः स्यन्दमानाः समुद्रायणाः समुद्रं प्राप्यास्तं गच्छन्ति ।\nभिद्येते तासां नामरूपे समुद्र इत्येवं प्रोच्यते ॥',
        transliteration:
          'sa yathemā nadyaḥ syandamānāḥ samudrāyaṇāḥ samudraṁ prāpyāstaṁ gacchanti |\nbhidyete tāsāṁ nāma-rūpe samudra ity evaṁ procyate ||',
        meaning:
          'Just as these flowing rivers, bound for the ocean, reach the ocean and merge into it — their separate names and forms dissolving, called simply "Ocean" — so does the realized soul merge into the Supreme.',
      },
    ],
  },

  'mundaka-upanishad': {
    introNote:
      'From the Atharvaveda, the poetic Mundaka Upanishad gave India its national motto "Satyameva Jayate" and preserves the immortal metaphors of the Two Birds on One Tree and the Bow of Om.',
    episodes: [
      {
        title: 'Episode 1 · Shaunaka’s Grand Question & the Two Kinds of Knowledge',
        sanskritHeading: 'परा एवं अपरा विद्या · Mundaka 1–2',
        narrative: [
          'The wealthy householder Shaunaka approached Maharshi Angiras with a single electrifying question: "Revered Master, what is That by knowing which everything in this entire universe becomes known?" Angiras answered that two kinds of knowledge exist: Apara Vidya (lower empirical knowledge — arts, rituals, sciences, even texts read only externally) and Para Vidya (Supreme Wisdom, by which the Imperishable Reality is directly realized).',
          'Using the luminous image of a spider spinning gossamer webs from within itself, sparks leaping from a blazing fire, and herbs rising from the earth, Angiras shows that the entire universe emanates effortlessly from the Imperishable Brahman. Then comes the archery teaching: take the Upanishads as your mighty bow, set the sharp arrow of a devoted mind upon it, draw it back with steady absorption in Om, and strike the target of Brahman so arrow and target become one.',
        ],
        spiritualTakeaway:
          'Outer study informs the intellect, while inner direct realization transforms the entire life.',
      },
      {
        title: 'Episode 2 · Two Birds on One Tree & Satyameva Jayate',
        sanskritHeading: 'द्वा सुपर्णा एवं सत्यमेव जयते · Mundaka 3',
        narrative: [
          'In one of world literature’s most hauntingly beautiful parables, two golden-winged inseparable birds perch upon the same cosmic tree (the body). The lower bird hops restlessly from branch to branch, tasting sweet and bitter fruits of worldly experience and grieving when bitter sorrows come. High above sits its radiant companion, serene and radiant, simply witnessing without craving.',
          'The moment the weary lower bird looks up and recognizes the majesty of its silent eternal Friend, all sorrow vanishes — it realizes they were never two! From this unshakable realization bursts forth the thunderous vow: "Satyameva Jayate Nanritam — Truth alone triumphs, never falsehood."',
        ],
        spiritualTakeaway:
          'Pause amidst life’s sweet and bitter fruits to look upward at the serene, radiant Witness abiding beside you.',
      },
    ],
    shlokas: [
      {
        citation: 'Mundaka Upanishad 2.2.4',
        title: 'The Bow of Om',
        sanskrit:
          'प्रणवो धनुः शरो ह्यात्मा ब्रह्म तल्लक्ष्यमुच्यते ।\nअप्रमत्तेन वेद्धव्यं शरवत्तन्मयो भवेत् ॥',
        transliteration:
          'praṇavo dhanuḥ śaro hy ātmā brahma tal lakṣyam ucyate |\napramattena veddhavyaṁ śaravat tanmayo bhavet ||',
        meaning:
          'Om is the bow, the individual soul is the arrow, and Brahman is declared to be the target. It is to be struck with unwavering attentiveness so one becomes completely one with That, like an arrow embedded in its mark.',
      },
      {
        citation: 'Mundaka Upanishad 3.1.1',
        title: 'Two Golden Birds on One Tree',
        sanskrit:
          'द्वा सुपर्णा सयुजा सखाया समानं वृक्षं परिषस्वजाते ।\nतयोरन्यः पिप्पलं स्वाद्वत्त्यनश्नन्नन्यो अभिचाकशीति ॥',
        transliteration:
          'dvā suparṇā sayujā sakhāyā samānaṁ vṛkṣaṁ pariṣasvajāte |\ntayor anyaḥ pippalaṁ svādv atty anaśnann anyo abhicākaśīti ||',
        meaning:
          'Two golden-winged inseparable companions cling to the same tree: one eats the sweet and bitter fruits, while the other looks on serenely without eating.',
      },
      {
        citation: 'Mundaka Upanishad 3.1.6',
        title: 'Satyameva Jayate · Truth Alone Triumphs',
        sanskrit:
          'सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः ।\nयेनाक्रमन्त्यृषयो ह्याप्तकामा यत्र तत्सत्यस्य परमं निधानम् ॥',
        transliteration:
          'satyam eva jayate nānṛtaṁ satyena panthā vitato devayānaḥ |\nyenākramanty ṛṣayo hy āpta-kāmā yatra tat satyasya paramaṁ nidhānam ||',
        meaning:
          'Truth alone triumphs, never falsehood. By Truth is laid out the luminous divine path along which fulfilled sages ascend to the supreme treasure-house of Truth.',
      },
    ],
  },

  'mandukya-upanishad': {
    introNote:
      'Though just twelve crystal-clear mantras long, the Muktikopanishad declares that the Mandukya Upanishad alone is sufficient for liberation — mapping the entire architecture of human consciousness through the syllable Om.',
    episodes: [
      {
        title: 'Episode 1 · The Three States of Experience Mapped Onto A-U-M',
        sanskritHeading: 'अवस्थात्रय विवेकः · Mantras 1–6',
        narrative: [
          'The Mandukya opens with an awe-inspiring equation: "Om — this imperishable syllable is the entire universe; past, present, future, and whatever transcends triple time is Om alone." To reveal this directly in our own daily life, it examines the three universal human states alongside the three letters of Om.',
          'The letter "A" corresponds to Vaishvanara — our waking state turned outward to the vibrant physical world. The letter "U" corresponds to Taijasa — the dreaming state illumined by inner mental impressions. The letter "M" corresponds to Prajna — serene dreamless deep sleep where all desires rest in undivided bliss and peace.',
        ],
        spiritualTakeaway:
          'Every night’s transition through waking, dreaming, and deep sleep is a living classroom revealing the deeper ground of Consciousness.',
      },
      {
        title: 'Episode 2 · Turiya · The Silent Fourth Beyond All States',
        sanskritHeading: 'तुरीयम् · The Unbroken Silence After Om (Mantras 7–12)',
        narrative: [
          'In its legendary Seventh Mantra, the Mandukya points beyond all three shifting states to Turiya — "the Fourth" — corresponding to the resonant silence that cradles every chanted Om. Turiya is not a fourth passing mood; it is the unchanging, serene, non-dual Witness (Shantam, Shivam, Advaitam) quietly present behind waking, dreaming, and deep sleep alike.',
          'Realizing Turiya as one’s own true nature brings effortless peace: knowing "Ayam Atma Brahma" (This very Self is Brahman), the seeker no longer fears change or loss, resting in the auspicious stillness at the heart of every sound.',
        ],
        spiritualTakeaway:
          'Listen closely to the radiant silence after chanting Om — that peaceful, undivided awareness is your true Self.',
      },
    ],
    shlokas: [
      {
        citation: 'Mandukya Upanishad · Mantra 1',
        title: 'All Existence Is Om',
        sanskrit:
          'ओमित्येतदक्षरमिदं सर्वं तस्योपव्याख्यानं भूतं भवद्भविष्यदिति सर्वमोङ्कार एव ।\nयच्चान्यत्त्रिकालातीतं तदप्योङ्कार एव ॥',
        transliteration:
          'om ity etad akṣaram idaṁ sarvaṁ tasyopavyākhyānaṁ bhūtaṁ bhavad bhaviṣyad iti sarvam oṅkāra eva |\nyac cānyat trikālātītaṁ tad apy oṅkāra eva ||',
        meaning:
          'Om — this imperishable syllable is all this universe. Past, present, and future are all verily Om; and whatever else transcends triple time is also Om.',
      },
      {
        citation: 'Mandukya Upanishad · Mantra 2',
        title: 'Ayam Atma Brahma · Atharvaveda Mahavakya',
        sanskrit:
          'सर्वं ह्येतद्ब्रह्मायमात्मा ब्रह्म सोऽयमात्मा चतुष्पात् ॥',
        transliteration:
          'sarvaṁ hy etad brahmāyam ātmā brahma so’yam ātmā catuṣpāt ||',
        meaning:
          'All this is indeed Brahman; this very Self (Atman) is Brahman. This Self has four quarters.',
      },
      {
        citation: 'Mandukya Upanishad · Mantra 7',
        title: 'Shantam Shivam Advaitam · The Silent Fourth (Turiya)',
        sanskrit:
          'शान्तं शिवमद्वैतं चतुर्थं मन्यन्ते स आत्मा स विज्ञेयः ॥',
        transliteration:
          'śāntaṁ śivam advaitaṁ caturthaṁ manyante sa ātmā sa vijñeyaḥ ||',
        meaning:
          'Peaceful, auspicious, and non-dual — That is recognized as the Fourth (Turiya). That is the Self; That alone is to be realized.',
      },
    ],
  },

  'taittiriya-upanishad': {
    introNote:
      'Belonging to the Krishna Yajurveda and chanted daily across India, the Taittiriya Upanishad unites the timeless Graduation Ethics (Shiksha Valli), the Five Sheaths of Being (Brahmananda Valli), and Bhrigu’s Joyful Discovery of Brahman as Bliss (Bhrigu Valli).',
    episodes: [
      {
        title: 'Episode 1 · The Ancient Gurukul Convocation Address (Matru Devo Bhava)',
        sanskritHeading: 'शिक्षावल्ली अनुशासनम् · Shiksha Valli 11',
        narrative: [
          'As students completed twelve years of Gurukul study and prepared to enter household and civic life, the Acharya offered a moving farewell charge preserved in the eleventh chapter of Shiksha Valli. Never merely abstract metaphysics, the teacher’s counsel grounds spirituality in everyday integrity: "Speak the truth (Satyam Vada). Walk the path of righteousness (Dharmam Chara). Never neglect lifelong learning."',
          'Then ring out the four immortal vows of reverence that still anchor Indian civilization: "Revere your Mother as God (Matru Devo Bhava). Revere your Father as God (Pitru Devo Bhava). Revere your Teacher as God (Acharya Devo Bhava). Revere your Guest as God (Atithi Devo Bhava)." Give with faith, grace, humility, and empathy.',
        ],
        spiritualTakeaway:
          'Highest philosophy shines brightest in how reverently we honor parents, teachers, guests, and truth itself.',
      },
      {
        title: 'Episode 2 · Young Bhrigu’s Five-Stage Discovery of Brahman as Supreme Bliss',
        sanskritHeading: 'भृगुवल्ली एवं पञ्चकोश विद्या · Bhrigu Valli',
        narrative: [
          'Young Bhrigu approached his father, Sage Varuna, asking: "Teach me Brahman, O revered Father!" Instead of lecturing, Varuna gave Bhrigu a living definition — "Seek to know That from which all beings are born, by which they live, and into which they return" — and sent him to meditate deeply (Tapasa Brahma Vijijnasasva).',
          'Returning step by step across five luminous insights, Bhrigu discovered the Five Sheaths (Pancha Koshas): first Food/Body (Annamaya), then Vital Breath (Pranamaya), then Mind (Manomaya), then Discerning Intellect (Vijnanamaya) — until at the innermost sanctuary he realized Brahman as pure, boundless Bliss (Anandamaya): from Bliss all beings arise, by Bliss they are sustained, and into Bliss they return.',
        ],
        spiritualTakeaway:
          'Peel back the layers of body, breath, emotion, and thought, and you discover radiant Joy at the core of existence.',
      },
    ],
    shlokas: [
      {
        citation: 'Taittiriya Upanishad 1.11.1–2',
        title: 'Speak Truth, Live Dharma & Honor Mother, Father, Teacher, Guest',
        sanskrit:
          'सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।\nमातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ॥',
        transliteration:
          'satyaṁ vada | dharmaṁ cara | svādhyāyān mā pramadaḥ |\nmātṛ-devo bhava | pitṛ-devo bhava | ācārya-devo bhava | atithi-devo bhava ||',
        meaning:
          'Speak the truth; practice Dharma; never neglect daily study. Revere your mother as divine, your father as divine, your teacher as divine, and your guest as divine.',
      },
      {
        citation: 'Taittiriya Upanishad 2.1.1',
        title: 'Satyam Jnanam Anantam Brahma',
        sanskrit:
          'सत्यं ज्ञानमनन्तं ब्रह्म । यो वेद निहितं गुहायां परमे व्योमन् ।\nसोऽश्नुते सर्वान्कामान्सह ब्रह्मणा विपश्चितेति ॥',
        transliteration:
          'satyaṁ jñānam anantaṁ brahma | yo veda nihitaṁ guhāyāṁ parame vyoman |\nso’śnute sarvān kāmān saha brahmaṇā vipaściteti ||',
        meaning:
          'Brahman is Truth, Consciousness, and Infinity. One who realizes That hidden in the sacred cave of the heart fulfills every noble aspiration.',
      },
      {
        citation: 'Taittiriya Upanishad 3.6.1',
        title: 'From Bliss All Beings Are Born',
        sanskrit:
          'आनन्दो ब्रह्मेति व्यजानात् । आनन्दाद्ध्येव खल्विमानि भूतानि जायन्ते ।\nआनन्देन जातानि जीवन्ति । आनन्दं प्रयन्त्यभिसंविशन्तीति ॥',
        transliteration:
          'ānando brahmeti vyajānāt | ānandād dhy eva khalv imāni bhūtāni jāyante |\nānandena jātāni jīvanti | ānandaṁ prayanty abhisaṁviśantīti ||',
        meaning:
          'Bhrigu realized that Bliss is Brahman: for truly from Bliss all beings are born, by Bliss they live, and into Bliss they return and merge.',
      },
    ],
  },

  'aitareya-upanishad': {
    introNote:
      'Nested within the Rigveda’s Aitareya Aranyaka, this luminous Upanishad narrates cosmic creation from the singular Atman and proclaims the Rigvedic Mahavakya "Prajnanam Brahma" (Consciousness is Brahman).',
    episodes: [
      {
        title: 'Episode 1 · Creation of the Cosmic Guardians & Entering the Human Heart',
        sanskritHeading: 'आत्मसृष्टि आख्यानम् · Adhyaya 1',
        narrative: [
          'In the beginning, declares the Aitareya Upanishad, the Atman alone existed — nothing else blinked or stirred. It resolved: "Let Me create the worlds!" From that single conscious will emerged the cosmic realms and the luminous Guardians (Lokapalas): Agni as speech, Vayu as breath, Surya as sight, the Directions as hearing, and the Moon as mind.',
          'When the cosmic powers asked for an abode worthy of their light, the Creator first presented a cow and a horse, which they felt were insufficient — until He fashioned the human form, whereupon they exclaimed in wonder: "Sukritam — Truly, this is marvelously crafted!" Then the Supreme Atman Himself entered through the crown of the head (Vidriti) to dwell secretly inside the human heart as conscious awareness.',
        ],
        spiritualTakeaway:
          'The human body and mind are a marvelously designed living temple entered by the Supreme Consciousness itself.',
      },
      {
        title: 'Episode 2 · Sage Vamadeva’s Awakening & Prajnanam Brahma',
        sanskritHeading: 'प्रज्ञानं ब्रह्म · Adhyaya 3',
        narrative: [
          'Asking the piercing inquiry "Who is this Self whom we worship?" the third chapter sweeps across every faculty of inner life — perception, discernment, memory, insight, steadfastness, love, aspiration, and intuition — revealing that all of them are simply shimmering names of one single, radiant reality: Prajnana (Pure Consciousness).',
          'Guided by Consciousness, the entire universe stands firm — Earth, Wind, Sky, Sun, Gods, animals, and humanity all have Consciousness as their luminous eye and foundation. Thus rings forth the Rigvedic Mahavakya: "Prajnanam Brahma" — Consciousness itself is the Absolute.',
        ],
        spiritualTakeaway:
          'Every flash of insight, empathy, and quiet wonder is the radiance of Prajnana — Brahman shining through you.',
      },
    ],
    shlokas: [
      {
        citation: 'Aitareya Upanishad 1.1.1',
        title: 'In the Beginning, Atman Alone Existed',
        sanskrit:
          'आत्मा वा इदमेक एवाग्र आसीन्नान्यत्किञ्चन मिषत् ।\nस ईक्षत लोकान्नु सृजा इति ॥',
        transliteration:
          'ātmā vā idam eka evāgra āsīn nānyat kiñcana miṣat |\nsa īkṣata lokān nu sṛjā iti ||',
        meaning:
          'In the beginning, the Self alone existed; nothing else whatsoever stirred. It reflected: "Let Me now create the worlds."',
      },
      {
        citation: 'Aitareya Upanishad 3.1.3',
        title: 'Prajnanam Brahma · Rigveda Mahavakya',
        sanskrit:
          'सर्वं तत्प्रज्ञानेत्रं प्रज्ञाने प्रतिष्ठितं प्रज्ञानेत्रो लोकः ।\nप्रज्ञा प्रतिष्ठा प्रज्ञानं ब्रह्म ॥',
        transliteration:
          'sarvaṁ tat prajñā-netraṁ prajñāne pratiṣṭhitaṁ prajñā-netro lokaḥ |\nprajñā pratiṣṭhā prajñānaṁ brahma ||',
        meaning:
          'All this is guided by Consciousness and established in Consciousness; the world has Consciousness as its eye, Consciousness is its foundation, and Consciousness is Brahman.',
      },
      {
        citation: 'Aitareya Upanishad · Shanti Patha',
        title: 'Harmony of Speech & Mind in Truth',
        sanskrit:
          'ॐ वाङ्मे मनसि प्रतिष्ठिता मनो मे वाचि प्रतिष्ठितमाविरावीर्म एधि ।\nवेदस्य म आणीस्थः श्रुतं मे मा प्रहासीः ॥',
        transliteration:
          'oṁ vāṅ me manasi pratiṣṭhitā mano me vāci pratiṣṭhitam āvir āvīr ma edhi |\nvedasya ma āṇīsthaḥ śrutaṁ me mā prahāsīḥ ||',
        meaning:
          'May my speech be firmly grounded in my mind, and my mind in my speech; O Self-Luminous One, reveal Yourself to me, and may what I have learned never forsake me.',
      },
    ],
  },

  'chandogya-upanishad': {
    introNote:
      'One of the largest and most beloved Upanishads (Samaveda), the Chandogya brims with unforgettable teaching stories — Satyakama Jabala’s truthfulness, Uddalaka Aruni teaching Shvetaketu "Tat Tvam Asi," and Narada learning Bhuma Vidya from Sanatkumara.',
    episodes: [
      {
        title: 'Episode 1 · Satyakama Jabala · Truthfulness Alone Defines True Nobility',
        sanskritHeading: 'सत्यकाम जाबाल कथा · Prapathaka 4.4',
        narrative: [
          'Young Satyakama longed to study the Vedas under Sage Haridrumata Gautama. When he asked his mother Jabala about his lineage, she answered honestly that in her youth she had served many households and did not know his father’s clan — "Just tell the sage you are Satyakama, son of Jabala."',
          'Standing before Gautama, the boy repeated his mother’s exact words without hesitation or shame. Deeply moved, Sage Gautama embraced him as his disciple, declaring: "Only a true noble soul could speak such fearless truth! Fetch the sacred fuel, my child — you have not swerved from Truth." Through tending the ashram’s cattle in silence and nature, Satyakama’s face soon glowed with the brilliance of a knower of Brahman.',
        ],
        spiritualTakeaway:
          'Character and fearless honesty matter infinitely more than birth, wealth, or status.',
      },
      {
        title: 'Episode 2 · Uddalaka & Shvetaketu · The Banyan Seed, Salt in Water & "Tat Tvam Asi"',
        sanskritHeading: 'तत्त्वमसि उपदेशः · Prapathaka 6',
        narrative: [
          'Returning home after twelve years of formal Vedic study, young Shvetaketu stood proud and self-satisfied. Gently his father, Sage Uddalaka Aruni, asked: "Did you ask for that single teaching by which the unheard becomes heard and the unknown becomes known?" Humbled, Shvetaketu asked his father to teach him.',
          'Uddalaka handed him a banyan fruit: "Split it, and split one tiny seed inside — what do you see?" "Nothing at all, Father." "Yet from that invisible subtle essence," Uddalaka smiled, "arises this colossal banyan tree! That unseen Essence is the Self of the whole universe — Tat Tvam Asi, That Thou Art, Shvetaketu!" Next he dissolved a pinch of salt in a bowl of water: invisible to the eye, yet present in every single sip — just as Brahman pervades every atom of existence.',
        ],
        spiritualTakeaway:
          'Just as salt permeates every drop of water invisibly, the Infinite abides quietly within your own being.',
      },
      {
        title: 'Episode 3 · Sage Narada & Sanatkumara · Joy Lives Only in the Infinite (Bhuma)',
        sanskritHeading: 'भूमा विद्या · Prapathaka 7',
        narrative: [
          'Even celestial Sage Narada — master of all Vedas, epics, astronomy, grammar, music, and sciences — came to young sage Sanatkumara confessing with aching honesty: "I am merely a knower of words (Mantravid), not a knower of the Self (Atmavid); sorrow still clouds my heart. Please ferry me across sorrow!"',
          'Guiding Narada upward rung by rung from speech, mind, will, memory, and hope to Truth itself, Sanatkumara unveiled the dazzling secret of Bhuma (the Infinite): "Yo Vai Bhuma Tat Sukham, Nalpe Sukham Asti — Only in the Infinite is there lasting joy; there is no enduring happiness in the small and limited."',
        ],
        spiritualTakeaway:
          'Narrow selfishness leaves the heart restless; expanding love toward the Infinite awakens unshakable joy.',
      },
    ],
    shlokas: [
      {
        citation: 'Chandogya Upanishad 3.14.1',
        title: 'Sarvam Khalvidam Brahma',
        sanskrit:
          'सर्वं खल्विदं ब्रह्म तज्जलानिति शान्त उपासीत ॥',
        transliteration:
          'sarvaṁ khalv idaṁ brahma taj-jalān iti śānta upāsīta ||',
        meaning:
          'All this universe is indeed Brahman — born from It, sustained by It, and returning into It; therefore let one meditate in quiet serenity.',
      },
      {
        citation: 'Chandogya Upanishad 6.8.7',
        title: 'Tat Tvam Asi · Samaveda Mahavakya',
        sanskrit:
          'स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा तत्त्वमसि श्वेतकेतो ॥',
        transliteration:
          'sa ya eṣo’ṇimaitad ātmyam idaṁ sarvaṁ tat satyaṁ sa ātmā tat tvam asi śvetaketo ||',
        meaning:
          'That subtle Essence is the Self of all that exists; That is Reality, That is Atman, and That Thou Art, O Shvetaketu.',
      },
      {
        citation: 'Chandogya Upanishad 7.23.1',
        title: 'Only in the Infinite Is Lasting Joy',
        sanskrit:
          'यो वै भूमा तत्सुखं नाल्पे सुखमस्ति भूमैव सुखं भूमा त्वेव विजिज्ञासितव्य इति ॥',
        transliteration:
          'yo vai bhūmā tat sukhaṁ nālpe sukham asti bhūmaiva sukhaṁ bhūmā tv eva vijijñāsitavya iti ||',
        meaning:
          'The Infinite alone is true joy; there is no lasting happiness in the finite and narrow. The Infinite alone is happiness — seek to realize the Infinite.',
      },
    ],
  },

  'brihadaranyaka-upanishad': {
    introNote:
      'The "Great Forest Treatise" of the Shukla Yajurveda — towering with the fearless dialogues of Sage Yajnavalkya, philosopher-saint Gargi Vachaknavi, Maitreyi, and King Janaka, plus the universal Pavamana Prayer.',
    episodes: [
      {
        title: 'Episode 1 · Maitreyi’s Immortal Question & the Secret of All Love',
        sanskritHeading: 'मैत्रेयी ब्राह्मणम् · Adhyaya 2.4 & 4.5',
        narrative: [
          'Preparing to renounce worldly possessions for forest contemplation, Sage Yajnavalkya offered to divide his considerable wealth between his two wives, Katyayani and Maitreyi. Wise Maitreyi paused and asked a question that still rings across millennia: "Revered Sir, if this entire earth filled with treasure belonged to me, would I become immortal by it?" "No," Yajnavalkya answered gently; "wealth gives comfort, never immortality." Maitreyi responded instantly: "What shall I do with that which cannot make me immortal? Tell me instead what You know of eternal Truth!"',
          'Overjoyed, Yajnavalkya shared one of the profoundest insights into human love: we cherish spouse, children, friends, and all creatures not merely for their outer forms, but because the radiant, beloved Atman shines within them! The Self is to be heard about (Shravana), reflected upon (Manana), and meditated upon deeply (Nididhyasana) until all duality dissolves.',
        ],
        spiritualTakeaway:
          'Every genuine love we feel in life is our heart recognizing the One Beloved Self shining through another.',
      },
      {
        title: 'Episode 2 · Philosopher Gargi in King Janaka’s Court & "Neti, Neti"',
        sanskritHeading: 'गार्गी-याज्ञवल्क्य संवादः · Adhyaya 3.6 & 3.8',
        narrative: [
          'At King Janaka’s grand philosophical assembly in Videha, a thousand gold-horned cows awaited the wisest knower of Brahman. Among the sharpest questioners stood Brahmavadini Gargi Vachaknavi, who rose boldly with "two unerring royal arrows" of pure inquiry: "Across what is space itself woven like warp and woof?"',
          'Yajnavalkya answered with the majesty of the Imperishable (Akshara) — neither coarse nor fine, neither short nor long, by whose silent command the sun and moon stay in their orbits, rivers flow eastward and westward, and seasons turn faithfully. Known through "Neti, Neti" ("Not this, not this" — transcending every finite label), this luminous Indweller is the Antaryamin present in every heart.',
        ],
        spiritualTakeaway:
          'Courageous inquiry and luminous reverence stand side by side — the Absolute transcends every small box yet guides the stars.',
      },
      {
        title: 'Episode 3 · The Voice of Thunder — "Da! Da! Da!" (Damyata, Datta, Dayadhvam)',
        sanskritHeading: 'प्रजापति उपदेशः · Adhyaya 5.2',
        narrative: [
          'At the end of their studies, three classes of disciples — Devas, Humans, and Asuras — asked Father Prajapati for a single closing instruction. Prajapati spoke only one syllable: "Da!" and asked each group what they had understood.',
          'The pleasure-loving Devas heard "Damyata" (Practice Self-Control). Acquisitive Humans heard "Datta" (Practice Generous Giving). Fierce Asuras heard "Dayadhvam" (Practice Compassion). "Yes!" smiled Prajapati, declaring that the celestial thundercloud still echoes "Da! Da! Da!" across the sky to remind humanity of its three eternal duties: Self-Restraint, Generosity, and Compassion.',
        ],
        spiritualTakeaway:
          'Whenever thunder rolls across the sky, remember the three sacred pillars of noble humanity: Self-Mastery, Generosity, and Compassion.',
      },
    ],
    shlokas: [
      {
        citation: 'Brihadaranyaka Upanishad 1.3.28',
        title: 'Pavamana Mantra · Lead Me From Darkness to Light',
        sanskrit:
          'असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
        transliteration:
          'asato mā sad gamaya | tamaso mā jyotir gamaya |\nmṛtyor mā amṛtaṁ gamaya || oṁ śāntiḥ śāntiḥ śāntiḥ ||',
        meaning:
          'Lead me from the unreal to the Real; lead me from darkness to Light; lead me from mortality to Immortality. Om Peace, Peace, Peace.',
      },
      {
        citation: 'Brihadaranyaka Upanishad 1.4.10',
        title: 'Aham Brahmasmi · Yajurveda Mahavakya',
        sanskrit:
          'इदं वा अग्रे ब्रह्मैवासीत्तदात्मानमेवावेदहं ब्रह्मास्मीति ।\nतस्मात्तत्सर्वमभवत् ॥',
        transliteration:
          'idaṁ vā agre brahmaivāsīt tad ātmānam evāved ahaṁ brahmāsmīti |\ntasmāt tat sarvam abhavat ||',
        meaning:
          'Verily in the beginning this was Brahman alone; It knew itself directly as "I am Brahman" (Aham Brahmasmi), and thereby became the All.',
      },
      {
        citation: 'Brihadaranyaka Upanishad 2.4.5',
        title: 'Hear, Reflect & Meditate on the Self',
        sanskrit:
          'आत्मा वा अरे द्रष्टव्यः श्रोतव्यो मन्तव्यो निदिध्यासितव्यो मैत्रेयि ।\nआत्मनो वा अरे दर्शनेन श्रवणेन मत्या विज्ञानेनेदं सर्वं विदितम् ॥',
        transliteration:
          'ātmā vā are draṣṭavyaḥ śrotavyo mantavyo nididhyāsitavyo maitreyi |\nātmano vā are darśanena śravaṇena matyā vijñānenedaṁ sarvaṁ viditam ||',
        meaning:
          'Verily, O Maitreyi, the Self is to be realized — heard of, reflected upon, and meditated upon deeply; by realizing the Self, all this universe is known.',
      },
    ],
  },

  'shvetashvatara-upanishad': {
    introNote:
      'From the Krishna Yajurveda, the Shvetashvatara Upanishad is a radiant bridge harmonizing non-dual Vedanta, Yoga meditation, Sankhya insight, and ardent Shaiva Bhakti — famously naming "Bhakti" and calling humanity "Children of Immortal Bliss."',
    episodes: [
      {
        title: 'Episode 1 · Churning the Fire of Wisdom & Awakening as Children of Immortality',
        sanskritHeading: 'अमृतस्य पुत्राः · Adhyayas 1–2',
        narrative: [
          'The Upanishad opens with a gathering of truth-seekers asking the timeless cosmic riddles: "Whence are we born? By what do we live? Is Time, Nature, or Chance the cause?" Through deep meditation (Dhyana Yoga), the sages beheld the radiant self-power of the Supreme Lord hidden within His own Gunas.',
          'Teaching practical meditation — sitting upright in a quiet, clean grove beside gentle water, steadying the breath, and making the body the lower fire-stick and Om the upper fire-stick — the sage declares that just as oil lies hidden in sesame seeds and fire in wood, the Lord abides hidden inside our own hearts. Calling out across the universe, he greets all beings as "Amritasya Putrah" — Children of Immortal Bliss!',
        ],
        spiritualTakeaway:
          'You are not a flawed creature begging for worth; you are a Child of Immortal Bliss discovering the light already inside you.',
      },
      {
        title: 'Episode 2 · Rudra-Shiva Seated in Every Heart & Supreme Devotion',
        sanskritHeading: 'एको देवः सर्वभूतेषु गूढः · Adhyayas 3–6',
        narrative: [
          'In moving devotional verses, the sage beholds the One Radiant Lord (Eko Devah) concealed in every living creature, all-pervading, the silent witness of every action, yet closer than breath itself. Addressing Rudra-Shiva as the compassionate auspicious Lord of the mountains and protector of all beings, the text celebrates seeing the Divine simultaneously as woman and man, youth and elder, blue bird, green parrot, thundercloud, seasons, and seas.',
          'Concluding with its landmark declaration on Guru-Bhakti and Ishvara-Bhakti, the sage teaches that all hidden scriptural truths shine forth effortlessly in the heart of one who holds supreme love for God and equal reverence for the illumined teacher.',
        ],
        spiritualTakeaway:
          'Knowledge and devotion are two wings of the same bird — supreme love unlocks every scriptural secret.',
      },
    ],
    shlokas: [
      {
        citation: 'Shvetashvatara Upanishad 2.5',
        title: 'Hear, O Children of Immortal Bliss!',
        sanskrit:
          'शृण्वन्तु विश्वे अमृतस्य पुत्रा आ ये धामानि दिव्यानि तस्थुः ॥',
        transliteration:
          'śṛṇvantu viśve amṛtasya putrā ā ye dhāmāni divyāni tasthuḥ ||',
        meaning:
          'Hear, O all you Children of Immortal Bliss, even those who dwell in the celestial realms!',
      },
      {
        citation: 'Shvetashvatara Upanishad 6.11',
        title: 'The One Lord Hidden in All Beings',
        sanskrit:
          'एको देवः सर्वभूतेषु गूढः सर्वव्यापी सर्वभूतान्तरात्मा ।\nकर्माध्यक्षः सर्वभूताधिवासः साक्षी चेता केवलो निर्गुणश्च ॥',
        transliteration:
          'eko devaḥ sarva-bhūteṣu gūḍhaḥ sarva-vyāpī sarva-bhūtāntarātmā |\nkarmādhyakṣaḥ sarva-bhūtādhivāsaḥ sākṣī cetā kevalo nirguṇaś ca ||',
        meaning:
          'The One Radiant Lord, concealed in all beings, all-pervading, the inner Self of all creatures, overseer of actions, indwelling witness, pure Consciousness, beyond all limitations.',
      },
      {
        citation: 'Shvetashvatara Upanishad 6.23',
        title: 'Supreme Devotion to God & Teacher',
        sanskrit:
          'यस्य देवे परा भक्तिर्यथा देवे तथा गुरौ ।\nतस्यैते कथिता ह्यर्थाः प्रकाशन्ते महात्मनः ॥',
        transliteration:
          'yasya deve parā bhaktir yathā deve tathā gurau |\ntasyaite kathitā hy arthāḥ prakāśante mahātmanaḥ ||',
        meaning:
          'To that noble soul who holds supreme devotion to the Divine, and as to the Divine so to the Teacher, all these sacred truths shine forth effortlessly.',
      },
    ],
  },

  'kaushitaki-upanishad': {
    introNote:
      'Preserved in the Rigveda’s Kaushitaki Brahmana, this luminous Upanishad unfolds King Chitra’s path of the departing soul, Pratardana’s dialogue with Indra on Prana as Consciousness, and King Ajatashatru instructing proud Gargya.',
    episodes: [
      {
        title: 'Episode 1 · Pratardana & Indra · Know Me as Prana & Pure Consciousness',
        sanskritHeading: 'प्रतर्दन-इन्द्र संवादः · Adhyaya 3',
        narrative: [
          'Through valor and virtue, Prince Pratardana reached the celestial abode of Indra and was offered any boon he desired. Instead of asking for worldly glory, Pratardana wisely replied: "Choose for me yourself whatever boon you deem most beneficial for humanity!"',
          'Pleased, Indra answered: "Know Me alone — I am Prana (the Cosmic Life-Force), the Conscious Self (Prajnatman). Meditate upon Me as Life and Immortality." Explaining that speech, sight, and mind cannot perceive a single thing without Consciousness united with them, Indra reveals that the ten sense-objects and ten sense-faculties are locked together like the rim and spokes of a chariot wheel centered in the hub of Prajnatman.',
        ],
        spiritualTakeaway:
          'Every sense and breath operates only because luminous Consciousness stands silently at the hub of your being.',
      },
      {
        title: 'Episode 2 · King Ajatashatru & Gargya · Awakening the Sleeping Man',
        sanskritHeading: 'अजातशत्रु-गार्ग्य संवादः · Adhyaya 4',
        narrative: [
          'Learned scholar Balaki Gargya visited wise King Ajatashatru of Kashi offering to teach him twelve meditations on Brahman in the sun, moon, lightning, thunder, and sky. Calmly showing that each was only a partial aspect, Ajatashatru led Gargya to a peacefully sleeping man and called him softly by name until touching his hand woke him.',
          '"Where was this person’s consciousness while he slept, and from where did it just return?" Ajatashatru asked. In deep sleep, all senses rest quietly within the radiant Self in the heart — and upon waking, like golden sparks radiating from a blazing fire, consciousness flows outward once more through every sense.',
        ],
        spiritualTakeaway:
          'True royalty is inner stillness — even a king’s quiet realization humbles bookish pride into genuine wisdom.',
      },
    ],
    shlokas: [
      {
        citation: 'Kaushitaki Upanishad 3.2',
        title: 'Prana Is the Conscious Self',
        sanskrit:
          'प्राणोऽस्मि प्रज्ञात्मा तं मामायुरमृतमित्युपास्व ।\nआयुः प्राणः प्राणो वा आयुः ॥',
        transliteration:
          'prāṇo’smi prajñātmā taṁ mām āyur amṛtam ity upāsva |\nāyuḥ prāṇaḥ prāṇo vā āyuḥ ||',
        meaning:
          'I am Prana, the Conscious Self; meditate upon Me as Life and Immortality. Life is Prana, and Prana is indeed Life.',
      },
      {
        citation: 'Kaushitaki Upanishad 3.8',
        title: 'The Spokes Centered in Consciousness',
        sanskrit:
          'तद्यथा रथस्यारेषु नेमिरर्पिता नाभावरा अर्पिता एवमेवैता भूतमात्राः प्रज्ञामात्रास्वार्पिताः ॥',
        transliteration:
          'tad yathā rathasyāreṣu nemir arpitā nābhāv arā arpitā evam evaitā bhūta-mātrāḥ prajñā-mātrāsv arpitāḥ ||',
        meaning:
          'Just as the rim of a chariot wheel rests upon its spokes and the spokes rest upon the hub, so all elements of existence rest upon Consciousness.',
      },
      {
        citation: 'Kaushitaki Upanishad 3.8 (Closing)',
        title: 'The Supreme Ruler of All Worlds',
        sanskrit:
          'स एष प्राण एव प्रज्ञात्मानन्दोऽजरोऽमृतः ।\nएष लोकपाल एष लोकाधिपतिरेष सर्वेश्वरः स म आत्मेति विद्यात् ॥',
        transliteration:
          'sa eṣa prāṇa eva prajñātmānando’jaro’mṛtaḥ |\neṣa loka-pāla eṣa lokādhipatir eṣa sarveśvaraḥ sa ma ātmeti vidyāt ||',
        meaning:
          'This Prana is verily the Conscious Self, full of Bliss, ageless and immortal — guardian and sovereign of all worlds. Let one realize: "He is my own Self."',
      },
    ],
  },

  'maitrayaniya-upanishad': {
    introNote:
      'From the Maitrayaniya school of the Krishna Yajurveda, this deeply psychological Upanishad follows King Brihadratha’s renunciation and Sage Shakayanya’s sixfold Yoga teaching on how the mind creates both bondage and liberation.',
    episodes: [
      {
        title: 'Episode 1 · King Brihadratha’s Forest Inquiry & the Chariot of the Mind',
        sanskritHeading: 'बृहद्रथ-शाकायन्य संवादः · Prapathakas 1–2',
        narrative: [
          'Recognizing the fleeting nature of empires, thrones, and worldly pleasures, King Brihadratha handed his kingdom to his son and retired to the forest for austere contemplation. After long stillness, the radiant knower of Brahman, Sage Shakayanya, appeared before him like a smokeless flame and offered him a boon.',
          'Brihadratha bowed low and asked not for kingdoms, but to know the eternal Atman: "Even mighty oceans dry up, peaks crumble, and empires vanish — ferry me across this river of transience like a frog lifted from a dry well!" Shakayanya smiled and revealed the radiant inner Self who gently drives the body-chariot untouched by age or decay.',
        ],
        spiritualTakeaway:
          'Honest reflection on life’s impermanence is not pessimism — it awakens the longing for timeless freedom.',
      },
      {
        title: 'Episode 2 · Mind Alone Is the Cause of Bondage & Liberation',
        sanskritHeading: 'मन एव मनुष्याणां कारणं बन्धमोक्षयोः · Prapathaka 6',
        narrative: [
          'Synthesizing Vedanta with six-limbed Yoga (Shadanga Yoga — breath mastery, withdrawal of senses, meditation, steady concentration, contemplative inquiry, and absorption), Shakayanya imparts one of Indian spirituality’s most quoted psychological axioms: "Mind alone is the cause of human bondage and liberation; clinging to passing cravings binds it, while freedom from craving liberates it."',
          'Just as a fire without fuel subsides gently back into its tranquil source, when restless desires settle down into inner stillness, the mind merges peacefully into its luminous origin — tasting imperishable peace right here in this life.',
        ],
        spiritualTakeaway:
          'Freedom does not wait for a distant heaven — it dawns the instant a quiet, ungrasping mind rests in its own radiant source.',
      },
    ],
    shlokas: [
      {
        citation: 'Maitrayaniya Upanishad 6.34',
        title: 'Mind Alone Is Bondage & Liberation',
        sanskrit:
          'मन एव मनुष्याणां कारणं बन्धमोक्षयोः ।\nबन्धाय विषयासक्तं मुक्त्यै निर्विषयं स्मृतम् ॥',
        transliteration:
          'mana eva manuṣyāṇāṁ kāraṇaṁ bandha-mokṣayoḥ |\nbandhāya viṣayāsaktaṁ muktyai nirviṣayaṁ smṛtam ||',
        meaning:
          'Mind alone is the cause of bondage and liberation for human beings: attached to fleeting sense-objects it brings bondage; free from clinging it brings liberation.',
      },
      {
        citation: 'Maitrayaniya Upanishad 6.24',
        title: 'The Fire Subsiding Into Peace',
        sanskrit:
          'यथा निरिन्धनो वह्निः स्वयोनावुपशाम्यते ।\nतथा वृत्तिक्षयाच्चित्तं स्वयोनावुपशाम्यते ॥',
        transliteration:
          'yathā nirindhano vahniḥ sva-yonāv upaśāmyate |\ntathā vṛtti-kṣayāc cittaṁ sva-yonāv upaśāmyate ||',
        meaning:
          'Just as fire without fuel subsides peacefully into its own source, so does the mind, when restless thoughts quiet down, subside gently into its own eternal origin.',
      },
      {
        citation: 'Maitrayaniya Upanishad 6.18',
        title: 'The Sixfold Path of Yoga',
        sanskrit:
          'प्राणायामः प्रत्याहारो ध्यानं धारणा तर्कः समाधिः ।\nषडङ्ग इत्युच्यते योगः ॥',
        transliteration:
          'prāṇāyāmaḥ pratyāhāro dhyānaṁ dhāraṇā tarkaḥ samādhiḥ |\nṣaḍaṅga ity ucyate yogaḥ ||',
        meaning:
          'Breath regulation, sensory withdrawal, meditation, steady focus, contemplative discernment, and meditative absorption — these are called the six limbs of Yoga.',
      },
    ],
  },
};
