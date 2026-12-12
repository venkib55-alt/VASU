import type { Deity } from '../types';

export interface DeitySacredIdentity {
  deity: Deity;
  sanskritMantra: string;
  ayudha: string;
  tilak: string;
  vahana: string;
  iconGlyph: string;
}

export const DEITY_SACRED_IDENTITIES: Record<Deity, DeitySacredIdentity> = {
  Shiva: {
    deity: 'Shiva',
    sanskritMantra: 'ॐ नमः शिवाय',
    ayudha: 'Trishul & Damaru',
    tilak: 'Tripundra Vibhuti',
    vahana: 'Nandi',
    iconGlyph: '🔱',
  },
  Krishna: {
    deity: 'Krishna',
    sanskritMantra: 'ॐ नमो भगवते वासुदेवाय',
    ayudha: 'Bansuri & Sudarshana',
    tilak: 'Gopichandan & Tulasi',
    vahana: 'Garuda',
    iconGlyph: '🦚',
  },
  Rama: {
    deity: 'Rama',
    sanskritMantra: 'श्री राम जय राम जय जय राम',
    ayudha: 'Kodanda Bow & Arrow',
    tilak: 'Ramanandi Tilak',
    vahana: 'Garuda / Pushpaka',
    iconGlyph: '🏹',
  },
  Devi: {
    deity: 'Devi',
    sanskritMantra: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे',
    ayudha: 'Trishul, Khadga & Padma',
    tilak: 'Kumkum Shakti Bindu',
    vahana: 'Simha (Lion)',
    iconGlyph: '🪷',
  },
  Hanuman: {
    deity: 'Hanuman',
    sanskritMantra: 'ॐ श्री हनुमते नमः',
    ayudha: 'Kaumodaki Gada',
    tilak: 'Sindoor Tilak',
    vahana: 'Vayu Vega',
    iconGlyph: '🚩',
  },
  Ganesha: {
    deity: 'Ganesha',
    sanskritMantra: 'ॐ गं गणपतये नमः',
    ayudha: 'Ankusha & Pasha',
    tilak: 'Sindoor Swastika',
    vahana: 'Mushika',
    iconGlyph: 'ॐ',
  },
  Vishnu: {
    deity: 'Vishnu',
    sanskritMantra: 'ॐ नमो नारायणाय',
    ayudha: 'Sudarshana Chakra & Shankha',
    tilak: 'Urdhva Pundra Namam',
    vahana: 'Garuda',
    iconGlyph: '☸',
  },
  Lakshmi: {
    deity: 'Lakshmi',
    sanskritMantra: 'ॐ श्रीं महालक्ष्म्यै नमः',
    ayudha: 'Padma & Amrita Kalasha',
    tilak: 'Kumkum & Haldi Bindu',
    vahana: 'Airavata & Uluka',
    iconGlyph: '🪷',
  },
  Saraswati: {
    deity: 'Saraswati',
    sanskritMantra: 'ॐ ऐं सरस्वत्यै नमः',
    ayudha: 'Kacchapi Veena & Pustaka',
    tilak: 'Shweta Chandan',
    vahana: 'Hamsa (Swan)',
    iconGlyph: '🪕',
  },
  Murugan: {
    deity: 'Murugan',
    sanskritMantra: 'ॐ शरवण भवाय नमः',
    ayudha: 'Shakti Vel (Spear)',
    tilak: 'Vibhuti & Kumkum',
    vahana: 'Mayura (Peacock)',
    iconGlyph: '🔱',
  },
  Ayyappa: {
    deity: 'Ayyappa',
    sanskritMantra: 'स्वामिये शरणम् अय्यप्पा',
    ayudha: 'Dhanush & Bana (Bow)',
    tilak: 'Chandan & Vibhuti',
    vahana: 'Vyaghra (Tiger)',
    iconGlyph: '🏹',
  },
  Surya: {
    deity: 'Surya',
    sanskritMantra: 'ॐ घृणिः सूर्याय नमः',
    ayudha: 'Padma & Surya Chakra',
    tilak: 'Rakta Chandan',
    vahana: 'Sapta-Ashva Chariot',
    iconGlyph: '☀',
  },
  Narasimha: {
    deity: 'Narasimha',
    sanskritMantra: 'उग्रं वीरं महाविष्णुम्',
    ayudha: 'Chakra, Shankha & Vajra Nakha',
    tilak: 'Sri Vaishnava Namam',
    vahana: 'Garuda',
    iconGlyph: '☸',
  },
  Venkateswara: {
    deity: 'Venkateswara',
    sanskritMantra: 'ॐ नमो वेङ्कटेशाय',
    ayudha: 'Shankha & Sudarshana Chakra',
    tilak: 'Tirunamam (Pachai Karpooram)',
    vahana: 'Garuda',
    iconGlyph: '🐚',
  },
  Dattatreya: {
    deity: 'Dattatreya',
    sanskritMantra: 'ॐ द्रां दत्तात्रेयाय नमः',
    ayudha: 'Trishul, Chakra & Kamandalu',
    tilak: 'Vibhuti & Chandan',
    vahana: 'Kamadhenu & Four Vedas',
    iconGlyph: 'ॐ',
  },
  Kali: {
    deity: 'Kali',
    sanskritMantra: 'ॐ क्रीं कालिकायै नमः',
    ayudha: 'Chandrahasa Khadga',
    tilak: 'Rakta Sindoor Bindu',
    vahana: 'Simha & Shiva Shakti',
    iconGlyph: '🌙',
  },
  Gayatri: {
    deity: 'Gayatri',
    sanskritMantra: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यम्',
    ayudha: 'Veda Pustaka, Padma & Akshamala',
    tilak: 'Kumkum & Savitur Tejas',
    vahana: 'Hamsa (Swan)',
    iconGlyph: '☀',
  },
  Annapurna: {
    deity: 'Annapurna',
    sanskritMantra: 'ॐ अन्नपूर्णायै नमः',
    ayudha: 'Akshaya Patra & Darvi (Ladle)',
    tilak: 'Kashi Kumkum Bindu',
    vahana: 'Sacred Lotus',
    iconGlyph: '🪷',
  },
  Navagraha: {
    deity: 'Navagraha',
    sanskritMantra: 'ॐ नवग्रहेभ्यो नमः',
    ayudha: 'Cosmic Mandala & Kala Chakra',
    tilak: 'Chandan & Kumkum',
    vahana: 'Nine Celestial Chariots',
    iconGlyph: '☸',
  },
  Brahma: {
    deity: 'Brahma',
    sanskritMantra: 'ॐ वेदात्मने विद्महे हिरण्यगर्भाय धीमहि',
    ayudha: 'Four Vedas, Akshamala & Kamandalu',
    tilak: 'Shweta Chandan & Vibhuti',
    vahana: 'Hamsa (Celestial Swan)',
    iconGlyph: '🪷',
  },
  Parvati: {
    deity: 'Parvati',
    sanskritMantra: 'ॐ उमायै पार्वत्यै नमः',
    ayudha: 'Padma, Darpan & Trishul',
    tilak: 'Sindoor & Kumkum Bindu',
    vahana: 'Simha (Lion)',
    iconGlyph: '🪷',
  },
  Radha: {
    deity: 'Radha',
    sanskritMantra: 'ॐ श्रीं राधिकायै नमः',
    ayudha: 'Padma & Vaijayanti Garland',
    tilak: 'Gopichandan & Kumkum',
    vahana: 'Vrindavan Lotus',
    iconGlyph: '🪷',
  },
  Sita: {
    deity: 'Sita',
    sanskritMantra: 'ॐ श्री सीतायै नमः',
    ayudha: 'Golden Lotus & Ashoka Blossom',
    tilak: 'Mithila Sindoor Bindu',
    vahana: 'Sacred Lotus',
    iconGlyph: '🪷',
  },
  Shani: {
    deity: 'Shani',
    sanskritMantra: 'ॐ शं शनैश्चराय नमः',
    ayudha: 'Dhanush, Trishul & Iron Danda',
    tilak: 'Til Oil & Vibhuti',
    vahana: 'Kaka (Crow) / Gridhra',
    iconGlyph: '☸',
  },
  Dhanvantari: {
    deity: 'Dhanvantari',
    sanskritMantra: 'ॐ नमो भगवते वासुदेवाय धन्वन्तरये',
    ayudha: 'Amrita Kalasha, Shankha, Chakra & Herbs',
    tilak: 'Urdhva Pundra Namam',
    vahana: 'Garuda',
    iconGlyph: '🏺',
  },
  Hayagriva: {
    deity: 'Hayagriva',
    sanskritMantra: 'ॐ ज्ञानानन्दमयं देवं हयग्रीवमुपास्महे',
    ayudha: 'Shankha, Chakra, Jnana Mudra & Pustaka',
    tilak: 'Sri Vaishnava Namam',
    vahana: 'Shweta Padma (White Lotus)',
    iconGlyph: '📖',
  },
  Varaha: {
    deity: 'Varaha',
    sanskritMantra: 'ॐ नमो भगवते वराहरूपाय',
    ayudha: 'Chakra, Shankha & Sacred Tusks',
    tilak: 'Urdhva Pundra Namam',
    vahana: 'Garuda & Adishesha',
    iconGlyph: '☸',
  },
  Vamana: {
    deity: 'Vamana',
    sanskritMantra: 'ॐ नमो भगवते त्रिविक्रमाय नमः',
    ayudha: 'Chatra (Umbrella), Danda & Kamandalu',
    tilak: 'Urdhva Pundra Chandan',
    vahana: 'Cosmic Footsteps',
    iconGlyph: '☂',
  },
  Parashurama: {
    deity: 'Parashurama',
    sanskritMantra: 'ॐ जामदग्न्याय विद्महे महावीराय धीमहि',
    ayudha: 'Vidyudabhi Parashu (Axe) & Vijaya Bow',
    tilak: 'Vibhuti & Rakta Chandan',
    vahana: 'Mahendragiri Chariot',
    iconGlyph: '🪓',
  },
  Jagannath: {
    deity: 'Jagannath',
    sanskritMantra: 'ॐ नीलाचलनिवासाय नित्याय परमात्मने',
    ayudha: 'Sudarshana Stambha & Nandighosha Rath',
    tilak: 'Urdhva Pundra & Kasturi',
    vahana: 'Garuda & Nandighosha Chariot',
    iconGlyph: '☸',
  },
  Vitthala: {
    deity: 'Vitthala',
    sanskritMantra: 'राम कृष्ण हरी · जय जय विठोबा रखुमाई',
    ayudha: 'Shankha, Padma & Hands on Hips (Kati)',
    tilak: 'Gopichandan & Bukka',
    vahana: 'Sacred Brick (Veet) & Garuda',
    iconGlyph: '🪷',
  },
  Bhairava: {
    deity: 'Bhairava',
    sanskritMantra: 'ॐ ह्रीं बटुकाय आपदुद्धारणाय कुरु कुरु बटुकाय ह्रीं',
    ayudha: 'Trishul, Damaru, Khadga & Kapala',
    tilak: 'Bhasma & Rakta Sindoor',
    vahana: 'Shwana (Sacred Dog)',
    iconGlyph: '🔱',
  },
  Lalita: {
    deity: 'Lalita',
    sanskritMantra: 'ॐ श्रीं ह्रीं क्लीं ऐं सौः ॐ श्री ललिता महात्रिपुरसुन्दर्यै नमः',
    ayudha: 'Pasha, Ankusha, Ikshu Bow & Pancha Pushpa Bana',
    tilak: 'Sri Vidya Kumkum Bindu',
    vahana: 'Sri Chakra Simhasana',
    iconGlyph: '🪷',
  },
  Meenakshi: {
    deity: 'Meenakshi',
    sanskritMantra: 'ॐ श्री मीनाक्षी देव्यै नमः',
    ayudha: 'Lotus & Green Parrot (Shuka)',
    tilak: 'Madurai Kumkum & Haldi',
    vahana: 'Simha & Sacred Lotus',
    iconGlyph: '🪷',
  },
  Ganga: {
    deity: 'Ganga',
    sanskritMantra: 'ॐ नमो गङ्गायै विश्वरूपिण्यै नारायण्यै नमो नमः',
    ayudha: 'Amrita Kalasha & White Lotus',
    tilak: 'Chandan & Kumkum',
    vahana: 'Makara (Celestial Crocodile)',
    iconGlyph: '🌊',
  },
  Universal: {
    deity: 'Universal',
    sanskritMantra: 'ॐ सर्वे भवन्तु सुखिनः',
    ayudha: 'Sacred Diya & Pranava',
    tilak: 'Chandan & Kumkum',
    vahana: 'Cosmic Lotus',
    iconGlyph: 'ॐ',
  },
};

