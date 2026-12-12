import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  EyeOff,
  Globe,
  Menu,
  Moon,
  Search,
  Settings,
  Share2,
  Square,
  Sun,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import { shareDevotionalContent } from '../utils/shareUtils';
import { useConnectivityState } from '../pwa/useOnlineStatus';
import {
  DEFAULT_LOGO_URL,
  type Deity,
  type NavSection,
  type SacredBgSelection,
  type SiteBranding,
  type SiteVisibility,
} from '../types';
import {
  getLanguageOption,
  INDIAN_LANGUAGES,
  type LanguageCode,
  type UITranslations,
} from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import { DeitySacredIcon } from '../data/deitySacredSymbols';
import { sacredSpeechReader } from '../utils/sacredSpeechReader';
import venkateswaraStatueImg from '../assets/images/venkateswara_statue_header_1796120373956.jpg';
import brahmaStatueImg from '../assets/images/brahma_statue_header_1796120376122.jpg';
import shivaStatueImg from '../assets/images/shiva_statue_header_1796120375045.jpg';

interface HeaderProps {
  activeSection: NavSection;
  branding: SiteBranding;
  sacredBg: SacredBgSelection;
  language: LanguageCode;
  homeLabel: string;
  onNavigate: (section: NavSection) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onSelectDeity: (deity: Deity) => void;
  onOpenPublish: () => void;
  onOpenSacredIcons: () => void;
  onOpenLogoEditor: () => void;
  onOpenSettings: () => void;
  onOpenGlobalSearch: () => void;
  isOwner: boolean;
  siteVisibility: SiteVisibility;
  onOpenOwnerControls: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  savedCount: number;
  t: UITranslations;
  ext: ExtendedUITranslations;
}

type NavGroupId = 'scriptures' | 'wisdom' | 'studio' | 'sanctuary';
type OpenDropdownId = NavGroupId | 'languages' | null;

const GROUP_SANSKRIT_SUBTITLES: Record<NavGroupId, string> = {
  scriptures: 'भक्ति · शास्त्रम्',
  wisdom: 'व्रत · वैदिक ज्ञानम्',
  studio: 'नाद · सृजनम्',
  sanctuary: 'प्रार्थना · सङ्ग्रहः',
};

function DevotionalTabEmblem({
  kind,
  className = 'w-3.5 h-3.5',
}: {
  kind: 'home' | 'dosha-nivarana' | 'teerthayatra' | NavGroupId;
  className?: string;
}) {
  if (kind === 'home') {
    // Temple Gopuram / Sanctum Kalasha
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 2.5v2" />
        <path d="M7.5 6.5L10 4.5l2.5 2" />
        <path d="M5.5 9.5L10 6.5l4.5 3" />
        <path d="M4 17h12" />
        <path d="M5.5 17v-7.5h9V17" />
        <path d="M8.5 17v-3.5a1.5 1.5 0 0 1 3 0V17" />
      </svg>
    );
  }
  if (kind === 'dosha-nivarana') {
    // Sacred Homa Agni Kunda (Dosha Shanti Fire)
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 3.2c1.9 2.1 2.9 3.7 2.9 5.3a2.9 2.9 0 0 1-5.8 0c0-1.6 1-3.2 2.9-5.3Z" />
        <path d="M4.2 12.2h11.6l-1.4 3.8H5.6l-1.4-3.8Z" />
        <path d="M3 12.2h14" />
        <path d="M7 16h6" />
      </svg>
    );
  }
  if (kind === 'teerthayatra') {
    // Sacred Pilgrimage Kshetra Pin + Gopuram Spire
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 17.5s5.2-4.6 5.2-8.7a5.2 5.2 0 1 0-10.4 0c0 4.1 5.2 8.7 5.2 8.7Z" />
        <path d="M10 6.2v2.4" />
        <path d="M8.2 9.8h3.6" />
        <circle cx="10" cy="8.7" r="1.4" />
      </svg>
    );
  }
  if (kind === 'scriptures') {
    // Sacred Padma (Lotus)
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 4.2c1.8 2.4 2.4 5 2.4 7.3 0 1.9-1.1 3.3-2.4 3.8-1.3-.5-2.4-1.9-2.4-3.8 0-2.3.6-4.9 2.4-7.3Z" />
        <path d="M7.6 14.8C4.8 14.3 3 12 2.8 9.2c2.2.4 4.1 1.6 5.1 3.4" />
        <path d="M12.4 14.8c2.8-.5 4.6-2.8 4.8-5.6-2.2.4-4.1 1.6-5.1 3.4" />
        <path d="M5 16.5h10" />
      </svg>
    );
  }
  if (kind === 'wisdom') {
    // Sacred Temple Bell (Ghanta)
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 2.5v2" />
        <circle cx="10" cy="5.2" r="1" />
        <path d="M6.2 10.5a3.8 3.8 0 0 1 7.6 0c0 2.4.8 3.7 1.7 4.5H4.5c.9-.8 1.7-2.1 1.7-4.5Z" />
        <path d="M8.5 15a1.5 1.5 0 0 0 3 0" />
      </svg>
    );
  }
  if (kind === 'studio') {
    // Sacred Diya Lamp Flame (Nada & Jyoti)
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M10 3.2c1.6 1.8 2.2 3.2 2.2 4.4a2.2 2.2 0 1 1-4.4 0c0-1.2.6-2.6 2.2-4.4Z" />
        <path d="M3.2 12c1.8 3.2 4.2 4.5 6.8 4.5s5-1.3 6.8-4.5c-2.2.7-4.5 1-6.8 1s-4.6-.3-6.8-1Z" />
      </svg>
    );
  }
  // Sacred Kalasha / Devotional Sanctuary Heart-Lotus
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 5.2h5" />
      <path d="M8.3 5.2v2c-2.1.9-3.3 2.7-3.3 4.8 0 2.7 2.2 4.8 5 4.8s5-2.1 5-4.8c0-2.1-1.2-3.9-3.3-4.8v-2" />
      <path d="M10 3v2.2" />
      <path d="M8.2 3.8L10 5.2l1.8-1.4" />
    </svg>
  );
}

const GROUP_LABELS_BY_LANG: Partial<
  Record<LanguageCode, Record<NavGroupId | 'languages', string>>
