/**
 * Authentic Classical Vastu Shastra End-to-End Guide & Non-Demolition Solutions
 * Grounded in traditional Indian architectural treatises:
 * Mayamata, Manasara, Vishwakarma Prakasha, Brihat Samhita & Samaranganasutradhara.
 */

export type VastuDirectionId =
  | 'NW'
  | 'N'
  | 'NE'
  | 'W'
  | 'CENTER'
  | 'E'
  | 'SW'
  | 'S'
  | 'SE';

export interface VastuMandalaZone {
  id: VastuDirectionId;
  shortLabel: string;
  directionName: string;
  sanskritName: string;
  rulingDeity: string;
  element: 'Water (Jala)' | 'Fire (Agni)' | 'Earth (Prithvi)' | 'Air (Vayu)' | 'Space (Akasha)';
  rulingGraha: string;
  energyNature: string;
  idealPlacements: string[];
  avoidPlacements: string[];
  recommendedColors: string[];
  sacredRemedyElement: string;
  zoneMantra: string;
}

export const VASTU_MANDALA_ZONES: VastuMandalaZone[] = [
  {
    id: 'NW',
    shortLabel: 'NW',
    directionName: 'North-West',
    sanskritName: 'वायव्य कोण · Vāyavya Koṇa',
    rulingDeity: 'Lord Vayu (Wind & Movement)',
    element: 'Air (Vayu)',
    rulingGraha: 'Chandra (Moon)',
    energyNature: 'Mobility, social goodwill, guest hospitality, support & healthy turnover',
    idealPlacements: [
      'Guest bedroom & unmarried daughter’s room',
      'Septic tank, bathroom & toilet (strictly away from exact NW corner diagonal)',
      'Finished goods storage, grain store & vehicle parking',
      'Alternative kitchen (if South-East is unavailable)',
    ],
    avoidPlacements: [
      'Master bedroom of family head (causes restlessness)',
      'Main heavy cash locker or long-term wealth vault',
      'Heavy underground water sump right on the NW corner',
    ],
    recommendedColors: ['Off-white', 'Pearl silver', 'Soft cream', 'Light grey'],
    sacredRemedyElement: 'White/silver accents, Chandra Yantra, clear cross-ventilation',
    zoneMantra: 'ॐ वायवे नमः · Om Vāyave Namaḥ',
  },
  {
    id: 'N',
    shortLabel: 'N',
    directionName: 'North',
    sanskritName: 'उत्तर दिशा · Uttara Diśā',
    rulingDeity: 'Lord Kubera (Wealth & Prosperity)',
    element: 'Water (Jala)',
    rulingGraha: 'Budha (Mercury)',
    energyNature: 'Career growth, financial flow, intellect, communication & new opportunities',
    idealPlacements: [
      'Main entrance (3rd, 4th & 5th padas — Mukhya, Bhallata, Soma)',
      'Living room, study, home office & treasury facing North',
      'Open verandah, balcony, windows & low-height greenery',
      'Underground water tank or drinking water source',
    ],
    avoidPlacements: [
      'High heavy walls, solid clutter or heavy storage blocking North light',
      'Kitchen stove or septic tank',
      'Garbage bins, shoe racks or broken electronics',
    ],
    recommendedColors: ['Soft green', 'Mint', 'Ivory white', 'Light sky blue'],
    sacredRemedyElement: 'Kubera Yantra, clean green Tulsi/money plant, open natural light',
    zoneMantra: 'ॐ कुबेराय नमः · Om Kuberāya Namaḥ',
  },
  {
    id: 'NE',
    shortLabel: 'NE',
    directionName: 'North-East',
    sanskritName: 'ईशान कोण · Īśāna Koṇa',
    rulingDeity: 'Lord Ishana (Shiva · Supreme Wisdom)',
    element: 'Water (Jala)',
    rulingGraha: 'Brihaspati (Jupiter)',
    energyNature: 'Spiritual clarity, meditation, health, harmony & positive prana inflow',
    idealPlacements: [
      'Pooja Room / Home Mandir & meditation corner',
      'Main entrance (Shikhi/Parjanya/Jayanta auspicious padas)',
      'Underground borewell, clean water sump or rainwater harvesting pit',
      'Open courtyard, light study desk or Tulsi plant (outside in open air)',
    ],
    avoidPlacements: [
      'Toilet, septic tank or bathroom (most severe Vastu defect)',
      'Kitchen stove, fire hearth or heavy inverter/generator',
      'Heavy staircase, master bedroom or tall dark storage',
    ],
    recommendedColors: ['Pure white', 'Pale yellow', 'Light cream', 'Soft sky'],
    sacredRemedyElement: 'Clean copper water kalasha, morning ghee diya, clutter-free openness',
    zoneMantra: 'ॐ ईशानाय नमः · Om Īśānāya Namaḥ',
  },
  {
    id: 'W',
    shortLabel: 'W',
    directionName: 'West',
    sanskritName: 'पश्चिम दिशा · Paścima Diśā',
    rulingDeity: 'Lord Varuna (Cosmic Order & Gains)',
    element: 'Space (Akasha)',
    rulingGraha: 'Shani (Saturn)',
    energyNature: 'Stability of gains, fulfillment of efforts, discipline & educational depth',
    idealPlacements: [
      'Children’s bedroom & study room',
      'Dining hall & overhead water tank (West or South-West)',
      'Main entrance in 4th/5th West padas (Pushpadanta, Varuna)',
      'Staircase & bathrooms (in West-North-West zone)',
    ],
    avoidPlacements: [
      'Underground borewell or deep water pit on South-West side of West',
      'Dark damp unventilated corners',
    ],
    recommendedColors: ['Warm white', 'Silver cream', 'Soft slate blue', 'Sand'],
    sacredRemedyElement: 'Balanced earthy-metal tones, evening cleanliness, Varuna water balance',
    zoneMantra: 'ॐ वरुणाय नमः · Om Varuṇāya Namaḥ',
  },
  {
    id: 'CENTER',
    shortLabel: 'CENTER',
    directionName: 'Center (Brahmasthan)',
    sanskritName: 'ब्रह्मस्थान · Brahmasthāna',
    rulingDeity: 'Lord Brahma (Creator & Cosmic Axis)',
    element: 'Space (Akasha)',
    rulingGraha: 'All Navagrahas in Equilibrium',
    energyNature: 'Vital life-force (Prana) hub connecting all eight directions of the home',
    idealPlacements: [
      'Open courtyard (Aangan) or uncluttered central foyer',
      'Natural skylight, clean flooring & gentle ambient lighting',
      'Light circulation hallway allowing free air and light movement',
    ],
    avoidPlacements: [
      'Load-bearing central pillar, heavy staircase or lift shaft',
      'Toilet, kitchen stove, fireplace or sunken pit',
      'Piled clutter, heavy furniture or storage cupboards',
    ],
    recommendedColors: ['Warm ivory', 'Pure white', 'Soft sandstone', 'Light cream'],
    sacredRemedyElement: 'Keep completely light, open & bright; subtle brass/sandstone floor harmony',
    zoneMantra: 'ॐ ब्रह्मणे नमः · Om Brahmaṇe Namaḥ',
  },
  {
    id: 'E',
    shortLabel: 'E',
    directionName: 'East',
    sanskritName: 'पूर्व दिशा · Pūrva Diśā',
    rulingDeity: 'Lord Indra & Surya (Sun · Vitality)',
    element: 'Air (Vayu)',
    rulingGraha: 'Surya (Sun)',
    energyNature: 'Vitality, sunrise prana, social respect, fresh beginnings & family well-being',
    idealPlacements: [
      'Main entrance (3rd & 4th padas — Jayanta & Indra)',
      'Living room, open balcony, large sunrise windows',
      'Study area facing East & morning prayer seating',
      'Bathing area (without attached WC in NE portion)',
    ],
    avoidPlacements: [
      'High solid walls or tall trees blocking morning sunlight',
      'Toilets, septic tanks or garbage dumps',
      'Heavy storerooms',
    ],
    recommendedColors: ['Sunrise ivory', 'Light warm cream', 'Pale sage', 'Soft saffron tint'],
    sacredRemedyElement: 'Copper Surya emblem on East wall, unobstructed morning sunlight',
    zoneMantra: 'ॐ इन्द्राय नमः · ॐ सूर्याय नमः',
  },
  {
    id: 'SW',
    shortLabel: 'SW',
    directionName: 'South-West',
    sanskritName: 'नैऋत्य कोण · Nairṛtya Koṇa',
    rulingDeity: 'Nirriti & Pitru Devatas (Stability)',
    element: 'Earth (Prithvi)',
    rulingGraha: 'Rahu (Ancestral Grounding)',
    energyNature: 'Long-term stability, mastery, family anchorage, strength & financial retention',
    idealPlacements: [
      'Master bedroom of family elders / breadwinner (sleep with head South or West)',
      'Heavy wardrobes, treasury/safe (placed against South wall opening North)',
      'Overhead water tank (highest structural weight in SW)',
      'Solid internal staircase (ascending clockwise)',
    ],
    avoidPlacements: [
      'Main entrance door (drains stability & creates financial leakage)',
      'Underground borewell, sump or septic tank',
      'Pooja room or children’s study desk facing South',
      'Extended or cut South-West plot corner',
    ],
    recommendedColors: ['Warm beige', 'Earthy ochre', 'Terracotta tint', 'Soft mustard'],
    sacredRemedyElement: 'Earthy grounding hues, heavy solid furniture, yellow/ochre balance',
    zoneMantra: 'ॐ निर्ऋतये नमः · Om Nirṛtaye Namaḥ',
  },
  {
    id: 'S',
    shortLabel: 'S',
    directionName: 'South',
    sanskritName: 'दक्षिण दिशा · Dakṣiṇa Diśā',
    rulingDeity: 'Lord Yama (Dharma, Justice & Rest)',
    element: 'Fire (Agni)',
    rulingGraha: 'Mangala (Mars)',
    energyNature: 'Restful sleep, fame, disciplined action, protection & dharma',
    idealPlacements: [
      'Bedrooms (sleeping with head toward South aligns with Earth’s magnetic field)',
      'Main entrance strictly in 3rd/4th South padas (Vitatha / Grihakshata)',
      'Heavy storage, solid compound wall (higher than North/East wall)',
      'Staircase & dining/kitchen extension (toward SE)',
    ],
    avoidPlacements: [
      'Underground water tank or borewell',
      'Main entrance in South-West corner padas (7th–9th)',
      'Open lower floor slope draining toward South',
    ],
    recommendedColors: ['Warm cream', 'Soft coral', 'Muted terracotta', 'Sandstone'],
    sacredRemedyElement: 'Panchamukhi Hanuman protection above South threshold, solid masonry',
    zoneMantra: 'ॐ यमाय धर्मराजाय नमः · Om Yamāya Dharmarājāya Namaḥ',
  },
  {
    id: 'SE',
    shortLabel: 'SE',
    directionName: 'South-East',
    sanskritName: 'आग्नेय कोण · Āgneya Koṇa',
    rulingDeity: 'Lord Agni (Sacred Fire & Digestion)',
    element: 'Fire (Agni)',
    rulingGraha: 'Shukra (Venus)',
    energyNature: 'Metabolic health, warmth, cash liquidity, vitality & joyful energy',
    idealPlacements: [
      'Kitchen (cook facing East; stove on SE platform)',
      'Electrical main board, inverter, geyser & solar panel equipment',
      'Dining area adjacent to West/South side of kitchen',
    ],
    avoidPlacements: [
      'Master bedroom (creates irritability, marital friction & heat)',
      'Underground water tank, borewell or blue water motif',
      'Pooja room or toilet',
    ],
    recommendedColors: ['Warm peach', 'Soft apricot', 'Light terracotta', 'Cream'],
    sacredRemedyElement: 'Balanced warm lighting, keep stove & sink separated (Fire vs Water)',
    zoneMantra: 'ॐ अग्नये नमः · Om Agnaye Namaḥ',
  },
];