/**
 * Iconographically accurate, distinct sacred Hindu emblem SVGs for all 20 deities.
 * Crafted on a balanced 32x32 architectural grid so every emblem remains crisp at 14px–32px.
 */
export function DeitySacredIcon({
  deity,
  className = 'w-5 h-5',
}: {
  deity: Deity;
  className?: string;
}) {
  const commonProps = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (deity) {
    case 'Shiva':
      // Accurate Trishul with curved outer prongs, central spearhead, Crescent Moon & Hourglass Damaru
      return (
        <svg {...commonProps}>
          <path d="M16 4v24" strokeWidth={1.75} />
          <path d="M16 3.5L13.8 8h4.4L16 3.5z" fill="currentColor" stroke="none" />
          <path d="M8.5 7.5c-.8 5.2 2.2 8.5 7.5 8.5s8.3-3.3 7.5-8.5" />
          <path d="M8.5 7.5L7 9.8M23.5 7.5L25 9.8" />
          {/* Hourglass Damaru tied on shaft */}
          <path d="M11.5 19.5l9 4.5-9 4.5v-9z" fill="currentColor" fillOpacity="0.14" strokeWidth={1.25} />
          <path d="M20.5 19.5v9" strokeWidth={1.25} />
          <circle cx="9.6" cy="24" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="22.4" cy="24" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Krishna':
      // Accurate Bansuri Flute with finger holes + Detailed Peacock Feather (Mayura Pankha)
      return (
        <svg {...commonProps}>
          <path d="M4.5 23.5L23.5 11.5" strokeWidth={2.1} />
          <circle cx="10.2" cy="19.9" r="0.85" fill="currentColor" stroke="none" />
          <circle cx="13.4" cy="17.9" r="0.85" fill="currentColor" stroke="none" />
          <circle cx="16.6" cy="15.9" r="0.85" fill="currentColor" stroke="none" />
          {/* Peacock feather crest */}
          <path
            d="M19.5 13c-.8-4.5 2.5-9 7.2-8.8 1.5 4.4-1.2 9.2-7.2 8.8z"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <ellipse cx="23.5" cy="8.5" rx="2.1" ry="2.7" transform="rotate(35 23.5 8.5)" strokeWidth={1.2} />
          <circle cx="23.7" cy="8.3" r="0.9" fill="currentColor" stroke="none" />
          <path d="M18.2 7.2l1.8 1.2M26.8 12.2l1.6.9" strokeWidth={1.1} />
        </svg>
      );

    case 'Rama':
      // Accurate Kodanda Double-Recurve Bow with Drawn String & Feathered Arrow
      return (
        <svg {...commonProps}>
          <path
            d="M11 4.5c4.5 2.2 6.8 5.4 6.5 8.6-.2 1.8.8 2.9 2.2 2.9-1.4 0-2.4 1.1-2.2 2.9.3 3.2-2 6.4-6.5 8.6"
            strokeWidth={1.75}
          />
          <path d="M11 4.5L7.5 16 11 27.5" strokeWidth={1.1} />
          <path d="M6.5 16h20.5" strokeWidth={1.6} />
          <path d="M22.5 12.8L27.5 16l-5 3.2 1.4-3.2-1.4-3.2z" fill="currentColor" stroke="none" />
          <path d="M6.5 13.8l2.5 2.2-2.5 2.2" strokeWidth={1.2} />
        </svg>
      );

    case 'Devi':
      // Accurate Durga Shakti Emblem: Sacred Crescent Bindu & Trishul Flame over Lotus
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="11.5" r="3.4" fill="currentColor" fillOpacity="0.24" />
          <circle cx="16" cy="11.5" r="1.4" fill="currentColor" stroke="none" />
          <path d="M9 14.5c2 4.2 12 4.2 14 0" strokeWidth={1.7} />
          <path d="M16 4v3M7.5 9.5l2 1.5M24.5 9.5l-2 1.5" strokeWidth={1.25} />
          {/* Lotus petals beneath */}
          <path d="M16 19.5c-2.8 2.6-2.8 5.8 0 8 2.8-2.2 2.8-5.4 0-8z" fill="currentColor" fillOpacity="0.14" />
          <path d="M16 27c-5.2-.5-8.5-3.2-9-6.8 3.8.5 6.8 2.8 9 6.8z" />
          <path d="M16 27c5.2-.5 8.5-3.2 9-6.8-3.8.5-6.8 2.8-9 6.8z" />
        </svg>
      );

    case 'Hanuman':
      // Accurate Kaumodaki Gada (Fluted Royal Mace with Crowned Finial)
      return (
        <svg {...commonProps}>
          <path d="M16 4v10.5" strokeWidth={2.1} />
          <path d="M13 5.5h6M14 8.5h4" strokeWidth={1.4} />
          <circle cx="16" cy="21" r="6.5" fill="currentColor" fillOpacity="0.14" strokeWidth={1.65} />
          <path d="M16 14.5v13" strokeWidth={1.25} />
          <path d="M12.5 15.5c-1.8 3.2-1.8 7.8 0 11M19.5 15.5c1.8 3.2 1.8 7.8 0 11" strokeWidth={1.15} />
          <path d="M10.2 19c3.8 1.5 7.8 1.5 11.6 0M10.2 23c3.8-1.5 7.8-1.5 11.6 0" strokeWidth={1.15} />
          <path d="M14.5 28.5h3" strokeWidth={1.6} />
        </svg>
      );

    case 'Ganesha':
      // Recognizable Lord Ganesha Crown, Large Ears, Curved Trunk & Tilak
      return (
        <svg {...commonProps}>
          {/* Crown Mukuta */}
          <path d="M12.5 8.5L16 4l3.5 4.5" fill="currentColor" fillOpacity="0.16" />
          {/* Left & Right Elephant Ears */}
          <path d="M10.5 11.5C6.5 10.5 4.5 14 5.5 18c.8 3 3.2 3.8 5 2.5" />
          <path d="M21.5 11.5c4-1 6 2.5 5 6.5-.8 3-3.2 3.8-5 2.5" />
          {/* Forehead Dome & Curved Leftward Trunk */}
          <path d="M10.5 12c0-3.2 2.4-5 5.5-5s5.5 1.8 5.5 5c0 2.5-1.2 4.2-2.8 5.2-.8.6-1.2 1.5-1.2 2.8v2.2c0 2.6-2 4.3-4.6 4.3-1.8 0-3-1.1-2.8-2.6.2-1.2 1.4-1.6 2.3-1" strokeWidth={1.7} />
          {/* Forehead Tripundra/Bindu */}
          <circle cx="16" cy="11.2" r="1.15" fill="currentColor" stroke="none" />
          {/* Broken right tusk & full left tusk */}
          <path d="M13 17.5l-1.5 2.2M19.2 17.5l1 1.4" strokeWidth={1.3} />
        </svg>
      );

    case 'Vishnu':
      // Accurate Serrated Sudarshana Chakra (Flamed Solar Discus)
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="8" fill="currentColor" fillOpacity="0.1" />
          <circle cx="16" cy="16" r="3" fill="currentColor" fillOpacity="0.22" />
          <circle cx="16" cy="16" r="1" fill="currentColor" stroke="none" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 30} 16 16)`}>
              <path d="M16 8V4.2l2.1 2.9" strokeWidth={1.3} />
              <line x1="16" y1="11" x2="16" y2="13" strokeWidth={1.15} />
            </g>
          ))}
        </svg>
      );

    case 'Lakshmi':
      // Accurate Ashtadala Padma (8-Petal Sacred Lotus) with Amrita Gold Bindu
      return (
        <svg {...commonProps}>
          <path d="M16 5.5c-3 4.2-3 9.8 0 13.5 3-3.7 3-9.3 0-13.5z" fill="currentColor" fillOpacity="0.16" />
          <path d="M16 19c-4.8-1.8-7.4-6-6.8-10.8 3.6 1.5 6 5 6.8 10.8z" />
          <path d="M16 19c4.8-1.8 7.4-6 6.8-10.8-3.6 1.5-6 5-6.8 10.8z" />
          <path d="M16 19.5c-6.8.2-11-2.5-11.5-6.8 4.4.8 8.2 3.2 11.5 6.8z" />
          <path d="M16 19.5c6.8.2 11-2.5 11.5-6.8-4.4.8-8.2 3.2-11.5 6.8z" />
          <circle cx="16" cy="12.5" r="1.2" fill="currentColor" stroke="none" />
          <path d="M8 23.2c5.2 1.8 10.8 1.8 16 0" strokeWidth={1.45} />
          <path d="M11.5 26.8c3 1 6 1 9 0" strokeWidth={1.25} />
        </svg>
      );

    case 'Saraswati':
      // Accurate Kacchapi Veena with Main Kudam, Secondary Gourd, Frets & Yali Scroll
      return (
        <svg {...commonProps}>
          <circle cx="10.2" cy="22.2" r="5.2" fill="currentColor" fillOpacity="0.14" />
          <circle cx="10.2" cy="22.2" r="1.7" />
          <circle cx="22.5" cy="14.2" r="2.4" fill="currentColor" fillOpacity="0.12" />
          <path d="M14 18.5L25.5 6.8" strokeWidth={2} />
          <path d="M25.5 6.8c2-2 3.6-1.8 3.8-.3.2 1.4-1.2 2.6-2.7 2.4" />
          <path d="M17.2 15.2l1.8 1.8M19.8 12.6l1.8 1.8M22.2 10.2l1.8 1.8" strokeWidth={1.15} />
        </svg>
      );

    case 'Murugan':
      // Accurate Leaf-Bladed Shakti Vel Spear with Vibhuti Bands
      return (
        <svg {...commonProps}>
          <path d="M16 15.5v12.5" strokeWidth={2} />
          <path
            d="M16 3.5c-4.2 4.2-5.4 8-3.4 11.6L16 17l3.4-1.9c2-3.6.8-7.4-3.4-11.6z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <circle cx="16" cy="11" r="1.2" fill="currentColor" stroke="none" />
          <path d="M11.5 20.5h9M12.5 23.2h7M13.5 25.8h5" strokeWidth={1.25} />
        </svg>
      );

    case 'Ayyappa':
      // Distinct Sabarimala Sacred Bow & Eighteen-Step Temple Arch (Dharma Sastha)
      return (
        <svg {...commonProps}>
          <path d="M7 25V13a9 9 0 0118 0v12" strokeWidth={1.4} />
          <path d="M5 25h22M8 28h16" strokeWidth={1.35} />
          {/* Upright Bow & Arrow inside sanctum arch */}
          <path d="M13 9c4.5 2.5 4.5 10.5 0 13" strokeWidth={1.6} />
          <line x1="13" y1="9" x2="13" y2="22" strokeWidth={1.05} />
          <path d="M10.5 15.5h11.5" strokeWidth={1.55} />
          <path d="M19.5 13.5L22.5 15.5l-3 2" strokeWidth={1.3} />
        </svg>
      );

    case 'Surya':
      // Accurate Surya Narayana 12-Ray Solar Mandala
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="5.5" fill="currentColor" fillOpacity="0.18" />
          <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="16"
              y1={i % 2 === 0 ? '3' : '5'}
              x2="16"
              y2="8"
              strokeWidth={i % 2 === 0 ? 1.7 : 1.25}
              transform={`rotate(${i * 30} 16 16)`}
            />
          ))}
        </svg>
      );

    case 'Narasimha':
      // Distinct Narasimha Radiant Lion Mane Crest & Protective Tilak
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="10.5" strokeDasharray="2.5 2.2" strokeWidth={1.55} />
          <circle cx="16" cy="16" r="6.8" fill="currentColor" fillOpacity="0.12" />
          <path d="M11.5 11.2L9.5 8l3.8 1.2M20.5 11.2L22.5 8l-3.8 1.2" />
          {/* Vaishnava Namam on Narasimha forehead */}
          <path d="M14.2 11.5v2.6c0 1 .8 1.6 1.8 1.6s1.8-.6 1.8-1.6v-2.6" strokeWidth={1.2} />
          <circle cx="13.2" cy="16.5" r="0.95" fill="currentColor" stroke="none" />
          <circle cx="18.8" cy="16.5" r="0.95" fill="currentColor" stroke="none" />
          <path d="M14.5 19.2h3l-1.5 1.8-1.5-1.8z" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Venkateswara':
      // Accurate Tirumala Tirunamam (Urdhva Pundra) flanked by Shankha & Chakra hints
      return (
        <svg {...commonProps}>
          <path d="M9.5 6v13.2c0 4.6 3 7.6 6.5 7.6s6.5-3 6.5-7.6V6" strokeWidth={2.3} />
          <path d="M16 7.5v13.5" strokeWidth={1.7} />
          <path d="M16 20.5c-1.8 0-2.4 2.2 0 4.5 2.4-2.3 1.8-4.5 0-4.5z" fill="currentColor" stroke="none" />
          {/* Left Shankha & Right Chakra accents */}
          <circle cx="5" cy="13" r="1.6" strokeWidth={1.2} />
          <circle cx="27" cy="13" r="1.6" strokeWidth={1.2} />
        </svg>
      );

    case 'Dattatreya':
      // Accurate Trimurti Emblem: Sacred Kamandalu + Three Lotus Peaks (Brahma, Vishnu, Shiva)
      return (
        <svg {...commonProps}>
          {/* Three Trimurti Peaks / Crown */}
          <path d="M9 12l2.5-5 2.5 5M13.5 11L16 5l2.5 6M18 12l2.5-5 2.5 5" strokeWidth={1.45} />
          {/* Kamandalu water vessel */}
          <path d="M11 16h10c1.8 2 2.2 6.8-.6 9.5a6.5 6.5 0 01-8.8 0C8.8 22.8 9.2 18 11 16z" fill="currentColor" fillOpacity="0.14" />
          <path d="M12.5 16c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4" />
          <path d="M21 18.5c2.2 0 3.5-1.2 4-3" strokeWidth={1.35} />
          <path d="M12 27.5h8" strokeWidth={1.5} />
        </svg>
      );

    case 'Kali':
      // Accurate Chandrahasa Curved Khadga Sword & Crescent Moon
      return (
        <svg {...commonProps}>
          <path d="M7 26.5l5.5-5.5" strokeWidth={2.1} />
          <path d="M10 18.5l5.5 5.5" strokeWidth={1.8} />
          <path
            d="M13 21.5L23.5 9c1.8-2.2 3.2-2.6 4-1.6.8 1-.2 3-2.2 5.4L15.5 23.5"
            fill="currentColor"
            fillOpacity="0.18"
          />
          {/* Crescent Moon above */}
          <path d="M11.5 6.5a4.5 4.5 0 105 6.2 3.5 3.5 0 01-5-6.2z" fill="currentColor" fillOpacity="0.24" strokeWidth={1.25} />
        </svg>
      );

    case 'Gayatri':
      // Accurate Veda Mata Savitur Five-Rayed Solar Lotus & Sacred Book
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="11.5" r="4" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 3.5v2.5M9.5 6l1.8 1.8M22.5 6l-1.8 1.8M6.5 11.5h2.5M23 11.5h2.5" strokeWidth={1.35} />
          {/* Open Veda Pustaka */}
          <path d="M5.5 20.5c3.5-1.4 7.2-.8 10.5 1.5 3.3-2.3 7-2.9 10.5-1.5v6c-3.5-1.3-7.2-.7-10.5 1.4-3.3-2.1-7-2.7-10.5-1.4v-6z" fill="currentColor" fillOpacity="0.12" />
          <line x1="16" y1="22" x2="16" y2="27.8" strokeWidth={1.3} />
        </svg>
      );

    case 'Annapurna':
      // Accurate Kashi Annapurna Akshaya Patra (Sacred Bowl of Abundance) & Darvi Ladle
      return (
        <svg {...commonProps}>
          {/* Sacred Ladle (Darvi) resting across bowl */}
          <path d="M16 14.5L25 5.5" strokeWidth={1.75} />
          <circle cx="25.5" cy="5.2" r="1.4" fill="currentColor" stroke="none" />
          {/* Rising sacred warmth wisps */}
          <path d="M11.5 11.5c-.6-1.5.6-2.5 0-4M16 10.5c-.6-1.5.6-2.5 0-4" strokeWidth={1.2} />
          {/* Akshaya Patra Bowl */}
          <path
            d="M5.5 15.5h21c-.8 6.2-4.8 10-10.5 10s-9.7-3.8-10.5-10z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M11 27.5h10" strokeWidth={1.7} />
        </svg>
      );

    case 'Navagraha':
      // Accurate 9-Planet Navagraha Mandala (Central Surya + 8 Orbiting Grahas)
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="10.5" strokeWidth={1.1} strokeOpacity={0.55} />
          <circle cx="16" cy="16" r="3.4" fill="currentColor" fillOpacity="0.22" />
          <circle cx="16" cy="16" r="1.2" fill="currentColor" stroke="none" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const cx = 16 + Math.cos(angle) * 10.5;
            const cy = 16 + Math.sin(angle) * 10.5;
            return (
              <circle
                key={i}
                cx={Number(cx.toFixed(1))}
                cy={Number(cy.toFixed(1))}
                r="1.75"
                fill="currentColor"
                stroke="none"
              />
            );
          })}
        </svg>
      );

    case 'Brahma':
      // Four-petaled Cosmic Lotus & Open Vedas
      return (
        <svg {...commonProps}>
          <path d="M16 5c-2.5 3.6-2.5 8 0 11 2.5-3 2.5-7.4 0-11z" fill="currentColor" fillOpacity="0.16" />
          <path d="M16 16c-5-1.5-7.5-4.5-7-8.5 3.5 1.2 5.8 4 7 8.5z" />
          <path d="M16 16c5-1.5 7.5-4.5 7-8.5-3.5 1.2-5.8 4-7 8.5z" />
          <path d="M7 20.5c3-1 6-.5 9 1.2 3-1.7 6-2.2 9-1.2v5.5c-3-1-6-.5-9 1.2-3-1.7-6-2.2-9-1.2v-5.5z" fill="currentColor" fillOpacity="0.12" />
          <line x1="16" y1="21.7" x2="16" y2="27" strokeWidth={1.3} />
        </svg>
      );

    case 'Parvati':
      // Sacred Shakti Crescent & Blooming Himalayan Lotus
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="9.5" r="2.2" fill="currentColor" stroke="none" />
          <path d="M10.5 12c1.8 3 9.2 3 11 0" strokeWidth={1.6} />
          <path d="M16 16.5c-2.8 3.2-2.8 7.5 0 10.5 2.8-3 2.8-7.3 0-10.5z" fill="currentColor" fillOpacity="0.16" />
          <path d="M16 26.5c-5.5-.5-9-3.5-9.5-7.2 4 .8 7.2 3 9.5 7.2z" />
          <path d="M16 26.5c5.5-.5 9-3.5 9.5-7.2-4 .8-7.2 3-9.5 7.2z" />
        </svg>
      );

    case 'Radha':
      // Vrindavan Lotus Crowned by Tilak & Subtle Flute Ray
      return (
        <svg {...commonProps}>
          <path d="M16 6c-2.8 4-2.8 9 0 12.5 2.8-3.5 2.8-8.5 0-12.5z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 18.5c-5.2-1.4-8.2-5-7.8-9.5 3.8 1.4 6.5 4.6 7.8 9.5z" />
          <path d="M16 18.5c5.2-1.4 8.2-5 7.8-9.5-3.8 1.4-6.5 4.6-7.8 9.5z" />
          <path d="M7.5 24.5L24.5 21.5" strokeWidth={1.7} />
          <circle cx="13" cy="23.5" r="0.85" fill="currentColor" stroke="none" />
          <circle cx="16.5" cy="22.9" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Sita':
      // Sacred Mithila Golden Lotus & Protective Halo
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="14" r="9.5" strokeDasharray="2 2.4" strokeWidth={1.2} />
          <path d="M16 8.5c-2.4 3.4-2.4 7.6 0 10.5 2.4-2.9 2.4-7.1 0-10.5z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 19c-4.5-1.2-7-4.2-6.5-8 3.2 1.2 5.4 3.8 6.5 8z" />
          <path d="M16 19c4.5-1.2 7-4.2 6.5-8-3.2 1.2-5.4 3.8-6.5 8z" />
          <path d="M10 26.5h12" strokeWidth={1.6} />
        </svg>
      );

    case 'Shani':
      // Saturnian Ringed Sphere & Justice Scales / Danda
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="5.5" fill="currentColor" fillOpacity="0.18" />
          <ellipse cx="16" cy="16" rx="12" ry="4.2" transform="rotate(-24 16 16)" strokeWidth={1.6} />
          <circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Dhanvantari':
      // Golden Amrita Kalasha with Sacred Healing Leaf
      return (
        <svg {...commonProps}>
          <path d="M16 5c-2.5 2.4-2.5 5.4 0 7.5 2.5-2.1 2.5-5.1 0-7.5z" fill="currentColor" fillOpacity="0.22" />
          <path d="M12 13h8" strokeWidth={1.8} />
          <path d="M11 13c-3 2.5-3.5 9.5 0 13.5h10c3.5-4 3-11 0-13.5H11z" fill="currentColor" fillOpacity="0.14" />
          <path d="M13 19.5h6M16 16.5v6" strokeWidth={1.5} />
        </svg>
      );

    case 'Hayagriva':
      // Open Veda Manuscript Crowned with Radiant Jnana Flame
      return (
        <svg {...commonProps}>
          <path d="M16 4.5c-2 2.8-2.2 5.2 0 7 2.2-1.8 2-4.2 0-7z" fill="currentColor" fillOpacity="0.24" />
          <path d="M5.5 15.5c3.5-1.6 7.2-.9 10.5 1.5 3.3-2.4 7-3.1 10.5-1.5v9c-3.5-1.4-7.2-.7-10.5 1.6-3.3-2.3-7-3-10.5-1.6v-9z" fill="currentColor" fillOpacity="0.14" />
          <line x1="16" y1="17" x2="16" y2="26" strokeWidth={1.4} />
        </svg>
      );

    case 'Varaha':
      // Earth Globe (Bhudevi) Uplifted on Curved Crescent Tusks
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="12" r="5.5" fill="currentColor" fillOpacity="0.18" />
          <path d="M11 12h10M16 6.5c-1.8 2.2-1.8 8.8 0 11M16 6.5c1.8 2.2 1.8 8.8 0 11" strokeWidth={1.1} />
          <path d="M7.5 16.5c.8 6 4.5 9.5 8.5 9.5s7.7-3.5 8.5-9.5" strokeWidth={2} />
          <path d="M11 27.5h10" strokeWidth={1.5} />
        </svg>
      );

    case 'Vamana':
      // Sacred Palm-Leaf Umbrella (Chatra) & Kamandalu Staff
      return (
        <svg {...commonProps}>
          <path d="M5.5 15.5a10.5 10.5 0 0121 0H5.5z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 5v21.5a2 2 0 01-4 0" strokeWidth={1.75} />
          <path d="M10.5 15.5c1.5-4.5 3.5-8 5.5-10.5M21.5 15.5c-1.5-4.5-3.5-8-5.5-10.5" strokeWidth={1.15} />
        </svg>
      );

    case 'Parashurama':
      // Sacred Parashu (Battle-Axe of Dharma)
      return (
        <svg {...commonProps}>
          <path d="M12.5 5v22.5" strokeWidth={2.1} />
          <path d="M12.5 8.5c5.5-.5 10.5 1.8 11.5 5.5-1 3.7-6 6-11.5 5.5V8.5z" fill="currentColor" fillOpacity="0.2" />
          <path d="M12.5 11.5H8.5v5h4" strokeWidth={1.5} />
        </svg>
      );

    case 'Jagannath':
      // Iconic Puri Jagannath Radiant Circular Eyes & Urdhva Tilak
      return (
        <svg {...commonProps}>
          <rect x="6" y="7" width="20" height="18" rx="6" fill="currentColor" fillOpacity="0.12" />
          <circle cx="11.5" cy="15" r="2.8" fill="currentColor" fillOpacity="0.2" />
          <circle cx="11.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="20.5" cy="15" r="2.8" fill="currentColor" fillOpacity="0.2" />
          <circle cx="20.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
          <path d="M16 9v5M12 20.5c2.2 1.8 5.8 1.8 8 0" strokeWidth={1.5} />
        </svg>
      );

    case 'Vitthala':
      // Pandharpur Gopichandan Tilak & Sacred Brick (Veet) Pedestal
      return (
        <svg {...commonProps}>
          <path d="M11 6.5v10c0 3 2.2 5 5 5s5-2 5-5v-10" strokeWidth={2} />
          <circle cx="16" cy="14" r="1.6" fill="currentColor" stroke="none" />
          <rect x="7" y="23" width="18" height="4.5" rx="1" fill="currentColor" fillOpacity="0.18" />
        </svg>
      );

    case 'Bhairava':
      // Kala Bhairava Trishul & Crescent Aura
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="11" strokeDasharray="3 2" strokeWidth={1.2} />
          <path d="M16 6v20" strokeWidth={1.85} />
          <path d="M10.5 9.5c0 4.5 2.5 6.8 5.5 6.8s5.5-2.3 5.5-6.8" strokeWidth={1.6} />
          <circle cx="16" cy="21" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Lalita':
      // Sri Chakra Interlocking Sacred Triangles (Shatkona & Bindu)
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="11" strokeWidth={1.2} />
          <polygon points="16,6 24.5,21 7.5,21" fill="currentColor" fillOpacity="0.12" />
          <polygon points="16,26 24.5,11 7.5,11" fill="currentColor" fillOpacity="0.12" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Meenakshi':
      // Sacred Matsya (Fish-Eyed Grace) & Temple Lotus
      return (
        <svg {...commonProps}>
          <path d="M5.5 15.5c3.5-5 10.5-6 16.5-1.5 2-2.5 3.8-3 4.5-3-.8 2-.8 6 0 9-.7 0-2.5-.5-4.5-3-6 4.5-13 3.5-16.5-1.5z" fill="currentColor" fillOpacity="0.16" />
          <circle cx="11.5" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
          <path d="M10 24.5c4 1.5 8 1.5 12 0" strokeWidth={1.4} />
        </svg>
      );

    case 'Ganga':
      // Flowing Celestial River Waves & Kalasha Drop
      return (
        <svg {...commonProps}>
          <path d="M16 5.5c-3 4-4 6.5-4 8.5a4 4 0 008 0c0-2-1-4.5-4-8.5z" fill="currentColor" fillOpacity="0.2" />
          <path d="M5.5 21.5c2.5-2 5-2 7.5 0s5 2 7.5 0 4.5-2 6 0" strokeWidth={1.65} />
          <path d="M5.5 26c2.5-2 5-2 7.5 0s5 2 7.5 0 4.5-2 6 0" strokeWidth={1.5} />
        </svg>
      );

    default:
      // Sacred Temple Diya & Flame for Universal
      return (
        <svg {...commonProps}>
          <path
            d="M16 4.5c-2.6 3.5-3.2 6.2-1.5 8a2.1 2.1 0 003 0c1.7-1.8 1.1-4.5-1.5-8z"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <path
            d="M5.5 16.5h21c-1 5.2-4.8 8.2-10.5 8.2S6.5 21.7 5.5 16.5z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M11 27.2h10" strokeWidth={1.7} />
        </svg>
      );
  }
}