> = {
  en: {
    scriptures: 'Bhajans & Gita',
    wisdom: 'Vedic Wisdom',
    studio: 'Studio & AI',
    sanctuary: 'My Sanctuary',
    languages: 'Languages',
  },
  hi: {
    scriptures: 'भजन व गीता',
    wisdom: 'वैदिक ज्ञान',
    studio: 'स्टूडियो व AI',
    sanctuary: 'मेरा संग्रह',
    languages: 'भाषाएँ',
  },
  te: {
    scriptures: 'భజనలు & గీత',
    wisdom: 'వైదిక జ్ఞానం',
    studio: 'స్టూడియో & AI',
    sanctuary: 'నా సంగ్రహం',
    languages: 'భాషలు',
  },
  ta: {
    scriptures: 'பஜனை & கீதை',
    wisdom: 'வேத ஞானம்',
    studio: 'ஸ்டுடியோ & AI',
    sanctuary: 'என் தொகுப்பு',
    languages: 'மொழிகள்',
  },
  kn: {
    scriptures: 'ಭಜನೆ & ಗೀತೆ',
    wisdom: 'ವೈದಿಕ ಜ್ಞಾನ',
    studio: 'ಸ್ಟುಡಿಯೋ & AI',
    sanctuary: 'ನನ್ನ ಸಂಗ್ರಹ',
    languages: 'ಭಾಷೆಗಳು',
  },
  ml: {
    scriptures: 'ഭജന & ഗീത',
    wisdom: 'വൈദിക ജ്ഞാനം',
    studio: 'സ്റ്റുഡിയോ & AI',
    sanctuary: 'എന്റെ ശേഖരം',
    languages: 'ഭാഷകൾ',
  },
  mr: {
    scriptures: 'भजने व गीता',
    wisdom: 'वैदिक ज्ञान',
    studio: 'स्टुडिओ व AI',
    sanctuary: 'माझा संग्रह',
    languages: 'भाषा',
  },
  gu: {
    scriptures: 'ભજન અને ગીતા',
    wisdom: 'વૈદિક જ્ઞાન',
    studio: 'સ્ટુડિયો અને AI',
    sanctuary: 'મારો સંગ્રહ',
    languages: 'ભાષાઓ',
  },
  bn: {
    scriptures: 'ভজন ও গীতা',
    wisdom: 'বৈদিক জ্ঞান',
    studio: 'স্টুডিও ও AI',
    sanctuary: 'আমার সংগ্রহ',
    languages: 'ভাষা',
  },
  pa: {
    scriptures: 'ਭਜਨ ਤੇ ਗੀਤਾ',
    wisdom: 'ਵੈਦਿਕ ਗਿਆਨ',
    studio: 'ਸਟੂਡੀਓ ਤੇ AI',
    sanctuary: 'ਮੇਰਾ ਸੰਗ੍ਰਹਿ',
    languages: 'ਭਾਸ਼ਾਵਾਂ',
  },
  or: {
    scriptures: 'ଭଜନ ଓ ଗୀତା',
    wisdom: 'ବୈଦିକ ଜ୍ଞାନ',
    studio: 'ଷ୍ଟୁଡିଓ ଓ AI',
    sanctuary: 'ମୋ ସଂଗ୍ରହ',
    languages: 'ଭାଷା',
  },
  as: {
    scriptures: 'ভজন ও গীতা',
    wisdom: 'বৈদিক জ্ঞান',
    studio: 'ষ্টুডিঅ’ ও AI',
    sanctuary: 'মোৰ সংগ্ৰহ',
    languages: 'ভাষা',
  },
  sa: {
    scriptures: 'भजनगीता',
    wisdom: 'वैदिकज्ञानम्',
    studio: 'सृजनम् · AI',
    sanctuary: 'मम सङ्ग्रहः',
    languages: 'भाषाः',
  },
  ur: {
    scriptures: 'بھجن و گیتا',
    wisdom: 'ویدک حکمت',
    studio: 'اسٹوڈیو و AI',
    sanctuary: 'میرا مجموعہ',
    languages: 'زبانیں',
  },
};

const LANGUAGE_CATEGORIES: Array<{
  id: string;
  label: string;
  codes: LanguageCode[];
}> = [
  {
    id: 'classical',
    label: 'Classical & Global',
    codes: ['en', 'sa'],
  },
  {
    id: 'south',
    label: 'South Indian',
    codes: ['te', 'ta', 'kn', 'ml'],
  },
  {
    id: 'north-east-west',
    label: 'North, West & East Indian',
    codes: ['hi', 'mr', 'gu', 'bn', 'pa', 'or', 'as', 'ur'],
  },
  {
    id: 'south-se-asia',
    label: 'South & Southeast Asia',
    codes: ['ne', 'si', 'id', 'ms', 'th', 'vi', 'tl'],
  },
  {
    id: 'east-asia',
    label: 'East Asia',
    codes: ['zh', 'zh-TW', 'ja', 'ko'],
  },
  {
    id: 'europe-americas',
    label: 'Europe & Americas',
    codes: ['es', 'fr', 'de', 'pt', 'it', 'ru', 'nl', 'pl', 'uk', 'el', 'sv', 'tr'],
  },
  {
    id: 'middle-east-africa',
    label: 'Middle East & Africa',
    codes: ['ar', 'fa', 'he', 'sw', 'am'],
  },
];

const BRAHMA_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Lord Brahma',
  hi: 'भगवान ब्रह्मा',
  te: 'శ్రీ బ్రహ్మదేవుడు',
  ta: 'ஸ்ரீ பிரம்மா',
  kn: 'ಶ್ರೀ ಬ್ರಹ್ಮದೇವ',
  ml: 'ശ്രീ ബ്രഹ്മാവ്',
  mr: 'भगवान ब्रह्मा',
  gu: 'ભગવાન બ્રહ્મા',
  bn: 'ভগবান ব্রহ্মা',
  pa: 'ਭਗਵਾਨ ਬ੍ਰਹਮਾ',
  or: 'ଭଗବାନ ବ୍ରହ୍ମା',
  as: 'ভগৱান ব্ৰহ্মা',
  sa: 'श्रीब्रह्मदेवः',
  ur: 'بھگوان برہما',
};

const VISUALIZER_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Visualizer',
  hi: 'विज़ुअलाइज़र',
  te: 'విజువలైజర్',
  ta: 'காட்சிப்படுத்தி',
  kn: 'ವಿಜುವಲೈಸರ್',
  ml: 'വിഷ്വലൈസർ',
  mr: 'व्हिज्युअलायझर',
  gu: 'વિઝ્યુઅલાઇઝર',
  bn: 'ভিজ্যুয়ালাইজার',
  pa: 'ਵਿਜ਼ੂਅਲਾਈਜ਼ਰ',
  or: 'ଭିଜୁଆଲାଇଜର୍',
  as: 'ভিজুৱেলাইজাৰ',
  sa: 'नाददर्शकः',
  ur: 'ویژولائزر',
};

const GITA_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Bhagavad Gita',
  hi: 'भगवद्गीता',
  te: 'భగవద్గీత',
  ta: 'பகவத் கீதை',
  kn: 'ಭಗವದ್ಗೀತೆ',
  ml: 'ഭഗവദ്ഗീത',
  mr: 'भगवद्गीता',
  gu: 'ભગવદ્ગીતા',
  bn: 'ভগবদ্গীতা',
  pa: 'ਭਗਵਦ ਗੀਤਾ',
  or: 'ଭଗବଦ୍ଗୀତା',
  as: 'ভগৱদ্গীতা',
  sa: 'भगवद्गीता',
  ur: 'بھگود گیتا',
};

const ITIHASA_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Ramayana, Mahabharata & Epics',
  hi: 'रामायण, महाभारत व महाकाव्य',
  te: 'రామాయణం, మహాభారతం & ఇతిహాసాలు',
  ta: 'ராமாயணம், மகாபாரதம் & இதிகாசங்கள்',
  kn: 'ರಾಮಾಯಣ, ಮಹಾಭಾರತ & ಮಹಾಕಾವ್ಯಗಳು',
  ml: 'രാമായണം, മഹാഭാരതം & ഇതിഹാസങ്ങൾ',
  mr: 'रामायण, महाभारत व महाकाव्ये',
  gu: 'રામાયણ, મહાભારત અને મહાકાવ્યો',
  bn: 'রামায়ণ, মহাভারত ও মহাকাব্য',
  pa: 'ਰਾਮਾਇਣ, ਮਹਾਭਾਰਤ ਤੇ ਮਹਾਕਾਵਿ',
  or: 'ରାମାୟଣ, ମହାଭାରତ ଓ ମହାକାବ୍ୟ',
  as: 'ৰামায়ণ, মহাভাৰত আৰু মহাকাব্য',
  sa: 'रामायणं महाभारतं महाकाव्यानि च',
  ur: 'رامائن، مہابھارت اور مہاکاویہ',
};

const VEDAS_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Vedas, Upanishads & Puranas',
  hi: 'वेद, उपनिषद, पुराण व शास्त्र',
  te: 'వేదాలు, ఉపనిషత్తులు & పురాణాలు',
  ta: 'வேதங்கள், உபநிஷத் & புராணங்கள்',
  kn: 'ವೇದ, ಉಪನಿಷತ್ & ಪುರಾಣಗಳು',
  ml: 'വേദങ്ങൾ, ഉപനിഷത്ത് & പുരാണങ്ങൾ',
  mr: 'वेद, उपनिषदे, पुराणे व शास्त्रे',
  gu: 'વેદ, ઉપનિષદ, પુરાણ અને શાસ્ત્રો',
  bn: 'বেদ, উপনিষদ, পুরাণ ও শাস্ত্র',
  pa: 'ਵੇਦ, ਉਪਨਿਸ਼ਦ, ਪੁਰਾਣ ਤੇ ਸ਼ਾਸਤਰ',
  or: 'ବେଦ, ଉପନିଷଦ, ପୁରାଣ ଓ ଶାସ୍ତ୍ର',
  as: 'বেদ, উপনিষদ, পুৰাণ ও শাস্ত্ৰ',
  sa: 'वेदाः उपनिषदः पुराणानि शास्त्राणि',
  ur: 'وید، اپنشد، پران اور شاستر',
};