export interface VastuLifecycleStage {
  stageNumber: number;
  title: string;
  sanskritTitle: string;
  summary: string;
  keyRules: string[];
  practicalChecklist: string[];
}

export const VASTU_LIFECYCLE_STAGES: VastuLifecycleStage[] = [
  {
    stageNumber: 1,
    title: 'Plot & Site Selection (Bhumi Pariksha)',
    sanskritTitle: 'भूमि परीक्षा · Site Harmony',
    summary:
      'Choose a regular geometric site with clear morning sunlight, clean soil, and natural drainage sloping toward the North or East.',
    keyRules: [
      'Prefer square (1:1) or balanced rectangular plots (ratio up to 1:1.5 or 1:2) with all four 90° corners intact.',
      'An extended North-East (Ishanya) corner is auspicious; avoid plots with missing North-East or extended South-West corners.',
      'Ground slope should be slightly higher in South-West and gently slope down toward North-East for natural rainwater flow.',
      'Check surrounding roads: North, East, or North-East roads are ideal; verify any T-junction (Veedhi Shoola) hits an auspicious pada rather than SW or SE.',
    ],
    practicalChecklist: [
      'Verify true compass North (not approximate street alignment) using a calibrated magnetic/solar compass.',
      'Ensure the plot receives unobstructed morning sun from the East and good air cross-ventilation.',
      'Avoid low-lying marshy land or sites where water stagnates in the South or South-West.',
    ],
  },
  {
    stageNumber: 2,
    title: 'Excavation, Water & Foundation (Shila Nyasa)',
    sanskritTitle: 'शिलान्यास · Foundation Sequence',
    summary:
      'Classical texts prescribe digging first in the light Water zone (North-East) and building structural weight starting from the Earth zone (South-West).',
    keyRules: [
      'Begin earth excavation / borewell digging in the North-East (Ishanya) quadrant first.',
      'Lay the foundation stone (Shila Nyasa) and raise initial masonry weight from South-West (Nairutya), progressing toward South and West.',
      'Place underground water sump / borewell in NE or North; place septic tank in North-West (strictly off the NW diagonal axis).',
      'Keep South and West boundary walls slightly thicker and taller than North and East boundary walls.',
    ],
    practicalChecklist: [
      'Perform simple Bhumi Pujan on an auspicious muhurta before excavation.',
      'Ensure zero underground water pits or rainwater recharge wells in South-West or South-East.',
      'Plan rainwater pipe outlets toward North or East.',
    ],
  },
  {
    stageNumber: 3,
    title: 'Main Entrance & 32-Pada Alignment (Simha Dwara)',
    sanskritTitle: 'सिंहद्वार · Auspicious Entryway',
    summary:
      'The main door is the mouth of prana for the entire household; its exact pada (1/9th division of a wall) matters far more than merely the wall’s compass face.',
    keyRules: [
      'North-facing home: place main door in 3rd, 4th, or 5th pada from NW toward NE (Mukhya, Bhallata, Soma).',
      'East-facing home: place main door in 3rd or 4th pada from NE toward SE (Jayanta, Indra).',
      'South-facing home: place main door strictly in 3rd or 4th pada from SE toward SW (Vitatha, Grihakshata) — never in SW corner.',
      'West-facing home: place main door in 4th or 5th pada from SW toward NW (Pushpadanta, Varuna).',
    ],
    practicalChecklist: [
      'Main door should be the largest door in the home, made of quality solid wood, opening inward clockwise.',
      'Keep threshold clean, well-lit, creak-free, and adorned with a subtle Swastika/Om or mango-leaf Torana.',
      'Avoid electric poles, dead trees, or open drains directly facing the exact centerline of the main door.',
    ],
  },
  {
    stageNumber: 4,
    title: 'Interior Zoning, Structural Weight & Elements',
    sanskritTitle: 'गृहविन्यास · Pancha Mahabhuta Balance',
    summary:
      'Align Fire (Kitchen) in SE, Water (Sump/Pooja) in NE, Earth (Master Bed/Overhead Tank) in SW, Air (Guests/Circulation) in NW, and keep Space (Brahmasthan) open.',
    keyRules: [
      'Maintain a clear open Brahmasthan (central 1/9th of the floor plan) without toilets, kitchens, or massive columns.',
      'Keep Fire and Water separated inside the kitchen: stove in SE corner (cook facing East) and sink/RO purifier on the North or NE counter.',
      'Ensure all staircases ascend clockwise (turning right as you climb) and locate them in South, West, or South-West.',
      'Ensure total number of windows and doors is well-balanced with generous openings on North and East elevations.',
    ],
    practicalChecklist: [
      'Place beds so heads point South or East (never North) and avoid overhead structural beams directly above beds.',
      'Keep toilet seats oriented along the North–South axis (facing North or South, never East).',
      'Avoid placing mirrors directly reflecting the bed or main entrance door.',
    ],
  },
  {
    stageNumber: 5,
    title: 'Office, Shop & Commercial Vastu',
    sanskritTitle: 'व्यापार वास्तु · Workplace Prosperity',
    summary:
      'Support clear decision-making, smooth customer flow, and reliable financial discipline in offices, clinics, and retail shops.',
    keyRules: [
      'Owner / MD cabin belongs in the South-West with solid wall support behind the chair, facing North or East.',
      'Accounts, finance, and cash safe should sit in the South-West or North zone, with the locker door opening toward North (Kubera).',
      'Reception and customer entry work best in North, East, or North-East with welcoming warm lighting.',
      'Inventory of fast-moving finished goods belongs in the North-West (Vayu zone) to encourage steady sales turnover.',
    ],
    practicalChecklist: [
      'Keep staff desks facing North or East with solid back support (never sitting with back to a main door).',
      'Place servers, electrical panels, and pantry heating appliances in the South-East.',
      'Keep the entrance corridor clutter-free, bright, and clean every morning.',
    ],
  },
  {
    stageNumber: 6,
    title: 'Griha Pravesh & Vastu Shanti Rituals',
    sanskritTitle: 'गृहप्रवेश एवं वास्तुशान्ति',
    summary:
      'Before moving into a new or renovated home, sanctify the five elements and offer gratitude to Vastu Purusha and the directional deities.',
    keyRules: [
      'Select an auspicious Griha Pravesh Muhurta during Uttarayana (typically Magha, Phalguna, Vaishakha, Jyeshtha) avoiding Rahu Kalam and Amavasya.',
      'Perform Ganapati Puja, Kalasha Sthapana, Navagraha Shanti, and Vastu Purusha Homa before shifting heavy furniture.',
      'Boil fresh milk in a new vessel on the South-East stove until it gently overflows as a symbol of abundance, and offer first naivedyam to the deity.',
      'Recite the Vastu Gayatri Mantra and light a ghee lamp in the North-East every dusk for the first 40 days.',
    ],
    practicalChecklist: [
      'Enter right foot first carrying a copper Kalasha filled with clean water, turmeric, mango leaves, and coconut.',
      'Ensure construction work, doors, and roof are fully complete before conducting Apoorva Griha Pravesh.',
      'Offer Annadanam (sattvic meal) to family, priests, artisans, and elders.',
    ],
  },
];

