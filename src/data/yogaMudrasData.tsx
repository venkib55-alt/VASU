export type YogaGoalTag =
  | 'Stress & Focus'
  | 'Heart & BP'
  | 'Digestion'
  | 'Immunity & Breath'
  | 'Spine & Joints'
  | 'Sleep & Calm';

export interface YogaMudraItem {
  id: string;
  name: string;
  sanskrit: string;
  elementFocus: string;
  goals: YogaGoalTag[];
  activeFingers: ('thumb' | 'index' | 'middle' | 'ring' | 'little')[];
  foldedFingers?: ('thumb' | 'index' | 'middle' | 'ring' | 'little')[];
  positionSteps: string[];
  usages: string[];
  duration: string;
  bestTime: string;
  breathMantra: string;
  precautions: string;
}

export interface NaturalYogaItem {
  id: string;
  name: string;
  sanskrit: string;
  category: 'Flow' | 'Standing' | 'Seated' | 'Backbend' | 'Restorative' | 'Pranayama';
  difficulty: 'Beginner' | 'Gentle' | 'Intermediate';
  goals: YogaGoalTag[];
  positionSteps: string[];
  usages: string[];
  duration: string;
  breathCue: string;
  precautions: string;
}

export const PANCHA_FINGER_ELEMENTS = [
  { finger: 'Thumb (Angushtha)', element: 'Agni (Fire)', quality: 'Metabolism, willpower & transformative warmth' },
  { finger: 'Index (Tarjani)', element: 'Vayu (Air)', quality: 'Circulation, nervous flow & mental motion' },
  { finger: 'Middle (Madhyama)', element: 'Akasha (Space)', quality: 'Clarity, auditory channels & stillness' },
  { finger: 'Ring (Anamika)', element: 'Prithvi (Earth)', quality: 'Vitality, bones, skin & grounding strength' },
  { finger: 'Little (Kanishtha)', element: 'Jal (Water)', quality: 'Hydration, fluidity, joints & calm blood' },
];