const VRATHAM_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'All Gods Vratham & Pooja',
  hi: 'सर्व देव व्रत व पूजा विधान',
  te: 'సకల దేవతల వ్రత పూజా విధానం',
  ta: 'அனைத்து தெய்வ விரதம் & பூஜை',
  kn: 'ಸಕಲ ದೇವತಾ ವ್ರತ ಪೂಜಾ ವಿಧಾನ',
  ml: 'സർവ്വ ദേവതാ വ്രത പൂജാ വിധാനം',
  mr: 'सर्व देव व्रत व पूजा विधान',
  gu: 'સર્વ દેવ વ્રત અને પૂજા વિધાન',
  bn: 'সর্ব দেব ব্রত ও পূজা বিধান',
  pa: 'ਸਰਬ ਦੇਵ ਵਰਤ ਤੇ ਪੂਜਾ ਵਿਧਾਨ',
  or: 'ସର୍ବ ଦେବ ବ୍ରତ ଓ ପୂଜା ବିଧାନ',
  as: 'সৰ্ব দেৱ ব্ৰত আৰু পূজা বিধান',
  sa: 'सर्वदेव व्रतपूजाविधानम्',
  ur: 'تمام دیوتا ورت اور پوجا ودھان',
};

const KUNDALI_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Kundali Matching (36 Gunas)',
  hi: 'कुंडली मिलान (36 गुण)',
  te: 'కుండలి పొంతన (36 గుణాలు)',
  ta: 'ஜாதகப் பொருத்தம் (36 குணங்கள்)',
  kn: 'ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ (36 ಗುಣಗಳು)',
  ml: 'ജാതക പൊരുത്തം (36 ഗുണങ്ങൾ)',
  mr: 'कुंडली जुळवणी (36 गुण)',
  gu: 'કુંડળી મિલાન (36 ગુણ)',
  bn: 'কুণ্ডলী মিলন (36 গুণ)',
  pa: 'ਕੁੰਡਲੀ ਮਿਲਾਨ (36 ਗੁਣ)',
  or: 'କୁଣ୍ଡଳୀ ମିଳନ (36 ଗୁଣ)',
  as: 'কুণ্ডলী মিলন (36 গুণ)',
  sa: 'अष्टकूट कुण्डलीमिलानम्',
  ur: 'کنڈلی ملان (36 گن)',
};

const MUKOTI_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Mukoti Devatalu (33 Koti & Vamsham)',
  hi: 'मुकोटि देवता (33 कोटि व वंशम)',
  te: 'ముక్కోటి దేవతలు (33 కోటి & వంశం)',
  ta: 'முக்கோடி தேவர்கள் (33 கோடி & வம்சம்)',
  kn: 'ಮುಕ್ಕೋಟಿ ದೇವತೆಗಳು (33 ಕೋಟಿ & ವಂಶ)',
  ml: 'മുക്കോടി ദേവതകൾ (33 കോടി & വംശം)',
  mr: 'मुकोटी देवता (३३ कोटी व वंशम)',
  gu: 'મુકોટિ દેવતાઓ (૩૩ કોટિ અને વંશ)',
  bn: 'মুকোটি দেবতা (৩৩ কোটি ও বংশ)',
  pa: 'ਮੁਕੋਟੀ ਦੇਵਤੇ (33 ਕੋਟੀ ਤੇ ਵੰਸ਼)',
  or: 'ମୁକୋଟି ଦେବତା (୩୩ କୋଟି ଓ ବଂଶ)',
  as: 'মুকোটি দেৱতা (৩৩ কোটি ও বংশ)',
  sa: 'त्रयस्त्रिंशत् कोटि देवताः (वंशवली)',
  ur: 'مکوٹی دیوتا (33 کروڑ و نسب)',
};

const PLAYLISTS_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Playlists',
  hi: 'प्लेलिस्ट',
  te: 'ప్లేలిస్ట్‌లు',
  ta: 'பட்டியல்கள்',
  kn: 'ಪ್ಲೇಲಿಸ್ಟ್',
  ml: 'പ്ലേലിസ്റ്റ്',
  mr: 'प्लेलिस्ट',
  gu: 'પ્લેલિસ્ટ',
  bn: 'প্লেলিস্ট',
  pa: 'ਪਲੇਲਿਸਟ',
  or: 'ପ୍ଲେଲିଷ୍ଟ',
  as: 'প্লেলিষ্ট',
  sa: 'सङ्ग्रहसूची',
  ur: 'پلے لسٹ',
};

const AI_STUDIO_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'AI Creator',
  hi: 'AI सृजक',
  te: 'AI సృష్టి',
  ta: 'AI படைப்பு',
  kn: 'AI ಸೃಷ್ಟಿ',
  ml: 'AI സൃഷ്ടി',
  mr: 'AI सृजन',
  gu: 'AI સર્જન',
  bn: 'AI সৃষ্টি',
  pa: 'AI ਸਿਰਜਕ',
  or: 'AI ସୃଷ୍ଟି',
  as: 'AI সৃষ্টি',
  sa: 'AI रचना',
  ur: 'AI تخلیق',
};

const DOSHA_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Dosha Nivarana',
  hi: 'दोष निवारण',
  te: 'దోష నివారణ',
  ta: 'தோஷ நிவாரணம்',
  kn: 'ದೋಷ ನಿವಾರಣೆ',
  ml: 'ദോഷ നിവാരണം',
  mr: 'दोष निवारण',
  gu: 'દોષ નિવારણ',
  bn: 'দোষ নিবারণ',
  pa: 'ਦੋਸ਼ ਨਿਵਾਰਣ',
  or: 'ଦୋଷ ନିବାରଣ',
  as: 'দোষ নিবাৰণ',
  sa: 'दोषनिवारणम्',
  ur: 'دوش نوارن',
};

const TEERTHAYATRA_NAV_LABEL_BY_LANG: Partial<Record<LanguageCode, string>> = {
  en: 'Teerthayatra',
  hi: 'तीर्थयात्रा',
  te: 'తీర్థయాత్ర',
  ta: 'தீர்த்தயாத்திரை',
  kn: 'ತೀರ್ಥಯಾತ್ರೆ',
  ml: 'തീർത്ഥയാത്ര',
  mr: 'तीर्थयात्रा',
  gu: 'તીર્થયાત્રા',
  bn: 'তীর্থযাত্রা',
  pa: 'ਤੀਰਥ ਯਾਤਰਾ',
  or: 'ତୀର୍ଥଯାତ୍ରା',
  as: 'তীৰ্থযাত্ৰা',
  sa: 'तीर्थयात्रा',
  ur: 'تیرتھ یاترا',
};

interface HeaderStatueSpec {
  id: 'venkateswara' | 'brahma' | 'shiva';
  image: string;
  deityLink: Deity;
  fallbackIconDeity: Deity;
  mantraSanskrit: string;
  mantraTranslit: string;
  epithet: string;
}

