import type { LanguageCode } from './translations';

export interface AiStudioLocalizedCopy {
  themePickerLabel: string;
  composePlaceholder: string;
  composeEmptyDesc: string;
  guidePlaceholder: string;
  guideEmptyDesc: string;
  guideSuggestions: [string, string, string];
  // AI Song Transcript Generator
  transcriptTab: string;
  transcriptTitle: string;
  transcriptSubtitle: string;
  selectFromLibrary: string;
  customLyricsOption: string;
  songTitleLabel: string;
  songTitlePlaceholder: string;
  lyricsInputLabel: string;
  lyricsInputPlaceholder: string;
  aiToolPresetLabel: string;
  vocalStyleLabel: string;
  soloInstrumentLabel: string;
  generateTranscriptBtn: string;
  generatingTranscriptBtn: string;
  sendToTranscriptBtn: string;
  stylePromptHeading: string;
  copyStylePromptBtn: string;
  copiedLabel: string;
  fullTranscriptHeading: string;
  copyTranscriptBtn: string;
  downloadTranscriptBtn: string;
  phoneticVersionHeading: string;
  productionNotesHeading: string;
  transcriptEmptyTitle: string;
  transcriptEmptyDesc: string;
  toolPresets: {
    suno: string;
    lyria: string;
    studio: string;
  };
  vocalStyles: {
    maleClassical: string;
    femaleBhakti: string;
    templeChorus: string;
    duet: string;
    meditativeSolo: string;
  };
  readerTranscriptBtn: string;
}

const EN_AI: AiStudioLocalizedCopy = {
  themePickerLabel: 'Theme Color',
  composePlaceholder:
    "e.g., A quiet evening song of gratitude and surrender at Krishna's lotus feet...",
  composeEmptyDesc:
    'Choose a deity, devotional mood, and theme to compose a fresh 4-stanza bhajan with classical Ragam, Talam, BPM, solo instrument, and social media hashtags.',
  guidePlaceholder:
    'Ask the meaning of a shloka, a bhajan line, or request a serene prayer...',
  guideEmptyDesc:
    'Receive clear, reverent explanations of sacred verses, bhakti saint traditions, or a quiet personalized prayer in your chosen language.',
  guideSuggestions: [
    'Offer a short peaceful prayer for inner calm and strength',
    'Explain the deeper meaning of "Achyutam Keshavam"',
    'Share the significance of chanting Om at dawn and twilight',
  ],
  transcriptTab: 'AI Song Transcript',
  transcriptTitle: 'AI Music Tool Song Transcript',
  transcriptSubtitle:
    'Generate ready-to-paste tagged lyrics, musical cues, Ragam/BPM style prompt, and vocal directions for Suno, Udio, Lyria, or any AI song generator.',
  selectFromLibrary: 'Pick Bhajan from Library (optional)',
  customLyricsOption: '— Enter Custom Lyrics —',
  songTitleLabel: 'Song / Bhajan Title',
  songTitlePlaceholder: 'e.g., Achyutam Keshavam or your original song title',
  lyricsInputLabel: 'Lyrics to Convert into AI Song Transcript',
  lyricsInputPlaceholder:
    'Paste bhajan or devotional song lyrics here to generate a complete tagged AI song transcript with [Intro], [Chorus], [Verse], [Interlude], and style prompt...',
  aiToolPresetLabel: 'AI Music Tool Format',
  vocalStyleLabel: 'Vocal Style',
  soloInstrumentLabel: 'Lead Classical Instrument',
  generateTranscriptBtn: 'Generate AI Song Transcript',
  generatingTranscriptBtn: 'Preparing AI Song Transcript…',
  sendToTranscriptBtn: 'Create AI Song Transcript',
  stylePromptHeading: 'Style / Genre Prompt (Paste into AI Music Tool)',
  copyStylePromptBtn: 'Copy Style Prompt',
  copiedLabel: 'Copied',
  fullTranscriptHeading: 'Structured AI Song Transcript (Tagged Lyrics)',
  copyTranscriptBtn: 'Copy Transcript',
  downloadTranscriptBtn: 'Download .txt',
  phoneticVersionHeading: 'Phonetic Singable Transcript (For AI Vocals)',
  productionNotesHeading: 'Classical Arrangement & Production Cues',
  transcriptEmptyTitle: 'Ready for Suno, Udio, Lyria & AI Song Tools',
  transcriptEmptyDesc:
    'Pick any bhajan from the archive or paste your lyrics to produce a structured song transcript with intro/interlude instrument tags, Ragam, Talam, and BPM prompts.',
  toolPresets: {
    suno: 'Suno / Udio (Tagged Lyrics + Style Prompt)',
    lyria: 'Lyria / Instrumental + Vocal Cue Sheet',
    studio: 'Universal AI Song Generator Script',
  },
  vocalStyles: {
    maleClassical: 'Male Classical Devotional',
    femaleBhakti: 'Female Soulful Bhakti',
    templeChorus: 'Temple Chorus & Group Kirtan',
    duet: 'Devotional Duet (Male & Female)',
    meditativeSolo: 'Soft Meditative Whisper Vocal',
  },
  readerTranscriptBtn: 'Generate AI Song Transcript',
};

