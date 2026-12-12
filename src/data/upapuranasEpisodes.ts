import type { ScriptureFullStudy } from './vedasUpanishadsEpisodes';

/**
 * Full narrative episodes & authentic Sanskrit shlokas for all 18 Upapuranas
 * keyed by `upapurana-${number}` (1 through 18 matching ALL_18_UPAPURANAS).
 */
export const UPAPURANAS_STUDIES: Record<string, ScriptureFullStudy> = {
  'upapurana-1': {
    introNote:
      'Narrated by eternally youthful mind-born sage Sanatkumara, illuminating cosmic creation, serene vows, sacred tirthas, and selfless devotion across the changing seasons.',
    episodes: [
      {
        title: 'Episode 1 · Sage Sanatkumara Teaching the Secret of Joyful Vows (Vrata Dharma)',
        sanskritHeading: 'सनत्कुमार व्रत एवं तपोविधानम्',
        narrative: [
          'Gathering beneath Himalayan cedars, sages asked Sanatkumara how householders caught in busy duties could cultivate the same purity as forest contemplatives. Sanatkumara smiled gently and explained that sacred monthly observances — fasting lightly on Ekadashi, speaking kindly on Purnima, offering clean water to ancestors, and feeding travelers — act like quiet stepping-stones carrying busy families effortlessly toward spiritual clarity.',
        ],
        spiritualTakeaway:
          'Simple, consistent rhythms of restraint and generosity transform ordinary weeks into sacred practice.',
      },
      {
        title: 'Episode 2 · Sacred Pilgrimage of the Heart (Manasa Tirtha)',
        sanskritHeading: 'मानस तीर्थ महिमा · Inner Pilgrimage',
        narrative: [
          'Describing sacred rivers and mountain shrines across Bharata, Sanatkumara crowns them all with Manasa Tirtha — the inner pilgrimage of truthfulness, forgiveness, compassion, and quiet self-control, assuring seekers that one who bathes daily in these inner virtues carries every sacred river within their own chest.',
        ],
        spiritualTakeaway:
          'Truth, patience, and kindness form the purest pilgrimage sanctuary within the heart.',
      },
    ],
    shlokas: [
      {
        citation: 'Sanatkumara Upapurana · Opening Homage',
        title: 'Reverence to Eternally Pure Wisdom',
        sanskrit:
          'सत्यं तीर्थं क्षमा तीर्थं तीर्थमिन्द्रियनिग्रहः ।\nसर्वभूतदया तीर्थं सर्वत्रार्जवमेव च ॥',
        transliteration:
          'satyaṁ tīrthaṁ kṣamā tīrthaṁ tīrtham indriya-nigrahaḥ |\nsarva-bhūta-dayā tīrthaṁ sarvatrārjavam eva ca ||',
        meaning:
          'Truthfulness is a sacred pilgrimage, forgiveness is a pilgrimage, self-restraint is a pilgrimage, compassion to all creatures and straightforwardness everywhere are supreme pilgrimages.',
      },
      {
        citation: 'Sanatkumara Tradition',
        title: 'Invocation of Eternal Peace',
        sanskrit:
          'नमो नारायणायैव शान्ताय परमात्मने ।\nसनत्कुमारगीताय धर्मसेतुविधायिने ॥',
        transliteration:
          'namo nārāyaṇāyaiva śāntāya paramātmane |\nsanat-kumāra-gītāya dharma-setu-vidhāyine ||',
        meaning:
          'Salutations to serene Supreme Narayana, praised by Sanatkumara as the luminous bridge of eternal Dharma.',
      },
    ],
  },

  'upapurana-2': {
    introNote:
      'One of India’s oldest Vaishnava Upapuranas, celebrating Lord Narasimha’s fearless protection of Prahlada, luminous Dashavatara chronicles, and the invincible Narasimha Kavacha.',
    episodes: [
      {
        title: 'Episode 1 · Lord Narasimha’s Compassion & Protection of Devotee Prahlada',
        sanskritHeading: 'नरसिंह प्रादुर्भाव एवं प्रह्लाद रक्षा',
        narrative: [
          'Detailing the dramatic dawn of Lord Narasimha with vivid poetic intensity, this Upapurana shows how every single threat hurled against young Prahlada melted into flowers and peace because Prahlada saw Narayana inside stone, flame, and enemy alike. Emerging from the shattered pillar at twilight to fulfill every paradoxical condition of Brahma’s boon, Lord Narasimha proved that cosmic truth can never be outsmarted by tyranny.',
        ],
        spiritualTakeaway:
          'Where innocent faith refuses to bend to fear, Divine protection arrives from the most unexpected quarter.',
      },
      {
        title: 'Episode 2 · King Sahasranika & the Protective Grace of Narasimha Stuti',
        sanskritHeading: 'नरसिंह स्तुति एवं अभय वरदानम्',
        narrative: [
          'Narrated by Sage Bharadvaja, the scripture recounts how sincere devotees and rulers facing sudden crisis found immediate fearlessness and clarity through remembering Ugra-Vira Maha-Vishnu as both fierce remover of inner darkness and tender guardian of peace (Lakshmi-Narasimha).',
        ],
        spiritualTakeaway:
          'Divine fierceness exists solely to burn away fear and protect gentle hearts.',
      },
    ],
    shlokas: [
      {
        citation: 'Narasimha Upapurana · Dhyana Shloka',
        title: 'Invocation to Fearless Lord Narasimha',
        sanskrit:
          'उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम् ।\nनृसिंहं भीषणं भद्रं मृत्युमृत्युं नमाम्यहम् ॥',
        transliteration:
          'ugraṁ vīraṁ mahā-viṣṇuṁ jvalantaṁ sarvato-mukham |\nnṛsiṁhaṁ bhīṣaṇaṁ bhadraṁ mṛtyu-mṛtyuṁ namāmy aham ||',
        meaning:
          'I bow to radiant, heroic Lord Maha Vishnu Narasimha — blazing in every direction, auspicious protector and conqueror even of death itself.',
      },
      {
        citation: 'Narasimha Upapurana · Lakshmi-Narasimha Prayer',
        title: 'Offer Me Your Protecting Hand',
        sanskrit:
          'लक्ष्मीनृसिंह मम देहि करावलम्बम् ।\nसंसारघोरगहने चरतो मुरारे ॥',
        transliteration:
          'lakṣmī-nṛsiṁha mama dehi karāvalambam |\nsaṁsāra-ghora-gahane carato murāre ||',
        meaning:
          'O compassionate Lakshmi-Narasimha, extend Your steady supporting hand to me as I walk through life’s dense forest!',
      },
    ],
  },

  'upapurana-3': {
    introNote:
      'A glowing treasury of pure Hari-Bhakti spoken by Sage Narada, famed for its luminous ethical guidance, non-sectarian Hari-Hara unity, and heartwarming stories of compassionate service.',
    episodes: [
      {
        title: 'Episode 1 · King Bhagiratha & the Transformative Power of Satsanga',
        sanskritHeading: 'सत्सङ्ग एवं हरिभक्ति माहात्म्यम्',
        narrative: [
          'Celebrating the grace of keeping noble spiritual company (Satsanga), the Brihannaradiya Upapurana recounts how even brief sincere fellowship with truthful, loving devotees quietly washes away long-standing sorrow and awakens natural kindness toward every living being.',
        ],
        spiritualTakeaway:
          'Choose the company of serene, honest hearts — their quiet light awakens your own.',
      },
      {
        title: 'Episode 2 · Equality of Devotion Beyond Birth, Wealth, or Status',
        sanskritHeading: 'सर्वजन भक्ति अधिकारः',
        narrative: [
          'Declaring boldly that Lord Narayana looks solely at sincerity, humility, and compassion — never at family wealth or outward status — the text instructs devotees to honor Lord Shiva and Lord Vishnu with equal love and treat every guest with respect.',
        ],
        spiritualTakeaway:
          'Before Divine love, a sincere heart is the only credential that matters.',
      },
    ],
    shlokas: [
      {
        citation: 'Brihannaradiya Upapurana 38.126',
        title: 'The Power of Remembering Hari’s Name',
        sanskrit:
          'हरेर्नाम हरेर्नाम हरेर्नामैव केवलम् ।\nकलौ नास्त्येव नास्त्येव नास्त्येव गतिरन्यथा ॥',
        transliteration:
          'harer nāma harer nāma harer nāmaiva kevalam |\nkalau nāsty eva nāsty eva nāsty eva gatir anyathā ||',
        meaning:
          'The sacred Name of Hari, the Name of Hari, the Name of Hari alone — in this swift age of Kali, no gentler or surer sanctuary exists.',
      },
      {
        citation: 'Brihannaradiya · Compassion Teaching',
        title: 'Kindness Is the True Mark of a Devotee',
        sanskrit:
          'दया सर्वभूतेषु क्षान्तिरनसूया शौचमनायासो मङ्गलमकार्पण्यमस्पृहेति ॥',
        transliteration:
          'dayā sarva-bhūteṣu kṣāntir anasūyā śaucam anāyāso maṅgalam akārpaṇyam aspṛheti ||',
        meaning:
          'Compassion toward all beings, forgiveness, freedom from envy, inner purity, grace, generosity, and contentment shine as the true ornaments of devotion.',
      },
    ],
  },

  'upapurana-4': {
    introNote:
      'A towering twelve-part Shaiva spiritual classic revered across South India — housing the sublime Ribhu Gita (deeply cherished by Bhagavan Ramana Maharshi) and luminous Arunachala Shiva mysticism.',
    episodes: [
      {
        title: 'Episode 1 · Sage Ribhu & Nidagha · The Immortal Non-Dual Ribhu Gita',
        sanskritHeading: 'ऋभु गीता · सर्वं ब्रह्मामयं जगत्',
        narrative: [
          'Instructing his earnest disciple Nidagha across radiant hymns of pure Advaita, Sage Ribhu unveiled the celebrated Ribhu Gita — repeating with hypnotic, healing joy that every mountain, thought, breeze, and heartbeat is nothing other than spotless, peaceful Brahman ("Chid-evaham, Shivoham — Pure Awareness am I!"). Centuries later, Bhagavan Ramana Maharshi treasured the Ribhu Gita as one of the purest pointers to silent Self-realization.',
        ],
        spiritualTakeaway:
          'Resting calmly in "All is Pure Consciousness" dissolves worry at its very root.',
      },
      {
        title: 'Episode 2 · Arunachala · The Silent Mountain of Fire & Stillness',
        sanskritHeading: 'अरुणाचल शिवरहस्यम्',
        narrative: [
          'Celebrating sacred Tiruvannamalai (Arunachala) where Lord Shiva’s infinite Pillar of Fire cooled into a compassionate hill so mortals could gaze upon It peacefully, the Shivarahasya teaches that merely remembering Arunachala quiets restless thinking into luminous silence.',
        ],
        spiritualTakeaway:
          'Stillness speaks louder than a thousand sermons — sit quietly like a mountain and let peace rise.',
      },
    ],
    shlokas: [
      {
        citation: 'Shivarahasya · Ribhu Gita 6.1',
        title: 'All Existence Is Pure Brahman Alone',
        sanskrit:
          'ब्रह्मैवाहं न संसारो न मे दुःखं न च श्रमः ।\nचिदानन्दस्वरूपोऽहं शिवोऽहं शिवमेव तत् ॥',
        transliteration:
          'brahmaivāhaṁ na saṁsāro na me duḥkhaṁ na ca śramaḥ |\ncid-ānanda-svarūpo’haṁ śivo’haṁ śivam eva tat ||',
        meaning:
          'I am Brahman alone, untouched by sorrow or weariness; pure Consciousness and Bliss is my nature — auspicious Shiva am I.',
      },
      {
        citation: 'Shivarahasya · Arunachala Homage',
        title: 'Salutation to the Sacred Hill of Light',
        sanskrit:
          'दर्शनादभ्रसदसि जननात्कमलालये ।\nकाश्यां तु मरणान्मुक्तिः स्मरणादरुणाचले ॥',
        transliteration:
          'darśanād abhra-sadasi jananāt kamalālaye |\nkāśyāṁ tu maraṇān muktiḥ smaraṇād aruṇācale ||',
        meaning:
          'Liberation comes by beholding Chidambaram, by birth in Tiruvarur, by departing in Kashi — and by simply remembering sacred Arunachala in the heart!',
      },
    ],
  },

  'upapurana-5': {
    introNote:
      'Preserving the austere spiritual legacy of Maharshi Durvasa — an incarnation of Lord Rudra’s fierce purifying energy — teaching rigorous inner discipline, Shri Vidya Shakti worship, and unshakable hospitality.',
    episodes: [
      {
        title: 'Episode 1 · Sage Durvasa & King Ambarisha · Humility Before Pure Devotion',
        sanskritHeading: 'दुर्वासा-अम्बरीष संवादः · Grace Beyond Pride',
        narrative: [
          'Testing devout King Ambarisha’s Ekadashi fast with fierce wrath, mighty Sage Durvasa unleashed an unstoppable fiery spirit — only to find himself pursued across all three worlds by Lord Vishnu’s protective Sudarshana Chakra! Seeking shelter everywhere and told by Lord Narayana Himself "I am bound by the hearts of My humble devotees," Durvasa returned to King Ambarisha, who had waited patiently without food or resentment and prayed immediately for Durvasa’s safety. Deeply humbled, Durvasa blessed Ambarisha forever.',
        ],
        spiritualTakeaway:
          'Even immense spiritual power bows in reverence before gentle patience, humility, and forgiveness.',
      },
      {
        title: 'Episode 2 · Durvasa’s Hymns to Goddess Tripurasundari (Arya Dvishati)',
        sanskritHeading: 'शक्ति उपासना एवं ललिता स्तवरत्नम्',
        narrative: [
          'Revealing the tender mystical heart beneath Durvasa’s fiery exterior, tradition cherishes his ecstatic Shakti hymns praising the Divine Mother as boundless compassion who turns human frailty into luminous awareness.',
        ],
        spiritualTakeaway:
          'True austerity softens into melting devotion before the Divine Mother.',
      },
    ],
    shlokas: [
      {
        citation: 'Durvasa Tradition · Ambarisha’s Humility',
        title: 'The Lord Abides in Humble Devotees',
        sanskrit:
          'अहं भक्तपराधीनो ह्यस्वतन्त्र इव द्विज ।\nसाधुभिर्ग्रस्तहृदयो भक्तैर्भक्तजनप्रियः ॥',
        transliteration:
          'ahaṁ bhakta-parādhīno hy asvatantra iva dvija |\nsādhubhir grasta-hṛdayo bhaktair bhakta-jana-priyaḥ ||',
        meaning:
          'I am held lovingly captive by the pure hearts of My humble, gentle devotees — they alone are My dearest treasure.',
      },
      {
        citation: 'Durvasa Shakti Invocation',
        title: 'Salutation to Compassionate Tripurasundari',
        sanskrit:
          'नमस्ते शरण्ये शिवे सानुकम्पे नमस्ते जगद्व्यापिके विश्वरूपे ।\nनमस्ते जगद्वन्द्यपादारविन्दे नमस्ते जगत्तारिणि त्राहि दुर्गे ॥',
        transliteration:
          'namas te śaraṇye śive sānukampe namas te jagad-vyāpike viśva-rūpe |\nnamas te jagad-vandya-pādāravinde namas te jagat-tāriṇi trāhi durge ||',
        meaning:
          'Salutations to You, O Compassionate Refuge, pervading the entire universe — O Mother who ferries worlds across sorrow, protect us!',
      },
    ],
  },

  'upapurana-6': {
    introNote:
      'Honoring Maharshi Kapila, founder of Samkhya philosophy — blending the quiet discernment of Purusha and Prakriti with sacred pilgrimage lore of Eastern India (Utkala Kshetras) and loving devotion.',
    episodes: [
      {
        title: 'Episode 1 · Sage Kapila’s Teaching on Detachment & Inner Peace',
        sanskritHeading: 'कपिल साङ्ख्य एवं भक्ति समन्वयः',
        narrative: [
          'Teaching seekers how to walk serenely through worldly duties without drowning in anxiety, Sage Kapila reveals that every wave of anger, pride, or fear belongs to shifting Prakriti (Nature), while one’s true Witness-Self (Purusha) shines as unstained as open sky.',
        ],
        spiritualTakeaway:
          'Let passing emotions move like clouds; remain grounded in the open sky of quiet Awareness.',
      },
      {
        title: 'Episode 2 · Sacred Sanctuaries of Utkala & River Vaitarani',
        sanskritHeading: 'उत्कल तीर्थ माहात्म्यम्',
        narrative: [
          'Celebrating sacred shrines of Odisha — Ekamra (Bhubaneswar), Viraja, Konark, and Nilachala — the Kapila Upapurana harmonizes Shiva, Shakti, Surya, and Vishnu worship into one peaceful tapestry of Sanātana unity.',
        ],
        spiritualTakeaway:
          'True wisdom honors every sacred stream without rivalry.',
      },
    ],
    shlokas: [
      {
        citation: 'Kapila Upapurana · Samkhya Essence',
        title: 'Awareness Untouched by Shifting Nature',
        sanskrit:
          'प्रकृतिः कुरुते कर्म गुणैः स्वाभाविकैः सदा ।\nआत्मा साक्षी सदा शुद्धो निर्लिप्तो व्योमवत्स्थितः ॥',
        transliteration:
          'prakṛtiḥ kurute karma guṇaiḥ svābhāvikaiḥ sadā |\nātmā sākṣī sadā śuddho nirlipto vyomavat sthitaḥ ||',
        meaning:
          'Nature continuously performs action through her Gunas, while the Witness-Self abides eternally pure and unstained like open space.',
      },
      {
        citation: 'Kapila Devotional Prayer',
        title: 'Homage to Sage Kapila, Illuminator of Truth',
        sanskrit:
          'कपिलाय मुनीन्द्राय साङ्ख्ययोगप्रवर्तिने ।\nदेवहूतिसुतायैव विष्णुरूपाय ते नमः ॥',
        transliteration:
          'kapilāya munīndrāya sāṅkhya-yoga-pravartine |\ndevahūti-sutāyaiva viṣṇu-rūpāya te namaḥ ||',
        meaning:
          'Salutations to Sage Kapila, beloved son of Devahuti, founder of Samkhya Yoga and luminous incarnation of Lord Vishnu.',
      },
    ],
  },

  'upapurana-7': {
    introNote:
      'An extended Vaishnava treasury expanding upon Lord Vamana-Trivikrama’s grace, the sacred months of Chaturmasya, and luminous Vrindavana Bhakti episodes.',
    episodes: [
      {
        title: 'Episode 1 · King Mahabali’s Kingdom of Justice & Eternal Devotion',
        sanskritHeading: 'बलि राज्य धर्म एवं त्रिविक्रम कृपा',
        narrative: [
          'Elaborating upon the golden age of King Mahabali — where no citizen knew hunger, deceit, or fear — the Brihad Vamana Upapurana celebrates how Lord Vishnu Himself stood affectionately as door-guardian (Dvarapala) at Mahabali’s realm in Sutala to honor such rare, fearless self-surrender.',
        ],
        spiritualTakeaway:
          'The Lord personally safeguards those who give with pure, fearless generosity.',
      },
      {
        title: 'Episode 2 · Sacred Vows of Chaturmasya & Inner Renewal',
        sanskritHeading: 'चातुर्मास्य व्रत एवं भजन साधना',
        narrative: [
          'Guiding devotees through the four tranquil monsoon months when nature rests and regenerates, the scripture encourages simplifying diet, studying sacred stories nightly with family, and practicing daily forgiveness.',
        ],
        spiritualTakeaway:
          'Periods of quiet simplification restore clarity and warmth to busy modern lives.',
      },
    ],
    shlokas: [
      {
        citation: 'Brihad Vamana Tradition',
        title: 'Salutation to Lord Trivikrama',
        sanskrit:
          'नमो वामनरूपाय त्रिविक्रमपदाम्बुजे ।\nबलिदर्पविनाशाय भक्तवत्सल ते नमः ॥',
        transliteration:
          'namo vāmana-rūpāya trivikrama-padāmbuje |\nbali-darpa-vināśāya bhakta-vatsala te namaḥ ||',
        meaning:
          'Salutations to the lotus feet of Lord Vamana Trivikrama, gentle transformer of pride and tender protector of devotees.',
      },
      {
        citation: 'Vaishnava Vrata Prayer',
        title: 'Dedication of Daily Action',
        sanskrit:
          'कायेन वाचा मनसेन्द्रियैर्वा बुद्ध्यात्मना वा प्रकृतेः स्वभावात् ।\nकरोमि यद्यत्सकलं परस्मै नारायणायेति समर्पयामि ॥',
        transliteration:
          'kāyena vācā manasendriyair vā buddhyātmanā vā prakṛteḥ svabhāvāt |\nkaromi yad yat sakalaṁ parasmai nārāyaṇāyeti samarpayāmi ||',
        meaning:
          'Whatever I perform through body, speech, mind, senses, or intellect, I offer all of it serenely unto Supreme Lord Narayana.',
      },
    ],
  },

  'upapurana-8': {
    introNote:
      'Preserving the heroic and contemplative legacy of the Bhrigu Rishi lineage — including Lord Parashurama’s devotion, temple consecration traditions, and Sage Bhrigu’s test of the Trimurti.',
    episodes: [
      {
        title: 'Episode 1 · Sage Bhrigu’s Test of the Trimurti & Lord Vishnu’s Infinite Patience',
        sanskritHeading: 'भृगु परीक्षा एवं विष्णु क्षमा दर्शनम्',
        narrative: [
          'Asked by a great assembly of sages to discover which cosmic principle embodies pure, unshakable Sattva (serenity), Maharshi Bhrigu visited Brahma, Shiva, and finally Vaikuntha — where he boldly placed his foot upon reclining Lord Vishnu’s chest. Rather than flashing anger, Lord Vishnu instantly rose, gently massaged Bhrigu’s foot asking softly "O Revered Sage, did my hard chest hurt your tender foot?", and forever wore the sacred mark (Shrivatsa) upon His heart! Moved to tears, Bhrigu proclaimed forbearance and gentleness to be the highest majesty of God.',
        ],
        spiritualTakeaway:
          'Unshakable gentleness in the face of provocation is the supreme crown of greatness.',
      },
      {
        title: 'Episode 2 · Lord Parashurama’s Tapasya & Creating the Coastal Sanctuaries',
        sanskritHeading: 'परशुराम तपस्या एवं क्षेत्र निर्माणम्',
        narrative: [
          'After curbing unchecked royal tyranny, Bhargava Rama (Parashurama) laid down his axe in deep contemplation upon Mahendragiri and reclaimed the lush western coastal sanctuaries (Konkan and Kerala) as peaceful havens of Vedic learning and temple harmony.',
        ],
        spiritualTakeaway:
          'Righteous courage knows exactly when to act decisively and when to lay down weapons in peace.',
      },
    ],
    shlokas: [
      {
        citation: 'Bhargava Upapurana · Shrivatsa Homage',
        title: 'Homage to Patient, Forgiving Lord Narayana',
        sanskrit:
          'क्षमा शस्त्रं करे यस्य दुर्जनः किं करिष्यति ।\nअतृणे पतितो वह्निः स्वयमेवोपशाम्यति ॥',
        transliteration:
          'kṣamā śastraṁ kare yasya durjanaḥ kiṁ kariṣyati |\natṛṇe patito vahniḥ svayam evopaśāmyati ||',
        meaning:
          'What harm can malice ever do to one holding the shield of forgiveness? Fire falling upon bare ground without dry grass soon goes out by itself.',
      },
      {
        citation: 'Bhargava Parashurama Stuti',
        title: 'Salutation to Lord Bhargava Rama',
        sanskrit:
          'भृगुवंशसमुद्भूतं जामदग्न्यं महाबलम् ।\nतपोनिधिं धर्मरक्षं परशुरामं नमाम्यहम् ॥',
        transliteration:
          'bhṛgu-vaṁśa-samudbhūtaṁ jāmadagnyaṁ mahā-balam |\ntapo-nidhiṁ dharma-rakṣaṁ paraśurāmaṁ namāmy aham ||',
        meaning:
          'I bow to Lord Parashurama of the Bhrigu lineage, treasury of self-discipline and fearless protector of Dharma.',
      },
    ],
  },

  'upapurana-9': {
    introNote:
      'Dedicated to Vedic Lord Varuna — sovereign guardian of Cosmic Moral Order (Rta), oceans, rain-cycles, and truthful promises — emphasizing water conservation and ecological integrity.',
    episodes: [
      {
        title: 'Episode 1 · Lord Varuna, Guardian of Rta & Sacred Waters',
        sanskritHeading: 'वरुण ऋतधर्म एवं जल संरक्षणम्',
        narrative: [
          'Drawing directly from ancient Rigvedic reverence, the Varuna Upapurana celebrates Lord Varuna as the all-seeing witness of truth whose thousand luminous eyes watch over promises kept in secret and rivers flowing toward the sea. Contaminating wells, rivers, or lakes is condemned as a grave breach of cosmic order, while digging ponds and protecting springs is honored as eternal merit.',
        ],
        spiritualTakeaway:
          'Keep your promises honestly even when unseen, and guard every drop of clean water as sacred.',
      },
      {
        title: 'Episode 2 · Sage Vasishtha’s Dialogue With Varuna Across the Ocean',
        sanskritHeading: 'वसिष्ठ-वरुण संवादः · Forgiveness & Harmony',
        narrative: [
          'Echoing the moving Vedic hymn of Sage Vasishtha sailing serenely beside Lord Varuna upon sunlit waves, this episode teaches humble self-examination, asking forgiveness for unwitting mistakes, and restoring friendship with cosmic truth.',
        ],
        spiritualTakeaway:
          'Sincere repentance instantly restores peace between the human heart and cosmic harmony.',
      },
    ],
    shlokas: [
      {
        citation: 'Varuna Tradition · Rigveda Echo',
        title: 'Prayer to Lord Varuna for Forgiveness & Clarity',
        sanskrit:
          'यत्किञ्चेदं वरुण दैव्ये जनेऽभिद्रोहं मनुष्याश्चरामसि ।\nअचित्ती यत्तव धर्मा युयोपिम मा नस्तस्मादेनसो देव रीरिषः ॥',
        transliteration:
          'yat kiñcedaṁ varuṇa daivye jane’bhidrohaṁ manuṣyāś carāmasi |\nacittī yat tava dharmā yuyopima mā nas tasmād enaso deva rīriṣaḥ ||',
        meaning:
          'Whatever wrong we humans commit unwittingly against cosmic harmony, O compassionate Lord Varuna, forgive us and guide us gently back to truth.',
      },
      {
        citation: 'Apah Sukta · Reverence for Living Waters',
        title: 'Healing Waters Like a Loving Mother',
        sanskrit:
          'आपो हि ष्ठा मयोभुवस्ता न ऊर्जे दधातन ।\nमहे रणाय चक्षसे ॥',
        transliteration:
          'āpo hi ṣṭhā mayo-bhuvas tā na ūrje dadhātana |\nmahe raṇāya cakṣase ||',
        meaning:
          'O sacred Waters, truly you are the fountain of happiness — nourish us with vitality, serenity, and luminous vision.',
      },
    ],
  },

  'upapurana-10': {
    introNote:
      'A celebrated Shakta classic of Assam and Eastern India glorifying Goddess Kali, Maa Kamakhya of Nilachala Hill, river Brahmaputra (Lauhitya), and the fierce motherly compassion of Adi Shakti.',
    episodes: [
      {
        title: 'Episode 1 · Maa Kamakhya of Nilachala & the Celebration of Creative Life',
        sanskritHeading: 'कामाख्या पीठ एवं नीलाचल माहात्म्यम्',
        narrative: [
          'Rising above the majestic Brahmaputra in Assam stands Nilachala Hill — the foremost Shakti Peetha of Goddess Kamakhya, celebrated across the Kalika Upapurana. Here Adi Shakti is revered not through cold ascetic denial, but as the radiant creative power sustaining fertility, renewal, art, and fearless maternal grace across all living beings.',
        ],
        spiritualTakeaway:
          'Honor life’s creative vitality with purity, reverence, and fearless devotion.',
      },
      {
        title: 'Episode 2 · Mahamaya Awakening Brahma & Vishnu at Creation’s Dawn',
        sanskritHeading: 'महामाया एवं योगनिद्रा स्तुतिः',
        narrative: [
          'Unveiling Goddess Mahakali-Yoganidra as the primordial Consciousness who awakens Lord Vishnu to protect creation from Madhu and Kaitabha, the Kalika Upapurana celebrates Goddess Kali’s dark sky-blue beauty as boundless infinity — cutting away ego-illusion with Her sword of wisdom while holding out Her hand in fearless protection (Abhaya Mudra).',
        ],
        spiritualTakeaway:
          'Mother Kali’s fierce image destroys only ego and illusion; to Her trusting child She is pure tender shelter.',
      },
    ],
    shlokas: [
      {
        citation: 'Kalika Upapurana · Kamakhya Dhyanam',
        title: 'Salutation to Mother Kamakhya',
        sanskrit:
          'कामाख्ये वरदे देवि नीलपर्वतवासिनि ।\nत्वं देवि जगतां मातर्योनिमुद्रे नमोऽस्तु ते ॥',
        transliteration:
          'kāmākhye varade devi nīla-parvata-vāsini |\ntvaṁ devi jagatāṁ mātar yoni-mudre namo’stu te ||',
        meaning:
          'O boon-bestowing Goddess Kamakhya dwelling upon Nilachala mountain, Mother of all worlds — heartfelt salutations to You!',
      },
      {
        citation: 'Kalika Tradition · Mahakali Prayer',
        title: 'Fearless Refuge in Maa Kali',
        sanskrit:
          'जयन्ती मङ्गला काली भद्रकाली कपालिनी ।\nदुर्गा क्षमा शिवा धात्री स्वाहा स्वधा नमोऽस्तु ते ॥',
        transliteration:
          'jayantī maṅgalā kālī bhadrakālī kapālinī |\ndurgā kṣamā śivā dhātrī svāhā svadhā namo’stu te ||',
        meaning:
          'Ever-victorious, auspicious Kali, gracious Bhadrakali, Durga, embodiment of forgiveness, serenity, and cosmic nourishment — salutations to You!',
      },
    ],
  },

  'upapurana-11': {
    introNote:
      'The crown jewel of Indian Saura (Solar) literature, chronicling Prince Samba’s healing through Lord Surya’s radiance, the founding of Mitravana and Konark solar temples, and Vedic solar yoga.',
    episodes: [
      {
        title: 'Episode 1 · Prince Samba’s Journey From Pride to Radiant Solar Healing',
        sanskritHeading: 'साम्ब सूर्य आराधना एवं आरोग्य प्राप्तिः',
        narrative: [
          'When youthful vanity brought a painful affliction upon Krishna’s son Samba, Lord Krishna and Sage Narada guided him to seek not quick shortcuts, but humble, sustained dawn devotion to Lord Surya Deva at Mitravana beside the Chandrabhaga river. Through twelve months of sunlit prayer, humility, and charity, Samba’s health was completely restored — inspiring the magnificent Surya shrines along India’s eastern coast.',
        ],
        spiritualTakeaway:
          'Sunlight, humility, and steady morning prayer heal both physical heaviness and pride of heart.',
      },
      {
        title: 'Episode 2 · Aditya Hridayam & Solar Pranayama for Courage and Vitality',
        sanskritHeading: 'सूर्य योग एवं तेजस्विता साधना',
        narrative: [
          'Teaching devotees to greet the rising crimson Sun with clean water (Surya Arghya) and grateful remembrance of the Twelve Names of Aditya, the Samba Upapurana honors Surya as the visible eye of Brahman awakening courage, clarity, and vitality every dawn.',
        ],
        spiritualTakeaway:
          'Greet every sunrise with gratitude and carry its quiet steadiness through the day.',
      },
    ],
    shlokas: [
      {
        citation: 'Samba Upapurana · Dawn Stuti',
        title: 'Salutation to Radiant Lord Surya',
        sanskrit:
          'आदिदेव नमस्तुभ्यं प्रसीद मम भास्कर ।\nदिवाकर नमस्तुभ्यं प्रभाकर नमोऽस्तु ते ॥',
        transliteration:
          'ādi-deva namas tubhyaṁ prasīda mama bhāskara |\ndivākara namas tubhyaṁ prabhākara namo’stu te ||',
        meaning:
          'Primordial Luminous Lord, salutations to You; be gracious unto me, O Bhaskara, maker of day and fountain of light!',
      },
      {
        citation: 'Saura Tradition · Healing Blessing',
        title: 'Health & Clarity From Solar Grace',
        sanskrit:
          'आरोग्यं भास्करादिच्छेत् धनमिच्छेद्धुताशनात् ।\nईश्वरात् ज्ञानमन्विच्छेत् मोक्षमिच्छेज्जनार्दनात् ॥',
        transliteration:
          'ārogyaṁ bhāskarād icchet dhanam icched dhutāśanāt |\nīśvarāt jñānam anvicchet mokṣam icchej janārdanāt ||',
        meaning:
          'Seek vibrant health from Lord Surya, abundance from sacred effort, illuminating wisdom from Lord Shiva, and ultimate liberation from Lord Narayana.',
      },
    ],
  },

  'upapurana-12': {
    introNote:
      'Celebrated across Shaiva communities and quoted by classical Dharma digests for its radiant exaltation of Vidya Dana (gift of education), Anna Dana (feeding all), and Nandikeshvara’s selfless devotion.',
    episodes: [
      {
        title: 'Episode 1 · Nandikeshvara’s Discourse on Vidya Dana (The Gift of Knowledge)',
        sanskritHeading: 'विद्यादान एवं अन्नदान माहात्म्यम्',
        narrative: [
          'In passages famously quoted across Indian Dharma-Nibandhas, Nandikeshvara declares that sharing books, teaching a child to read, and illuminating minds with sacred wisdom (Vidya Dana) is the single highest charity — because unlike gold, which shrinks when spent, knowledge multiplies endlessly every time it is shared.',
        ],
        spiritualTakeaway:
          'Educating others and sharing sacred learning freely is the noblest gift that never diminishes.',
      },
      {
        title: 'Episode 2 · Nandi’s Quiet Vigil · Watching With Unwavering Devotion',
        sanskritHeading: 'नन्दि भक्ति आदर्शः',
        narrative: [
          'Seated calmly facing Lord Shiva in every temple across India, Nandikeshvara exemplifies alert, ego-free devotion — listening patiently to every pilgrim’s whispered prayer and carrying it silently to the inner sanctum.',
        ],
        spiritualTakeaway:
          'Quiet loyalty and attentive listening are profound forms of spiritual service.',
      },
    ],
    shlokas: [
      {
        citation: 'Nandi Upapurana · Quoted in Danasagara',
        title: 'The Supreme Gift of Knowledge',
        sanskrit:
          'अन्नदानं परं दानं विद्यादानमतः परम् ।\nअन्नेन क्षणिका तृप्तिर्यावज्जीवं च विद्यया ॥',
        transliteration:
          'anna-dānaṁ paraṁ dānaṁ vidyā-dānam ataḥ param |\nannena kṣaṇikā tṛptir yāvaj-jīvaṁ ca vidyayā ||',
        meaning:
          'Feeding the hungry is a noble gift, yet imparting knowledge stands even higher — food satisfies for a moment, while wisdom nourishes for an entire lifetime.',
      },
      {
        citation: 'Nandi Shaiva Homage',
        title: 'Salutation to Steadfast Nandikeshvara',
        sanskrit:
          'नन्दिकेश महाभाग शिवध्यानपरायण ।\nउमाशङ्करसेवार्थमनुज्ञां दातुमर्हसि ॥',
        transliteration:
          'nandikeśa mahā-bhāga śiva-dhyāna-parāyaṇa |\numā-śaṅkara-sevārtham anujñāṁ dātum arhasi ||',
        meaning:
          'O blessed Nandikeshvara, ever absorbed in contemplation of Shiva, graciously grant us clarity as we enter serene worship of Uma-Shankara.',
      },
    ],
  },

  'upapurana-13': {
    introNote:
      'A luminous bridge uniting Saura (Sun) and Shaiva devotion — revealing Lord Surya and Lord Shiva as one transcendent Radiance, glorifying sacred Varanasi, and inspiring dawn meditation.',
    episodes: [
      {
        title: 'Episode 1 · Shiva-Surya Unity · The Sun as the Visible Eye of Mahadeva',
        sanskritHeading: 'शिव-सूर्य अभेद दर्शनम्',
        narrative: [
          'Dissolving rivalry between worshipers of the Sun and worshipers of Shiva, the Saura Upapurana reveals Lord Surya as the radiant visible countenance of Lord Shiva Himself (Surya-Murtir Maheshvarah). Meditating upon the dawn Sun as the golden emblem of inner Consciousness awakens both warmth and tranquil stillness.',
        ],
        spiritualTakeaway:
          'Every sunrise is a direct temple darshan open freely to every living eye on Earth.',
      },
      {
        title: 'Episode 2 · Varanasi’s Dawn & the Healing Grace of Compassionate Speech',
        sanskritHeading: 'काशी प्रभात एवं सत्यवाक् धर्मः',
        narrative: [
          'Painting vivid scenes of Kashi’s ghats glowing crimson at dawn, the scripture teaches that truthful speech, hospitality, and refraining from harsh gossip shine brighter than elaborate gold rituals.',
        ],
        spiritualTakeaway:
          'Gentle, honest speech is the simplest daily offering to the Lord of Light.',
      },
    ],
    shlokas: [
      {
        citation: 'Saura Upapurana · Opening Vision',
        title: 'Unity of Shiva & Luminous Surya',
        sanskrit:
          'सूर्यात्मने नमस्तुभ्यं शङ्कराय महात्मने ।\nत्रैलोक्यदीपकायैव जगच्चक्षुषे ते नमः ॥',
        transliteration:
          'sūryātmane namas tubhyaṁ śaṅkarāya mahātmane |\ntrailokya-dīpakāyaiva jagac-cakṣuṣe te namaḥ ||',
        meaning:
          'Salutations to Supreme Lord Shankara shining as the Sun — radiant lamp of the three worlds and luminous eye of the universe!',
      },
      {
        citation: 'Saura Meditation Verse',
        title: 'Awakening Inner Brightness',
        sanskrit:
          'उद्यन्तं भास्करं दृष्ट्वा प्रणमेत्तु समाहितः ।\nनश्यन्ति व्याधयः सर्वे मनश्चैव प्रसीदति ॥',
        transliteration:
          'udyantaṁ bhāskaraṁ dṛṣṭvā praṇamet tu samāhitaḥ |\nnaśyanti vyādhayaḥ sarve manaś caiva prasīdati ||',
        meaning:
          'Beholding the rising Sun with a calm, focused heart and bowing in gratitude dissolves heaviness and fills the mind with serene cheer.',
      },
    ],
  },

  'upapurana-14': {
    introNote:
      'Bearing the revered name of Maharshi Parashara (father of Veda Vyasa), offering compassionate ethical adaptations for modern times (Kali Yuga Dharma) rooted in charity, truthfulness, and inner purity.',
    episodes: [
      {
        title: 'Episode 1 · Maharshi Parashara’s Compassionate Ethics for Changing Ages',
        sanskritHeading: 'पराशर युगधर्म एवं करुणा नीतिः',
        narrative: [
          'Recognizing that human strength and circumstances shift across eras, compassionate Maharshi Parashara taught that Dharma is never meant to crush ordinary people with impossible burdens — declaring that in the swift modern age (Kali Yuga), generous charity (Dana), compassion, and honest devotion stand foremost above harsh physical austerities.',
        ],
        spiritualTakeaway:
          'Authentic Dharma is compassionate and practical — centered on generosity and sincerity.',
      },
      {
        title: 'Episode 2 · Parashara’s Lineage · Passing the Torch to Maharshi Veda Vyasa',
        sanskritHeading: 'पराशर-व्यास परम्परा',
        narrative: [
          'Honoring the sacred generational bond between Parashara, his mother-lineage, and his immortal son Krishna Dvaipayana Veda Vyasa, the scripture reminds families that planting curiosity, kindness, and reverence for learning in children shapes centuries to come.',
        ],
        spiritualTakeaway:
          'Nurturing wisdom and kindness in the next generation is an eternal spiritual legacy.',
      },
    ],
    shlokas: [
      {
        citation: 'Parashara Tradition 1.23',
        title: 'Charity & Compassion Crown the Modern Age',
        sanskrit:
          'तपः परं कृतयुगे त्रेतायां ज्ञानमुच्यते ।\nद्वापरे यज्ञमेवाहुर्दानमेकं कलौ युगे ॥',
        transliteration:
          'tapaḥ paraṁ kṛta-yuge tretāyāṁ jñānam ucyate |\ndvāpare yajñam evāhur dānam ekaṁ kalau yuge ||',
        meaning:
          'Austerity shone foremost in Satya Yuga, scholarship in Treta, grand Yajnas in Dvapara — and in the Kali age, compassionate generosity (Dana) shines supreme.',
      },
      {
        citation: 'Parashara Homage',
        title: 'Reverence to Maharshi Parashara',
        sanskrit:
          'व्यासं वसिष्ठनप्तारं शक्तेः पौत्रमकल्मषम् ।\nपराशरात्मजं वन्दे शुकतातं तपोनिधिम् ॥',
        transliteration:
          'vyāsaṁ vasiṣṭha-naptāraṁ śakteḥ pautram akalmaṣam |\nparāśarātmajaṁ vande śuka-tātaṁ tapo-nidhim ||',
        meaning:
          'I bow to spotless Veda Vyasa — great-grandson of Vasishtha, grandson of Shakti, beloved son of Parashara, and father of Sage Shuka.',
      },
    ],
  },

  'upapurana-15': {
    introNote:
      'Channeling the luminous calm of Brahmarshi Vasishtha — Guru of Shri Rama and sage of Yoga Vasishtha — uniting courageous human effort (Purushartha), self-inquiry, and unshakable forgiveness.',
    episodes: [
      {
        title: 'Episode 1 · Sage Vasishtha’s Forgiveness Toward Vishwamitra',
        sanskritHeading: 'वसिष्ठ क्षमा एवं ब्रह्मर्षि आदर्शः',
        narrative: [
          'Even after fierce rivalry brought heartbreaking grief to Maharshi Vasishtha’s ashram, Vasishtha refused ever to let hatred poison his serene heart. Years later, when Vishwamitra stood transformed by genuine self-mastery and humility, Vasishtha welcomed him with open arms and crowned him "Brahmarshi" — proving that true spiritual greatness conquers enmity solely through boundless forgiveness.',
        ],
        spiritualTakeaway:
          'Forgiveness is not weakness; it is the unshakable calm of a truly free mind.',
      },
      {
        title: 'Episode 2 · Two Wings of a Bird · Wisdom & Courageous Effort (Purushartha)',
        sanskritHeading: 'पुरुषार्थ एवं आत्मविचारः · Vasishtha’s Counsel',
        narrative: [
          'Echoing his immortal counsel to young Prince Rama, Vasishtha rejects helpless fatalism: "Destiny is merely the echo of yesterday’s effort — right effort today reshapes tomorrow!" Just as a bird needs two wings to soar, spiritual awakening unites luminous self-inquiry with active compassionate living.',
        ],
        spiritualTakeaway:
          'Never surrender to helplessness — today’s wise, steady effort transforms your horizon.',
      },
    ],
    shlokas: [
      {
        citation: 'Vasishtha Tradition · Yoga Vasishtha Echo',
        title: 'Two Wings of Spiritual Flight',
        sanskrit:
          'द्वाविमौ पक्षिणः पक्षौ ज्ञानं कर्म च केवलम् ।\nताभ्यामेव परं व्योम प्राप्यते नान्यथा क्वचित् ॥',
        transliteration:
          'dvāv imau pakṣiṇaḥ pakṣau jñānaṁ karma ca kevalam |\ntābhyām eva paraṁ vyoma prāpyate nānyathā kvacit ||',
        meaning:
          'Like the two wings of a soaring bird, Wisdom and Selfless Action together carry the soul into the boundless sky of freedom.',
      },
      {
        citation: 'Vasishtha · Courageous Effort',
        title: 'Right Effort Overcomes Yesterday’s Fate',
        sanskrit:
          'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः ।\nन हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः ॥',
        transliteration:
          'udyamena hi sidhyanti kāryāṇi na manorathaiḥ |\nna hi suptasya siṁhasya praviśanti mukhe mṛgāḥ ||',
        meaning:
          'Noble goals are fulfilled through steady, courageous effort — never through passive daydreaming alone.',
      },
    ],
  },

  'upapurana-16': {
    introNote:
      'Revered by Shakta traditions as a full Mahapurana across Twelve Skandhas and 18,000 verses — celebrating Adi Parashakti Bhuvaneshvari, the complete Navaratri chronicles, and the immortal Devi Gita.',
    episodes: [
      {
        title: 'Episode 1 · The Devi Gita · Adi Parashakti Teaching King Himavan in the Himalayas',
        sanskritHeading: 'श्री देवी गीता · Skandha 7, Adhyayas 31–40',
        narrative: [
          'Standing atop the snow-crowned Himalayas after vanquishing ignorance, radiant Goddess Bhuvaneshvari revealed Her breathtaking Cosmic Form (Virat Rupa) to Her devoted father King Himavan — showing suns, stars, oceans, Brahma, Vishnu, and Shiva dancing harmoniously inside Her serene light.',
          'Then, soothing Himavan’s awe with motherly tenderness, Adi Parashakti imparted the ten-chapter Devi Gita: teaching non-dual Self-realization, Kundalini meditation, Gayatri contemplation, and Para Bhakti (supreme love) where the devotee beholds the entire universe as the loving lap of the Divine Mother.',
        ],
        spiritualTakeaway:
          'The universe is not a cold machine — it is the living, compassionate radiance of the Divine Mother.',
      },
      {
        title: 'Episode 2 · Sacred Navaratri, Gayatri Mahatmya & Mani-Dvipa Sanctuary',
        sanskritHeading: 'नवरात्रि व्रत एवं मणिद्वीप वर्णनम् · Skandhas 3 & 12',
        narrative: [
          'Chronicling how even Shri Rama observed the sacred nine nights of Sharada Navaratri to invoke Maa Durga’s protective grace before crossing to Lanka, the Devi Bhagavata also unveils Mani-Dvipa (the Jewel Island of Pure Consciousness) and dedicates its grand Twelfth Skandha to the 1,008 glories of Veda-Mata Gayatri.',
        ],
        spiritualTakeaway:
          'Nine nights of quiet inner renewal awaken courage, grace, and clear wisdom for life’s greatest challenges.',
      },
    ],
    shlokas: [
      {
        citation: 'Devi Bhagavata Purana 1.1.1',
        title: 'Devi Gayatri · Opening Meditation on Adi Shakti',
        sanskrit:
          'सर्वचैतन्यरूपां तामद्यां विद्यां च धीमहि ।\nबुद्धिं या नः प्रचोदयात् ॥',
        transliteration:
          'sarva-caitanya-rūpāṁ tām ādyāṁ vidyāṁ ca dhīmahi |\nbuddhiṁ yā naḥ pracodayāt ||',
        meaning:
          'We meditate upon that primordial Supreme Wisdom whose very form is Universal Consciousness — may She illumine and inspire our intellect!',
      },
      {
        citation: 'Devi Bhagavata · Devi Gita 7.32.2',
        title: 'I Alone Am the Non-Dual Reality',
        sanskrit:
          'अहमेवास पूर्वं तु नान्यत्किञ्चिन्नगाधिप ।\nतदात्मरूपं चित्स्वच्छं परं ब्रह्मेति गीयते ॥',
        transliteration:
          'aham evāsa pūrvaṁ tu nānyat kiñcin nagādhipa |\ntad ātma-rūpaṁ cit-svacchaṁ paraṁ brahmeti gīyate ||',
        meaning:
          'In the beginning I alone existed, O King of Mountains, and nothing else; that spotless Pure Consciousness is sung by the Vedas as Supreme Brahman.',
      },
    ],
  },

  'upapurana-17': {
    introNote:
      'A radiant Ganapatya scripture divided into Upasana Khanda and Krida Khanda — celebrating Lord Ganesha’s four Yuga incarnations (Mahotkata, Mayuresha, Gajanana, Dhumraketu), Ashtavinayaka shrines, and the eleven-chapter Ganesha Gita.',
    episodes: [
      {
        title: 'Episode 1 · The Ganesha Gita · Lord Gajanana Instructing King Varenya',
        sanskritHeading: 'श्री गणेश गीता · Krida Khanda (Adhyayas 138–148)',
        narrative: [
          'Deeply moved after beholding young Gajanana’s serene wisdom and cosmic radiance, humble King Varenya asked how an active ruler could attain inner liberation amidst courtly responsibilities. Smiling gently, Lord Ganesha imparted the sublime eleven-chapter Ganesha Gita — harmonizing Sankhya insight, detached Karma Yoga, breath-anchored meditation, and joyful Bhakti, teaching that seeing Lord Ganesha equally in every living creature dissolves every obstacle.',
        ],
        spiritualTakeaway:
          'True obstacle-removal begins inside: clear vision and equal kindness dissolve barriers before they even arise.',
      },
      {
        title: 'Episode 2 · Lord Mayuresha, Ashtavinayaka & Humble Durva Grass Devotion',
        sanskritHeading: 'मयूरेश अवतार एवं दूर्वा भक्ति कथा · Upasana Khanda',
        narrative: [
          'Recounting how modest, cooling green Durva grass offered with pure love soothed Lord Ganesha’s blazing fire after He swallowed the scorching demon Analasura — when royal gems and cool moonbeams could not — the Ganesha Purana teaches why three humble blades of grass offered with sincerity delight Ganapati more than mountains of gold.',
        ],
        spiritualTakeaway:
          'Simple, sincere affection cools inner turmoil far better than grand displays of wealth.',
      },
    ],
    shlokas: [
      {
        citation: 'Ganesha Purana · Ganesha Gita 1.18',
        title: 'Seeing the Same Lord in All Beings',
        sanskrit:
          'शिवे विष्णौ च शक्तौ च सूर्ये मयि नराधिप ।\nया या भेददृशा भक्तिः सा सा मिथ्या प्रकीर्तिता ॥',
        transliteration:
          'śive viṣṇau ca śaktau ca sūrye mayi narādhipa |\nyā yā bheda-dṛśā bhaktiḥ sā sā mithyā prakīrtitā ||',
        meaning:
          'O King, whoever divides Shiva, Vishnu, Shakti, Surya, and Me in sectarian rivalry misses the truth — all luminous forms are One Reality.',
      },
      {
        citation: 'Ganesha Purana · Opening Stuti',
        title: 'Homage to Obstacle-Removing Ganapati',
        sanskrit:
          'गजाननं भूतगणादिसेवितं कपित्थजम्बूफलसारभक्षितम् ।\nउमासुतं शोकविनाशकारणं नमामि विघ्नेश्वरपादपङ्कजम् ॥',
        transliteration:
          'gajānanaṁ bhūta-gaṇādi-sevitaṁ kapittha-jambū-phala-sāra-bhakṣitam |\numā-sutaṁ śoka-vināśa-kāraṇaṁ namāmi vighneśvara-pāda-paṅkajam ||',
        meaning:
          'I bow to the lotus feet of Lord Gajanana Vighneshvara — beloved son of Mother Uma, serene remover of grief and obstacles.',
      },
    ],
  },

  'upapurana-18': {
    introNote:
      'A deeply psychological Ganapatya masterpiece chronicling Lord Ganesha’s Eight Incarnations (Ashta Avatars) — each overcoming one of the eight classic inner human ego-demons (greed, anger, jealousy, delusion, pride, arrogance, craving, and selfishness).',
    episodes: [
      {
        title: 'Episode 1 · The Eight Avatars of Ganesha Overcoming the Eight Inner Vices',
        sanskritHeading: 'अष्टावतार चरितम् · Mastery Over Inner Obstacles',
        narrative: [
          'With extraordinary psychological clarity, the Mudgala Purana unveils eight luminous incarnations of Lord Ganesha confronting eight symbolic inner adversaries: Vakratunda overcomes Matsarasura (Jealousy), Ekadanta conquers Madasura (Arrogance), Mahodara dissolves Mohasura (Delusion), Gajanana tames Lobhasura (Greed), Lambodara quiets Krodhasura (Anger), Vikata masters Kamasura (Craving), Vighnaraja releases Mamasura (Possessiveness), and Dhumravarna illuminates Ahankarasura (Ego).',
          'Remarkably, Lord Ganesha does not destroy these adversaries in hatred — each bows in joyful transformation and becomes His peaceful devotee once illumined by wisdom!',
        ],
        spiritualTakeaway:
          'Every inner vice — jealousy, anger, greed, or ego — can be transformed into serene spiritual strength through Ganesha’s wisdom.',
      },
      {
        title: 'Episode 2 · Sage Mudgala’s Contemplation of Ganapati as Pranava Om',
        sanskritHeading: 'मुद्गल ऋषि प्रणव दर्शनम्',
        narrative: [
          'Instructing King Daksha, Sage Mudgala reveals that Lord Ganesha’s curved elephant trunk mirrors the sacred Sanskrit shape of Om itself — teaching seekers to begin every new chapter of life with inner clarity, playfulness, and humble gratitude.',
        ],
        spiritualTakeaway:
          'Invoke Ganapati at the start of every effort to clear inner pride before taking the first outer step.',
      },
    ],
    shlokas: [
      {
        citation: 'Mudgala Upapurana · Ashta Avatar Homage',
        title: 'Invocation of Lord Ganesha’s Eight Forms',
        sanskrit:
          'वक्रतुण्डैकदन्तश्च महोदरगजाननौ ।\nलम्बोदरो विकटश्च विघ्नराजश्च धूम्रकः ॥',
        transliteration:
          'vakratuṇḍaikadantaś ca mahodara-gajānanau |\nlambodaro vikaṭaś ca vighnarājaś ca dhūmrakaḥ ||',
        meaning:
          'Vakratunda, Ekadanta, Mahodara, Gajanana, Lambodara, Vikata, Vighnaraja, and Dhumravarna — I bow to the eight radiant forms of Ganapati who dissolve all inner vices.',
      },
      {
        citation: 'Mudgala Purana · Pranava Identity',
        title: 'Ganapati Is Eternal Brahman & Om',
        sanskrit:
          'त्वं ज्ञानमयो विज्ञानमयोऽसि ।\nत्वं वाङ्मयस्त्वं चिन्मयः । त्वमानन्दमयस्त्वं ब्रह्ममयः ॥',
        transliteration:
          'tvaṁ jñānamayo vijñānamayo’si |\ntvaṁ vāṅmayas tvaṁ cinmayaḥ | tvam ānandamayas tvaṁ brahmamayaḥ ||',
        meaning:
          'O Ganapati, You are pure Knowledge and realized Wisdom; You are sacred Speech, Pure Consciousness, boundless Bliss, and eternal Brahman.',
      },
    ],
  },
};