const HEADER_STATUES: Record<'venkateswara' | 'brahma' | 'shiva', HeaderStatueSpec> = {
  venkateswara: {
    id: 'venkateswara',
    image: venkateswaraStatueImg,
    deityLink: 'Venkateswara',
    fallbackIconDeity: 'Venkateswara',
    mantraSanskrit: 'ॐ नमो वेङ्कटेशाय । गोविन्दा गोविन्दा ॥',
    mantraTranslit: 'Om Namo Venkatesaya · Preserver & Sovereign of Tirumala',
    epithet: 'Tirumala Srinivasa',
  },
  brahma: {
    id: 'brahma',
    image: brahmaStatueImg,
    deityLink: 'Gayatri',
    fallbackIconDeity: 'Gayatri',
    mantraSanskrit: 'ॐ वेदात्मने विद्महे हिरण्यगर्भाय धीमहि । तन्नो ब्रह्म प्रचोदयात् ॥',
    mantraTranslit: 'Om Vedatmane Vidmahe · Creator & Keeper of the Four Vedas',
    epithet: 'Chaturmukha Brahma',
  },
  shiva: {
    id: 'shiva',
    image: shivaStatueImg,
    deityLink: 'Shiva',
    fallbackIconDeity: 'Shiva',
    mantraSanskrit: 'ॐ नमः शिवाय । हर हर महादेव शम्भो ॥',
    mantraTranslit: 'Om Namah Shivaya · Supreme Meditator & Mahadeva',
    epithet: 'Kailasa Mahadeva',
  },
};