export interface VastuRoomGuide {
  id: string;
  roomName: string;
  sanskritName: string;
  idealDirections: VastuDirectionId[];
  acceptableDirections: VastuDirectionId[];
  avoidDirections: VastuDirectionId[];
  facingOrOrientation: string;
  idealColors: string;
  keyGuidelines: string[];
  nonDemolitionFixes: string[];
}

export const VASTU_ROOM_GUIDES: VastuRoomGuide[] = [
  {
    id: 'pooja-room',
    roomName: 'Pooja Room / Home Mandir',
    sanskritName: 'देवगृह · Deva Gṛha',
    idealDirections: ['NE'],
    acceptableDirections: ['E', 'N'],
    avoidDirections: ['S', 'SW', 'SE'],
    facingOrOrientation: 'Face East or North while praying; place idols along the East or West wall with 1 inch breathing gap from the wall.',
    idealColors: 'Pure white, pale saffron-cream, light yellow',
    keyGuidelines: [
      'Keep the mandir on the ground floor (avoid basement or directly under a staircase or toilet).',
      'Use copper, brass, wood, or marble for the altar; keep idols under 9 inches tall for home worship.',
      'Light the diya on the right side of the deity (South-East of the altar) and place the water kalasha in the North-East.',
    ],
    nonDemolitionFixes: [
      'If forced into another room (e.g. living room), place a clean wooden mandir cabinet in the room’s North-East corner with subtle doors/curtain when not in use.',
      'Never share a direct wall with a toilet; if unavoidable, add a wooden backing board and keep the altar elevated.',
    ],
  },
  {
    id: 'kitchen',
    roomName: 'Kitchen & Cooking Area',
    sanskritName: 'पाकशाला · Pākaśālā',
    idealDirections: ['SE'],
    acceptableDirections: ['NW'],
    avoidDirections: ['NE', 'SW', 'CENTER'],
    facingOrOrientation: 'Cook facing East (in SE kitchen) or East/North (in NW kitchen).',
    idealColors: 'Warm cream, soft peach, light terracotta, pale yellow (avoid stark black or dark blue slabs)',
    keyGuidelines: [
      'Place gas stove/hob in the South-East corner of the kitchen and sink/water filter in the North-East or North.',
      'Keep at least 2–3 feet separation between stove (Fire) and sink/fridge (Water).',
      'Store heavy grains and provisions on the South or West shelves.',
    ],
    nonDemolitionFixes: [
      'If stove and sink are side-by-side, place a small green plant or wooden chopping board divider between them to harmonize Fire and Water.',
      'If the kitchen is in the North-East, shift the stove to the South-East corner of that room, paint walls soft cream/yellow, and keep a copper vessel of water in the NE.',
    ],
  },
  {
    id: 'master-bedroom',
    roomName: 'Master Bedroom',
    sanskritName: 'मुख्य शयनकक्ष · Mukhya Śayana',
    idealDirections: ['SW'],
    acceptableDirections: ['S', 'W'],
    avoidDirections: ['NE', 'SE', 'CENTER'],
    facingOrOrientation: 'Sleep with head toward South (best) or East; never place head toward North.',
    idealColors: 'Earthy beige, warm ivory, soft sandstone, muted rose-cream',
    keyGuidelines: [
      'Position bed against the solid South or West wall with accessible space on three sides.',
      'Keep heavy wardrobes on the South or West wall; keep cash locker inside the South wall opening toward North.',
      'Avoid placing mirrors directly facing the bed, and avoid keeping live water fountains or aquariums inside the bedroom.',
    ],
    nonDemolitionFixes: [
      'If a mirror faces the bed, drape a neat cloth cover at night or shift the dresser to the side wall.',
      'If an overhead beam runs across the bed, shift the bed slightly or use a light false-ceiling panel to visually soften the beam.',
    ],
  },
  {
    id: 'main-entrance',
    roomName: 'Main Entrance (Simha Dwara)',
    sanskritName: 'मुख्यद्वार · Mukhya Dvāra',
    idealDirections: ['NE', 'N', 'E'],
    acceptableDirections: ['W', 'NW'],
    avoidDirections: ['SW', 'SE'],
    facingOrOrientation: 'Open inward clockwise; ensure bright illumination and clean unobstructed approach.',
    idealColors: 'Natural teak/wood finish, warm cream, soft brass hardware',
    keyGuidelines: [
      'Ensure the main door sits in the auspicious padas of its facing wall (especially vital for South or West homes).',
      'Maintain a raised wooden or stone threshold strip (Dehleez) to anchor household energy.',
      'Keep shoes neatly inside a closed cabinet to one side rather than scattered across the threshold.',
    ],
    nonDemolitionFixes: [
      'For South or South-West facing entries, keep the foyer exceptionally bright, add a wooden threshold, place Panchamukhi Hanuman or Swastika emblem above the frame, and keep a pair of lush green plants outside.',
      'Keep door hinges oiled so the entrance never squeaks.',
    ],
  },
  {
    id: 'living-room',
    roomName: 'Living & Drawing Room',
    sanskritName: 'अतिथिशाला · Sabhā Kakṣa',
    idealDirections: ['N', 'E', 'NE'],
    acceptableDirections: ['NW', 'W'],
    avoidDirections: ['SW'],
    facingOrOrientation: 'Host sits facing North or East; guests sit facing South or West.',
    idealColors: 'Warm white, soft cream, pale pistachio, light golden ochre',
    keyGuidelines: [
      'Keep heavy sofas along the South and West walls; leave North and East walls lighter with open windows.',
      'Place TV or electronics along the South-East wall.',
      'Display serene, uplifting artwork (sunrise, nature, sacred motifs) rather than scenes of conflict or barren landscapes.',
    ],
    nonDemolitionFixes: [
      'Use warm ambient lamps in dark corners and ensure cross-ventilation from North/East windows.',
      'Declutter the center of the living room if it overlaps the home’s Brahmasthan.',
    ],
  },
  {
    id: 'study-kids',
    roomName: 'Study & Children’s Room',
    sanskritName: 'अध्ययन कक्ष · Adhyayana Kakṣa',
    idealDirections: ['W', 'E', 'NE'],
    acceptableDirections: ['N', 'NW'],
    avoidDirections: ['SW', 'SE'],
    facingOrOrientation: 'Face East or North while studying, with a solid wall behind the chair.',
    idealColors: 'Soft ivory, sage green, pale yellow, serene sky blue',
    keyGuidelines: [
      'Keep the study desk uncluttered with good natural light from the left or front.',
      'Avoid studying directly under an overhead storage loft or concrete beam.',
      'Keep books neatly arranged along West or South walls.',
    ],
    nonDemolitionFixes: [
      'If the room is in the South, rotate only the study desk so the student faces East or North while reading.',
      'Place a small crystal/brass Saraswati emblem or motivational goal board on the East wall.',
    ],
  },
  {
    id: 'toilet-bath',
    roomName: 'Bathroom & Toilet',
    sanskritName: 'शौचालय · Śaucālaya',
    idealDirections: ['NW', 'W'],
    acceptableDirections: ['S'],
    avoidDirections: ['NE', 'SW', 'CENTER', 'SE'],
    facingOrOrientation: 'Orient commode along the North–South axis; slope bathroom floor toward North or East drain.',
    idealColors: 'Clean white, light beige, pale cream, soft pastel grey',
    keyGuidelines: [
      'Keep bathroom doors always closed when not in use and install a strong exhaust fan for dry air.',
      'Place geyser/electrical heater in the South-East corner of the bathroom and mirror on the North or East wall.',
      'Fix dripping taps immediately—persistent leaks symbolize steady energy and financial drain.',
    ],
    nonDemolitionFixes: [
      'Place a small glass/ceramic bowl of unrefined sea salt in the bathroom corner and replace it weekly to absorb damp stagnant energy.',
      'Keep a brass/copper threshold strip outside a North-East or South-West toilet door and keep exhaust/ventilation running regularly.',
    ],
  },
  {
    id: 'staircase',
    roomName: 'Internal Staircase',
    sanskritName: 'सोपान · Sopāna',
    idealDirections: ['SW', 'S', 'W'],
    acceptableDirections: ['NW', 'SE'],
    avoidDirections: ['NE', 'CENTER'],
    facingOrOrientation: 'Ascend clockwise (turning right while climbing up); odd number of risers (e.g., 15, 17, 19, 21).',
    idealColors: 'Warm sandstone, cream, earthy wood tones',
    keyGuidelines: [
      'Avoid building a Pooja room, kitchen, or cash safe under the staircase; use under-stair space only for neat enclosed general storage.',
      'Ensure staircase steps are well-lit and never begin directly facing the main entrance door.',
    ],
    nonDemolitionFixes: [
      'If a staircase falls in the North-East, paint it bright ivory/cream, keep it brightly illuminated, and avoid storing heavy junk underneath.',
      'Add a subtle light partition or decorative screen if the stairs face the front door directly.',
    ],
  },
  {
    id: 'water-tank',
    roomName: 'Borewell, Sump & Overhead Tank',
    sanskritName: 'जलस्थान · Jala Sthāna',
    idealDirections: ['NE', 'N', 'E'],
    acceptableDirections: ['W'],
    avoidDirections: ['SW', 'SE', 'S', 'CENTER'],
    facingOrOrientation: 'Underground water (borewell/sump) in NE/N/E; Heavy overhead water tank strictly in SW or West.',
    idealColors: 'White or light cream for overhead tank (avoid black tank in NE)',
    keyGuidelines: [
      'Underground water is light/receptive → belongs in North-East, North, or East.',
      'Overhead water tank is heavy structural mass → belongs in South-West or West roof.',
      'Never place an overhead tank directly above the Pooja room or Brahmasthan.',
    ],
    nonDemolitionFixes: [
      'If an existing overhead tank sits in the North-East, keep it smaller/white-painted and add heavier planter/utility mass in the South-West terrace to restore balance.',
      'If an underground sump exists in the South-West, keep its lid tightly sealed flush with earthy tiles and install a clean water feature or rainwater pit in the North-East.',
    ],
  },
  {
    id: 'treasury-safe',
    roomName: 'Wealth Locker / Safe (Kubera Sthan)',
    sanskritName: 'कोषागार · Koṣāgāra',
    idealDirections: ['SW', 'N'],
    acceptableDirections: ['W', 'S'],
    avoidDirections: ['NE', 'SE', 'NW'],
    facingOrOrientation: 'Place safe against the solid South or West wall so its door opens toward North (direction of Lord Kubera).',
    idealColors: 'Warm cream, metallic brass/gold interior accents',
    keyGuidelines: [
      'Never place the safe under a heavy beam or directly facing a bathroom door.',
      'Keep financial documents tidy inside; avoid placing clutter or unpaid bills on top of the safe.',
    ],
    nonDemolitionFixes: [
      'Place a small mirror inside the safe door to symbolically double savings, and keep a clean silver coin or Shree Yantra wrapped in yellow/red cloth.',
    ],
  },
];