export const YOGA_MUDRAS: YogaMudraItem[] = [
  {
    id: 'gyan-mudra',
    name: 'Gyan Mudra (Chin Mudra)',
    sanskrit: 'ज्ञान मुद्रा — Seal of Wisdom',
    elementFocus: 'Agni (Fire) + Vayu (Air)',
    goals: ['Stress & Focus', 'Sleep & Calm'],
    activeFingers: ['thumb', 'index'],
    positionSteps: [
      'Sit comfortably with an upright spine in Padmasana, Sukhasana, or on a chair.',
      'Gently touch the tip of your index finger to the tip of your thumb, forming a soft circle.',
      'Keep the middle, ring, and little fingers softly extended and relaxed.',
      'Rest the backs of both hands on your knees with palms facing upward (Gyan) or downward for grounding (Chin).',
    ],
    usages: [
      'Deepens meditation, memory retention, and study concentration.',
      'Calms anxiety, mental chatter, anger, and sleeplessness.',
      'Balances pituitary and endocrine clarity during daily chanting.',
    ],
    duration: '15–45 minutes daily (can be split into 3 × 15 min)',
    bestTime: 'Early morning Brahma Muhurta or before sleep',
    breathMantra: 'Slow belly breathing · Chant “Om” softly on exhale.',
    precautions: 'Safe for all ages; avoid pressing fingertips too forcefully.',
  },
  {
    id: 'prana-mudra',
    name: 'Prana Mudra',
    sanskrit: 'प्राण मुद्रा — Seal of Vital Life Force',
    elementFocus: 'Agni (Fire) + Prithvi (Earth) + Jal (Water)',
    goals: ['Immunity & Breath', 'Stress & Focus'],
    activeFingers: ['thumb', 'ring', 'little'],
    positionSteps: [
      'Sit upright or stand relaxed with relaxed shoulders.',
      'Join the tips of the ring finger and little finger gently to the tip of the thumb.',
      'Keep the index and middle fingers comfortably straight and relaxed.',
      'Practice with both hands resting on your thighs, palms facing upward.',
    ],
    usages: [
      'Awakens dormant Prana energy to relieve fatigue, weakness, and low immunity.',
      'Traditionally practiced to support eye health, clarity, and vitamin vitality.',
      'Helps overcome daytime lethargy and post-illness exhaustion.',
    ],
    duration: '15–30 minutes daily',
    bestTime: 'Morning or midday (avoid right before bedtime if it feels energizing)',
    breathMantra: 'Deep three-part yogic breath · “Om Pranaya Namaha”.',
    precautions: 'Avoid practicing right before sleep if you experience insomnia.',
  },
  {
    id: 'apana-mudra',
    name: 'Apana Mudra',
    sanskrit: 'अपान मुद्रा — Seal of Purification & Digestion',
    elementFocus: 'Agni (Fire) + Akasha (Space) + Prithvi (Earth)',
    goals: ['Digestion', 'Immunity & Breath'],
    activeFingers: ['thumb', 'middle', 'ring'],
    positionSteps: [
      'Touch the tips of the middle finger and ring finger gently to the tip of the thumb.',
      'Keep the index finger and little finger extended comfortably.',
      'Rest both hands palms-up on your knees and breathe gently into the lower belly.',
    ],
    usages: [
      'Supports natural body detoxification, regular bowel movement, and relief from constipation.',
      'Helps balance blood sugar metabolism, urinary flow, and menstrual comfort.',
      'Calms acidity and sluggish digestion after heavy meals.',
    ],
    duration: '15–30 minutes daily',
    bestTime: 'Morning or 30 minutes after meals',
    breathMantra: 'Slow extended exhalations (4-count inhale, 6-count exhale).',
    precautions: 'Avoid during loose motions/diarrhea or early pregnancy (first 8 months).',
  },
  {
    id: 'vayu-mudra',
    name: 'Vayu Mudra',
    sanskrit: 'वायु मुद्रा — Seal of Air Element Balance',
    elementFocus: 'Calms Excess Vayu (Air) with Agni (Fire)',
    goals: ['Spine & Joints', 'Digestion'],
    activeFingers: ['thumb'],
    foldedFingers: ['index'],
    positionSteps: [
      'Fold the index finger inward so its tip rests gently at the base pad of the thumb.',
      'Place the thumb softly over the middle knuckle of the folded index finger with light pressure.',
      'Keep the middle, ring, and little fingers comfortably straight.',
    ],
    usages: [
      'Relieves trapped gas, bloating, and Vata abdominal discomfort quickly.',
      'Eases arthritis joint stiffness, sciatica tension, neck stiffness, and tremors.',
      'Grounds restless Vata energy after travel or cold exposure.',
    ],
    duration: '15 minutes, up to 2–3 times daily until relief',
    bestTime: 'Anytime (especially after meals for gas or morning for joint stiffness)',
    breathMantra: 'Warm slow nasal breathing · Visualize warm golden steadiness.',
    precautions: 'Discontinue regular daily use once excess gas or Vata symptoms fully subside.',
  },
  {
    id: 'apana-vayu-mudra',
    name: 'Apana Vayu (Hridaya / Mritsanjeevani) Mudra',
    sanskrit: 'अपान वायु मुद्रा — Seal of the Heart',
    elementFocus: 'Combines Vayu + Apana for Cardiac Harmony',
    goals: ['Heart & BP', 'Stress & Focus'],
    activeFingers: ['thumb', 'middle', 'ring'],
    foldedFingers: ['index'],
    positionSteps: [
      'Fold the index finger inward so its tip touches the fleshy base of the thumb.',
      'Simultaneously touch the tips of the middle finger and ring finger to the tip of the thumb.',
      'Keep the little finger straight and relaxed.',
      'Hold gently with both hands resting on your lap, palms up.',
    ],
    usages: [
      'Revered in traditional yoga as the Heart Mudra supporting healthy blood pressure and calm pulse.',
      'Eases chest tightness linked to stress, gas, or palpitations (never replaces emergency medical care).',
      'Promotes emotional equanimity and steady cardiovascular resilience.',
    ],
    duration: '15 minutes twice daily',
    bestTime: 'Morning and early evening in a quiet seated posture',
    breathMantra: 'Slow Anulom Vilom · Silent heart-centered “Om Namo Narayanaya”.',
    precautions: 'Supportive wellness practice only; always seek immediate emergency care for acute chest pain.',
  },
  {
    id: 'surya-mudra',
    name: 'Surya Mudra (Agni Mudra)',
    sanskrit: 'सूर्य मुद्रा — Seal of Solar Fire',
    elementFocus: 'Boosts Agni (Fire) · Reduces Prithvi (Earth)',
    goals: ['Digestion', 'Immunity & Breath'],
    activeFingers: ['thumb'],
    foldedFingers: ['ring'],
    positionSteps: [
      'Bend your ring finger inward so its tip touches the base mound of the thumb.',
      'Press the thumb gently over the back of the folded ring finger.',
      'Keep the index, middle, and little fingers comfortably straight.',
    ],
    usages: [
      'Stimulates sluggish metabolism, digestive fire (Agni), and natural weight balance.',
      'Helps warm cold hands/feet, ease Kapha heaviness, and support healthy thyroid/cholesterol metabolism.',
      'Reduces mucus congestion during cold winter months.',
    ],
    duration: '10–15 minutes once or twice daily',
    bestTime: 'Morning on an empty stomach, seated upright',
    breathMantra: 'Energizing steady breathing · Pair with Surya Namaskar.',
    precautions: 'Avoid during fever, severe acidity/ulcers, extreme summer heat, or if underweight.',
  },
  {
    id: 'varun-mudra',
    name: 'Varun Mudra (Jal Vardhak)',
    sanskrit: 'वरुण मुद्रा — Seal of Water & Radiance',
    elementFocus: 'Agni (Fire) + Jal (Water)',
    goals: ['Digestion', 'Sleep & Calm'],
    activeFingers: ['thumb', 'little'],
    positionSteps: [
      'Gently touch the tip of the little finger to the tip of the thumb.',
      'Keep the index, middle, and ring fingers softly extended without stiffness.',
      'Rest hands lightly on the lap and avoid pressing near the nail of the little finger.',
    ],
    usages: [
      'Balances internal hydration, soothing dry skin, eczema dryness, and brittle hair.',
      'Cools excess Pitta heat, acidity, mouth dryness, and muscular cramping.',
      'Restores natural softness to stiff joints and vocal cords.',
    ],
    duration: '15 minutes daily',
    bestTime: 'Anytime of day',
    breathMantra: 'Cooling Sheetali breath · Gentle calm awareness.',
    precautions: 'Avoid excessive practice during severe cold, asthma congestion, or water retention.',
  },
  {
    id: 'prithvi-mudra',
    name: 'Prithvi Mudra',
    sanskrit: 'पृथ्वी मुद्रा — Seal of Earth & Stability',
    elementFocus: 'Agni (Fire) + Prithvi (Earth)',
    goals: ['Spine & Joints', 'Immunity & Breath'],
    activeFingers: ['thumb', 'ring'],
    positionSteps: [
      'Touch the tip of the ring finger gently to the tip of the thumb.',
      'Keep the index, middle, and little fingers straight and relaxed.',
      'Sit comfortably with feet grounded or cross-legged.',
    ],
    usages: [
      'Strengthens bones, cartilage, nails, hair roots, and healthy body tissues.',
      'Counteracts physical exhaustion, weakness, hair fall, and restless ungrounded stress.',
      'Promotes patience, inner stability, and natural skin glow.',
    ],
    duration: '15–30 minutes daily',
    bestTime: 'Morning or anytime feeling depleted',
    breathMantra: 'Steady deep belly breathing · “Om Prithivyai Namaha”.',
    precautions: 'Practice modestly if dealing with severe Kapha heaviness or fluid congestion.',
  },
  {
    id: 'shunya-mudra',
    name: 'Shunya Mudra',
    sanskrit: 'शून्य मुद्रा — Seal of Still Space',
    elementFocus: 'Calms Excess Akasha (Space) with Agni',
    goals: ['Stress & Focus', 'Sleep & Calm'],
    activeFingers: ['thumb'],
    foldedFingers: ['middle'],
    positionSteps: [
      'Fold the middle finger down so its tip rests on the fleshy pad at the base of the thumb.',
      'Gently rest the thumb over the folded middle finger.',
      'Keep the index, ring, and little fingers straight.',
    ],
    usages: [
      'Traditionally practiced to soothe ear discomfort, mild ringing (tinnitus), and travel motion dizziness.',
      'Relieves heavy head sensation and calms overstimulated auditory nerves.',
      'Supports inner silence before deep meditation.',
    ],
    duration: '15 minutes daily until relief',
    bestTime: 'Seated quietly in a calm room (never while walking or driving)',
    breathMantra: 'Gentle Bhramari humming breath.',
    precautions: 'Stop regular practice once ear symptoms resolve; consult an ENT for infections.',
  },
  {
    id: 'linga-mudra',
    name: 'Linga Mudra',
    sanskrit: 'लिङ्ग मुद्रा — Seal of Inner Warmth',
    elementFocus: 'Amplifies Agni (Fire) Energy',
    goals: ['Immunity & Breath', 'Digestion'],
    activeFingers: ['thumb'],
    positionSteps: [
      'Interlock the fingers of both hands cleanly together in front of your chest or abdomen.',
      'Keep the left thumb pointing straight upward like a sacred flame, encircled gently by the right thumb and right index finger.',
      'Hold gently without clenching the shoulders.',
    ],
    usages: [
      'Generates natural internal warmth to dissolve chest congestion, wet cough, and sinus mucus.',
      'Supports immune resilience during cold damp weather.',
      'Kindles weak digestive warmth when feeling chilled.',
    ],
    duration: '10–15 minutes daily (pair with adequate water intake)',
    bestTime: 'Morning during winter or cold congestion',
    breathMantra: 'Deep steady nasal breathing · “Om Namah Shivaya”.',
    precautions: 'Avoid in high fever, high blood pressure, acidity, or hot summer afternoons.',
  },
  {
    id: 'dhyana-mudra',
    name: 'Dhyana Mudra (Samadhi Mudra)',
    sanskrit: 'ध्यान मुद्रा — Seal of Deep Meditation',
    elementFocus: 'Harmonizes All Five Pancha Mahabhutas',
    goals: ['Stress & Focus', 'Sleep & Calm'],
    activeFingers: ['thumb', 'index', 'middle', 'ring', 'little'],
    positionSteps: [
      'Sit comfortably cross-legged with spine tall and shoulders relaxed.',
      'Place your right hand palm-up resting gently inside your left palm in your lap.',
      'Bring the tips of both thumbs lightly together to form a serene oval bowl.',
    ],
    usages: [
      'Anchors deep stillness, peaceful sleep preparation, and effortless meditative absorption.',
      'Quiets sympathetic stress hormones and emotional overwhelm.',
      'Ideal posture while listening to Om chanting or Vedic stotras.',
    ],
    duration: '15–45 minutes daily',
    bestTime: 'Dawn, dusk (Sandhya), or bedtime',
    breathMantra: 'Natural effortless observation of breath · “So-Ham”.',
    precautions: 'Completely safe and restorative for everyone.',
  },
  {
    id: 'anjali-mudra',
    name: 'Anjali Mudra (Namaskara)',
    sanskrit: 'अञ्जलि मुद्रा — Seal of Sacred Reverence',
    elementFocus: 'Unites Left (Ida) & Right (Pingala) Nadis',
    goals: ['Heart & BP', 'Stress & Focus'],
    activeFingers: ['thumb', 'index', 'middle', 'ring', 'little'],
    positionSteps: [
      'Bring both palms gently together at the center of the chest (Anahata heart center).',
      'Let the thumbs rest lightly against the sternum with a soft hollow space between the center of the palms.',
      'Bow the chin slightly in quiet gratitude and soften the jaw.',
    ],
    usages: [
      'Harmonizes left and right brain hemispheres and settles emotional reactivity instantly.',
      'Relieves wrist/hand tension and cultivates humble devotional presence.',
      'Centers the nervous system before prayer, meals, or yoga practice.',
    ],
    duration: '2–10 minutes at the start and close of practice',
    bestTime: 'Morning prayer, Surya Namaskar, and evening Aarti',
    breathMantra: 'Slow heart-centered exhale · “Om Shanti Shanti Shantih”.',
    precautions: 'Completely safe for all ages.',
  },
  {
    id: 'hakini-mudra',
    name: 'Hakini Mudra',
    sanskrit: 'हाकिनी मुद्रा — Seal of Brain & Memory Clarity',
    elementFocus: 'Unites All Five Elements Across Both Hemispheres',
    goals: ['Stress & Focus', 'Immunity & Breath'],
    activeFingers: ['thumb', 'index', 'middle', 'ring', 'little'],
    positionSteps: [
      'Touch all five fingertips of the right hand gently to the corresponding fingertips of the left hand, forming a soft sphere.',
      'Hold hands comfortably near chest or solar plexus height with elbows relaxed.',
      'On inhalation, touch the tip of the tongue lightly to the roof of the mouth; relax on exhalation.',
    ],
    usages: [
      'Sharpens memory recall, study focus, and creative clarity before important tasks.',
      'Deepens natural diaphragmatic breathing and calms scattered thoughts.',
      'Supports Ajna (third-eye) concentration during contemplative reading.',
    ],
    duration: '5–15 minutes as needed',
    bestTime: 'Morning study, work breaks, or meditation',
    breathMantra: 'Slow rhythmic nasal breathing with soft gaze.',
    precautions: 'Completely safe for students, professionals, and seniors.',
  },
  {
    id: 'shankh-mudra',
    name: 'Shankh Mudra',
    sanskrit: 'शङ्ख मुद्रा — Conch Shell Seal of the Throat',
    elementFocus: 'Harmonizes Vishuddha Throat Center & Vocal Resonance',
    goals: ['Immunity & Breath', 'Stress & Focus'],
    activeFingers: ['thumb', 'index'],
    positionSteps: [
      'Encircle your left thumb gently with the four fingers of your right hand.',
      'Bring the tip of your right thumb to touch the extended middle/index fingertips of your left hand, shaping a sacred conch shell.',
      'Hold lightly in front of the sternum while chanting softly.',
    ],
    usages: [
      'Soothes throat strain, hoarseness, and supports thyroid/Vishuddha circulation.',
      'Enhances vocal clarity and sweetness for chanting bhajans and mantras.',
      'Calms emotional agitation and nurtures inner auspiciousness.',
    ],
    duration: '10–15 minutes daily',
    bestTime: 'Morning before chanting or vocal practice',
    breathMantra: 'Resonant “Om” or Ujjayi breath.',
    precautions: 'Safe for all; keep shoulders and neck relaxed.',
  },
];