export function Header({
  activeSection,
  branding,
  sacredBg,
  language,
  homeLabel,
  onNavigate,
  onChangeLanguage,
  onSelectDeity,
  onOpenPublish,
  onOpenSacredIcons,
  onOpenLogoEditor,
  onOpenSettings,
  onOpenGlobalSearch,
  isOwner,
  siteVisibility,
  onOpenOwnerControls,
  darkMode,
  onToggleDarkMode,
  savedCount,
  t,
  ext,
}: HeaderProps) {
  const { forcedOffline } = useConnectivityState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdownId>(null);
  const [languageSearch, setLanguageSearch] = useState('');
  const [darshanId, setDarshanId] = useState<'venkateswara' | 'brahma' | 'shiva' | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isChantingDarshan, setIsChantingDarshan] = useState(false);
  const [headerShareState, setHeaderShareState] = useState<'idle' | 'shared' | 'copied'>('idle');
  const navContainerRef = useRef<HTMLElement | null>(null);

  const handleHeaderShare = async () => {
    const res = await shareDevotionalContent({
      title: `${ext.siteName} — ${ext.sanatanaDharma}`,
      text: 'Explore 36 Gods & Goddesses, Bhajans, 40 India Temples, Vastu, Dosha Remedies, Scriptures & Indian Classical Solo Instruments',
      url: window.location.href,
    });
    if (res === 'shared' || res === 'copied') {
      setHeaderShareState(res);
      window.setTimeout(() => setHeaderShareState('idle'), 2200);
    }
  };

  void sacredBg;
  const wCopy = getWellnessAndReaderCopy(language);
  const groupLabels = GROUP_LABELS_BY_LANG[language] ?? GROUP_LABELS_BY_LANG.en!;
  const activeLangOption = getLanguageOption(language);
  const doshaTabLabel = DOSHA_NAV_LABEL_BY_LANG[language] || 'Dosha Nivarana';
  const teerthayatraTabLabel =
    TEERTHAYATRA_NAV_LABEL_BY_LANG[language] || 'Teerthayatra';

  const normalizedLangQuery = languageSearch.trim().toLowerCase();
  const filteredLanguageCategories = LANGUAGE_CATEGORIES.map((cat) => {
    const matchedCodes = cat.codes.filter((code) => {
      if (!normalizedLangQuery) return true;
      const opt = INDIAN_LANGUAGES.find((l) => l.code === code);
      if (!opt) return false;
      return (
        opt.name.toLowerCase().includes(normalizedLangQuery) ||
        opt.nativeName.toLowerCase().includes(normalizedLangQuery) ||
        opt.code.toLowerCase().includes(normalizedLangQuery) ||
        cat.label.toLowerCase().includes(normalizedLangQuery)
      );
    });
    return { ...cat, codes: matchedCodes };
  }).filter((cat) => cat.codes.length > 0);

  useEffect(() => {
    if (!openDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const navGroups: Array<{
    id: NavGroupId;
    label: string;
    items: Array<{ id: NavSection; label: string; description: string }>;
  }> = [
    {
      id: 'scriptures',
      label: groupLabels.scriptures,
      items: [
        {
          id: 'library',
          label: t.navLibrary,
          description: 'Curated & community God bhajans, stotras & aartis',
        },
        {
          id: 'deities',
          label: t.navDeities,
          description: 'Explore sacred hymns organized by deity',
        },
        {
          id: 'mukoti-devatalu',
          label: MUKOTI_NAV_LABEL_BY_LANG[language] || 'Mukoti Devatalu (33 Koti & Vamsham)',
          description: 'All 33 Koti Devatas (12 Adityas, 11 Rudras, 8 Vasus, 2 Ashwinis), Father/Mother Vamsham & Cosmic Interlinks',
        },
        {
          id: 'bhagavad-gita',
          label: GITA_NAV_LABEL_BY_LANG[language] || 'Bhagavad Gita',
          description: '18 illustrated shlokas & classical sacred paintings',
        },
        {
          id: 'itihasas-epics',
          label: ITIHASA_NAV_LABEL_BY_LANG[language] || 'Ramayana, Mahabharata & Epics',
          description: 'Complete 7-Kanda Ramayana, 18-Parva Mahabharata & 8 Great Epics',
        },
        {
          id: 'vedas-scriptures',
          label: VEDAS_NAV_LABEL_BY_LANG[language] || 'Vedas, Upanishads & Puranas',
          description: 'All 4 Vedas, 108 Upanishads, 18 Mahapuranas & 26 Shastras',
        },
        {
          id: 'collections',
          label: t.navCollections,
          description: 'Morning, evening aarti & meditation mood collections',
        },
      ],
    },
    {
      id: 'wisdom',
      label: groupLabels.wisdom,
      items: [
        {
          id: 'vratham-pooja',
          label: VRATHAM_NAV_LABEL_BY_LANG[language] || 'All Gods Vratham & Pooja',
          description: '18 Gods 16-step Shodashopachara Pooja, Samagri & Vratha Kathas',
        },
        {
          id: 'rasi-phalalu',
          label: wCopy.navRasiPhalalu,
          description: 'Rasi & Nakshatra calculator, Japa Mala (108), Panchangam, numerology & gemstones',
        },
        {
          id: 'kundali-matching',
          label: KUNDALI_NAV_LABEL_BY_LANG[language] || 'Kundali Matching (36 Gunas)',
          description: 'Full 36-Guna Ashta Koota, Manglik Dosha & Vedic Birth Charts',
        },
        {
          id: 'dosha-nivarana',
          label: doshaTabLabel,
          description: 'Vedic Doshas, Shanti Pujas, Homams & Dosha Nivarana Temples',
        },
        {
          id: 'vastu-shastra',
          label: 'Vastu Shastra Guide & Solutions',
          description: '9-zone Mandala, Home Vastu Audit, Plot-to-Griha-Pravesh & non-demolition remedies',
        },
        {
          id: 'vedic-medicine',
          label: wCopy.navVedicMedicine,
          description: 'Ayurvedic home remedies & natural wellness',
        },
        {
          id: 'yoga-mudras',
          label: wCopy.navYogaMudras,
          description: 'Guided yoga postures, pranayama & hand mudras',
        },
      ],
    },
    {
      id: 'studio',
      label: groupLabels.studio,
      items: [
        {
          id: 'ai-studio',
          label: AI_STUDIO_NAV_LABEL_BY_LANG[language] || 'AI Creator',
          description: 'Compose custom bhajans, Sanskrit chants & song scripts',
        },
        {
          id: 'visualizer',
          label: VISUALIZER_NAV_LABEL_BY_LANG[language] || 'Visualizer',
          description: 'Audio-reactive Mandalas, Sri Yantra & animated Om',
        },
      ],
    },
    {
      id: 'sanctuary',
      label: groupLabels.sanctuary,
      items: [
        {
          id: 'playlists',
          label: PLAYLISTS_NAV_LABEL_BY_LANG[language] || 'Playlists',
          description: 'Morning Chants, Evening Aarti & custom playlists',
        },
        {
          id: 'saved',
          label:
            savedCount > 0 ? `${t.navSaved} (${savedCount})` : t.navSaved,
          description: 'Your personal bookmarked bhajans & mantras',
        },
      ],
    },
  ];

  const getStatueDisplayName = (id: 'venkateswara' | 'brahma' | 'shiva') => {
    if (id === 'venkateswara') return t.deities.Venkateswara;
    if (id === 'shiva') return t.deities.Shiva;
    return BRAHMA_LABEL_BY_LANG[language] || 'Lord Brahma';
  };

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleLanguagePick = (code: LanguageCode) => {
    onChangeLanguage(code);
    setLanguageSearch('');
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleToggleDarshanMantra = (spec: HeaderStatueSpec) => {
    const sourceId = `header-darshan-${spec.id}`;
    const snap = sacredSpeechReader.getSnapshot();
    if (snap.isActive && snap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      setIsChantingDarshan(false);
      return;
    }
    setIsChantingDarshan(true);
    sacredSpeechReader.readText({
      sourceId,
      title: getStatueDisplayName(spec.id),
      text: spec.mantraSanskrit,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleCelestialMantra = (body: 'surya' | 'chandra') => {
    const sourceId = `header-celestial-${body}`;
    const snap = sacredSpeechReader.getSnapshot();
    if (snap.isActive && snap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const isSurya = body === 'surya';
    sacredSpeechReader.readText({
      sourceId,
      title: isSurya ? 'Lord Surya Narayana' : 'Lord Chandra Deva',
      text: isSurya
        ? 'ॐ घृणि सूर्याय नमः । आदित्यहृदयम् पुण्यम् ॥'
        : 'ॐ सोमाय नमः । ॐ श्रीं चन्द्रमसे नमः ॥',
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const activeDarshan = darshanId ? HEADER_STATUES[darshanId] : null;

  return (
    <>
      {/* Sacred Trimurti Header Sanctuary Band: Left Corner Venkateswara · Center Brahma · Right Corner Shiva */}
      <div className="relative z-30 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-gradient-to-b from-[#EFE7D7] via-[#F6F1E6] to-[#F9F6F0] dark:from-[#1C1712] dark:via-[#17130F] dark:to-[#141210]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Header Corner: Lord Venkateswara Statue */}
          <button
            type="button"
            onClick={() => {
              setIsChantingDarshan(false);
              setDarshanId('venkateswara');
            }}
            aria-label={`${getStatueDisplayName('venkateswara')} Darshan`}
            className="group flex items-center gap-2 sm:gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
          >
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-[70px] md:h-[70px] rounded-xl overflow-hidden border border-[#C69338]/70 dark:border-[#D9A74A]/60 bg-[#231B13] shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
              {!failedImages.venkateswara ? (
                <img
                  src={venkateswaraStatueImg}
                  alt={`${getStatueDisplayName('venkateswara')} temple statue`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, venkateswara: true }))
                  }
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
                  <DeitySacredIcon deity="Venkateswara" className="w-7 h-7" />
                </div>
              )}
            </div>
            <div className="hidden md:block min-w-0">
              <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors whitespace-nowrap leading-tight">
                {getStatueDisplayName('venkateswara')}
              </p>
              <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] whitespace-nowrap">
                ॐ नमो वेङ्कटेशाय
              </p>
            </div>
          </button>

          {/* Glowing Sacred Surya (Sun) — Between Venkateswara & Brahma */}
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span
              aria-hidden="true"
              className="hidden xl:block h-px w-10 bg-gradient-to-r from-transparent via-[#D97706]/55 to-[#F59E0B]/25"
            />
            <button
              type="button"
              onClick={() => handleToggleCelestialMantra('surya')}
              title="Lord Surya Narayana — Click to chant Om Ghrini Suryaya Namah"
              aria-label="Glowing Sacred Sun — Chant Surya Mantra"
              className="group relative flex flex-col items-center justify-center p-1.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-amber-400/25 dark:bg-amber-400/20 blur-md group-hover:bg-amber-400/40 transition-colors"
              />
              <svg
                viewBox="0 0 64 64"
                className="relative w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 surya-celestial-glow"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="suryaCoreGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF7D6" />
                    <stop offset="45%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </radialGradient>
                </defs>
                {/* 12 Sacred Solar Rays (Dwadasa Aditya) */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <polygon
                    key={i}
                    points="32,3 29.2,13 34.8,13"
                    fill="#F59E0B"
                    transform={`rotate(${i * 30} 32 32)`}
                  />
                ))}
                <circle
                  cx="32"
                  cy="32"
                  r="14"
                  fill="url(#suryaCoreGrad)"
                  stroke="#FDE68A"
                  strokeWidth="1.5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="9.5"
                  fill="none"
                  stroke="#FFFBEB"
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
              </svg>
              <span className="hidden sm:block mt-0.5 text-[10px] font-medium tracking-wider uppercase text-[#B45309] dark:text-[#FBBF24] whitespace-nowrap">
                Surya
              </span>
            </button>
            <span
              aria-hidden="true"
              className="hidden xl:block h-px w-10 bg-gradient-to-l from-transparent via-[#D97706]/55 to-[#F59E0B]/25"
            />
          </div>

          {/* Center Header Crown: Lord Brahma Statue */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => {
                setIsChantingDarshan(false);
                setDarshanId('brahma');
              }}
              aria-label={`${getStatueDisplayName('brahma')} Darshan`}
              className="group flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
            >
              <div className="relative w-14 h-14 sm:w-[68px] sm:h-[68px] md:w-[76px] md:h-[76px] rounded-xl overflow-hidden border border-[#C69338]/80 dark:border-[#E0B054]/70 bg-[#231B13] shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
                {!failedImages.brahma ? (
                  <img
                    src={brahmaStatueImg}
                    alt={`${getStatueDisplayName('brahma')} temple statue`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, brahma: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
                    <DeitySacredIcon deity="Gayatri" className="w-7 h-7" />
                  </div>
                )}
              </div>
              <div className="text-center sm:text-left">
                <p className="font-serif text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors whitespace-nowrap leading-tight">
                  {getStatueDisplayName('brahma')}
                </p>
                <p className="hidden sm:block mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] whitespace-nowrap">
                  ॐ ब्रह्मणे नमः
                </p>
              </div>
            </button>
          </div>

          {/* Glowing Sacred Chandra (Moon) — Between Brahma & Shiva */}
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span
              aria-hidden="true"
              className="hidden xl:block h-px w-10 bg-gradient-to-r from-transparent via-[#94A3B8]/55 to-[#CBD5E1]/25"
            />
            <button
              type="button"
              onClick={() => handleToggleCelestialMantra('chandra')}
              title="Lord Chandra Deva — Click to chant Om Somaya Namah"
              aria-label="Glowing Sacred Moon — Chant Chandra Mantra"
              className="group relative flex flex-col items-center justify-center p-1.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-sky-300/25 dark:bg-blue-300/20 blur-md group-hover:bg-sky-300/40 transition-colors"
              />
              <svg
                viewBox="0 0 64 64"
                className="relative w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 chandra-celestial-glow"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="chandraMoonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#DBEAFE" />
                    <stop offset="100%" stopColor="#93C5FD" />
                  </linearGradient>
                </defs>
                {/* Luminous Sacred Crescent Moon */}
                <path
                  d="M41.5 14.5C31.2 15.8 24.4 25.1 26.2 35.4C27.8 44.6 35.8 51.1 45 50.8C36.6 56.1 25.2 54.4 18.8 46.5C11.9 38 13.1 25.5 21.6 18.6C27.4 13.9 34.8 12.7 41.5 14.5Z"
                  fill="url(#chandraMoonGrad)"
                  stroke="#93C5FD"
                  strokeWidth="1.25"
                />
                {/* Accompanying Nakshatra Stars */}
                <path
                  d="M45 19L46.4 22.6L50 24L46.4 25.4L45 29L43.6 25.4L40 24L43.6 22.6Z"
                  fill="#F8FAFC"
                />
                <circle cx="51" cy="34" r="1.8" fill="#E0F2FE" />
                <circle cx="38" cy="31" r="1.3" fill="#BAE6FD" />
              </svg>
              <span className="hidden sm:block mt-0.5 text-[10px] font-medium tracking-wider uppercase text-[#475569] dark:text-[#BAE6FD] whitespace-nowrap">
                Chandra
              </span>
            </button>
            <span
              aria-hidden="true"
              className="hidden xl:block h-px w-10 bg-gradient-to-l from-transparent via-[#94A3B8]/55 to-[#CBD5E1]/25"
            />
          </div>

          {/* Right Header Corner: Lord Shiva Statue */}
          <button
            type="button"
            onClick={() => {
              setIsChantingDarshan(false);
              setDarshanId('shiva');
            }}
            aria-label={`${getStatueDisplayName('shiva')} Darshan`}
            className="group flex items-center gap-2 sm:gap-3 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
          >
            <div className="hidden md:block min-w-0">
              <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors whitespace-nowrap leading-tight">
                {getStatueDisplayName('shiva')}
              </p>
              <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] whitespace-nowrap">
                ॐ नमः शिवाय
              </p>
            </div>
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-[70px] md:h-[70px] rounded-xl overflow-hidden border border-[#C69338]/70 dark:border-[#D9A74A]/60 bg-[#231B13] shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
              {!failedImages.shiva ? (
                <img
                  src={shivaStatueImg}
                  alt={`${getStatueDisplayName('shiva')} temple statue`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, shiva: true }))
                  }
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
                  <DeitySacredIcon deity="Shiva" className="w-7 h-7" />
                </div>
              )}
            </div>
          </button>
        </div>
      </div>

      <header
        ref={navContainerRef}
        className="sticky top-0 z-40 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/95 dark:bg-[#141210]/95 backdrop-blur-sm"
      >
        {/* Row 1: Brand Identity (Left) & Language + Primary Action (Right) — zero overlap at any width */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: Circular Profile Emblem + Brand Wordmark + Active Selected Background Header Label */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={onOpenLogoEditor}
              title={wCopy.updateLogo}
              aria-label={wCopy.updateLogo}
              className="w-10 h-10 rounded-full overflow-hidden bg-transparent p-0.5 flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
            >
              <img
                src={branding.logoUrl || DEFAULT_LOGO_URL}
                alt={`${ext.siteName} transparent brand emblem`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain dark:brightness-125"
              />
            </button>

            <div className="min-w-0">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="block font-serif text-lg sm:text-xl font-bold tracking-tight golden-brand-glow hover:opacity-95 transition-opacity whitespace-nowrap leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B53708]"
              >
                {ext.siteName}
              </button>

              {/* Sacred Trilingual Devotional Tagline */}
              <button
                type="button"
                onClick={onOpenSacredIcons}
                title="ll భక్తి మాత్రమే ll केवल भक्तिमय ll Onlydevotional ll — Click to customize sacred background emblems"
                data-no-translate="true"
                className="mt-1 inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>ll భక్తి మాత్రమే ll केवल भक्तिमय ll Onlydevotional ll</span>
              </button>
            </div>
          </div>

          {/* Right Actions: Instant Search + Share + Languages Dropdown (md+) + Primary CTA + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenGlobalSearch}
              aria-label="Instant search 36 Gods, bhajans, 40 temples, Vastu, dosha remedies, scriptures & tools"
              title="Instant Search (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-white/95 dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:border-[#E06A3B] dark:hover:text-[#F0B46B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#F2EDE3] dark:bg-[#2A2520] text-[#78716C] dark:text-[#A8A095]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => void handleHeaderShare()}
              aria-label="Share OnlyDevotional9"
              title="Share this page"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                headerShareState !== 'idle'
                  ? 'border-[#15803D]/50 bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80]/40 dark:text-[#86EFAC]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white/90 dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              {headerShareState !== 'idle' ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
              )}
              <span className="hidden xl:inline">
                {headerShareState === 'shared'
                  ? 'Shared'
                  : headerShareState === 'copied'
                    ? 'Copied'
                    : 'Share'}
              </span>
            </button>
            <div className="relative hidden md:block">
              <button
                type="button"
                aria-expanded={openDropdown === 'languages'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'languages' ? null : 'languages'
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  openDropdown === 'languages'
                    ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B]'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white/90 dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                <span data-no-translate="true">{activeLangOption.nativeName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#78716C] transition-transform duration-150 ${
                    openDropdown === 'languages' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'languages' && (
                <div
                  role="menu"
                  aria-label={groupLabels.languages}
                  className="absolute right-0 top-full mt-2.5 w-[340px] sm:w-[400px] rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9] dark:bg-[#1B1713] shadow-xl p-3 z-50 space-y-2.5"
                >
                  <div className="flex items-center justify-between px-1 pb-2 border-b border-[#E4DDD0]/75 dark:border-[#2C2722]">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                      {groupLabels.languages} ({INDIAN_LANGUAGES.length})
                    </p>
                    <span
                      data-no-translate="true"
                      className="text-[11px] text-[#B53708] dark:text-[#E06A3B] font-medium"
                    >
                      {activeLangOption.nativeName}
                    </span>
                  </div>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A095] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={languageSearch}
                      onChange={(e) => setLanguageSearch(e.target.value)}
                      placeholder="Search 42 languages (Spanish, Japanese, Telugu...)"
                      aria-label="Search worldwide languages"
                      className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
                    />
                    {languageSearch && (
                      <button
                        type="button"
                        onClick={() => setLanguageSearch('')}
                        aria-label="Clear language search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-[58vh] overflow-y-auto pr-1 space-y-3">
                    {filteredLanguageCategories.length === 0 ? (
                      <p className="py-6 text-center text-xs text-[#78716C] dark:text-[#A8A095]">
                        No matching language found.
                      </p>
                    ) : (
                      filteredLanguageCategories.map((cat) => (
                        <div key={cat.id} className="space-y-1.5">
                          <p className="px-1 text-[10px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                            {cat.label}
                          </p>
                          <div data-no-translate="true" className="grid grid-cols-2 gap-1">
                            {cat.codes.map((code) => {
                              const opt = INDIAN_LANGUAGES.find((l) => l.code === code);
                              if (!opt) return null;
                              const selected = language === opt.code;
                              return (
                                <button
                                  key={opt.code}
                                  type="button"
                                  role="menuitemradio"
                                  aria-checked={selected}
                                  onClick={() => handleLanguagePick(opt.code)}
                                  className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                                    selected
                                      ? 'bg-[#B53708] text-white'
                                      : 'text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#F2EDE3] dark:hover:bg-[#26211C]'
                                  }`}
                                >
                                  <span className="min-w-0 truncate">
                                    <span className="block text-xs font-semibold truncate">
                                      {opt.nativeName}
                                    </span>
                                    <span
                                      className={`block text-[10px] truncate ${
                                        selected
                                          ? 'text-white/85'
                                          : 'text-[#78716C] dark:text-[#A8A095]'
                                      }`}
                                    >
                                      {opt.name}
                                    </span>
                                  </span>
                                  {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={onOpenOwnerControls}
                aria-label="Open Owner Website Control Center"
                title={
                  siteVisibility === 'public'
                    ? 'Owner Controls · Webpage is Public (Update / Refresh)'
                    : 'Owner Controls · Webpage is Private (Click to Make Public)'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  siteVisibility === 'public'
                    ? 'border-[#15803D]/45 bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80]/40 dark:bg-[#4ADE80]/12 dark:text-[#86EFAC] hover:bg-[#15803D]/15'
                    : 'border-[#B53708] bg-[#B53708]/12 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/18 dark:text-[#FDBA74] hover:bg-[#B53708]/20'
                }`}
              >
                {siteVisibility === 'public' ? (
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="hidden lg:inline">
                  {siteVisibility === 'public' ? 'Owner · Public' : 'Owner · Private'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={
                forcedOffline
                  ? 'Sanctuary Settings (Go Offline Mode Active)'
                  : 'Open Sanctuary Settings'
              }
              title={
                forcedOffline
                  ? 'Settings · Go Offline Mode Active'
                  : 'Settings & Go Offline Mode'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                forcedOffline
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white/90 dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
              }`}
            >
              {forcedOffline ? (
                <WifiOff className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Settings className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
              )}
              <span className="hidden sm:inline">
                {forcedOffline ? 'Offline' : 'Settings'}
              </span>
            </button>

            {/* Floating Dark / Light Mode Toggle Button in Sticky Header */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-pressed={darkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Day Light Mode' : 'Switch to Night Dark Mode'}
              className={`relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                darkMode
                  ? 'border-[#F59E0B]/70 bg-gradient-to-b from-[#2A2116] to-[#1B150E] text-[#FDE68A] shadow-[#F59E0B]/20'
                  : 'border-[#D9C7A7] bg-white/95 text-[#1C1917] hover:border-[#B53708] shadow-black/10'
              }`}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#FBBF24] shrink-0" />
              ) : (
                <Moon className="w-4 h-4 text-[#B53708] shrink-0" />
              )}
              <span className="hidden lg:inline">
                {darkMode ? 'Night' : 'Day'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenPublish}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
            >
              {t.publishBhajan}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-[#1C1917] dark:text-[#F4EFE6] hover:text-[#B53708] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Row 2: Dedicated Centered Devotional Temple Tab Rail (md+) — cleanly separated from logo & brand name */}
        <div className="hidden md:block border-t border-[#E6D6BC]/80 dark:border-[#2E251C] bg-gradient-to-b from-[#FBF6EC]/95 to-[#F3E9D8]/95 dark:from-[#1B1713]/95 dark:to-[#15120F]/95">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center">
            <nav
              aria-label="Primary devotional navigation"
              className="flex items-center flex-wrap justify-center gap-1.5 lg:gap-2.5 text-[13px] lg:text-[13.5px] font-medium"
            >
              {/* Direct Home Sanctum Tab */}
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                aria-current={activeSection === 'home' ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 font-serif font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                  activeSection === 'home'
                    ? 'golden-subtab-active bg-[#F6EFE2] dark:bg-[#27211B] text-[#8A3210] dark:text-[#E8BE8B] border border-[#CBB089] dark:border-[#6A5640]'
                    : 'golden-subtab-glow bg-white/55 dark:bg-[#1E1A16]/60 border border-[#E2D6C3] dark:border-[#352E26] text-[#57534E] dark:text-[#C5BCAE] hover:text-[#8A3210] dark:hover:text-[#E8BE8B] hover:bg-[#FAF5EB] dark:hover:bg-[#25201B]'
                }`}
              >
                <DevotionalTabEmblem
                  kind="home"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    activeSection === 'home'
                      ? 'text-[#B53708] dark:text-[#E8A55A]'
                      : 'text-[#B53708]/75 dark:text-[#D49752]/75'
                  }`}
                />
                <span>{homeLabel}</span>
                {activeSection === 'home' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-[6px] flex items-center justify-center"
                  >
                    <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                    <span className="mx-1 w-1.5 h-1.5 rotate-45 bg-[#B53708] dark:bg-[#E8A55A]" />
                    <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                  </span>
                )}
              </button>

              {/* Direct Dosha Nivarana Devotional Tab */}
              <button
                type="button"
                onClick={() => handleNavClick('dosha-nivarana')}
                aria-current={activeSection === 'dosha-nivarana' ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 font-serif font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                  activeSection === 'dosha-nivarana'
                    ? 'golden-subtab-active bg-[#F6EFE2] dark:bg-[#27211B] text-[#8A3210] dark:text-[#E8BE8B] border border-[#CBB089] dark:border-[#6A5640]'
                    : 'golden-subtab-glow bg-white/55 dark:bg-[#1E1A16]/60 border border-[#E2D6C3] dark:border-[#352E26] text-[#57534E] dark:text-[#C5BCAE] hover:text-[#8A3210] dark:hover:text-[#E8BE8B] hover:bg-[#FAF5EB] dark:hover:bg-[#25201B]'
                }`}
              >
                <DevotionalTabEmblem
                  kind="dosha-nivarana"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    activeSection === 'dosha-nivarana'
                      ? 'text-[#B53708] dark:text-[#E8A55A]'
                      : 'text-[#B53708]/75 dark:text-[#D49752]/75'
                  }`}
                />
                <span>{doshaTabLabel}</span>
                {activeSection === 'dosha-nivarana' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-[6px] flex items-center justify-center"
                  >
                    <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                    <span className="mx-1 w-1.5 h-1.5 rotate-45 bg-[#B53708] dark:bg-[#E8A55A]" />
                    <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                  </span>
                )}
              </button>

              {/* Direct Teerthayatra India Pilgrimage Guide Tab */}
              <button
                type="button"
                onClick={() => handleNavClick('teerthayatra')}
                aria-current={activeSection === 'teerthayatra' ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 font-serif font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                  activeSection === 'teerthayatra'
                    ? 'golden-subtab-active bg-[#F6EFE2] dark:bg-[#27211B] text-[#8A3210] dark:text-[#E8BE8B] border border-[#CBB089] dark:border-[#6A5640]'
                    : 'golden-subtab-glow bg-white/55 dark:bg-[#1E1A16]/60 border border-[#E2D6C3] dark:border-[#352E26] text-[#57534E] dark:text-[#C5BCAE] hover:text-[#8A3210] dark:hover:text-[#E8BE8B] hover:bg-[#FAF5EB] dark:hover:bg-[#25201B]'
                }`}
              >
                <DevotionalTabEmblem
                  kind="teerthayatra"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    activeSection === 'teerthayatra'
                      ? 'text-[#B53708] dark:text-[#E8A55A]'
                      : 'text-[#B53708]/75 dark:text-[#D49752]/75'
                  }`}
                />
                <span>{teerthayatraTabLabel}</span>
                {activeSection === 'teerthayatra' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-[6px] flex items-center justify-center"
                  >
                    <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                    <span className="mx-1 w-1.5 h-1.5 rotate-45 bg-[#B53708] dark:bg-[#E8A55A]" />
                    <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                  </span>
                )}
              </button>

              {/* Devotional Categorized Tab Group Dropdowns */}
              {navGroups.map((group, groupIdx) => {
                const isGroupActive =
                  group.items.some((item) => item.id === activeSection) &&
                  activeSection !== 'dosha-nivarana';
                const isOpen = openDropdown === group.id;
                const alignRight = groupIdx >= navGroups.length - 2;
                return (
                  <div key={group.id} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === group.id ? null : group.id
                        )
                      }
                      className={`relative px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 font-serif font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                        isGroupActive || isOpen
                          ? 'golden-subtab-active bg-[#F6EFE2] dark:bg-[#27211B] text-[#8A3210] dark:text-[#E8BE8B] border border-[#CBB089] dark:border-[#6A5640]'
                          : 'golden-subtab-glow bg-white/55 dark:bg-[#1E1A16]/60 border border-[#E2D6C3] dark:border-[#352E26] text-[#57534E] dark:text-[#C5BCAE] hover:text-[#8A3210] dark:hover:text-[#E8BE8B] hover:bg-[#FAF5EB] dark:hover:bg-[#25201B]'
                      }`}
                    >
                      <DevotionalTabEmblem
                        kind={group.id}
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isGroupActive || isOpen
                            ? 'text-[#B53708] dark:text-[#E8A55A]'
                            : 'text-[#B53708]/75 dark:text-[#D49752]/75'
                        }`}
                      />
                      <span>{group.label}</span>
                      {group.id === 'sanctuary' && savedCount > 0 && (
                        <span className="text-[11px] font-sans tabular-nums opacity-80">
                          ({savedCount})
                        </span>
                      )}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                      {isGroupActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-3 right-3 -bottom-[6px] flex items-center justify-center"
                        >
                          <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                          <span className="mx-1 w-1.5 h-1.5 rotate-45 bg-[#B53708] dark:bg-[#E8A55A]" />
                          <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#C69338] to-[#B53708] dark:to-[#E8A55A]" />
                        </span>
                      )}
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={group.label}
                        className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full mt-2.5 w-80 rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9] dark:bg-[#1B1713] shadow-xl overflow-hidden z-50`}
                      >
                        <div
                          aria-hidden="true"
                          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C69338] to-transparent"
                        />
                        <div className="px-4 py-2.5 bg-[#FAF3E6]/90 dark:bg-[#231D16] border-b border-[#E8D9BE] dark:border-[#362B20] flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-serif text-sm font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                            <DevotionalTabEmblem kind={group.id} className="w-3.5 h-3.5" />
                            <span>{group.label}</span>
                          </span>
                          <span className="text-[11px] font-serif text-[#8C6A3D] dark:text-[#C9A875]">
                            {GROUP_SANSKRIT_SUBTITLES[group.id]}
                          </span>
                        </div>
                        <div className="p-2 space-y-1">
                          {group.items.map((item) => {
                            const active = activeSection === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleNavClick(item.id)}
                                className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#F5ECE0] dark:bg-[#2A221A] border-[#CBB089] dark:border-[#6A5640] text-[#8A3210] dark:text-[#E8BE8B]'
                                    : 'border-transparent text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#FAF5EC] dark:hover:bg-[#241F1A] hover:border-[#E5D9C7] dark:hover:border-[#383028]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-serif text-[13px] font-semibold">
                                    {item.label}
                                  </span>
                                  {active && (
                                    <Check className="w-3.5 h-3.5 shrink-0" />
                                  )}
                                </div>
                                <p className="mt-0.5 text-[11px] text-[#6B6257] dark:text-[#A89E91] leading-snug">
                                  {item.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Categorized Mobile Navigation & Languages Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile categorized navigation"
            className="md:hidden border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] px-5 py-5 space-y-5 max-h-[80vh] overflow-y-auto"
          >
            {/* Direct Sanctuary, Dosha Nivarana & Teerthayatra Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl font-serif text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  activeSection === 'home'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#FFFDF9] dark:bg-[#1B1713] border border-[#DFC9A4] dark:border-[#3A2E22] text-[#1C1917] dark:text-[#F4EFE6]'
                }`}
              >
                <DevotionalTabEmblem kind="home" className="w-4 h-4 shrink-0" />
                <span>{homeLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('dosha-nivarana')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl font-serif text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  activeSection === 'dosha-nivarana'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#FFFDF9] dark:bg-[#1B1713] border border-[#DFC9A4] dark:border-[#3A2E22] text-[#1C1917] dark:text-[#F4EFE6]'
                }`}
              >
                <DevotionalTabEmblem kind="dosha-nivarana" className="w-4 h-4 shrink-0" />
                <span>{doshaTabLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('teerthayatra')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl font-serif text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  activeSection === 'teerthayatra'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#FFFDF9] dark:bg-[#1B1713] border border-[#DFC9A4] dark:border-[#3A2E22] text-[#1C1917] dark:text-[#F4EFE6]'
                }`}
              >
                <DevotionalTabEmblem kind="teerthayatra" className="w-4 h-4 shrink-0" />
                <span>{teerthayatraTabLabel}</span>
              </button>
            </div>

            {/* Devotional Categorized Tab Groups */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {navGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#1B1713] overflow-hidden"
                >
                  <div className="px-3.5 py-2.5 bg-[#FAF3E6]/90 dark:bg-[#231D16] border-b border-[#E8D9BE] dark:border-[#362B20] flex items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 font-serif text-xs font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                      <DevotionalTabEmblem kind={group.id} className="w-3.5 h-3.5" />
                      <span>{group.label}</span>
                    </p>
                    <span className="text-[10px] font-serif text-[#8C6A3D] dark:text-[#C9A875]">
                      {GROUP_SANSKRIT_SUBTITLES[group.id]}
                    </span>
                  </div>
                  <div className="p-2.5 space-y-1">
                    {group.items.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg font-serif text-sm font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F7EBDA] dark:bg-[#2B2219] border-[#D4B072]/70 dark:border-[#7A582D]/60 text-[#9A2E07] dark:text-[#F0B46B]'
                              : 'border-transparent text-[#44403C] dark:text-[#D6CFC5] hover:bg-[#FAF4E8] dark:hover:bg-[#231F1B]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Categorized Worldwide Languages Grid in Mobile Drawer */}
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                  <Globe className="w-3.5 h-3.5" />
                  <span>
                    {groupLabels.languages} ({INDIAN_LANGUAGES.length})
                  </span>
                </p>
                <span data-no-translate="true" className="text-xs text-[#78716C] dark:text-[#A8A095]">
                  {activeLangOption.nativeName}
                </span>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A095] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={languageSearch}
                  onChange={(e) => setLanguageSearch(e.target.value)}
                  placeholder="Search 42 languages..."
                  aria-label="Search worldwide languages"
                  className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
                />
                {languageSearch && (
                  <button
                    type="button"
                    onClick={() => setLanguageSearch('')}
                    aria-label="Clear language search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="max-h-[340px] overflow-y-auto pr-1 space-y-3">
                {filteredLanguageCategories.length === 0 ? (
                  <p className="py-4 text-center text-xs text-[#78716C] dark:text-[#A8A095]">
                    No matching language found.
                  </p>
                ) : (
                  filteredLanguageCategories.map((cat) => (
                    <div key={cat.id} className="space-y-1.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        {cat.label}
                      </p>
                      <div data-no-translate="true" className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {cat.codes.map((code) => {
                          const opt = INDIAN_LANGUAGES.find((l) => l.code === code);
                          if (!opt) return null;
                          const selected = language === opt.code;
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => handleLanguagePick(opt.code)}
                              className={`px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#B53708] text-white'
                                  : 'bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6]'
                              }`}
                            >
                              <span className="block text-xs font-medium truncate">
                                {opt.nativeName}
                              </span>
                              <span
                                className={`block text-[10px] truncate ${
                                  selected
                                    ? 'text-white/80'
                                    : 'text-[#78716C] dark:text-[#A8A095]'
                                }`}
                              >
                                {opt.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Interactive Sacred Darshan Modal for Venkateswara, Brahma & Shiva */}
      {activeDarshan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getStatueDisplayName(activeDarshan.id)}
          onClick={() => setDarshanId(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C69338]/45 bg-[#F9F6F0] dark:bg-[#1B1815] overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-square w-full bg-[#1C1611]">
              <img
                src={activeDarshan.image}
                alt={`${getStatueDisplayName(activeDarshan.id)} sacred darshan`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setDarshanId(null)}
                aria-label="Close darshan"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/65 text-white hover:bg-black/85 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-10 pb-4">
                <p className="text-[11px] tracking-widest uppercase text-[#F0C875]">
                  {activeDarshan.epithet}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  {getStatueDisplayName(activeDarshan.id)}
                </h2>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-base font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                  {activeDarshan.mantraSanskrit}
                </p>
                <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                  {activeDarshan.mantraTranslit}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleToggleDarshanMantra(activeDarshan)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                >
                  {isChantingDarshan ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isChantingDarshan ? wCopy.stopReading : 'संस्कृतम् · Mantra'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const targetDeity = activeDarshan.deityLink;
                    setDarshanId(null);
                    onSelectDeity(targetDeity);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  <span>{t.navLibrary}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