export interface VastuDoshaSolution {
  id: string;
  title: string;
  sanskritName: string;
  category: 'Entrance & Structure' | 'Kitchen & Water' | 'Toilet & Corners' | 'Bedrooms & Interior';
  severity: 'High' | 'Moderate' | 'Mild';
  whatHappens: string;
  nonDemolitionSolutions: string[];
  vedicRemedy: string;
  avoidList: string;
}

export const VASTU_DOSHA_SOLUTIONS: VastuDoshaSolution[] = [
  {
    id: 'toilet-in-ne',
    title: 'Toilet or Septic Tank in North-East (Ishanya)',
    sanskritName: 'ईशान शौचालय दोष',
    category: 'Toilet & Corners',
    severity: 'High',
    whatHappens:
      'North-East governs clarity, health, and spiritual peace; waste disposal in this sacred Water zone creates mental heaviness, health friction, and stagnant progress.',
    nonDemolitionSolutions: [
      'If an alternative bathroom exists, repurpose the NE toilet into a clean storage/utility closet and cap the drain permanently.',
      'If it must be used, keep the commode lid and door closed 100% of the time, run a strong exhaust fan, and maintain spotless dryness.',
      'Install a subtle copper/brass threshold strip on the floor outside the bathroom doorway to energetically contain the zone.',
      'Keep a small open bowl of unrefined sea salt in the corner (replace weekly) and use bright white/cream lighting.',
    ],
    vedicRemedy: 'Recite Rudram / Om Namah Shivaya on Mondays and light a pure ghee diya in the clean living/North-East area.',
    avoidList: 'Avoid dark tiles, dripping taps, clutter, or placing a Pooja altar on the shared wall.',
  },
  {
    id: 'sw-main-entrance',
    title: 'South-West (Nairutya) Main Entrance',
    sanskritName: 'नैऋत्य मुख्यद्वार दोष',
    category: 'Entrance & Structure',
    severity: 'High',
    whatHappens:
      'An opening in the Earth-stability zone can cause unpredictable expenses, restlessness, or reduced sense of security for family elders.',
    nonDemolitionSolutions: [
      'If a second door exists in the North, East, or North-East, shift primary daily entry to that door and keep the SW door mostly closed.',
      'Install a solid hardwood threshold strip (Dehleez) and warm bright exterior lighting at the SW doorway.',
      'Use earthy ochre/beige tones around the entrance foyer and keep a heavy solid door without glass gaps.',
      'Place an auspicious Panchamukhi Hanuman or Swastika emblem above the entrance frame.',
    ],
    vedicRemedy: 'Recite Hanuman Chalisa on Tuesdays/Saturdays and perform annual Vastu Shanti Sankalpam.',
    avoidList: 'Avoid water fountains, blue mats, or dark shadowed entryways at a SW door.',
  },
  {
    id: 'kitchen-in-ne',
    title: 'Kitchen Located in North-East (Ishanya)',
    sanskritName: 'ईशान पाकशाला दोष',
    category: 'Kitchen & Water',
    severity: 'High',
    whatHappens:
      'Placing Fire (Agni) inside the Water/Wisdom corner causes clash of elements, frequent domestic stress, and digestive/heat imbalance.',
    nonDemolitionSolutions: [
      'Shift the cooking hob/stove to the South-East sub-corner of the kitchen room so you face East while cooking.',
      'Place a yellow/cream natural stone slab (Jaisalmer yellow or warm granite) beneath the gas stove to buffer Fire with Earth.',
      'Keep a clean copper or brass kalasha of drinking water in the North-East sub-corner of the kitchen.',
      'Paint kitchen walls pale cream or soft pastel yellow—avoid red or bright orange.',
    ],
    vedicRemedy: 'Offer the first morsel of cooked sattvic food in gratitude (Annapurna Stotram) and light a morning lamp.',
    avoidList: 'Avoid keeping trash bins in the North-East or painting the NE kitchen bright red/black.',
  },
  {
    id: 'brahmasthan-blocked',
    title: 'Cluttered, Heavy, or Blocked Center (Brahmasthan)',
    sanskritName: 'ब्रह्मस्थान वेध दोष',
    category: 'Entrance & Structure',
    severity: 'High',
    whatHappens:
      'Weight, pillars, toilets, or clutter at the geometric center restricts prana distribution across all eight directions of the house.',
    nonDemolitionSolutions: [
      'Clear all heavy sofas, center storage cabinets, and footwear from the central 1/9th of the home.',
      'Keep flooring bright (ivory/cream) and enhance overhead warm-white lighting to simulate open sky energy.',
      'If a structural pillar exists near the center, finish it in clean light tones and keep the surrounding space airy and uncluttered.',
    ],
    vedicRemedy: 'Chant Vastu Purusha Mantra or Gayatri Mantra weekly while burning mild natural dhoop/camphor in the home.',
    avoidList: 'Never build a temporary partition, heavy dining table, or storage loft directly in the center.',
  },
  {
    id: 'missing-ne-corner',
    title: 'Cut or Missing North-East Corner',
    sanskritName: 'ईशान कोण विच्छेद',
    category: 'Toilet & Corners',
    severity: 'High',
    whatHappens:
      'An irregular cut in Ishanya reduces natural morning light and receptivity for new opportunities and peace of mind.',
    nonDemolitionSolutions: [
      'Mount a clean, full-height frameless mirror on the North or East wall adjacent to the cut to visually expand the Ishanya zone.',
      'Keep the nearest intact North-East wall bright white/cream with strong warm-daylight illumination.',
      'Place a fresh copper vessel of water (refreshed daily) or healthy indoor bamboo/money plant in that corner.',
    ],
    vedicRemedy: 'Perform Guru/Ishana prayer on Thursdays and keep the North-East strictly spotless.',
    avoidList: 'Do not place heavy wardrobes, inverter batteries, or dusty boxes near a missing NE corner.',
  },
  {
    id: 'bedroom-in-se',
    title: 'Master Bedroom in South-East (Agneya)',
    sanskritName: 'आग्नेय शयन दोष',
    category: 'Bedrooms & Interior',
    severity: 'Moderate',
    whatHappens:
      'Excess Fire energy in the primary sleeping space can trigger short tempers, restless sleep, and avoidable arguments between partners.',
    nonDemolitionSolutions: [
      'Shift the bed toward the South-West sub-corner of the room and sleep with your head pointing South.',
      'Use cooling, soothing colors (warm ivory, pastel mint, soft lavender-cream) instead of fiery red, maroon, or bright orange linens.',
      'Remove clutter, working electronics, and bright red nightlights from bedside tables.',
      'Use warm diffused bedside lamps and fresh natural cotton bedding.',
    ],
    vedicRemedy: 'Keep gentle sandalwood/jasmine natural fragrance in the evening and recite peaceful evening prayers.',
    avoidList: 'Avoid red bedsheets, sharp metallic decor, or keeping mirrors opposite the bed.',
  },
  {
    id: 'stove-sink-clash',
    title: 'Kitchen Stove Directly Facing or Touching Water Sink',
    sanskritName: 'अग्नि-जल संघर्ष दोष',
    category: 'Kitchen & Water',
    severity: 'Moderate',
    whatHappens:
      'Direct contact between Fire (stove) and Water (sink/RO tap) disrupts household harmony and increases minor health or mood swings.',
    nonDemolitionSolutions: [
      'Place a wooden cutting board, small ceramic partition, or healthy green herb pot (like tulsi/mint) between the hob and sink.',
      'If the stove and sink are on opposite parallel counters directly facing each other, offset the stove slightly so they do not align head-on.',
      'Keep the sink dry and clean every night before sleeping.',
    ],
    vedicRemedy: 'Chant Annapoorne Sadapoorne before cooking meals.',
    avoidList: 'Avoid leaving unwashed dishes overnight in the kitchen sink.',
  },
  {
    id: 'borewell-in-sw',
    title: 'Underground Sump or Borewell in South-West',
    sanskritName: 'नैऋत्य जलगर्त दोष',
    category: 'Kitchen & Water',
    severity: 'High',
    whatHappens:
      'Hollowing out the Earth-grounding zone with an underground water pit undermines stability and increases unexpected repair/health expenses.',
    nonDemolitionSolutions: [
      'If possible, cap and decommission the SW sump and construct a primary underground tank or rainwater pit in the North-East.',
      'Keep the SW pit cover solid, heavy, flush with the ground, and finished in earthy sandstone/beige tiles.',
      'Increase structural weight in the South-West (solid compound wall, elevated planter, or overhead tank in SW) to counterbalance the void.',
    ],
    vedicRemedy: 'Perform Vastu Shanti Puja and Bhu-Varaha Stotram recitation.',
    avoidList: 'Avoid leaving the SW water lid open, leaking, or painted blue.',
  },
  {
    id: 'south-facing-home',
    title: 'South-Facing Home Entrance Correction',
    sanskritName: 'दक्षिणमुखी गृह संतुलन',
    category: 'Entrance & Structure',
    severity: 'Moderate',
    whatHappens:
      'A South-facing home is NOT inherently bad—when the door is in the 3rd/4th South pada (southeast of center), it brings fame and discipline; defects arise only if the door sits in the South-West half.',
    nonDemolitionSolutions: [
      'Verify the door’s exact pada: divide the South wall into 9 equal segments from SE (1) to SW (9). Padas 3 & 4 are auspicious!',
      'If your door falls in padas 6–9 (SW side), add a bright, well-proportioned North/East garden gate or balcony opening and keep the SW entry brightly lit with earthy colors.',
      'Keep the South compound wall solid and higher than the North wall, and place a raised wooden threshold at the main door.',
    ],
    vedicRemedy: 'Place a sacred Panchamukhi Hanuman or Sri Ganesha emblem above the doorway and light a lamp at dusk.',
    avoidList: 'Do not panic or abandon a South-facing house—evaluate exact door pada and interior room balance first.',
  },
  {
    id: 'beam-mirror-bedroom',
    title: 'Overhead Beam Above Bed or Mirror Reflecting Bed',
    sanskritName: 'स्तम्भ-दर्पण शयन दोष',
    category: 'Bedrooms & Interior',
    severity: 'Mild',
    whatHappens:
      'Sleeping directly beneath an exposed structural beam creates subtle psychological pressure; mirrors reflecting the sleeper disturb deep restorative rest.',
    nonDemolitionSolutions: [
      'Shift the bed slightly so the beam does not bisect the sleeping area, or install a clean flat gypsum/wooden ceiling cover to hide the exposed beam.',
      'Reposition dressing-table mirrors onto a perpendicular wall, or cover built-in wardrobe mirrors with a neat fabric curtain at night.',
      'Keep the space under the bed clean and free of metal scrap, old shoes, or broken items.',
    ],
    vedicRemedy: 'Recite Rama Raksha or peaceful Shanti Mantra before sleeping with head pointing South or East.',
    avoidList: 'Avoid sleeping with your head toward North or keeping clutter piled beneath the mattress.',
  },
  {
    id: 'staircase-in-ne',
    title: 'Staircase Located in North-East or Center',
    sanskritName: 'ईशान/मध्य सोपान दोष',
    category: 'Entrance & Structure',
    severity: 'Moderate',
    whatHappens:
      'Heavy vertical masonry in the light Ishanya or Brahmasthan zone restricts upward growth and causes recurring delays.',
    nonDemolitionSolutions: [
      'Paint the staircase walls and risers in light ivory or warm cream to reduce visual heaviness.',
      'Ensure bright natural or warm-white illumination along every landing.',
      'Keep the area underneath completely open and clean—never enclose it as a toilet or dark junk store.',
      'Balance weight by placing heavier cabinets or terrace mass in the South-West.',
    ],
    vedicRemedy: 'Keep a sacred lamp lit in the clean NE living/pooja space daily.',
    avoidList: 'Avoid dark granite/black railings or cluttering the staircase landings.',
  },
  {
    id: 'veedhi-shoola',
    title: 'Road Thrust / T-Junction Facing House (Veedhi Shoola)',
    sanskritName: 'वीथीशूल दोष',
    category: 'Entrance & Structure',
    severity: 'Moderate',
    whatHappens:
      'A road terminating directly into a property (T-junction) brings intense oncoming momentum; beneficial when hitting NE/N/E-NE padas, challenging when hitting SW, SE, or NW directly.',
    nonDemolitionSolutions: [
      'Build a solid compound wall with lush evergreen hedge/plants along the road-facing boundary to absorb oncoming glare and noise.',
      'Shift the main pedestrian/car gate slightly off-axis so incoming vehicle headlights never shine straight into the front door.',
      'Keep a small auspicious Om/Swastika brass emblem on the exterior gate pillar.',
    ],
    vedicRemedy: 'Perform Vastu Raksha Sankalpam and maintain bright porch illumination every evening.',
    avoidList: 'Avoid leaving the road-facing boundary low or open directly opposite your front door.',
  },
];

