export interface QuizOption {
  label: string;
  score: number;
  vaginalFlag: boolean;
}

export interface QuizQuestion {
  id: string;
  q: string;
  options: QuizOption[];
}

export const PCOS_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'regularity',
    q: 'How regular are your menstrual cycles over the last 6 months?',
    options: [
      { label: 'Steady every 21–35 days', score: 0, vaginalFlag: false },
      { label: 'Often longer than 35 days or skipped', score: 2, vaginalFlag: false },
      { label: 'Unpredictable, varying by 8+ days', score: 2, vaginalFlag: false },
    ],
  },
  {
    id: 'flow',
    q: 'How would you describe your typical period flow and duration?',
    options: [
      { label: '3–6 days with light to moderate flow', score: 0, vaginalFlag: false },
      { label: 'Very heavy bleeding or lasting 7+ days', score: 1, vaginalFlag: false },
      { label: 'Very light spotting or absent periods', score: 2, vaginalFlag: false },
    ],
  },
  {
    id: 'skin_hair',
    q: 'Have you noticed persistent skin or hair changes?',
    options: [
      { label: 'None that stand out', score: 0, vaginalFlag: false },
      { label: 'Recurring jawline or chin acne', score: 1, vaginalFlag: false },
      { label: 'Excess facial/body hair or scalp thinning', score: 2, vaginalFlag: false },
    ],
  },
  {
    id: 'vaginal',
    q: 'How has your vaginal discharge and comfort been recently?',
    options: [
      { label: 'Clear or creamy with no discomfort', score: 0, vaginalFlag: false },
      { label: 'Thick white discharge with itching', score: 0, vaginalFlag: true },
      { label: 'Grayish discharge, strong odor, or pelvic soreness', score: 0, vaginalFlag: true },
    ],
  },
  {
    id: 'energy',
    q: 'Do you experience unexplained fatigue or weight shifts?',
    options: [
      { label: 'Energy and weight feel steady', score: 0, vaginalFlag: false },
      { label: 'Frequent afternoon crashes or sugar cravings', score: 1, vaginalFlag: false },
      { label: 'Sudden weight gain around the waist + fatigue', score: 2, vaginalFlag: false },
    ],
  },
];

export const DISCHARGE_OPTIONS: {
  id: 'clear' | 'creamy' | 'dry' | 'itch' | 'odor';
  label: string;
  guidance: string;
  status: 'healthy' | 'monitor';
}[] = [
  {
    id: 'clear',
    label: 'Clear & stretchy',
    guidance: 'Often appears around ovulation (days 12–16) as cervical mucus becomes fertile and supportive.',
    status: 'healthy',
  },
  {
    id: 'creamy',
    label: 'Creamy',
    guidance: 'Common during the follicular and luteal phases as progesterone rises; normal when odor-free and comfortable.',
    status: 'healthy',
  },
  {
    id: 'dry',
    label: 'Dry',
    guidance: 'Typical right after your period ends or in the late luteal phase when estrogen dips.',
    status: 'healthy',
  },
  {
    id: 'itch',
    label: 'Itching / irritation',
    guidance: 'May indicate a mild yeast imbalance or sensitivity to scented soaps. Breathable cotton underwear and plain water rinsing help; see a clinician if persistent.',
    status: 'monitor',
  },
  {
    id: 'odor',
    label: 'Unusual odor',
    guidance: 'A strong or fishy odor—especially with grayish discharge—can point to bacterial vaginosis (BV), which is very common and easily treated.',
    status: 'monitor',
  },
];

export const SYMPTOM_OPTIONS: {
  id: 'cramps' | 'bloating' | 'acne' | 'fatigue';
  label: string;
}[] = [
  { id: 'cramps', label: 'Mild cramps' },
  { id: 'bloating', label: 'Bloating' },
  { id: 'acne', label: 'Hormonal acne' },
  { id: 'fatigue', label: 'Fatigue' },
];

export const BODY_LITERACY_NOTES: string[] = [
  'Cycles between 21 and 35 days are common as your rhythm settles.',
  'Clear, stretchy discharge mid-cycle is a healthy sign of approaching ovulation.',
  'Tracking 3 consecutive cycles gives your doctor clear insight into PCOS or hormonal patterns.',
  'Avoid scented washes internally—the vagina naturally maintains a protective pH balance.',
  'Gentle, breath-led yogasana eases pelvic tension and helps calm stress hormones across every stage.',
];