export const NATURAL_YOGA_ASANAS: NaturalYogaItem[] = [
  {
    id: 'surya-namaskar',
    name: 'Surya Namaskar (Sun Salutation)',
    sanskrit: 'सूर्य नमस्कार — 12-Step Sacred Flow',
    category: 'Flow',
    difficulty: 'Intermediate',
    goals: ['Immunity & Breath', 'Heart & BP', 'Digestion'],
    positionSteps: [
      'Begin standing tall in Pranamasana (hands in Anjali Mudra at heart), facing the morning east light.',
      'Inhale into Hasta Uttanasana (arms overhead), exhale folding forward into Padahastasana.',
      'Step right leg back (Ashwa Sanchalanasana), transition through Plank, Ashtanga Namaskara (8-point bow), Bhujangasana (Cobra), and Adho Mukha Svanasana (Downward Dog).',
      'Step forward, fold, rise tall with an inhale, and return peacefully to heart center (1 half-round; repeat switching sides).',
    ],
    usages: [
      'Complete whole-body vitality sequence toning every major muscle group, spine, and endocrine gland.',
      'Boosts blood circulation, metabolic fire, lung capacity, and morning energy.',
      'Cultivates gratitude and rhythmic union of breath and movement.',
    ],
    duration: '4–12 slow mindful rounds',
    breathCue: 'Inhale on every chest expansion; exhale on every forward fold.',
    precautions: 'Modify or skip deep inversions during high blood pressure, acute back injury, or pregnancy.',
  },
  {
    id: 'padmasana',
    name: 'Padmasana / Sukhasana (Lotus & Easy Seat)',
    sanskrit: 'पद्मासन / सुखासन',
    category: 'Seated',
    difficulty: 'Beginner',
    goals: ['Stress & Focus', 'Sleep & Calm'],
    positionSteps: [
      'Sit on a folded blanket or mat with hips slightly elevated above the knees.',
      'Cross the shins comfortably (Sukhasana) or gently place each foot onto the opposite upper thigh (Padmasana) without knee torque.',
      'Stack the pelvis, ribcage, and crown of the head vertically; relax shoulders and rest hands in Gyan or Dhyana Mudra.',
    ],
    usages: [
      'Creates a steady, dignified seat for pranayama, mantra japa, and bhajan contemplation.',
      'Opens tight hips and promotes calm spinal alignment and digestion.',
      'Reduces nervous restlessness and lowers heart rate gently.',
    ],
    duration: '5–30 minutes daily',
    breathCue: 'Smooth, quiet nasal breathing into the lower ribs.',
    precautions: 'Never force knees into full Lotus; use Sukhasana or a firm chair if knees feel tender.',
  },
  {
    id: 'vajrasana',
    name: 'Vajrasana (Thunderbolt / Diamond Seat)',
    sanskrit: 'वज्रासन',
    category: 'Seated',
    difficulty: 'Beginner',
    goals: ['Digestion', 'Spine & Joints'],
    positionSteps: [
      'Kneel softly on a cushioned mat with big toes touching behind you and heels slightly apart.',
      'Lower your seat gently onto the cradle formed by your heels, keeping the spine tall and chin level.',
      'Place palms calmly on your thighs and breathe smoothly.',
    ],
    usages: [
      'The only classical yoga posture traditionally recommended directly after meals to accelerate smooth digestion.',
      'Helps prevent acidity, gas, bloating, and sluggish post-meal heaviness.',
      'Strengthens pelvic floor stability and upright posture.',
    ],
    duration: '5–15 minutes right after lunch or dinner',
    breathCue: 'Relaxed effortless breathing with soft abdomen.',
    precautions: 'Place a folded cushion under the ankles or between thighs/calves if you have knee or ankle sensitivity.',
  },
  {
    id: 'bhujangasana',
    name: 'Bhujangasana (Cobra Pose)',
    sanskrit: 'भुजङ्गासन',
    category: 'Backbend',
    difficulty: 'Gentle',
    goals: ['Spine & Joints', 'Immunity & Breath'],
    positionSteps: [
      'Lie face-down with legs extended hip-width apart and tops of feet pressing gently into the mat.',
      'Place palms lightly beside the lower ribs with elbows hugging close to your torso.',
      'On an inhale, peel the chest forward and upward using upper-back strength, keeping shoulders drawn away from ears and elbows softly bent.',
    ],
    usages: [
      'Decompresses rounded desk posture and strengthens lower and middle spinal muscles.',
      'Opens the ribcage and lungs for deeper breathing and eases mild sciatica stiffness.',
      'Gently massages abdominal organs to aid digestion.',
    ],
    duration: 'Hold 15–30 seconds × 3 gentle rounds',
    breathCue: 'Inhale to lift the heart gently; exhale to lower smoothly.',
    precautions: 'Avoid compressing the lower back; skip during pregnancy or acute herniated disc.',
  },
  {
    id: 'balasana',
    name: 'Balasana (Child’s Restorative Pose)',
    sanskrit: 'बालासन',
    category: 'Restorative',
    difficulty: 'Beginner',
    goals: ['Sleep & Calm', 'Spine & Joints', 'Stress & Focus'],
    positionSteps: [
      'From kneeling, touch big toes together and widen your knees comfortably.',
      'Sit hips back toward your heels and fold your torso smoothly forward so your forehead rests on the mat or a folded pillow.',
      'Extend arms peacefully forward or rest them alongside your legs, palms facing up.',
    ],
    usages: [
      'Instantly releases lower back tightness, shoulder tension, and mental fatigue.',
      'Gently calms elevated blood pressure and nervous stress before sleep.',
      'Massages abdominal organs softly with every deep breath.',
    ],
    duration: '1–3 minutes with slow breathing',
    breathCue: 'Breathe wide into the back ribs; soften on each exhale.',
    precautions: 'Use a pillow under the hips or forehead if knees feel tight.',
  },
  {
    id: 'tadasana',
    name: 'Tadasana (Mountain Pose)',
    sanskrit: 'ताडासन',
    category: 'Standing',
    difficulty: 'Beginner',
    goals: ['Spine & Joints', 'Heart & BP'],
    positionSteps: [
      'Stand evenly on all four corners of both feet, big toes near each other or hip-width apart.',
      'Engage thighs gently, lengthen the tailbone downward, lift the sternum, and interlace fingers overhead (Urdhva Hastasana variation) if comfortable.',
      'Fix a calm gaze forward (Drishti) and breathe tall for 5–8 full breaths.',
    ],
    usages: [
      'Corrects slouched spinal alignment, strengthens ankles and knees, and improves balance.',
      'Lengthens the spine and opens breathing volume effortlessly.',
      'Builds quiet mental poise and grounded confidence.',
    ],
    duration: '30–60 seconds × 3 rounds',
    breathCue: 'Inhale lengthening crown upward; exhale rooting feet downward.',
    precautions: 'Keep feet hip-width apart if feeling lightheaded; avoid rising on toes if dizzy.',
  },
  {
    id: 'vrikshasana',
    name: 'Vrikshasana (Tree Balance Pose)',
    sanskrit: 'वृक्षासन',
    category: 'Standing',
    difficulty: 'Gentle',
    goals: ['Stress & Focus', 'Spine & Joints'],
    positionSteps: [
      'Stand grounded in Tadasana and shift weight steadily onto your left foot.',
      'Place the sole of your right foot gently against your left inner ankle, calf, or upper inner thigh (never directly on the knee joint).',
      'Bring hands into Anjali Mudra at your heart or reach skyward while fixing your eyes on a still point.',
    ],
    usages: [
      'Builds laser-like concentration, neuromuscular balance, and bone-strengthening leg stability.',
      'Relieves sciatic tightness and tones hip stabilizers.',
      'Quiets wandering thoughts through joyful physical stillness.',
    ],
    duration: '20–45 seconds each side',
    breathCue: 'Smooth steady breathing with an unhurried gaze.',
    precautions: 'Stand beside a wall for light fingertip support whenever needed.',
  },
  {
    id: 'trikonasana',
    name: 'Trikonasana (Triangle Pose)',
    sanskrit: 'त्रिकोणासन',
    category: 'Standing',
    difficulty: 'Gentle',
    goals: ['Digestion', 'Spine & Joints'],
    positionSteps: [
      'Step feet comfortably wide (about 3.5 feet), turn right foot out 90° and left foot slightly inward.',
      'Extend arms wide at shoulder height, reach gently toward the right, and hinge at the right hip.',
      'Rest right fingertips lightly on your shin or a block while extending the left arm gracefully skyward.',
    ],
    usages: [
      'Stimulates digestive organs, stretches hamstrings and side waist, and relieves back stiffness.',
      'Opens chest and shoulders to improve respiratory ease.',
      'Helps relieve mild stress and sluggishness.',
    ],
    duration: '20–30 seconds each side',
    breathCue: 'Inhale lengthening spine; exhale opening chest gently.',
    precautions: 'Look straight ahead or downward if your neck feels strained; keep front knee micro-bent.',
  },
  {
    id: 'setu-bandhasana',
    name: 'Setu Bandhasana (Bridge Pose)',
    sanskrit: 'सेतु बन्धासन',
    category: 'Backbend',
    difficulty: 'Gentle',
    goals: ['Spine & Joints', 'Heart & BP', 'Stress & Focus'],
    positionSteps: [
      'Lie on your back with knees bent, feet flat hip-width apart near your hips, and arms resting alongside your body.',
      'Press evenly through feet and shoulders on an inhale to lift the hips smoothly upward.',
      'Keep thighs parallel, chest gently rising toward the chin (never turning the head sideways), and hold steadily.',
    ],
    usages: [
      'Strengthens lower back, glutes, and hamstrings while relieving seated desk stiffness.',
      'Gently stimulates the thyroid gland and calms nervous fatigue.',
      'Supports healthy venous return and heart relaxation.',
    ],
    duration: '20–40 seconds × 2–3 rounds',
    breathCue: 'Inhale lifting hips; slow calm breaths at the top; exhale rolling down vertebra by vertebra.',
    precautions: 'Keep neck completely neutral; avoid during acute neck injury.',
  },
  {
    id: 'paschimottanasana',
    name: 'Paschimottanasana (Seated Forward Fold)',
    sanskrit: 'पश्चिमोत्तानासन',
    category: 'Seated',
    difficulty: 'Gentle',
    goals: ['Digestion', 'Sleep & Calm', 'Stress & Focus'],
    positionSteps: [
      'Sit with both legs extended forward (keep a slight bend in the knees if hamstrings are tight).',
      'Inhale reaching arms tall to lengthen the spine; exhale hinging forward from the hip creases.',
      'Rest hands gently on shins, ankles, or feet without rounding forcefully, relaxing head and shoulders.',
    ],
    usages: [
      'Calms the nervous system, cools Pitta irritability, and prepares the mind for restful sleep.',
      'Massages liver, pancreas, and intestines to support healthy digestion and blood sugar balance.',
      'Deeply lengthens the entire posterior chain from heels to lower back.',
    ],
    duration: '30–60 seconds with soft exhales',
    breathCue: 'Inhale lengthen spine slightly; exhale soften deeper into calm.',
    precautions: 'Bend knees generously if you have lower back sensitivity or sciatica.',
  },
  {
    id: 'pawanmuktasana',
    name: 'Pawanmuktasana (Wind-Relieving Pose)',
    sanskrit: 'पवनमुक्तासन',
    category: 'Restorative',
    difficulty: 'Beginner',
    goals: ['Digestion', 'Spine & Joints'],
    positionSteps: [
      'Lie comfortably on your back with legs relaxed.',
      'On an exhale, hug one knee (or both knees) gently into your chest, clasping shins softly.',
      'Keep the lower back heavy against the mat; gently rock side to side if soothing.',
    ],
    usages: [
      'Releases trapped abdominal gas, bloating, and eases constipation naturally.',
      'Gently massages the lower lumbar spine and relieves lower back ache.',
      'Tones abdominal circulation effortlessly for beginners and seniors.',
    ],
    duration: '30–45 seconds each side, then both knees',
    breathCue: 'Exhale hugging knees gently closer; inhale softening.',
    precautions: 'Keep head resting on the mat if you have neck pain or high blood pressure; avoid after recent abdominal surgery.',
  },
  {
    id: 'shavasana',
    name: 'Shavasana (Corpse / Deep Conscious Rest)',
    sanskrit: 'शवासन — Yoga Nidra Gateway',
    category: 'Restorative',
    difficulty: 'Beginner',
    goals: ['Sleep & Calm', 'Heart & BP', 'Stress & Focus'],
    positionSteps: [
      'Lie flat on your back with legs comfortably apart, feet falling naturally outward, and arms slightly away from the sides with palms facing up.',
      'Close the eyes softly, unclench the jaw, and mentally relax every body part from toes to forehead.',
      'Let the breath become completely effortless while resting in quiet awareness.',
    ],
    usages: [
      'Deeply lowers cortisol, slows heart rate, and restores nervous-system equilibrium.',
      'Integrates the benefits of all yoga postures and prepares insomniacs for deep sleep.',
      'Relieves mental exhaustion and headaches naturally.',
    ],
    duration: '5–15 minutes at the end of practice or before sleep',
    breathCue: 'Passive, effortless natural breathing.',
    precautions: 'Place a bolster or rolled blanket under the knees for extra lower-back comfort.',
  },
  {
    id: 'anulom-vilom',
    name: 'Anulom Vilom (Alternate Nostril Pranayama)',
    sanskrit: 'अनुलोम विलोम / नाड़ी शोधन',
    category: 'Pranayama',
    difficulty: 'Beginner',
    goals: ['Heart & BP', 'Stress & Focus', 'Immunity & Breath'],
    positionSteps: [
      'Sit tall with left hand in Gyan Mudra and right hand in Vishnu/Nasagra Mudra.',
      'Close the right nostril lightly with the right thumb and inhale slowly, silently through the left nostril (4 counts).',
      'Close the left nostril with the ring finger, release the right thumb, and exhale softly through the right nostril (4–6 counts).',
      'Inhale through the right nostril, switch, and exhale through the left to complete one balanced cycle.',
    ],
    usages: [
      'Purifies subtle energy channels (Ida & Pingala Nadis) and balances left/right brain activity.',
      'Proven soothing breathwork for blood pressure calm, anxiety relief, sinus clarity, and lung resilience.',
      'Safe, gentle daily centerpiece of traditional Vedic wellness.',
    ],
    duration: '5–15 minutes daily (silent, unstrained breath)',
    breathCue: 'Inhale 4 counts · Exhale 4–6 counts without force or noise.',
    precautions: 'Never strain or hold breath aggressively if pregnant or hypertensive.',
  },
  {
    id: 'bhramari-pranayama',
    name: 'Bhramari Pranayama (Humming Bee Breath)',
    sanskrit: 'भ्रामरी प्राणायाम',
    category: 'Pranayama',
    difficulty: 'Beginner',
    goals: ['Sleep & Calm', 'Stress & Focus', 'Heart & BP'],
    positionSteps: [
      'Sit upright in a quiet place and close your eyes gently.',
      'Lightly rest index fingers above eyebrows, middle fingers over closed eyelids without pressure, ring fingers beside nose, and thumbs softly closing the ear flaps (Shanmukhi Mudra), or simply plug ear tragus gently with thumbs.',
      'Inhale calmly through the nose; on exhalation, emit a smooth, gentle, low-pitched bee hum (“Mmmmmm”) feeling soothing vibrations across the skull.',
    ],
    usages: [
      'Instantly quiets anger, racing thoughts, migraine tension, and bedtime insomnia.',
      'Stimulates sinus nitric oxide release and parasympathetic vagus-nerve relaxation.',
      'Soothes mild tinnitus sensitivity and elevates vocal resonance.',
    ],
    duration: '7–11 gentle humming rounds',
    breathCue: 'Soft natural inhale · Long resonant effortless hum on exhale.',
    precautions: 'Never press directly on eyeballs; skip during active ear infection.',
  },
];