export interface VastuAuditRoomConfig {
  id: string;
  label: string;
  ideal: VastuDirectionId[];
  acceptable: VastuDirectionId[];
  remedyIfSuboptimal: string;
}

export const VASTU_AUDIT_ROOMS: VastuAuditRoomConfig[] = [
  {
    id: 'entrance',
    label: 'Main Entrance Door',
    ideal: ['NE', 'N', 'E'],
    acceptable: ['W', 'NW', 'S'],
    remedyIfSuboptimal:
      'Add a solid wooden threshold, bright warm doorway lighting, Swastika/Panchamukhi Hanuman emblem above the frame, and keep the foyer clutter-free.',
  },
  {
    id: 'pooja',
    label: 'Pooja Room / Home Mandir',
    ideal: ['NE'],
    acceptable: ['E', 'N'],
    remedyIfSuboptimal:
      'Position the wooden altar cabinet in the North-East sub-corner of your room, face East/North during prayer, and keep a clean copper water kalasha.',
  },
  {
    id: 'kitchen',
    label: 'Kitchen (Cooking Stove)',
    ideal: ['SE'],
    acceptable: ['NW'],
    remedyIfSuboptimal:
      'Move the gas stove to the South-East sub-corner of the kitchen, cook facing East, place a warm yellow stone slab under the hob, and separate stove from sink.',
  },
  {
    id: 'master-bed',
    label: 'Master Bedroom',
    ideal: ['SW'],
    acceptable: ['S', 'W'],
    remedyIfSuboptimal:
      'Place the bed in the South-West corner of the room, sleep with head toward South or East, use calming earthy-ivory linens, and avoid mirrors facing the bed.',
  },
  {
    id: 'toilet',
    label: 'Primary Bathroom / Toilet',
    ideal: ['NW', 'W'],
    acceptable: ['S'],
    remedyIfSuboptimal:
      'Keep door and lid strictly closed, run exhaust ventilation, place a weekly-refreshed sea salt bowl in the corner, and add a subtle copper threshold strip outside.',
  },
  {
    id: 'staircase',
    label: 'Staircase / Heavy Storage',
    ideal: ['SW', 'S', 'W'],
    acceptable: ['NW', 'SE'],
    remedyIfSuboptimal:
      'Keep risers brightly lit in light ivory tones, clear any storage underneath, and balance structural weight with solid furnishings in the South-West.',
  },
  {
    id: 'water',
    label: 'Borewell / Underground Water',
    ideal: ['NE', 'N', 'E'],
    acceptable: ['NW'],
    remedyIfSuboptimal:
      'Keep any South/South-West water pit tightly sealed flush with earthy tiles and install a clean rainwater recharge or copper water kalasha in the North-East.',
  },
  {
    id: 'center',
    label: 'Center of Home (Brahmasthan)',
    ideal: ['CENTER'],
    acceptable: ['E', 'N', 'NE'],
    remedyIfSuboptimal:
      'Remove heavy furniture or clutter from the central 1/9th of the floor plan and brighten overhead lighting so prana circulates freely.',
  },
];

export const VASTU_SHANTI_MANTRA = {
  sanskrit:
    'ॐ वास्तुपुरुषाय विद्महे भूपुत्राय धीमहि। तन्नो वास्तुः प्रचोदयात्॥\nनमस्ते वास्तुपुरुषाय भूशय्याभिरताय च। मद्गृहं धनधान्यादि समृद्धं कुरु सर्वदा॥',
  transliteration:
    'Om Vāstupuruṣāya Vidmahe Bhūputrāya Dhīmahi | Tanno Vāstuḥ Pracodayāt ||\nNamaste Vāstupuruṣāya Bhūśayyābhiratāya Ca | Madgṛhaṁ Dhanadhānyādi Samṛddhaṁ Kuru Sarvadā ||',
  meaning:
    'We meditate upon Vastu Purusha, the sacred guardian spirit of the dwelling; may He illuminate our home with harmony, health, peace, and steady abundance.',
};