const AI_STUDIO_TRANSLATIONS: Partial<Record<LanguageCode, AiStudioLocalizedCopy>> = {
  en: EN_AI,
  hi: {
    themePickerLabel: 'थीम रंग',
    composePlaceholder: 'जैसे: संध्या समय श्रीकृष्ण के चरणों में शांति और समर्पण का भावपूर्ण भजन...',
    composeEmptyDesc:
      'अपनी पसंद के आराध्य, भाव और विषय चुनें तथा राग, ताल, BPM, शास्त्रीय वाद्य और ट्रेंडिंग हैशटैग सहित नया 4-अंतरे का भजन रचें।',
    guidePlaceholder: 'किसी श्लोक या भजन की पंक्ति का अर्थ पूछें, या शांत प्रार्थना प्राप्त करें...',
    guideEmptyDesc:
      'पवित्र पदों, भक्ति परंपराओं का स्पष्ट अर्थ या अपने मन की शांति के लिए व्यक्तिगत प्रार्थना प्राप्त करें।',
    guideSuggestions: [
      'मन की शांति और आत्मबल के लिए एक संक्षिप्त प्रार्थना दें',
      '"अच्युतम् केशवम्" का गहरा आध्यात्मिक अर्थ समझाएँ',
      'प्रातः और संध्या काल में ॐ जप का महत्व बताएँ',
    ],
    transcriptTab: 'AI गीत ट्रांसक्रिप्ट',
    transcriptTitle: 'AI म्यूज़िक टूल गीत ट्रांसक्रिप्ट',
    transcriptSubtitle:
      'Suno, Udio, Lyria या किसी भी AI गीत जनरेटर के लिए टैग किए गए बोल, संगीत संकेत, राग/BPM स्टाइल प्रॉम्प्ट तैयार करें।',
    selectFromLibrary: 'संग्रह से भजन चुनें (वैकल्पिक)',
    customLyricsOption: '— अपने बोल लिखें —',
    songTitleLabel: 'भजन / गीत का शीर्षक',
    songTitlePlaceholder: 'जैसे: अच्युतम् केशवम् या आपका मौलिक गीत',
    lyricsInputLabel: 'AI गीत ट्रांसक्रिप्ट बनाने के लिए बोल',
    lyricsInputPlaceholder:
      'यहाँ भजन या भक्ति गीत के बोल लिखें या पेस्ट करें ताकि [Intro], [Chorus], [Verse], [Interlude] के साथ संपूर्ण AI गीत ट्रांसक्रिप्ट तैयार हो सके...',
    aiToolPresetLabel: 'AI म्यूज़िक टूल प्रारूप',
    vocalStyleLabel: 'गायन शैली',
    soloInstrumentLabel: 'प्रमुख शास्त्रीय वाद्य',
    generateTranscriptBtn: 'AI गीत ट्रांसक्रिप्ट बनाएँ',
    generatingTranscriptBtn: 'AI गीत ट्रांसक्रिप्ट तैयार हो रहा है…',
    sendToTranscriptBtn: 'AI गीत ट्रांसक्रिप्ट बनाएँ',
    stylePromptHeading: 'स्टाइल / शैली प्रॉम्प्ट (AI म्यूज़िक टूल में पेस्ट करें)',
    copyStylePromptBtn: 'प्रॉम्प्ट कॉपी करें',
    copiedLabel: 'कॉपी हुआ',
    fullTranscriptHeading: 'संरचित AI गीत ट्रांसक्रिप्ट (टैग किए गए बोल)',
    copyTranscriptBtn: 'ट्रांसक्रिप्ट कॉपी करें',
    downloadTranscriptBtn: '.txt डाउनलोड करें',
    phoneticVersionHeading: 'गायन-योग्य ध्वन्यात्मक ट्रांसक्रिप्ट (AI आवाज़ के लिए)',
    productionNotesHeading: 'शास्त्रीय वाद्य संयोजन व संगीत निर्देश',
    transcriptEmptyTitle: 'Suno, Udio, Lyria और AI म्यूज़िक टूल्स के लिए तैयार',
    transcriptEmptyDesc:
      'किसी भी भजन को चुनें या अपने बोल पेस्ट करें और राग, ताल, BPM व वाद्य टैग सहित संपूर्ण AI गीत ट्रांसक्रिप्ट पाएँ।',
    toolPresets: {
      suno: 'Suno / Udio (टैग बोल + स्टाइल प्रॉम्प्ट)',
      lyria: 'Lyria / वाद्य + गायन संकेत शीट',
      studio: 'सार्वभौमिक AI गीत जनरेटर स्क्रिप्ट',
    },
    vocalStyles: {
      maleClassical: 'पुरुष शास्त्रीय भक्ति गायन',
      femaleBhakti: 'महिला भावपूर्ण भक्ति गायन',
      templeChorus: 'मंदिर समूह कीर्तन',
      duet: 'युगल भक्ति गायन (पुरुष व महिला)',
      meditativeSolo: 'शांत ध्यानमय एकल गायन',
    },
    readerTranscriptBtn: 'AI गीत ट्रांसक्रिप्ट बनाएँ',
  },
  te: {
    themePickerLabel: 'థీమ్ రంగు',
    composePlaceholder: 'ఉదా: సాయంత్రం వేళ శ్రీకృష్ణుని పాదాల వద్ద శాంతి, శరణాగతి భజన...',
    composeEmptyDesc:
      'దైవం, భావం మరియు అంశాన్ని ఎంచుకుని రాగం, తాళం, BPM, శాస్త్రీయ వాద్యం మరియు హ్యాష్‌ట్యాగ్‌లతో కొత్త భజనను రచించండి.',
    guidePlaceholder: 'శ్లోకం లేదా భజన పంక్తి అర్థం అడగండి, లేదా శాంతి ప్రార్థన కోరండి...',
    guideEmptyDesc:
      'పవిత్ర పదాల లోతైన అర్థం, భక్తి సంప్రదాయాలు లేదా మీ మనసుకు శాంతినిచ్చే ప్రార్థనను పొందండి.',
    guideSuggestions: [
      'మనశ్శాంతి మరియు ఆత్మబలం కోసం చిన్న ప్రార్థన ఇవ్వండి',
      '"అచ్యుతం కేశవం" యొక్క ఆధ్యాత్మిక అర్థాన్ని వివరించండి',
      'ఉదయం మరియు సాయంత్రం ఓం జపం యొక్క ప్రాముఖ్యతను చెప్పండి',
    ],
    transcriptTab: 'AI పాట ట్రాన్స్‌క్రిప్ట్',
    transcriptTitle: 'AI మ్యూజిక్ టూల్ పాట ట్రాన్స్‌క్రిప్ట్',
    transcriptSubtitle:
      'Suno, Udio, Lyria వంటి AI పాటల సాధనాల కోసం ట్యాగ్ చేసిన సాహిత్యం, రాగం/BPM స్టైల్ ప్రాంప్ట్ సిద్ధం చేయండి.',
    selectFromLibrary: 'లైబ్రరీ నుండి భజన ఎంచుకోండి (ఐచ్ఛికం)',
    customLyricsOption: '— స్వంత సాహిత్యం నమోదు చేయండి —',
    songTitleLabel: 'పాట / భజన శీర్షిక',
    songTitlePlaceholder: 'ఉదా: అచ్యుతం కేశవం లేదా మీ భక్తి పాట పేరు',
    lyricsInputLabel: 'AI పాట ట్రాన్స్‌క్రిప్ట్ కోసం సాహిత్యం',
    lyricsInputPlaceholder:
      '[Intro], [Chorus], [Verse], [Interlude] ట్యాగ్‌లతో పూర్తి AI పాట ట్రాన్స్‌క్రిప్ట్ పొందడానికి ఇక్కడ సాహిత్యాన్ని పేస్ట్ చేయండి...',
    aiToolPresetLabel: 'AI మ్యూజిక్ టూల్ ఫార్మాట్',
    vocalStyleLabel: 'గాన శైలి',
    soloInstrumentLabel: 'ప్రధాన శాస్త్రీయ వాద్యం',
    generateTranscriptBtn: 'AI పాట ట్రాన్స్‌క్రిప్ట్ రూపొందించండి',
    generatingTranscriptBtn: 'AI పాట ట్రాన్స్‌క్రిప్ట్ తయారవుతోంది…',
    sendToTranscriptBtn: 'AI పాట ట్రాన్స్‌క్రిప్ట్ రూపొందించండి',
    stylePromptHeading: 'స్టైల్ ప్రాంప్ట్ (AI మ్యూజిక్ టూల్‌లో పేస్ట్ చేయండి)',
    copyStylePromptBtn: 'ప్రాంప్ట్ కాపీ చేయండి',
    copiedLabel: 'కాపీ అయింది',
    fullTranscriptHeading: 'నిర్మిత AI పాట ట్రాన్స్‌క్రిప్ట్ (ట్యాగ్ చేసిన సాహిత్యం)',
    copyTranscriptBtn: 'ట్రాన్స్‌క్రిప్ట్ కాపీ చేయండి',
    downloadTranscriptBtn: '.txt డౌన్‌లోడ్',
    phoneticVersionHeading: 'ఉచ్చారణ గాన ట్రాన్స్‌క్రిప్ట్ (AI గాత్రం కోసం)',
    productionNotesHeading: 'శాస్త్రీయ సంగీత మరియు వాద్య సూచనలు',
    transcriptEmptyTitle: 'Suno, Udio, Lyria మరియు AI పాటల సాధనాలకు సిద్ధం',
    transcriptEmptyDesc:
      'ఏదైనా భజనను ఎంచుకుని లేదా మీ సాహిత్యాన్ని ఇచ్చి రాగం, తాళం, BPM మరియు వాద్య ట్యాగ్‌లతో పూర్తి ట్రాన్స్‌క్రిప్ట్ పొందండి.',
    toolPresets: {
      suno: 'Suno / Udio (ట్యాగ్ సాహిత్యం + స్టైల్ ప్రాంప్ట్)',
      lyria: 'Lyria / వాద్య + గాన సూచన షీట్',
      studio: 'సార్వత్రిక AI పాట జనరేటర్ స్క్రిప్ట్',
    },
    vocalStyles: {
      maleClassical: 'పురుష శాస్త్రీయ భక్తి గానం',
      femaleBhakti: 'మహిళా హృదయస్పర్శి భక్తి గానం',
      templeChorus: 'ఆలయ బృంద కీర్తన',
      duet: 'యుగళ భక్తి గానం (పురుష & మహిళా)',
      meditativeSolo: 'శాంత ధ్యాన ఏకైక గానం',
    },
    readerTranscriptBtn: 'AI పాట ట్రాన్స్‌క్రిప్ట్ రూపొందించండి',
  },
  ta: {
    themePickerLabel: 'தீம் நிறம்',
    composePlaceholder: 'எ.கா: மாலை நேரத்தில் கண்ணனின் பாதங்களில் அமைதி மற்றும் சரணாகதி பாடல்...',
    composeEmptyDesc:
      'தெய்வம், உணர்வு மற்றும் கருப்பொருளைத் தேர்ந்தெடுத்து ராகம், தாளம், BPM, இசைக்கருவி மற்றும் ஹேஷ்டேக்குகளுடன் புதிய பஜனை இயற்றுங்கள்.',
    guidePlaceholder: 'ஒரு ஸ்லோகம் அல்லது பாடல் வரியின் பொருளைக் கேளுங்கள், அல்லது அமைதிப் பிரார்த்தனை பெறுங்கள்...',
    guideEmptyDesc:
      'புனிதப் பாடல்களின் ஆழமான பொருள், பக்தி மரபுகள் அல்லது உங்களுக்கான அமைதியான பிரார்த்தனையைப் பெறுங்கள்.',
    guideSuggestions: [
      'மன அமைதி மற்றும் மனவலிமைக்கான சிறிய பிரார்த்தனை வழங்குங்கள்',
      '"அச்யுதம் கேசவம்" பாடலின் ஆழமான பொருளை விளக்குங்கள்',
      'காலை மற்றும் மாலை வேளைகளில் ஓம் உச்சரிப்பதன் முக்கியத்துவத்தைக் கூறுங்கள்',
    ],
    transcriptTab: 'AI பாடல் டிரான்ஸ்கிரிப்ட்',
    transcriptTitle: 'AI இசை கருவி பாடல் டிரான்ஸ்கிரிப்ட்',
    transcriptSubtitle:
      'Suno, Udio, Lyria போன்ற AI பாடல் கருவிகளுக்கான டேக் செய்யப்பட்ட வரிகள், ராகம்/BPM ஸ்டைல் ப்ராம்ட் உருவாக்கவும்.',
    selectFromLibrary: 'நூலகத்திலிருந்து பஜனைத் தேர்ந்தெடுக்கவும் (விருப்பம்)',
    customLyricsOption: '— சொந்த பாடல் வரிகளை உள்ளிடவும் —',
    songTitleLabel: 'பாடல் / பஜனைத் தலைப்பு',
    songTitlePlaceholder: 'எ.கா: அச்யுதம் கேசவம் அல்லது உங்கள் பக்திப் பாடல்',
    lyricsInputLabel: 'AI பாடல் டிரான்ஸ்கிரிப்ட்டுக்கான பாடல் வரிகள்',
    lyricsInputPlaceholder:
      '[Intro], [Chorus], [Verse], [Interlude] டேக்குகளுடன் முழு AI பாடல் டிரான்ஸ்கிரிப்ட் பெற பாடல் வரிகளை இங்கே ஒட்டவும்...',
    aiToolPresetLabel: 'AI இசைக் கருவி வடிவம்',
    vocalStyleLabel: 'குரல் பாணி',
    soloInstrumentLabel: 'முதன்மை பாரம்பரிய வாத்தியம்',
    generateTranscriptBtn: 'AI பாடல் டிரான்ஸ்கிரிப்ட் உருவாக்கு',
    generatingTranscriptBtn: 'AI பாடல் டிரான்ஸ்கிரிப்ட் உருவாகிறது…',
    sendToTranscriptBtn: 'AI பாடல் டிரான்ஸ்கிரிப்ட் உருவாக்கு',
    stylePromptHeading: 'ஸ்டைல் ப்ராம்ட் (AI இசைக் கருவியில் ஒட்டவும்)',
    copyStylePromptBtn: 'ப்ராம்ட் நகலெடு',
    copiedLabel: 'நகலெடுக்கப்பட்டது',
    fullTranscriptHeading: 'கட்டமைக்கப்பட்ட AI பாடல் டிரான்ஸ்கிரிப்ட்',
    copyTranscriptBtn: 'டிரான்ஸ்கிரிப்ட் நகலெடு',
    downloadTranscriptBtn: '.txt பதிவிறக்கம்',
    phoneticVersionHeading: 'பாடும் ஒலிப்பு டிரான்ஸ்கிரிப்ட் (AI குரலுக்காக)',
    productionNotesHeading: 'பாரம்பரிய இசை மற்றும் வாத்தியக் குறிப்புகள்',
    transcriptEmptyTitle: 'Suno, Udio, Lyria & AI பாடல் கருவிகளுக்கு தயார்',
    transcriptEmptyDesc:
      'நூலகப் பாடலைத் தேர்ந்தெடுத்து அல்லது வரிகளை ஒட்டி ராகம், தாளம், BPM மற்றும் வாத்தியக் குறிப்புகளுடன் முழு டிரான்ஸ்கிரிப்ட் பெறுங்கள்.',
    toolPresets: {
      suno: 'Suno / Udio (டேக் வரிகள் + ஸ்டைல் ப்ராம்ட்)',
      lyria: 'Lyria / வாத்திய + குரல் குறிப்புத் தாள்',
      studio: 'பொதுவான AI பாடல் ஜெனரேட்டர் ஸ்கிரிப்ட்',
    },
    vocalStyles: {
      maleClassical: 'ஆண் பாரம்பரிய பக்தி குரல்',
      femaleBhakti: 'பெண் உணர்ச்சிப்பூர்வ பக்தி குரல்',
      templeChorus: 'கோவில் குழு கீர்த்தனை',
      duet: 'இருவர் பக்திப் பாடல் (ஆண் & பெண்)',
      meditativeSolo: 'அமைதியான தியான தனிக்குரல்',
    },
    readerTranscriptBtn: 'AI பாடல் டிரான்ஸ்கிரிப்ட் உருவாக்கு',
  },
  kn: {
    themePickerLabel: 'ಥೀಮ್ ಬಣ್ಣ',
    composePlaceholder: 'ಉದಾ: ಸಂಜೆಯ ವೇಳೆ ಶ್ರೀಕೃಷ್ಣನ ಪಾದಗಳಲ್ಲಿ ಶಾಂತಿ ಮತ್ತು ಶರಣಾಗತಿಯ ಭಜನೆ...',
    composeEmptyDesc:
      'ದೇವರು, ಭಾವ ಮತ್ತು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ರಾಗ, ತಾಳ, BPM, ಶಾಸ್ತ್ರೀಯ ವಾದ್ಯ ಮತ್ತು ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್‌ಗಳೊಂದಿಗೆ ಹೊಸ ಭಜನೆ ರಚಿಸಿ.',
    guidePlaceholder: 'ಶ್ಲೋಕ ಅಥವಾ ಭಜನೆಯ ಸಾಲಿನ ಅರ್ಥ ಕೇಳಿ, ಅಥವಾ ಶಾಂತ ಪ್ರಾರ್ಥನೆ ಪಡೆಯಿರಿ...',
    guideEmptyDesc:
      'ಪವಿತ್ರ ಪದಗಳ ಆಳವಾದ ಅರ್ಥ, ಭಕ್ತಿ ಪರಂಪರೆ ಅಥವಾ ಮನಶಾಂತಿಗಾಗಿ ಪ್ರಾರ್ಥನೆಯನ್ನು ಪಡೆಯಿರಿ.',
    guideSuggestions: [
      'ಮನಶಾಂತಿ ಮತ್ತು ಆತ್ಮಬಲಕ್ಕಾಗಿ ಚಿಕ್ಕ ಪ್ರಾರ್ಥನೆ ನೀಡಿ',
      '"ಅಚ್ಯುತಂ ಕೇಶವಂ" ಇದರ ಆಧ್ಯಾತ್ಮಿಕ ಅರ್ಥವನ್ನು ವಿವರಿಸಿ',
      'ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಓಂ ಜಪದ ಮಹತ್ವವನ್ನು ತಿಳಿಸಿ',
    ],
    transcriptTab: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್',
    transcriptTitle: 'AI ಮ್ಯೂಸಿಕ್ ಟೂಲ್ ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್',
    transcriptSubtitle:
      'Suno, Udio, Lyria ಮುಂತಾದ AI ಸಂಗೀತ ಸಾಧನಗಳಿಗೆ ಟ್ಯಾಗ್ ಮಾಡಿದ ಸಾಹಿತ್ಯ, ರಾಗ/BPM ಸ್ಟೈಲ್ ಪ್ರಾಂಪ್ಟ್ ರಚಿಸಿ.',
    selectFromLibrary: 'ಗ್ರಂಥಾಲಯದಿಂದ ಭಜನೆ ಆರಿಸಿ (ಐಚ್ಛಿಕ)',
    customLyricsOption: '— ಸ್ವಂತ ಸಾಹಿತ್ಯ ನಮೂದಿಸಿ —',
    songTitleLabel: 'ಹಾಡು / ಭಜನೆ ಶೀರ್ಷಿಕೆ',
    songTitlePlaceholder: 'ಉದಾ: ಅಚ್ಯುತಂ ಕೇಶವಂ ಅಥವಾ ನಿಮ್ಮ ಭಕ್ತಿ ಹಾಡು',
    lyricsInputLabel: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್‌ಗಾಗಿ ಸಾಹಿತ್ಯ',
    lyricsInputPlaceholder:
      '[Intro], [Chorus], [Verse], [Interlude] ಟ್ಯಾಗ್‌ಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ಪಡೆಯಲು ಸಾಹಿತ್ಯವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...',
    aiToolPresetLabel: 'AI ಸಂಗೀತ ಸಾಧನ ಮಾದರಿ',
    vocalStyleLabel: 'ಗಾಯನ ಶೈಲಿ',
    soloInstrumentLabel: 'ಪ್ರಮುಖ ಶಾಸ್ತ್ರೀಯ ವಾದ್ಯ',
    generateTranscriptBtn: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ರಚಿಸಿ',
    generatingTranscriptBtn: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…',
    sendToTranscriptBtn: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ರಚಿಸಿ',
    stylePromptHeading: 'ಸ್ಟೈಲ್ ಪ್ರಾಂಪ್ಟ್ (AI ಮ್ಯೂಸಿಕ್ ಟೂಲ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ)',
    copyStylePromptBtn: 'ಪ್ರಾಂಪ್ಟ್ ಕಾಪಿ ಮಾಡಿ',
    copiedLabel: 'ಕಾಪಿ ಆಯಿತು',
    fullTranscriptHeading: 'ರಚಿತ AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ (ಟ್ಯಾಗ್ ಸಾಹಿತ್ಯ)',
    copyTranscriptBtn: 'ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ಕಾಪಿ ಮಾಡಿ',
    downloadTranscriptBtn: '.txt ಡೌನ್‌ಲೋಡ್',
    phoneticVersionHeading: 'ಹಾಡುವ ಉಚ್ಚಾರಣೆ ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ (AI ಧ್ವನಿಗಾಗಿ)',
    productionNotesHeading: 'ಶಾಸ್ತ್ರೀಯ ವಾದ್ಯ ಮತ್ತು ಸಂಗೀತ ಸೂಚನೆಗಳು',
    transcriptEmptyTitle: 'Suno, Udio, Lyria ಮತ್ತು AI ಹಾಡು ಸಾಧನಗಳಿಗೆ ಸಿದ್ಧ',
    transcriptEmptyDesc:
      'ಯಾವುದೇ ಭಜನೆಯನ್ನು ಆರಿಸಿ ಅಥವಾ ಸಾಹಿತ್ಯವನ್ನು ನೀಡಿ ರಾಗ, ತಾಳ, BPM ಮತ್ತು ವಾದ್ಯ ಟ್ಯಾಗ್‌ಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ಪಡೆಯಿರಿ.',
    toolPresets: {
      suno: 'Suno / Udio (ಟ್ಯಾಗ್ ಸಾಹಿತ್ಯ + ಸ್ಟೈಲ್ ಪ್ರಾಂಪ್ಟ್)',
      lyria: 'Lyria / ವಾದ್ಯ + ಗಾಯನ ಸೂಚನೆ ಶೀಟ್',
      studio: 'ಸಾರ್ವತ್ರಿಕ AI ಹಾಡು ಜನರೇಟರ್ ಸ್ಕ್ರಿಪ್ಟ್',
    },
    vocalStyles: {
      maleClassical: 'ಪುರುಷ ಶಾಸ್ತ್ರೀಯ ಭಕ್ತಿ ಗಾಯನ',
      femaleBhakti: 'ಮಹಿಳಾ ಭಾವಪೂರ್ಣ ಭಕ್ತಿ ಗಾಯನ',
      templeChorus: 'ದೇವಾಲಯ ಸಮೂಹ ಕೀರ್ತನೆ',
      duet: 'ಯುಗಳ ಭಕ್ತಿ ಗಾಯನ',
      meditativeSolo: 'ಶಾಂತ ಧ್ಯಾನಮಯ ಏಕ ಗಾಯನ',
    },
    readerTranscriptBtn: 'AI ಹಾಡು ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟ್ ರಚಿಸಿ',
  },
  ml: {
    themePickerLabel: 'തീം നിറം',
    composePlaceholder: 'ഉദാ: സന്ധ്യാവേളയിൽ ശ്രീകൃഷ്ണന്റെ പാദങ്ങളിൽ ശാന്തിയും സമർപ്പണവും നിറഞ്ഞ ഭജൻ...',
    composeEmptyDesc:
      'ദൈവം, ഭാവം, വിഷയം എന്നിവ തിരഞ്ഞെടുത്ത് രാഗം, താളം, BPM, ശാസ്ത്രീയ വാദ്യം, ഹാഷ്‌ടാഗുകൾ സഹിതം പുതിയ ഭജൻ രചിക്കുക.',
    guidePlaceholder: 'ഒരു ശ്ലോകത്തിന്റെയോ വരിയുടെയോ അർത്ഥം ചോദിക്കുക, അല്ലെങ്കിൽ ശാന്തമായ പ്രാർത്ഥന തേടുക...',
    guideEmptyDesc:
      'പവിത്ര വരികളുടെ ആഴമുള്ള അർത്ഥം, ഭക്തി പാരമ്പര്യം, അല്ലെങ്കിൽ മനഃശാന്തിക്കായുള്ള പ്രാർത്ഥന ലഭിക്കുക.',
    guideSuggestions: [
      'മനഃശാന്തിക്കും ആത്മബലത്തിനും ഒരു ചെറിയ പ്രാർത്ഥന നൽകൂ',
      '"അച്യുതം കേശവം" എന്നതിന്റെ ആഴത്തിലുള്ള അർത്ഥം വിശദീകരിക്കൂ',
      'പ്രഭാതത്തിലും സന്ധ്യയിലും ഓം ജപിക്കുന്നതിന്റെ പ്രാധാന്യം പറയൂ',
    ],
    transcriptTab: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ്',
    transcriptTitle: 'AI മ്യൂസിക് ടൂൾ ഗാന ട്രാൻസ്ക്രിപ്റ്റ്',
    transcriptSubtitle:
      'Suno, Udio, Lyria തുടങ്ങിയ AI ഗാന ഉപകരണങ്ങൾക്കായി ടാഗ് ചെയ്ത വരികളും രാഗം/BPM സ്റ്റൈൽ പ്രോംപ്റ്റും തയ്യാറാക്കുക.',
    selectFromLibrary: 'ലൈബ്രറിയിൽ നിന്ന് ഭജൻ തിരഞ്ഞെടുക്കുക (ഐച്ഛികം)',
    customLyricsOption: '— സ്വന്തം വരികൾ നൽകുക —',
    songTitleLabel: 'ഗാനത്തിന്റെ / ഭജന്റെ പേര്',
    songTitlePlaceholder: 'ഉദാ: അച്യുതം കേശവം അല്ലെങ്കിൽ നിങ്ങളുടെ ഗാനം',
    lyricsInputLabel: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റിനായുള്ള വരികൾ',
    lyricsInputPlaceholder:
      '[Intro], [Chorus], [Verse], [Interlude] ടാഗുകളോടെ AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ് ലഭിക്കാൻ വരികൾ ഇവിടെ പേസ്റ്റ് ചെയ്യുക...',
    aiToolPresetLabel: 'AI മ്യൂസിക് ടൂൾ ഫോർമാറ്റ്',
    vocalStyleLabel: 'ആലാപന ശൈലി',
    soloInstrumentLabel: 'പ്രധാന ശാസ്ത്രീയ വാദ്യം',
    generateTranscriptBtn: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ് നിർമ്മിക്കുക',
    generatingTranscriptBtn: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ് തയ്യാറാകുന്നു…',
    sendToTranscriptBtn: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ് നിർമ്മിക്കുക',
    stylePromptHeading: 'സ്റ്റൈൽ പ്രോംപ്റ്റ് (AI മ്യൂസിക് ടൂളിൽ പേസ്റ്റ് ചെയ്യുക)',
    copyStylePromptBtn: 'പ്രോംപ്റ്റ് പകർത്തുക',
    copiedLabel: 'പകർത്തി',
    fullTranscriptHeading: 'ക്രമീകരിച്ച AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ്',
    copyTranscriptBtn: 'ട്രാൻസ്ക്രിപ്റ്റ് പകർത്തുക',
    downloadTranscriptBtn: '.txt ഡൗൺലോഡ്',
    phoneticVersionHeading: 'ഉച്ചാരണ ഗാന ട്രാൻസ്ക്രിപ്റ്റ് (AI ശബ്ദത്തിനായി)',
    productionNotesHeading: 'ശാസ്ത്രീയ വാദ്യ-സംഗീത നിർദ്ദേശങ്ങൾ',
    transcriptEmptyTitle: 'Suno, Udio, Lyria & AI ഗാന ഉപകരണങ്ങൾക്ക് തയ്യാർ',
    transcriptEmptyDesc:
      'ഏതെങ്കിലും ഭജൻ തിരഞ്ഞെടുത്ത് അല്ലെങ്കിൽ വരികൾ നൽകി രാഗം, താളം, BPM ടാഗുകളോടെ സമ്പൂർണ്ണ ട്രാൻസ്ക്രിപ്റ്റ് നേടുക.',
    toolPresets: {
      suno: 'Suno / Udio (ടാഗ് വരികൾ + സ്റ്റൈൽ പ്രോംപ്റ്റ്)',
      lyria: 'Lyria / വാദ്യ + ആലാപന ഷീറ്റ്',
      studio: 'സാർവത്രിക AI ഗാന സ്ക്രിപ്റ്റ്',
    },
    vocalStyles: {
      maleClassical: 'പുരുഷ ശാസ്ത്രീയ ഭക്തി ആലാപനം',
      femaleBhakti: 'വനിതാ ഹൃദയസ്പർശി ഭക്തി ആലാപനം',
      templeChorus: 'ക്ഷേത്ര സംഘ കീർത്തനം',
      duet: 'യുഗ്മ ഭക്തി ആലാപനം',
      meditativeSolo: 'ശാന്ത ധ്യാന ഏക ആലാപനം',
    },
    readerTranscriptBtn: 'AI ഗാന ട്രാൻസ്ക്രിപ്റ്റ് നിർമ്മിക്കുക',
  },
  mr: {
    ...EN_AI,
    themePickerLabel: 'थीम रंग',
    composePlaceholder: 'उदा. सायंकाळी श्रीकृष्णाच्या चरणी शांती आणि समर्पणाचे भावपूर्ण भजन...',
    composeEmptyDesc:
      'आराध्य दैवत, भाव आणि विषय निवडा आणि राग, ताल, BPM, शास्त्रीय वाद्य व हॅशटॅगसह नवे भजन रचा.',
    guidePlaceholder: 'एखाद्या श्लोकाचा किंवा अभंगाचा अर्थ विचारा किंवा शांत प्रार्थना मिळवा...',
    guideEmptyDesc:
      'पवित्र पदांचा स्पष्ट अर्थ, संत परंपरा किंवा मनःशांतीसाठी प्रार्थना प्राप्त करा.',
    guideSuggestions: [
      'मनःशांती आणि आत्मबलासाठी एक संक्षिप्त प्रार्थना द्या',
      '"अच्युतम् केशवम्" चा सखोल आध्यात्मिक अर्थ सांगा',
      'सकाळी व संध्याकाळी ॐ जपाचे महत्त्व सांगा',
    ],
    transcriptTab: 'AI गीत ट्रान्सक्रिप्ट',
    transcriptTitle: 'AI म्युझिक टूल गीत ट्रान्सक्रिप्ट',
    transcriptSubtitle:
      'Suno, Udio, Lyria सारख्या AI संगीत साधनांसाठी टॅग केलेले बोल आणि राग/BPM स्टाईल प्रॉम्प्ट तयार करा.',
    selectFromLibrary: 'संग्रहातून भजन निवडा (पर्यायी)',
    customLyricsOption: '— स्वतःचे बोल लिहा —',
    songTitleLabel: 'भजन / गीताचे शीर्षक',
    lyricsInputLabel: 'AI गीत ट्रान्सक्रिप्टसाठी बोल',
    aiToolPresetLabel: 'AI म्युझिक टूल स्वरूप',
    vocalStyleLabel: 'गायन शैली',
    soloInstrumentLabel: 'प्रमुख शास्त्रीय वाद्य',
    generateTranscriptBtn: 'AI गीत ट्रान्सक्रिप्ट तयार करा',
    generatingTranscriptBtn: 'AI गीत ट्रान्सक्रिप्ट तयार होत आहे…',
    sendToTranscriptBtn: 'AI गीत ट्रान्सक्रिप्ट तयार करा',
    stylePromptHeading: 'स्टाईल प्रॉम्प्ट (AI म्युझिक टूलमध्ये पेस्ट करा)',
    copyStylePromptBtn: 'प्रॉम्प्ट कॉपी करा',
    copiedLabel: 'कॉपी झाले',
    fullTranscriptHeading: 'संरचित AI गीत ट्रान्सक्रिप्ट',
    copyTranscriptBtn: 'ट्रान्सक्रिप्ट कॉपी करा',
    downloadTranscriptBtn: '.txt डाउनलोड',
    phoneticVersionHeading: 'गायनयोग्य ध्वन्यात्मक ट्रान्सक्रिप्ट',
    productionNotesHeading: 'शास्त्रीय वाद्य व संगीत सूचना',
    readerTranscriptBtn: 'AI गीत ट्रान्सक्रिप्ट तयार करा',
  },
  gu: {
    ...EN_AI,
    themePickerLabel: 'થીમ રંગ',
    composePlaceholder: 'દા.ત. સંધ્યા સમયે શ્રીકૃષ્ણના ચરણોમાં શાંતિ અને સમર્પણનું ભાવભીનું ભજન...',
    composeEmptyDesc:
      'દેવતા, ભાવ અને વિષય પસંદ કરી રાગ, તાલ, BPM, શાસ્ત્રીય વાદ્ય અને હેશટેગ સાથે નવું ભજન રચો.',
    guidePlaceholder: 'કોઈ શ્લોક કે ભજનની પંક્તિનો અર્થ પૂછો, અથવા શાંત પ્રાર્થના મેળવો...',
    guideEmptyDesc: 'પવિત્ર પદોનો ગહન અર્થ, ભક્તિ પરંપરા અથવા મનની શાંતિ માટે પ્રાર્થના મેળવો.',
    guideSuggestions: [
      'મનની શાંતિ અને આત્મબળ માટે ટૂંકી પ્રાર્થના આપો',
      '"અચ્યુતમ્ કેશવમ્" નો ગહન આધ્યાત્મિક અર્થ સમજાવો',
      'સવારે અને સાંજે ૐ જાપનું મહત્વ જણાવો',
    ],
    transcriptTab: 'AI ગીત ટ્રાન્સક્રિપ્ટ',
    transcriptTitle: 'AI મ્યુઝિક ટૂલ ગીત ટ્રાન્સક્રિપ્ટ',
    transcriptSubtitle:
      'Suno, Udio, Lyria જેવા AI ગીત સાધનો માટે ટેગ કરેલા બોલ અને રાગ/BPM સ્ટાઇલ પ્રોમ્પ્ટ બનાવો.',
    selectFromLibrary: 'સંગ્રહમાંથી ભજન પસંદ કરો (વૈકલ્પિક)',
    customLyricsOption: '— પોતાના બોલ લખો —',
    songTitleLabel: 'ભજન / ગીતનું શીર્ષક',
    lyricsInputLabel: 'AI ગીત ટ્રાન્સક્રિપ્ટ માટે બોલ',
    aiToolPresetLabel: 'AI મ્યુઝિક ટૂલ ફોર્મેટ',
    vocalStyleLabel: 'ગાયન શૈલી',
    soloInstrumentLabel: 'મુખ્ય શાસ્ત્રીય વાદ્ય',
    generateTranscriptBtn: 'AI ગીત ટ્રાન્સક્રિપ્ટ બનાવો',
    generatingTranscriptBtn: 'AI ગીત ટ્રાન્સક્રિપ્ટ તૈયાર થઈ રહ્યું છે…',
    sendToTranscriptBtn: 'AI ગીત ટ્રાન્સક્રિપ્ટ બનાવો',
    stylePromptHeading: 'સ્ટાઇલ પ્રોમ્પ્ટ (AI મ્યુઝિક ટૂલમાં પેસ્ટ કરો)',
    copyStylePromptBtn: 'પ્રોમ્પ્ટ કોપી કરો',
    copiedLabel: 'કોપી થયું',
    fullTranscriptHeading: 'સંરચિત AI ગીત ટ્રાન્સક્રિપ્ટ',
    copyTranscriptBtn: 'ટ્રાન્સક્રિપ્ટ કોપી કરો',
    downloadTranscriptBtn: '.txt ડાઉનલોડ',
    phoneticVersionHeading: 'ગાયનયોગ્ય ઉચ્ચારણ ટ્રાન્સક્રિપ્ટ',
    productionNotesHeading: 'શાસ્ત્રીય વાદ્ય અને સંગીત સૂચનાઓ',
    readerTranscriptBtn: 'AI ગીત ટ્રાન્સક્રિપ્ટ બનાવો',
  },
  bn: {
    ...EN_AI,
    themePickerLabel: 'থিমের রঙ',
    composePlaceholder: 'যেমন: সন্ধ্যার সময় শ্রীকৃষ্ণের চরণে শান্তি ও সমর্পণের ভক্তিগীতি...',
    composeEmptyDesc:
      'দেবতা, ভাব ও বিষয় বেছে নিন এবং রাগ, তাল, BPM, শাস্ত্রীয় বাদ্য ও হ্যাশট্যাগসহ নতুন ভজন রচনা করুন।',
    guidePlaceholder: 'কোনো শ্লোক বা ভজনের পঙ্ক্তির অর্থ জিজ্ঞাসা করুন বা শান্ত প্রার্থনা চান...',
    guideEmptyDesc: 'পবিত্র পদের গভীর অর্থ, ভক্তিধারা বা মনের শান্তির জন্য প্রার্থনা লাভ করুন।',
    guideSuggestions: [
      'মনের শান্তি ও শক্তির জন্য একটি সংক্ষিপ্ত প্রার্থনা দিন',
      '"অচ্যুতম্ কেশবম্"-এর গভীর আধ্যাত্মিক অর্থ ব্যাখ্যা করুন',
      'প্রভাত ও সন্ধ্যায় ওঁ জপের তাৎপর্য বলুন',
    ],
    transcriptTab: 'AI গানের ট্রান্সক্রিপ্ট',
    transcriptTitle: 'AI মিউজিক টুল গানের ট্রান্সক্রিপ্ট',
    transcriptSubtitle:
      'Suno, Udio, Lyria-র মতো AI গানের টুলের জন্য ট্যাগযুক্ত গানের কথা ও রাগ/BPM স্টাইল প্রম্পট তৈরি করুন।',
    selectFromLibrary: 'সংগ্রহ থেকে ভজন বাছুন (ঐচ্ছিক)',
    customLyricsOption: '— নিজের গানের কথা লিখুন —',
    songTitleLabel: 'ভজন / গানের শিরোনাম',
    lyricsInputLabel: 'AI গানের ট্রান্সক্রিপ্টের জন্য কথা',
    aiToolPresetLabel: 'AI মিউজিক টুল ফরম্যাট',
    vocalStyleLabel: 'গায়কী ধরন',
    soloInstrumentLabel: 'প্রধান শাস্ত্রীয় বাদ্যযন্ত্র',
    generateTranscriptBtn: 'AI গানের ট্রান্সক্রিপ্ট তৈরি করুন',
    generatingTranscriptBtn: 'AI গানের ট্রান্সক্রিপ্ট তৈরি হচ্ছে…',
    sendToTranscriptBtn: 'AI গানের ট্রান্সক্রিপ্ট তৈরি করুন',
    stylePromptHeading: 'স্টাইল প্রম্পট (AI মিউজিক টুলে পেস্ট করুন)',
    copyStylePromptBtn: 'প্রম্পট কপি করুন',
    copiedLabel: 'কপি হয়েছে',
    fullTranscriptHeading: 'গঠনবদ্ধ AI গানের ট্রান্সক্রিপ্ট',
    copyTranscriptBtn: 'ট্রান্সক্রিপ্ট কপি করুন',
    downloadTranscriptBtn: '.txt ডাউনলোড',
    phoneticVersionHeading: 'উচ্চারণ-সহায়ক গানের ট্রান্সক্রিপ্ট',
    productionNotesHeading: 'শাস্ত্রীয় বাদ্যযন্ত্র ও সংগীত নির্দেশনা',
    readerTranscriptBtn: 'AI গানের ট্রান্সক্রিপ্ট তৈরি করুন',
  },
  pa: {
    ...EN_AI,
    themePickerLabel: 'ਥੀਮ ਰੰਗ',
    composePlaceholder: 'ਜਿਵੇਂ: ਸ਼ਾਮ ਵੇਲੇ ਸ਼੍ਰੀ ਕ੍ਰਿਸ਼ਨ ਦੇ ਚਰਨਾਂ ਵਿੱਚ ਸ਼ਾਂਤੀ ਅਤੇ ਸਮਰਪਣ ਦਾ ਭਜਨ...',
    composeEmptyDesc:
      'ਦੇਵਤਾ, ਭਾਵ ਅਤੇ ਵਿਸ਼ਾ ਚੁਣੋ ਅਤੇ ਰਾਗ, ਤਾਲ, BPM, ਸ਼ਾਸਤਰੀ ਸਾਜ਼ ਅਤੇ ਹੈਸ਼ਟੈਗ ਸਮੇਤ ਨਵਾਂ ਭਜਨ ਰਚੋ।',
    guidePlaceholder: 'ਕਿਸੇ ਸ਼ਲੋਕ ਜਾਂ ਭਜਨ ਦੀ ਪੰਕਤੀ ਦਾ ਅਰਥ ਪੁੱਛੋ, ਜਾਂ ਸ਼ਾਂਤ ਪ੍ਰਾਰਥਨਾ ਲਓ...',
    guideEmptyDesc: 'ਪਵਿੱਤਰ ਪਦਾਂ ਦਾ ਡੂੰਘਾ ਅਰਥ, ਭਗਤੀ ਪਰੰਪਰਾ ਜਾਂ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਲਈ ਪ੍ਰਾਰਥਨਾ ਪ੍ਰਾਪਤ ਕਰੋ।',
    guideSuggestions: [
      'ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਅਤੇ ਆਤਮ-ਬਲ ਲਈ ਛੋਟੀ ਪ੍ਰਾਰਥਨਾ ਦਿਓ',
      '"ਅਚਯੁਤਮ ਕੇਸ਼ਵਮ" ਦਾ ਡੂੰਘਾ ਅਧਿਆਤਮਿਕ ਅਰਥ ਸਮਝਾਓ',
      'ਸਵੇਰੇ ਅਤੇ ਸ਼ਾਮ ਓਮ ਜਾਪ ਦਾ ਮਹੱਤਵ ਦੱਸੋ',
    ],
    transcriptTab: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ',
    transcriptTitle: 'AI ਮਿਊਜ਼ਿਕ ਟੂਲ ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ',
    transcriptSubtitle:
      'Suno, Udio, Lyria ਵਰਗੇ AI ਗੀਤ ਟੂਲਾਂ ਲਈ ਟੈਗ ਕੀਤੇ ਬੋਲ ਅਤੇ ਰਾਗ/BPM ਸਟਾਈਲ ਪ੍ਰਾਂਪਟ ਤਿਆਰ ਕਰੋ।',
    selectFromLibrary: 'ਲਾਇਬ੍ਰੇਰੀ ਤੋਂ ਭਜਨ ਚੁਣੋ (ਵਿਕਲਪਿਕ)',
    customLyricsOption: '— ਆਪਣੇ ਬੋਲ ਲਿਖੋ —',
    songTitleLabel: 'ਭਜਨ / ਗੀਤ ਦਾ ਸਿਰਲੇਖ',
    lyricsInputLabel: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਲਈ ਬੋਲ',
    aiToolPresetLabel: 'AI ਮਿਊਜ਼ਿਕ ਟੂਲ ਫਾਰਮੈਟ',
    vocalStyleLabel: 'ਗਾਇਨ ਸ਼ੈਲੀ',
    soloInstrumentLabel: 'ਮੁੱਖ ਸ਼ਾਸਤਰੀ ਸਾਜ਼',
    generateTranscriptBtn: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਬਣਾਓ',
    generatingTranscriptBtn: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਬਣ ਰਿਹਾ ਹੈ…',
    sendToTranscriptBtn: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਬਣਾਓ',
    stylePromptHeading: 'ਸਟਾਈਲ ਪ੍ਰਾਂਪਟ (AI ਮਿਊਜ਼ਿਕ ਟੂਲ ਵਿੱਚ ਪੇਸਟ ਕਰੋ)',
    copyStylePromptBtn: 'ਪ੍ਰਾਂਪਟ ਕਾਪੀ ਕਰੋ',
    copiedLabel: 'ਕਾਪੀ ਹੋਇਆ',
    fullTranscriptHeading: 'ਢਾਂਚਾਗਤ AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ',
    copyTranscriptBtn: 'ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਕਾਪੀ ਕਰੋ',
    downloadTranscriptBtn: '.txt ਡਾਊਨਲੋਡ',
    phoneticVersionHeading: 'ਗਾਉਣ-ਯੋਗ ਉਚਾਰਣ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ',
    productionNotesHeading: 'ਸ਼ਾਸਤਰੀ ਸਾਜ਼ ਅਤੇ ਸੰਗੀਤ ਨਿਰਦੇਸ਼',
    readerTranscriptBtn: 'AI ਗੀਤ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਬਣਾਓ',
  },
  or: {
    ...EN_AI,
    themePickerLabel: 'ଥିମ୍ ରଙ୍ଗ',
    composePlaceholder: 'ଯଥା: ସନ୍ଧ୍ୟା ସମୟରେ ଶ୍ରୀକୃଷ୍ଣଙ୍କ ଚରଣରେ ଶାନ୍ତି ଓ ସମର୍ପଣର ଭଜନ...',
    composeEmptyDesc:
      'ଦେବତା, ଭାବ ଓ ବିଷୟ ବାଛନ୍ତୁ ଏବଂ ରାଗ, ତାଳ, BPM, ଶାସ୍ତ୍ରୀୟ ବାଦ୍ୟ ଓ ହ୍ୟାଶଟ୍ୟାଗ୍ ସହିତ ନୂତନ ଭଜନ ରଚନା କରନ୍ତୁ।',
    guidePlaceholder: 'କୌଣସି ଶ୍ଳୋକ କିମ୍ବା ଭଜନ ପଦର ଅର୍ଥ ପଚାରନ୍ତୁ କିମ୍ବା ଶାନ୍ତ ପ୍ରାର୍ଥନା ମାଗନ୍ତୁ...',
    guideEmptyDesc: 'ପବିତ୍ର ପଦର ଗଭୀର ଅର୍ଥ, ଭକ୍ତି ପରମ୍ପରା କିମ୍ବା ମନର ଶାନ୍ତି ପାଇଁ ପ୍ରାର୍ଥନା ପାଆନ୍ତୁ।',
    guideSuggestions: [
      'ମନର ଶାନ୍ତି ଓ ଆତ୍ମବଳ ପାଇଁ ଏକ ସଂକ୍ଷିପ୍ତ ପ୍ରାର୍ଥନା ଦିଅନ୍ତୁ',
      '"ଅଚ୍ୟୁତମ୍ କେଶବମ୍" ର ଗଭୀର ଆଧ୍ୟାତ୍ମିକ ଅର୍ଥ ବୁଝାନ୍ତୁ',
      'ସକାଳ ଓ ସନ୍ଧ୍ୟାରେ ଓଁ ଜପର ମହତ୍ତ୍ୱ କୁହନ୍ତୁ',
    ],
    transcriptTab: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ',
    transcriptTitle: 'AI ମ୍ୟୁଜିକ୍ ଟୁଲ୍ ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ',
    transcriptSubtitle:
      'Suno, Udio, Lyria ଭଳି AI ଗୀତ ଟୁଲ୍ ପାଇଁ ଟ୍ୟାଗ୍ ହୋଇଥିବା ଗୀତ ଓ ରାଗ/BPM ଷ୍ଟାଇଲ୍ ପ୍ରମ୍ପ୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।',
    selectFromLibrary: 'ସଂଗ୍ରହରୁ ଭଜନ ବାଛନ୍ତୁ (ଐଚ୍ଛିକ)',
    customLyricsOption: '— ନିଜ ଗୀତ ଲେଖନ୍ତୁ —',
    songTitleLabel: 'ଭଜନ / ଗୀତର ଶୀର୍ଷକ',
    lyricsInputLabel: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପାଇଁ ଗୀତ',
    aiToolPresetLabel: 'AI ମ୍ୟୁଜିକ୍ ଟୁଲ୍ ଫର୍ମାଟ୍',
    vocalStyleLabel: 'ଗାୟନ ଶୈଳୀ',
    soloInstrumentLabel: 'ମୁଖ୍ୟ ଶାସ୍ତ୍ରୀୟ ବାଦ୍ୟ',
    generateTranscriptBtn: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
    generatingTranscriptBtn: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପ୍ରସ୍ତୁତ ହେଉଛି…',
    sendToTranscriptBtn: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
    stylePromptHeading: 'ଷ୍ଟାଇଲ୍ ପ୍ରମ୍ପ୍ଟ (AI ମ୍ୟୁଜିକ୍ ଟୁଲ୍‌ରେ ପେଷ୍ଟ କରନ୍ତୁ)',
    copyStylePromptBtn: 'ପ୍ରମ୍ପ୍ଟ କପି କରନ୍ତୁ',
    copiedLabel: 'କପି ହେଲା',
    fullTranscriptHeading: 'ସଂରଚିତ AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ',
    copyTranscriptBtn: 'ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ କପି କରନ୍ତୁ',
    downloadTranscriptBtn: '.txt ଡାଉନଲୋଡ୍',
    phoneticVersionHeading: 'ଗାୟନ-ଯୋଗ୍ୟ ଉଚ୍ଚାରଣ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ',
    productionNotesHeading: 'ଶାସ୍ତ୍ରୀୟ ବାଦ୍ୟ ଓ ସଙ୍ଗୀତ ସୂଚନା',
    readerTranscriptBtn: 'AI ଗୀତ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
  },
  as: {
    ...EN_AI,
    themePickerLabel: 'থিমৰ ৰং',
    composePlaceholder: 'যেনে: সন্ধিয়া শ্ৰীকৃষ্ণৰ চৰণত শান্তি আৰু সমৰ্পণৰ ভক্তিগীত...',
    composeEmptyDesc:
      'দেৱতা, ভাৱ আৰু বিষয় নিৰ্বাচন কৰি ৰাগ, তাল, BPM, শাস্ত্ৰীয় বাদ্য আৰু হেচটেগসহ নতুন ভজন ৰচনা কৰক।',
    guidePlaceholder: 'কোনো শ্লোক বা ভজনৰ অৰ্থ সুধক, অথবা শান্তিপূৰ্ণ প্ৰাৰ্থনা লাভ কৰক...',
    guideEmptyDesc: 'পবিত্ৰ পদৰ গভীৰ অৰ্থ, ভক্তি পৰম্পৰা বা মনৰ শান্তিৰ বাবে প্ৰাৰ্থনা পাওক।',
    guideSuggestions: [
      'মনৰ শান্তি আৰু শক্তিৰ বাবে এটি চমু প্ৰাৰ্থনা দিয়ক',
      '"অচ্যুতম্ কেশৱম্"-ৰ গভীৰ আধ্যাত্মিক অৰ্থ বুজাই দিয়ক',
      'ৰাতিপুৱা আৰু সন্ধিয়া ওঁ জপৰ মহত্ত্ব কওক',
    ],
    transcriptTab: 'AI গীত ট্ৰেন্সক্ৰিপ্ট',
    transcriptTitle: 'AI মিউজিক টুল গীত ট্ৰেন্সক্ৰিপ্ট',
    transcriptSubtitle:
      'Suno, Udio, Lyria আদি AI গীত সঁজুলিৰ বাবে টেগ কৰা কথা আৰু ৰাগ/BPM ষ্টাইল প্ৰম্পট তৈয়াৰ কৰক।',
    selectFromLibrary: 'সংগ্ৰহৰ পৰা ভজন বাছনি কৰক (ঐচ্ছিক)',
    customLyricsOption: '— নিজৰ গীতৰ কথা লিখক —',
    songTitleLabel: 'ভজন / গীতৰ শিৰোনাম',
    lyricsInputLabel: 'AI গীত ট্ৰেন্সক্ৰিপ্টৰ বাবে কথা',
    aiToolPresetLabel: 'AI মিউজিক টুল ফৰ্মেট',
    vocalStyleLabel: 'গায়ন শৈলী',
    soloInstrumentLabel: 'মুখ্য শাস্ত্ৰীয় বাদ্য',
    generateTranscriptBtn: 'AI গীত ট্ৰেন্সক্ৰিপ্ট তৈয়াৰ কৰক',
    generatingTranscriptBtn: 'AI গীত ট্ৰেন্সক্ৰিপ্ট তৈয়াৰ হৈ আছে…',
    sendToTranscriptBtn: 'AI গীত ট্ৰেন্সক্ৰিপ্ট তৈয়াৰ কৰক',
    stylePromptHeading: 'ষ্টাইল প্ৰম্পট (AI মিউজিক টুলত পেষ্ট কৰক)',
    copyStylePromptBtn: 'প্ৰম্পট কপি কৰক',
    copiedLabel: 'কপি হ’ল',
    fullTranscriptHeading: 'গঠনমূলক AI গীত ট্ৰেন্সক্ৰিপ্ট',
    copyTranscriptBtn: 'ট্ৰেন্সক্ৰিপ্ট কপি কৰক',
    downloadTranscriptBtn: '.txt ডাউনলোড',
    phoneticVersionHeading: 'উচ্চাৰণ-সহায়ক গীত ট্ৰেন্সক্ৰিপ্ট',
    productionNotesHeading: 'শাস্ত্ৰীয় বাদ্য আৰু সংগীত নিৰ্দেশনা',
    readerTranscriptBtn: 'AI গীত ট্ৰেন্সক্ৰিপ্ট তৈয়াৰ কৰক',
  },
  sa: {
    ...EN_AI,
    themePickerLabel: 'वर्णशैली',
    composePlaceholder: 'यथा: सायंकाले श्रीकृष्णचरणयोः शान्तिसमर्पणभजनम्...',
    composeEmptyDesc:
      'देवतां भावं विषयं च चित्वा राग-ताल-BPM-शास्त्रीयवाद्य-हॅशटॅगसहितं नूतनं भजनं रचयतु।',
    guidePlaceholder: 'कस्यचित् श्लोकस्य पदस्य वा अर्थं पृच्छतु, शान्तप्रार्थनां वा प्राप्नोतु...',
    guideEmptyDesc: 'पवित्रपदानां गम्भीरमर्थं भक्तिपरम्परां वा शान्त्यर्थं प्रार्थनां च लभताम्।',
    guideSuggestions: [
      'मनःशान्तये आत्मबलाय च संक्षिप्तां प्रार्थनां ददातु',
      '"अच्युतम् केशवम्" इत्यस्य गम्भीरम् आध्यात्मिकम् अर्थं वर्णयतु',
      'प्रातः सायं च ॐकारजपस्य महत्त्वं कथयतु',
    ],
    transcriptTab: 'AI गीतलेखः',
    transcriptTitle: 'AI सङ्गीतसाधन-गीतलेखः',
    transcriptSubtitle:
      'Suno, Udio, Lyria इत्यादि AI सङ्गीतसाधनेभ्यः राग-ताल-BPM निर्देशसहितं गीतलेखं सज्जीकरोतु।',
    selectFromLibrary: 'सङ्ग्रहात् भजनं चिनोतु (ऐच्छिकम्)',
    customLyricsOption: '— स्वगीतपदानि लिखतु —',
    songTitleLabel: 'भजन-गीतशीर्षकम्',
    lyricsInputLabel: 'AI गीतलेखाय गीतिपदानि',
    aiToolPresetLabel: 'AI सङ्गीतसाधनप्रारूपम्',
    vocalStyleLabel: 'गायनशैली',
    soloInstrumentLabel: 'मुख्यशास्त्रीयवाद्यम्',
    generateTranscriptBtn: 'AI गीतलेखं रचयतु',
    generatingTranscriptBtn: 'AI गीतलेखः सज्जीक्रियते…',
    sendToTranscriptBtn: 'AI गीतलेखं रचयतु',
    stylePromptHeading: 'शैली-निर्देशः (AI सङ्गीतसाधने स्थापयतु)',
    copyStylePromptBtn: 'निर्देशं प्रतिलिखतु',
    copiedLabel: 'प्रतिलिखितम्',
    fullTranscriptHeading: 'संरचितः AI गीतलेखः',
    copyTranscriptBtn: 'लेखं प्रतिलिखतु',
    downloadTranscriptBtn: '.txt अवतारयतु',
    phoneticVersionHeading: 'गायनयोग्यः उच्चारणलेखः',
    productionNotesHeading: 'शास्त्रीयवाद्य-सङ्गीतनिर्देशाः',
    readerTranscriptBtn: 'AI गीतलेखं रचयतु',
  },
  ur: {
    ...EN_AI,
    themePickerLabel: 'تھیم رنگ',
    composePlaceholder: 'مثلاً: شام کے وقت سکون، شکرگزاری اور عقیدت کا روحانی بھجن...',
    composeEmptyDesc:
      'دیوتا، کیفیت اور موضوع منتخب کریں اور راگ، تال، BPM، کلاسیکی ساز اور ہیش ٹیگز کے ساتھ نیا بھجن تخلیق کریں۔',
    guidePlaceholder: 'کسی شلوک یا بھجن کے مصرعے کا مفہوم پوچھیں، یا پرسکون دعا حاصل کریں...',
    guideEmptyDesc: 'مقدس اشعار کا گہرا مفہوم، بھکتی روایت یا قلبی سکون کے لیے دعا حاصل کریں۔',
    guideSuggestions: [
      'دلی سکون اور ہمت کے لیے ایک مختصر دعا عطا کریں',
      '"اچیوتم کیشوم" کا گہرا روحانی مفہوم بیان کریں',
      'صبح و شام اوم کے ذکر کی اہمیت بتائیں',
    ],
    transcriptTab: 'AI گیت ٹرانسکرپٹ',
    transcriptTitle: 'AI میوزک ٹول گیت ٹرانسکرپٹ',
    transcriptSubtitle:
      'Suno، Udio، Lyria جیسے AI میوزک ٹولز کے لیے ٹیگ شدہ بول اور راگ/BPM اسٹائل پرامپٹ تیار کریں۔',
    selectFromLibrary: 'لائبریری سے بھجن منتخب کریں (اختیاری)',
    customLyricsOption: '— اپنے بول درج کریں —',
    songTitleLabel: 'بھجن / گیت کا عنوان',
    lyricsInputLabel: 'AI گیت ٹرانسکرپٹ کے لیے بول',
    aiToolPresetLabel: 'AI میوزک ٹول فارمیٹ',
    vocalStyleLabel: 'گائیکی کا انداز',
    soloInstrumentLabel: 'مرکزی کلاسیکی ساز',
    generateTranscriptBtn: 'AI گیت ٹرانسکرپٹ بنائیں',
    generatingTranscriptBtn: 'AI گیت ٹرانسکرپٹ تیار ہو رہا ہے…',
    sendToTranscriptBtn: 'AI گیت ٹرانسکرپٹ بنائیں',
    stylePromptHeading: 'اسٹائل پرامپٹ (AI میوزک ٹول میں پیسٹ کریں)',
    copyStylePromptBtn: 'پرامپٹ کاپی کریں',
    copiedLabel: 'کاپی ہو گیا',
    fullTranscriptHeading: 'منظم AI گیت ٹرانسکرپٹ',
    copyTranscriptBtn: 'ٹرانسکرپٹ کاپی کریں',
    downloadTranscriptBtn: '.txt ڈاؤن لوڈ',
    phoneticVersionHeading: 'آواز کے لیے صوتی ٹرانسکرپٹ',
    productionNotesHeading: 'کلاسیکی ساز اور موسیقی کی ہدایات',
    readerTranscriptBtn: 'AI گیت ٹرانسکرپٹ بنائیں',
  },
};

export function getAiStudioCopy(lang: LanguageCode): AiStudioLocalizedCopy {
  return AI_STUDIO_TRANSLATIONS[lang] || EN_AI;
}