/**
 * Clean, illustrative SVG diagram for each Sacred Hasta Mudra showing the five
 * fingers (Thumb=Agni, Index=Vayu, Middle=Akasha, Ring=Prithvi, Little=Jal)
 * with highlighted active touch-points or folded finger cues.
 */
export function MudraHandSvg({
  mudra,
  className = 'w-16 h-16',
}: {
  mudra: YogaMudraItem;
  className?: string;
}) {
  const isActive = (f: 'thumb' | 'index' | 'middle' | 'ring' | 'little') =>
    mudra.activeFingers.includes(f);
  const isFolded = (f: 'thumb' | 'index' | 'middle' | 'ring' | 'little') =>
    Boolean(mudra.foldedFingers?.includes(f));

  const accentFill = 'currentColor';

  // Special two-hand sacred icons for Anjali, Dhyana, Linga, Hakini, Shankh
  if (mudra.id === 'anjali-mudra') {
    return (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M40 12v48" strokeDasharray="2 3" strokeOpacity="0.45" />
        <path d="M40 14c-8 10-14 24-12 40 1 6 5 10 12 10" fill={accentFill} fillOpacity="0.1" />
        <path d="M40 14c8 10 14 24 12 40-1 6-5 10-12 10" fill={accentFill} fillOpacity="0.1" />
        <path d="M22 66h36" strokeOpacity="0.5" />
        <circle cx="40" cy="36" r="4" fill={accentFill} fillOpacity="0.3" />
      </svg>
    );
  }
  if (mudra.id === 'dhyana-mudra') {
    return (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 44c6 14 16 20 28 20s22-6 28-20" />
        <path d="M18 42c6 10 14 14 22 14s16-4 22-14" fill={accentFill} fillOpacity="0.1" />
        <path d="M24 38c6-10 14-12 16-4 2-8 10-6 16 4" strokeWidth="2.1" />
        <circle cx="40" cy="34" r="3" fill={accentFill} />
      </svg>
    );
  }
  if (mudra.id === 'linga-mudra') {
    return (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="20" y="38" width="40" height="26" rx="11" fill={accentFill} fillOpacity="0.1" />
        <path d="M35 38V18c0-3 2.2-5 5-5s5 2 5 5v20" fill={accentFill} fillOpacity="0.22" strokeWidth="2.2" />
        <path d="M26 46h28M26 54h28" strokeOpacity="0.55" />
        <circle cx="40" cy="18" r="2" fill={accentFill} />
      </svg>
    );
  }
  if (mudra.id === 'hakini-mudra') {
    return (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M16 58c2-16 10-30 24-40M64 58c-2-16-10-30-24-40" />
        <path d="M22 60c4-12 10-22 18-28M58 60c-4-12-10-22-18-28" />
        <path d="M28 62c4-8 8-14 12-18M52 62c-4-8-8-14-12-18" />
        <circle cx="40" cy="18" r="3" fill={accentFill} />
        <circle cx="40" cy="32" r="2.5" fill={accentFill} />
        <circle cx="40" cy="44" r="2.5" fill={accentFill} />
      </svg>
    );
  }
  if (mudra.id === 'shankh-mudra') {
    return (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M40 14c14 6 20 18 16 32-3 10-11 18-16 20-5-2-13-10-16-20-4-14 2-26 16-32z" fill={accentFill} fillOpacity="0.12" />
        <path d="M30 34c6-4 14-4 20 0M28 44c7-3 17-3 24 0" />
        <circle cx="40" cy="24" r="3" fill={accentFill} />
      </svg>
    );
  }

  // Standard single-hand 5-finger diagram with highlighted active/folded finger touch points
  const fingers: Array<{
    key: 'index' | 'middle' | 'ring' | 'little';
    x: number;
    topY: number;
    baseY: number;
  }> = [
    { key: 'index', x: 26, topY: 14, baseY: 42 },
    { key: 'middle', x: 37, topY: 10, baseY: 41 },
    { key: 'ring', x: 48, topY: 14, baseY: 42 },
    { key: 'little', x: 58, topY: 22, baseY: 45 },
  ];

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Palm base */}
      <path
        d="M21 44v14c0 8 7 14 18 14h6c10 0 17-6 17-15V45"
        fill={accentFill}
        fillOpacity="0.08"
      />
      {/* Thumb (Agni) */}
      <path
        d="M21 52c-6-3-10-9-9-16 1-4 4-6 7-4l6 8"
        strokeWidth={isActive('thumb') ? 2.4 : 1.7}
      />
      {isActive('thumb') && <circle cx="15" cy="34" r="3.2" fill={accentFill} />}

      {/* 4 Fingers */}
      {fingers.map((f) => {
        const active = isActive(f.key);
        const folded = isFolded(f.key);
        if (folded) {
          // Draw finger folded inward toward thumb base
          return (
            <g key={f.key}>
              <path
                d={`M${f.x} ${f.baseY} Q${f.x - 4} ${f.baseY - 14} 22 48`}
                strokeWidth="2.3"
                strokeDasharray="3 2"
              />
              <circle cx="22" cy="48" r="3.4" fill={accentFill} />
            </g>
          );
        }
        return (
          <g key={f.key}>
            <line
              x1={f.x}
              y1={f.baseY}
              x2={f.x}
              y2={f.topY}
              strokeWidth={active ? 2.4 : 1.65}
            />
            {active ? (
              <>
                <circle cx={f.x} cy={f.topY} r="3.5" fill={accentFill} />
                {/* Arc connecting active fingertip to thumb tip */}
                <path
                  d={`M15 34 Q${(15 + f.x) / 2} ${Math.min(20, f.topY - 2)} ${f.x} ${f.topY}`}
                  strokeDasharray="2.5 2.5"
                  strokeOpacity="0.7"
                  strokeWidth="1.3"
                />
              </>
            ) : (
              <circle cx={f.x} cy={f.topY} r="1.5" fill={accentFill} fillOpacity="0.35" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Crisp minimalist anatomical posture SVG for each Natural Yoga Asana / Pranayama */
export function YogaAsanaSvg({
  category,
  id,
  className = 'w-14 h-14',
}: {
  category: NaturalYogaItem['category'];
  id: string;
  className?: string;
}) {
  const props = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  if (id === 'surya-namaskar') {
    return (
      <svg {...props}>
        <circle cx="32" cy="14" r="6" fill="currentColor" fillOpacity="0.2" />
        <path d="M32 3v3M18 14h3M43 14h3M22 7l2 2M40 9l2-2" strokeWidth="1.4" />
        <circle cx="32" cy="27" r="3.2" />
        <path d="M32 31v13M23 23l9 9 9-9M25 56l7-12 7 12" />
      </svg>
    );
  }
  if (category === 'Pranayama') {
    return (
      <svg {...props}>
        <circle cx="32" cy="18" r="5" fill="currentColor" fillOpacity="0.14" />
        <path d="M22 48c0-10 4-18 10-18s10 8 10 18" />
        <path d="M16 52h32" />
        <path d="M12 24c4-4 8-4 12 0M40 24c4-4 8-4 12 0" strokeDasharray="2.5 2.5" />
        <path d="M10 31c5-4 10-4 15 0M39 31c5-4 10-4 15 0" strokeOpacity="0.55" />
      </svg>
    );
  }
  if (category === 'Backbend') {
    return (
      <svg {...props}>
        <path d="M10 50h44" strokeOpacity="0.45" />
        <circle cx="46" cy="24" r="4" fill="currentColor" fillOpacity="0.18" />
        <path d="M14 48c12 0 22-4 28-18" strokeWidth="2.2" />
        <path d="M38 35v13" />
      </svg>
    );
  }
  if (category === 'Standing') {
    return (
      <svg {...props}>
        <circle cx="32" cy="14" r="4.2" fill="currentColor" fillOpacity="0.16" />
        <path d="M32 19v18M20 26l12-4 12 4M32 37l-8 17M32 37l8 17" />
        <path d="M16 56h32" strokeOpacity="0.45" />
      </svg>
    );
  }
  if (category === 'Restorative') {
    return (
      <svg {...props}>
        <path d="M10 48h44" strokeOpacity="0.45" />
        <circle cx="19" cy="40" r="4" fill="currentColor" fillOpacity="0.16" />
        <path d="M24 42c10-6 20-4 26 4" strokeWidth="2.2" />
        <path d="M28 24c4-3 8-3 12 0" strokeDasharray="2 2" strokeOpacity="0.6" />
      </svg>
    );
  }
  // Seated Lotus default
  return (
    <svg {...props}>
      <circle cx="32" cy="16" r="4.5" fill="currentColor" fillOpacity="0.16" />
      <path d="M32 21v17" />
      <path d="M22 30l10-4 10 4" />
      <path d="M16 48c4-8 12-10 16-10s12 2 16 10H16z" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 52h40" strokeOpacity="0.45" />
    </svg>
  );
}
