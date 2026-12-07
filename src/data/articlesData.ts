export type ArticleCategory =
  | 'period'
  | 'food'
  | 'pregnancy'
  | 'postpartum'
  | 'menopause'
  | 'pcos'
  | 'wellness';

export type FoodRatingTier = 'Best' | 'Good' | 'Limit' | 'Worst';

export interface FoodRatingGroup {
  tier: FoodRatingTier;
  label: string;
  items: string[];
  note: string;
}

export interface HealthArticle {
  id: string;
  category: ArticleCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  readTime: string;
  keyTakeaways: string[];
  foodRatings?: FoodRatingGroup[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export const CATEGORY_MEDIA: Record<
  ArticleCategory,
  { imageSrc: string; imageAlt: string; subtitle: string }
> = {
  period: {
    imageSrc: '/src/assets/images/cat_period_health_1796365824579.jpg',
    imageAlt: 'Warm chamomile tea mug, linen wrap, and dried flowers on travertine stone',
    subtitle: 'Cramps, flow & cycle phases',
  },
  food: {
    imageSrc: '/src/assets/images/cat_food_options_1796365824814.jpg',
    imageAlt: 'Wholesome salmon, spinach, avocado, pumpkin seeds, and berries bowl',
    subtitle: 'Iron, magnesium & steady energy',
  },
  pregnancy: {
    imageSrc: '/src/assets/images/cat_pregnancy_care_1796365826101.jpg',
    imageAlt: 'Expectant mother resting her hands on her belly by a sunlit window',
    subtitle: 'Prenatal nutrition & checkups',
  },
  postpartum: {
    imageSrc: '/src/assets/images/cat_postpartum_care_1796365824741.jpg',
    imageAlt: 'New mother gently holding her sleeping newborn in warm morning light',
    subtitle: 'Fourth-trimester healing & mood',
  },
  menopause: {
    imageSrc: '/src/assets/images/cat_menopause_care_1796625236231.jpg',
    imageAlt: 'Ceramic mug of sage tea, open linen journal, and lavender sprigs in morning sunlight',
    subtitle: 'Perimenopause, sleep & midlife care',
  },
  pcos: {
    imageSrc: '/src/assets/images/cat_pcos_hormones_1796365825680.jpg',
    imageAlt: 'Fresh spearmint leaves, seeds, and wellness journal on cream stone',
    subtitle: 'Hormone balance & skin care',
  },
  wellness: {
    imageSrc: '/src/assets/images/cat_pelvic_wellness_1796365827461.jpg',
    imageAlt: 'Folded blush-ivory organic cotton towels, eucalyptus, and glass carafe',
    subtitle: 'Vaginal pH & pelvic recovery',
  },
};

export const ARTICLE_CATEGORIES: {
  id: 'all' | ArticleCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All topics' },
  { id: 'period', label: 'Period health' },
  { id: 'food', label: 'Food options' },
  { id: 'pregnancy', label: 'Pregnancy care' },
  { id: 'postpartum', label: 'Post-pregnancy care' },
  { id: 'menopause', label: 'Menopause care' },
  { id: 'pcos', label: 'PCOS & hormones' },
  { id: 'wellness', label: 'Pelvic & vaginal care' },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'period-cramps-comfort',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Soothing period cramps and managing heavy flow days',
    summary:
      'Practical ways to calm prostaglandin-driven uterine cramps with warmth, gentle movement, and knowing when flow needs medical review.',
    readTime: '4 min read',
    keyTakeaways: [
      'A heating pad at 40°C relaxes uterine muscle contractions similarly to mild analgesics.',
      'Light walking or child’s pose boosts pelvic blood flow without straining your core.',
      'Soaking through a pad or tampon every hour for 2+ hours warrants a doctor’s check.',
    ],
    sections: [
      {
        heading: 'Why cramps happen',
        body: 'During menstruation, the uterine lining releases lipid compounds called prostaglandins that help the uterus shed its lining. Higher prostaglandin levels cause stronger contractions, which temporarily reduce blood flow and trigger cramping in the lower belly, back, or thighs.',
      },
      {
        heading: 'Gentle daily relief',
        body: 'Apply steady warmth across your lower abdomen for 15–20 minutes, stay well hydrated with warm water or caffeine-free herbal teas, and alternate rest with gentle stretching such as knee-to-chest or supine twist poses.',
      },
      {
        heading: 'When to check in with a clinician',
        body: 'If pain keeps you from daily activities despite rest, if you pass clots larger than a quarter repeatedly, or if bleeding lasts longer than 7–8 days, share your logged BloomCycle calendar with a gynecologist.',
      },
    ],
  },
  {
    id: 'cycle-phases-guide',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Understanding the four phases of your menstrual cycle',
    summary:
      'See how estrogen and progesterone ebb and flow from day 1 through your luteal phase—and how they affect mood, skin, and energy.',
    readTime: '5 min read',
    keyTakeaways: [
      'Day 1 starts on the first day of full menstrual bleeding, not light pre-period spotting.',
      'Rising estrogen in the late follicular phase often lifts focus and stamina.',
      'Progesterone dominates the luteal phase, raising body temperature slightly and slowing digestion.',
    ],
    sections: [
      {
        heading: 'Menstrual and follicular phases',
        body: 'In the first half of your cycle, estrogen steadily rises to rebuild the uterine lining and mature a follicle. Many people notice clearer thinking, steadier sleep, and higher workout tolerance as they approach mid-cycle.',
      },
      {
        heading: 'Ovulation and fertile window',
        body: 'Around 14 days before your next period starts, a surge in luteinizing hormone releases an egg. Cervical mucus typically becomes clear, slippery, and stretchy to support sperm survival during this fertile window.',
      },
      {
        heading: 'The luteal shift',
        body: 'After ovulation, progesterone prepares the body for a potential pregnancy. If fertilization does not occur, hormone levels drop—sometimes bringing mild bloating, breast tenderness, or fatigue just before your next period.',
      },
    ],
  },
  {
    id: 'food-iron-magnesium',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Iron, magnesium, and anti-inflammatory foods for your period',
    summary:
      'Nourishing meal ideas to replenish lost iron, ease muscle tension, and curb bloating during menstruation.',
    readTime: '4 min read',
    keyTakeaways: [
      'Pair plant iron (lentils, spinach, chickpeas) with vitamin C (lemon, bell peppers) to boost absorption.',
      'Magnesium-rich pumpkin seeds, almonds, and dark chocolate help relax smooth muscle.',
      'Omega-3 fats from salmon, walnuts, or flaxseed calm inflammatory prostaglandins.',
    ],
    sections: [
      {
        heading: 'Replenish iron thoughtfully',
        body: 'Menstrual bleeding steadily uses up iron stores. Include cooked lentils, tofu, lean red meat, or dark leafy greens alongside citrus, tomatoes, or berries. Try to space coffee and black tea 1 hour away from iron-rich meals, as tannins reduce iron absorption.',
      },
      {
        heading: 'De-bloat with potassium and warm meals',
        body: 'Warm, easy-to-digest soups, steamed vegetables, ginger, bananas, and avocados balance sodium retention and soothe sluggish digestion during days 1–4.',
      },
      {
        heading: 'Snack swaps that actually satisfy',
        body: 'Instead of ultra-processed sugary snacks that spike and crash blood sugar, reach for Greek yogurt with berries, hummus with cucumber, or a square of 70% dark chocolate with roasted pumpkin seeds.',
      },
    ],
  },
  {
    id: 'food-pcos-steady-energy',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Balanced plates for hormone stability and steady energy',
    summary:
      'Simple meal-building principles to support insulin sensitivity, reduce afternoon crashes, and support ovulatory health.',
    readTime: '5 min read',
    keyTakeaways: [
      'Start breakfast with 20–30g of protein and fiber rather than sweet pastries alone.',
      'Build plates in thirds: non-starchy vegetables, quality protein, and slow-digesting carbs.',
      'Spearmint and cinnamon teas offer gentle, enjoyable additions to a balanced routine.',
    ],
    sections: [
      {
        heading: 'Why blood sugar balance matters',
        body: 'Sharp spikes in glucose trigger higher insulin output, which can stimulate the ovaries to produce excess androgens—a common driver of irregular cycles, fatigue, and hormonal acne.',
      },
      {
        heading: 'The protein-first breakfast',
        body: 'Eggs with sautéed greens and whole-grain toast, paneer or tofu bhurji, or oats soaked with chia seeds and Greek yogurt keep morning energy stable for 4+ hours.',
      },
      {
        heading: 'Slow carbohydrates and healthy fats',
        body: 'Quinoa, millets, oats, beans, olive oil, avocado, and nuts slow gastric emptying so glucose enters the bloodstream gradually without triggering mid-afternoon cravings.',
      },
    ],
  },
  {
    id: 'pregnancy-trimester-nutrition',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Prenatal nutrition essentials across every trimester',
    summary:
      'Key nutrients—folate, iron, choline, calcium, and DHA—plus gentle strategies for managing first-trimester nausea.',
    readTime: '5 min read',
    keyTakeaways: [
      'Folate/folic acid supports early neural tube development even before a missed period.',
      'Small, bland, protein-containing snacks every 2–3 hours can ease morning sickness.',
      'Choline (found in eggs and soybeans) and DHA support baby’s brain and eye development.',
    ],
    sections: [
      {
        heading: 'Building blocks in the first trimester',
        body: 'If nausea makes full meals difficult, focus on small bites like crackers with nut butter, ginger tea, cold smoothies, or yogurt. Prenatal vitamins prescribed by your provider help bridge nutritional gaps during food aversions.',
      },
      {
        heading: 'Growing needs in trimesters two and three',
        body: 'Blood volume expands significantly in mid-to-late pregnancy, increasing demand for iron, protein, and calcium. Include pasteurized dairy or fortified plant milks, beans, eggs, well-cooked fish low in mercury, and plenty of water.',
      },
      {
        heading: 'Food safety reminders',
        body: 'Wash produce thoroughly, heat deli meats until steaming, avoid unpasteurized soft cheeses and raw seafood, and keep caffeine within your OB or midwife’s recommended daily limit.',
      },
    ],
  },
  {
    id: 'pregnancy-movement-checkups',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Prenatal movement, rest posture, and checkup milestones',
    summary:
      'How to stay comfortably active during pregnancy, protect your lower back, and recognize warning signs to call your care team.',
    readTime: '4 min read',
    keyTakeaways: [
      'Moderate movement like brisk walking, swimming, or prenatal yoga supports circulation and sleep.',
      'After 20 weeks, side-lying sleep (often left side with a pillow between knees) eases vena cava pressure.',
      'Always contact your provider promptly for sudden swelling, vision changes, severe headaches, or reduced fetal movement.',
    ],
    sections: [
      {
        heading: 'Safe, joyful movement',
        body: 'Unless your provider advises rest, aiming for 20–30 minutes of low-impact activity most days can reduce backache, constipation, and gestational blood pressure spikes. Use the talk test: you should be able to hold a conversation comfortably.',
      },
      {
        heading: 'Sleep and posture adjustments',
        body: 'As your center of gravity shifts, supportive pillows under your bump and between your knees keep hips aligned and relieve sciatic or pelvic girdle discomfort.',
      },
      {
        heading: 'Know when to call',
        body: 'Trust your instincts. Any vaginal bleeding, leaking fluid, persistent abdominal pain, fever, or noticeable drop in kick counts in the third trimester should be evaluated right away.',
      },
    ],
  },
  {
    id: 'postpartum-fourth-trimester',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Fourth-trimester recovery: healing, lochia, and rest',
    summary:
      'What physical healing actually looks like in the first 6 weeks after vaginal or cesarean birth, and how to pace your recovery.',
    readTime: '5 min read',
    keyTakeaways: [
      'Postpartum bleeding (lochia) gradually shifts from bright red to pink/brown to creamy white over 4–6 weeks.',
      'Use a peri bottle with warm water, sitz baths, and breathable pads; avoid tampons until cleared at your postpartum checkup.',
      'Protect sleep windows and limit stairs or heavy lifting while pelvic ligaments and incisions heal.',
    ],
    sections: [
      {
        heading: 'Understanding postpartum bleeding',
        body: 'Whether you delivered vaginally or by C-section, the uterus sheds its pregnancy lining as lochia. Flow is heaviest in the first few days and slowly tapers. Suddenly soaking a pad in an hour or passing golf-ball-sized clots requires prompt medical review.',
      },
      {
        heading: 'Perineal and C-section incision care',
        body: 'Keep surgical incisions clean, dry, and gently supported when coughing or standing. For perineal soreness, cooling pads, warm sitz baths, and stool softeners prevent straining during early bowel movements.',
      },
      {
        heading: 'Pacing your return to activity',
        body: 'Give your body permission to move slowly during the first 6 weeks. Wait for your 6-week clinician clearance before resuming high-impact exercise, intercourse, or internal menstrual products.',
      },
    ],
  },
  {
    id: 'postpartum-nutrition-mood',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Postpartum nourishment and caring for your mental health',
    summary:
      'Warm, mineral-rich foods to rebuild depleted stores after birth, plus telling normal baby blues apart from postpartum depression.',
    readTime: '5 min read',
    keyTakeaways: [
      'Keep hydration within arm’s reach—especially if breastfeeding—and eat regular warm meals.',
      'Baby blues peak around days 3–5 and fade within two weeks; persistent sadness or anxiety beyond 2 weeks deserves support.',
      'Continue prenatal or postnatal vitamins as recommended by your doctor while rebuilding iron and vitamin D.',
    ],
    sections: [
      {
        heading: 'Rebuilding energy after birth',
        body: 'Pregnancy, delivery, and sleep fragmentation deplete iron, B vitamins, protein, and omega-3s. Soups, bone or lentil broths, oats, eggs, stewed fruits, and nut butters offer easy nourishment you can eat with one hand.',
      },
      {
        heading: 'Baby blues vs postpartum mood conditions',
        body: 'Tearfulness and mood swings in the first 10–14 days are common as estrogen and progesterone drop steeply. However, intrusive thoughts, hopelessness, panic, or inability to sleep even when the baby sleeps are treatable medical conditions—reach out to your OB, midwife, or therapist early.',
      },
      {
        heading: 'When your period returns',
        body: 'If not breastfeeding, menstruation often returns 6–12 weeks postpartum. Exclusive breastfeeding can delay ovulation for months, though ovulation occurs before your first bleed—so track signs carefully.',
      },
    ],
  },
  {
    id: 'pcos-early-signs-habits',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Navigating PCOS and PCOD: signs, labs, and daily habits',
    summary:
      'Learn what clinicians look for when evaluating PCOS, how lifestyle habits help, and what data to bring to your appointment.',
    readTime: '5 min read',
    keyTakeaways: [
      'PCOS is commonly assessed using cycle irregularity, androgen signs/labs, and ultrasound findings.',
      'Consistent sleep (7–9 hours) and resistance training improve insulin sensitivity without extreme dieting.',
      'Logging 3+ cycles in BloomCycle gives your doctor concrete cycle-length evidence.',
    ],
    sections: [
      {
        heading: 'Spotting patterns early',
        body: 'Occasional late periods happen with stress or travel, but cycles repeatedly exceeding 35 days, missed periods, stubborn jawline acne, or thinning scalp hair can point to PCOS or PCOD.',
      },
      {
        heading: 'Everyday habits that support hormone rhythm',
        body: 'Gentle strength training 2–3 times a week helps muscles absorb glucose efficiently. Pairing that with regular sleep-wake times and stress reduction lowers cortisol, which otherwise worsens insulin resistance.',
      },
      {
        heading: 'Preparing for a gynecologist visit',
        body: 'Export your Cycle History CSV and write down your top symptoms, family history, and questions about thyroid, prolactin, or glucose screening so your provider can rule out look-alike conditions.',
      },
    ],
  },
  {
    id: 'pcos-skin-hair-care',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Managing hormonal acne and hair changes gently',
    summary:
      'Evidence-based skincare routines for jawline breakouts and supportive care when hormones affect scalp hair or body hair.',
    readTime: '4 min read',
    keyTakeaways: [
      'Avoid harsh physical scrubs that damage the skin barrier and worsen inflammation.',
      'Targeted ingredients like salicylic acid, azelaic acid, or benzoyl peroxide work best in simple routines.',
      'Check ferritin (iron stores), vitamin D, and thyroid alongside hormones if experiencing hair shedding.',
    ],
    sections: [
      {
        heading: 'Keep skincare calm and consistent',
        body: 'Hormonal breakouts often appear along the chin and jawline in the luteal phase. Use a gentle non-foaming cleanser, a single targeted active in the evening, a barrier-supporting moisturizer, and daily sunscreen.',
      },
      {
        heading: 'Understanding hair shifts',
        body: 'Elevated androgens can trigger unwanted facial hair while thinning hair at the crown or part. A dermatologist or endocrinologist can check ferritin, zinc, thyroid, and androgen levels to tailor targeted treatment.',
      },
    ],
  },
  {
    id: 'vaginal-ph-balance',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Protecting vaginal pH and recognizing common imbalances',
    summary:
      'How the vaginal microbiome protects itself, what healthy discharge looks like, and when itching or odor signals yeast or BV.',
    readTime: '4 min read',
    keyTakeaways: [
      'A healthy vagina is self-cleaning and naturally acidic (pH 3.8–4.5).',
      'Skip scented washes, wipes, and internal douching—plain warm water externally is enough.',
      'Thick white itching often points to yeast, whereas thin grayish fishy-smelling discharge often points to BV.',
    ],
    sections: [
      {
        heading: 'Daily hygiene that respects your microbiome',
        body: 'Beneficial Lactobacillus bacteria keep vaginal pH slightly acidic to crowd out overgrowth. Harsh soaps, bubble baths, and fragranced liners disrupt that balance and invite irritation.',
      },
      {
        heading: 'Clothing and moisture habits',
        body: 'Choose breathable 100% cotton underwear, change promptly out of damp swimsuits or workout leggings, and wipe front to back after using the restroom.',
      },
      {
        heading: 'Getting the right treatment',
        body: 'Over-the-counter yeast creams will not clear bacterial vaginosis (BV) or STIs. If odor, burning, or soreness persists beyond 2–3 days, a quick swab test at a clinic ensures targeted relief.',
      },
    ],
  },
  {
    id: 'pelvic-floor-stress',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Pelvic floor relaxation, bladder comfort, and stress recovery',
    summary:
      'Why pelvic muscles hold tension during stress or period pain—and how diaphragmatic breathing restores ease.',
    readTime: '4 min read',
    keyTakeaways: [
      'Pelvic floor health isn’t only about tightening (Kegels)—many women actually hold overly tight pelvic muscles.',
      'Deep belly breathing coordinates the diaphragm and pelvic floor to release tension.',
      'Chronic high stress can delay ovulation via the brain-ovary hormone pathway.',
    ],
    sections: [
      {
        heading: 'Relaxing an overactive pelvic floor',
        body: 'If you experience pelvic aching, painful cramps, or urinary urgency, your pelvic floor may be guarding tightly. Practice 5 minutes of slow belly breathing while letting your hips drop open in supported butterfly or happy-baby pose.',
      },
      {
        heading: 'How stress shifts your calendar',
        body: 'Elevated cortisol from exams, travel, illness, or poor sleep can temporarily delay ovulation, making your cycle look longer that month. Logging stressful weeks alongside your dates helps explain sudden cycle shifts.',
      },
    ],
  },
  {
    id: 'period-pms-vs-pmdd',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'PMS vs. PMDD: tracking premenstrual mood and energy shifts',
    summary:
      'Learn how to distinguish mild luteal sensitivity from severe premenstrual dysphoric disorder and when to seek targeted care.',
    readTime: '5 min read',
    keyTakeaways: [
      'PMS symptoms are mild to moderate; PMDD causes intense mood or anxiety disruption during the final 1–2 weeks before bleeding.',
      'Symptoms that lift within 2–3 days after your period starts point strongly to a cycle-linked pattern.',
      'Tracking 2 consecutive cycles in BloomCycle gives clinicians clear diagnostic evidence.',
    ],
    sections: [
      {
        heading: 'Timing is the biggest clue',
        body: 'Both PMS and PMDD occur in the luteal phase—after ovulation and before menstruation—because of heightened brain sensitivity to normal estrogen and progesterone fluctuations. Symptoms consistently ease once menstrual flow begins.',
      },
      {
        heading: 'Signs of PMDD to watch for',
        body: 'While PMS may bring mild irritability, bloating, or fatigue, PMDD involves severe sadness, sudden panic, feeling overwhelmed, or conflict sensitivity that interferes with school, work, or relationships.',
      },
      {
        heading: 'Evidence-based support options',
        body: 'Consistent sleep, steady blood sugar, vitamin B6 or calcium (discussed with your provider), targeted therapy, and prescription options when needed can offer meaningful relief.',
      },
    ],
  },
  {
    id: 'period-heavy-flow-iron',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Heavy bleeding and iron stores: knowing what is typical',
    summary:
      'How to gauge flow volume accurately, recognize early signs of low ferritin or anemia, and prepare for a checkup.',
    readTime: '4 min read',
    keyTakeaways: [
      'Typical total blood loss per period is roughly 30–40 mL (about 2–3 tablespoons); over 80 mL is considered heavy.',
      'Low ferritin can cause fatigue, brittle nails, dizziness, and breathlessness on stairs even before hemoglobin drops.',
      'Logging heavy vs. medium days helps spot patterns linked to fibroids, thyroid shifts, or clotting issues.',
    ],
    sections: [
      {
        heading: 'Measuring flow practically',
        body: 'If you need to change a soaked pad or tampon every 1–2 hours, wake up at night to change protection, or pass blood clots larger than a coin regularly, your flow may be heavier than average.',
      },
      {
        heading: 'Why ferritin matters',
        body: 'Ferritin measures your body’s stored iron. Even if a basic blood count looks borderline normal, low ferritin drains energy and slows recovery during your period. Ask your doctor to test both CBC and serum ferritin if fatigue lingers.',
      },
    ],
  },
  {
    id: 'food-seed-cycling-teas',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Wholesome seeds, soothing teas, and gentle bloat soothers',
    summary:
      'How ground flax, pumpkin, sesame, and sunflower seeds plus calming herbal infusions fit into a balanced cycle-friendly kitchen.',
    readTime: '4 min read',
    keyTakeaways: [
      'Ground flaxseed and pumpkin seeds deliver lignans, omega-3s, zinc, and magnesium.',
      'Fresh ginger and peppermint teas ease menstrual nausea, gas, and cramp tension naturally.',
      'Grind whole flaxseeds before eating so your body can absorb their nutrients easily.',
    ],
    sections: [
      {
        heading: 'Nutrient-dense seed boosters',
        body: 'Sprinkling a tablespoon of ground flax, chia, pumpkin, or sunflower seeds over oatmeal, smoothies, or salads adds vitamin E, selenium, zinc, and fiber that support healthy digestion and hormone metabolism.',
      },
      {
        heading: 'Herbal teas that support comfort',
        body: 'Ginger tea calms prostaglandin-related nausea and warmth-seeking cramps, chamomile encourages restful sleep during the luteal phase, and peppermint helps relieve mid-cycle or pre-period bloating.',
      },
    ],
  },
  {
    id: 'food-hydration-electrolytes',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Smart hydration and electrolyte balance across your cycle',
    summary:
      'Why progesterone alters fluid retention and thirst—plus practical whole-food ways to stay hydrated without sugary drinks.',
    readTime: '4 min read',
    keyTakeaways: [
      'Rising progesterone in the luteal phase shifts sodium and water balance, often causing mild puffiness.',
      'Potassium-rich foods like coconut water, oranges, spinach, and sweet potatoes counter sodium retention.',
      'Sipping fluids steadily through the day reduces cramp intensity and tension headaches.',
    ],
    sections: [
      {
        heading: 'Why you feel thirstier before your period',
        body: 'Higher body temperature and hormone shifts after ovulation subtly raise fluid needs. Counterintuitively, drinking more water helps your kidneys flush excess retained sodium and ease premenstrual bloating.',
      },
      {
        heading: 'Simple homemade electrolyte upgrades',
        body: 'Infuse water with cucumber, mint, and a squeeze of lemon or pair plain water with potassium-rich whole snacks. Watch heavy caffeine intake on days 1–2 if it worsens anxiety or breast tenderness.',
      },
    ],
  },
  {
    id: 'pregnancy-discomfort-relief',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Easing common pregnancy discomforts: heartburn, swelling & fatigue',
    summary:
      'Gentle daily adjustments for late-day reflux, ankle puffiness, leg cramps, and shifting energy across trimesters.',
    readTime: '5 min read',
    keyTakeaways: [
      'Smaller, more frequent meals and staying upright 45 minutes after dinner ease pregnancy heartburn.',
      'Elevating feet for 15 minutes and flexing ankles boosts circulation when mild swelling appears.',
      'Sudden severe swelling of the face or hands requires prompt blood pressure evaluation.',
    ],
    sections: [
      {
        heading: 'Calm digestion as baby grows',
        body: 'Progesterone relaxes the valve between the stomach and esophagus, while a growing uterus crowds the stomach. Eat slowly, favor warm non-acidic meals in the evening, and sleep slightly propped on your left side.',
      },
      {
        heading: 'Circulation and leg comfort',
        body: 'Supportive footwear, gentle calf stretches before bed, adequate water intake, and compression socks on long standing days keep mild ankle swelling comfortable. Always tell your provider about sudden one-sided leg pain or swelling.',
      },
    ],
  },
  {
    id: 'pregnancy-birth-prep-checklist',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Preparing your birth preferences and postpartum support plan',
    summary:
      'Key questions to review with your OB or midwife in the third trimester—plus setting up practical help for coming home.',
    readTime: '5 min read',
    keyTakeaways: [
      'Keep birth preferences concise and flexible so your care team can honor your priorities safely.',
      'Discuss pain-relief choices, delayed cord clamping, and skin-to-skin contact at prenatal visits.',
      'Arrange freezer meals, pediatrician registration, and household help before week 37.',
    ],
    sections: [
      {
        heading: 'Conversations worth having early',
        body: 'Around weeks 28–34, ask your provider about labor support policies, mobility during labor, induction criteria, and what happens if a cesarean becomes recommended.',
      },
      {
        heading: 'Planning for the week you come home',
        body: 'The best gift to your postpartum self is pre-arranged support: stock bedside water bottles, snacks, comfortable pads, and a clear chore or meal list for trusted family or friends.',
      },
    ],
  },
  {
    id: 'postpartum-pelvic-core-recovery',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Gentle core and pelvic floor recovery after childbirth',
    summary:
      'How to reconnect with deep abdominal breathing, check for diastasis recti, and rebuild stability safely after delivery.',
    readTime: '5 min read',
    keyTakeaways: [
      'Start with slow 360-degree ribcage breathing and gentle pelvic floor coordination in the early weeks.',
      'Roll onto your side before sitting up from bed to protect healing abdominal connective tissue.',
      'A pelvic floor physical therapist evaluation around 6–8 weeks postpartum supports lifelong comfort.',
    ],
    sections: [
      {
        heading: 'First-month foundations',
        body: 'Pregnancy stretches both the linea alba and the pelvic floor. Rather than rushing into crunches or planks, focus on gentle exhales that lift the pelvic floor softly and draw the lower belly inward without straining.',
      },
      {
        heading: 'Signs to seek pelvic PT support',
        body: 'Leaking urine when coughing or laughing, pelvic heaviness or bulging, painful scar tissue, or lingering lower back pain are common—but never something you just have to live with. Pelvic physical therapy is highly effective.',
      },
    ],
  },
  {
    id: 'postpartum-lactation-comfort',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Breastfeeding comfort, engorgement relief & mastitis warning signs',
    summary:
      'Practical posture tips, managing early fullness or blocked ducts gently, and spotting infection signs that need prompt treatment.',
    readTime: '5 min read',
    keyTakeaways: [
      'Bring baby to breast height with supportive pillows rather than hunching your shoulders forward.',
      'Current guidance favors cool compresses and gentle anti-inflammatory care—avoid aggressive deep massage.',
      'Fever, chills, body aches, and a hot red wedge on the breast warrant prompt clinician contact.',
    ],
    sections: [
      {
        heading: 'Easing early engorgement',
        body: 'When milk transitions around days 3–5, breasts can feel warm and tight. Frequent feeding or gentle hand expression to soften the areola helps baby latch comfortably, while cool packs between feeds reduce swelling.',
      },
      {
        heading: 'Clogged ducts vs. mastitis',
        body: 'A tender lump without fever often settles with rest, cool compresses, and continuing normal feeding. If you develop a fever above 38°C (100.4°F), flu-like chills, or spreading redness, contact your provider promptly for safe antibiotic guidance.',
      },
    ],
  },
  {
    id: 'pcos-sleep-stress-cortisol',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Sleep quality, cortisol, and rhythm recovery in PCOS',
    summary:
      'Why restorative sleep and nervous-system downtime directly influence insulin sensitivity, cravings, and ovulatory signaling.',
    readTime: '4 min read',
    keyTakeaways: [
      'Even two nights of short sleep measurably reduce insulin sensitivity the next day.',
      'Morning daylight within 30 minutes of waking anchors circadian cortisol and melatonin curves.',
      'Consistent wind-down routines lower late-evening snacking and support steadier cycle lengths.',
    ],
    sections: [
      {
        heading: 'The sleep-insulin-ovary link',
        body: 'In PCOS, the ovaries respond sensitively to circulating insulin. When chronic stress or fragmented sleep keeps cortisol elevated, cells become more insulin-resistant, nudging androgen levels upward.',
      },
      {
        heading: 'Small anchors that protect sleep',
        body: 'Dim overhead screens 45 minutes before bed, keep your bedroom cool, and aim for a wake-up time within a 45-minute window each day—even on weekends.',
      },
    ],
  },
  {
    id: 'pcos-strength-movement',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Strength training and low-impact movement for hormone balance',
    summary:
      'Why moderate resistance workouts and daily walks often support PCOS better than exhausting high-intensity routines.',
    readTime: '4 min read',
    keyTakeaways: [
      'Skeletal muscle acts like a sponge for glucose, improving insulin sensitivity for 24–48 hours after strength sessions.',
      'A 15-minute walk after meals noticeably flattens post-meal blood sugar spikes.',
      'Overtraining without adequate fuel or rest can raise cortisol and stall cycle regularity.',
    ],
    sections: [
      {
        heading: 'Building a sustainable weekly rhythm',
        body: 'Aim for 2–3 short resistance sessions (bodyweight squats, bands, dumbbells, or Pilates) paired with enjoyable daily walking. Consistency beats intensity when balancing reproductive hormones.',
      },
      {
        heading: 'Listen to your cycle energy',
        body: 'Lift a little heavier or try brisker walks during your follicular week when estrogen supports recovery, and lean into gentle mobility or yoga during menstruation and the late luteal phase.',
      },
    ],
  },
  {
    id: 'wellness-period-products-safety',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Choosing comfortable period products and safe wear habits',
    summary:
      'Comparing breathable cotton pads, period underwear, menstrual cups, and tampons—plus hygiene and TSS safety basics.',
    readTime: '4 min read',
    keyTakeaways: [
      'Change pads every 4–6 hours and tampons every 4–8 hours (never over 8 hours) to lower infection and TSS risk.',
      'Choose the lowest tampon absorbency needed for your current flow day.',
      'Boil silicone menstrual cups between cycles and wash hands thoroughly before insertion or removal.',
    ],
    sections: [
      {
        heading: 'Matching products to your skin and flow',
        body: 'Unscented 100% cotton top-sheet pads and breathable period underwear prevent friction and trapped moisture on sensitive skin. Menstrual cups collect rather than absorb fluid, preserving natural vaginal moisture.',
      },
      {
        heading: 'Safety cues never to ignore',
        body: 'If you ever experience a sudden high fever, dizziness, sunburn-like rash, or vomiting while wearing a tampon or internal product, remove it immediately and seek urgent medical care.',
      },
    ],
  },
  {
    id: 'wellness-urinary-tract-care',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Urinary tract comfort and preventing recurring UTIs',
    summary:
      'Simple everyday habits that protect bladder lining and how to spot early urinary symptoms that need prompt testing.',
    readTime: '4 min read',
    keyTakeaways: [
      'Never hold urine for long stretches—emptying every 3–4 hours flushes bacteria naturally.',
      'Urinate shortly after intimacy and stay steadily hydrated throughout the day.',
      'Burning, urgency, or lower belly pressure paired with fever or back pain needs prompt medical care.',
    ],
    sections: [
      {
        heading: 'Everyday bladder protection',
        body: 'The urethra is short and close to vaginal and rectal flora, making hydration and gentle front-to-back wiping essential. Avoid scented bubble baths, spermicide irritation if sensitive, and tight synthetic workout clothes left on damp.',
      },
      {
        heading: 'Why early testing matters',
        body: 'A quick urine dipstick and culture confirms whether symptoms are a bacterial UTI that requires targeted antibiotics versus mild dehydration or pelvic floor tension—preventing infections from reaching the kidneys.',
      },
    ],
  },
  // Period health (+4)
  {
    id: 'period-spotting-between-cycles',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Spotting between periods: common causes and when to evaluate',
    summary:
      'From harmless mid-cycle ovulation spotting to cervical irritation or hormonal shifts, learn how to interpret unexpected light bleeding.',
    readTime: '4 min read',
    keyTakeaways: [
      'Brief light pink or brown spotting around day 12–16 can accompany ovulation when estrogen briefly dips.',
      'Starting, switching, or missing doses of hormonal contraception frequently triggers breakthrough spotting.',
      'Spotting after intimacy, after menopause, or recurring across 3+ cycles warrants a gynecologist exam.',
    ],
    sections: [
      {
        heading: 'Benign reasons for light mid-cycle spotting',
        body: 'A tiny drop in estrogen right as an ovarian follicle releases an egg can cause a day or two of pale pink or brownish spotting mixed with clear cervical mucus. Early pregnancy implantation or recent Pap smears can also leave mild spotting.',
      },
      {
        heading: 'Patterns that merit a checkup',
        body: 'Recurrent intermenstrual bleeding, spotting right after intercourse, or bleeding paired with pelvic pain, fever, or foul-smelling discharge can signal cervical polyps, fibroids, thyroid changes, or vaginal/cervical infection—all easily evaluated in clinic.',
      },
    ],
  },
  {
    id: 'period-endometriosis-clues',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Recognizing endometriosis and adenomyosis pain clues early',
    summary:
      'Why period pain that disrupts school, work, or digestion is not something to brush off—and how tracking symptoms speeds diagnosis.',
    readTime: '5 min read',
    keyTakeaways: [
      'Severe pain before bleeding starts, pain with bowel movements, or deep pain during intimacy are key clues.',
      'Endometriosis involves tissue similar to the uterine lining growing outside the uterus; adenomyosis affects the uterine muscle wall.',
      'Detailed pain, GI, and flow logs help specialists evaluate symptoms years sooner.',
    ],
    sections: [
      {
        heading: 'Beyond ordinary menstrual cramps',
        body: 'Typical cramps peak on days 1–2 and ease with heat or over-the-counter relief. In endometriosis or adenomyosis, inflammation often begins days before flow starts, radiates to the lower back or legs, and may trigger nausea, bloating, or painful urination during menstruation.',
      },
      {
        heading: 'Advocating at your appointment',
        body: 'Because routine ultrasounds can sometimes look normal even when endometriosis is present, bring a 2–3 month diary showing missed days, pain scores, heavy clot days, and non-bleeding pelvic pain when speaking with a gynecologist.',
      },
    ],
  },
  {
    id: 'period-migraines-sleep',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Menstrual migraines, sleep shifts, and estrogen-drop comfort',
    summary:
      'Why throbbing headaches and lighter sleep often strike just before bleeding starts—and practical ways to cushion the hormone drop.',
    readTime: '4 min read',
    keyTakeaways: [
      'The steep drop in estrogen 1–2 days before menstruation is a classic trigger for menstrual migraines.',
      'Progesterone changes in the late luteal phase raise core body temperature, fragmenting deep sleep.',
      'Steady meals, hydration, and a cool bedroom noticeably blunt headache severity.',
    ],
    sections: [
      {
        heading: 'Why pre-period headaches hit harder',
        body: 'Estrogen influences serotonin and blood-vessel tone in the brain. When estrogen falls sharply at the end of your luteal phase, sensitive nerves can fire migraine pain—often accompanied by light sensitivity or neck tension.',
      },
      {
        heading: 'Building a gentle luteal buffer',
        body: 'In the 4 days before your predicted period in BloomCycle, prioritize consistent wake times, avoid skipping meals, keep a cool dark room at night, and ask your doctor about preventive magnesium or targeted migraine options if headaches recur monthly.',
      },
    ],
  },
  {
    id: 'period-teen-irregularity',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'How cycles evolve across your teens, 20s, 30s, and 40s',
    summary:
      'What normal cycle-length variation looks like across different life stages—and when a sudden shift deserves medical attention.',
    readTime: '5 min read',
    keyTakeaways: [
      'In the first 2–3 years after menarche, cycles between 21 and 45 days are common as brain-ovary signaling matures.',
      'Most healthy adult cycles stabilize between 24 and 35 days with no more than 7–9 days of variation month to month.',
      'Missing 3+ periods in a row when not pregnant or breastfeeding warrants a hormone workup.',
    ],
    sections: [
      {
        heading: 'Normal variation vs. true irregularity',
        body: 'Your cycle is not a robot—travel, illness, or intense exam stress can shift ovulation by a few days. However, consistently skipping months, bleeding every two weeks, or suddenly shifting from predictable 28-day cycles to 45+ day gaps signals it is time to check thyroid, prolactin, or ovarian rhythm.',
      },
      {
        heading: 'Life transitions to anticipate',
        body: 'Cycles frequently lengthen after stopping hormonal birth control, take time to settle after childbirth, and subtly shorten or vary in the late 30s and 40s during early perimenopause.',
      },
    ],
  },
  // Food options (+4)
  {
    id: 'food-calcium-vitamin-d',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Calcium, vitamin D, and mood-steadying foods for the luteal phase',
    summary:
      'Research-backed minerals and everyday dairy or plant-based combinations that help ease premenstrual breast tenderness, cramps, and low mood.',
    readTime: '4 min read',
    keyTakeaways: [
      'Adequate calcium and vitamin D intake is linked with milder premenstrual mood swings and fluid retention.',
      'Fortified soy or almond milk, yogurt, sesame tahini, tofu, and sardines offer easy calcium sources.',
      'Vitamin D helps your gut actually absorb calcium—pair sunlit walks or fortified foods with healthy fats.',
    ],
    sections: [
      {
        heading: 'Why calcium helps premenstrual comfort',
        body: 'Calcium regulates neurotransmitter signaling and smooth muscle contraction. Studies show women with higher dietary calcium intake report fewer premenstrual headaches, irritability, and cramping episodes.',
      },
      {
        heading: 'Easy daily combinations',
        body: 'Blend fortified milk or yogurt with berries and tahini, add calcium-set tofu to stir-fries, or top steamed greens with toasted sesame seeds and olive oil so fat-soluble vitamin D absorbs smoothly.',
      },
    ],
  },
  {
    id: 'food-gut-estrogen-balance',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Dietary fiber and gut health: supporting natural hormone clearance',
    summary:
      'How cruciferous vegetables, beans, and fermented foods keep digestion moving and help the body metabolize used estrogen smoothly.',
    readTime: '4 min read',
    keyTakeaways: [
      'Soluble and insoluble fiber bind metabolized estrogen in the gut so it exits comfortably in stool.',
      'Progesterone slows gut motility before your period, making hydration and fiber extra helpful against constipation.',
      'Cruciferous veggies like broccoli, cabbage, and cauliflower provide compounds that aid liver hormone processing.',
    ],
    sections: [
      {
        heading: 'The estrobolome connection',
        body: 'Beneficial gut bacteria help regulate how much estrogen gets excreted versus reabsorbed into circulation. When sluggish digestion or low fiber intake slows bowel movements, mild bloating and breast tenderness can feel amplified.',
      },
      {
        heading: 'Gentle ways to raise fiber gradually',
        body: 'Increase fiber slowly alongside plenty of water to avoid gas: add chia seeds to oats, include half a cup of cooked lentils or chickpeas at lunch, and enjoy small servings of yogurt, kefir, or fermented vegetables.',
      },
    ],
  },
  {
    id: 'food-cravings-smart-swaps',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Handling sweet and salty pre-period cravings without crashes',
    summary:
      'Why appetite genuinely ticks upward before menstruation—and satisfying, nutrient-rich swaps that work with your physiology.',
    readTime: '4 min read',
    keyTakeaways: [
      'Resting energy burn rises slightly in the luteal phase, explaining genuine pre-period hunger.',
      'Restricting meals all day often backfires into intense evening sugar cravings.',
      'Pairing dark chocolate, fruit, or crunchy snacks with protein and fat keeps blood sugar calm.',
    ],
    sections: [
      {
        heading: 'Respecting higher luteal appetite',
        body: 'Needing an extra nourishing snack in the week before your period is normal physiology, not a lack of willpower. Adding 150–250 calories of whole-food protein and slow carbs earlier in the day reduces frantic late-night cravings.',
      },
      {
        heading: 'Craving swaps that feel indulgent',
        body: 'For sweet cravings, try dates stuffed with almond butter, warm spiced oatmeal with cocoa nibs, or dark chocolate dipped strawberries. For salty crunch, reach for lightly salted roasted chickpeas, edamame, or popcorn drizzled with olive oil.',
      },
    ],
  },
  {
    id: 'food-anti-inflammatory-spices',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Everyday kitchen spices: turmeric, cinnamon, ginger, and fennel',
    summary:
      'How familiar culinary herbs and spices support digestion, blood sugar balance, and warm comfort throughout your cycle.',
    readTime: '4 min read',
    keyTakeaways: [
      'Ginger and turmeric contain natural compounds that help calm prostaglandin-driven menstrual discomfort.',
      'Fennel seeds chewed or steeped after meals gently ease luteal gas and abdominal tightness.',
      'Pairing turmeric with a pinch of black pepper and healthy fat boosts curcumin absorption.',
    ],
    sections: [
      {
        heading: 'Warming spices for menstrual days',
        body: 'Steeping grated fresh ginger with cinnamon stick in hot water creates a soothing, caffeine-free drink for days 1–3. Adding turmeric and black pepper to lentil soups or sautéed vegetables brings gentle anti-inflammatory support into regular meals.',
      },
      {
        heading: 'Mindful moderation matters',
        body: 'Culinary amounts in food and teas are safe and gentle for most people; always check with your doctor before taking concentrated herbal capsules, especially during pregnancy or while taking blood-thinning medications.',
      },
    ],
  },
  // Pregnancy care (+4)
  {
    id: 'pregnancy-iron-anemia',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Preventing pregnancy anemia and pairing iron-rich foods smoothly',
    summary:
      'Why iron requirements nearly double during pregnancy, how to spot low-iron fatigue early, and smart meal pairing tips.',
    readTime: '5 min read',
    keyTakeaways: [
      'Expanding maternal blood volume and fetal growth increase daily iron needs dramatically in trimesters 2 and 3.',
      'Vitamin C enhances iron absorption, while calcium supplements, coffee, and tea can block it if taken together.',
      'Ask your prenatal provider before adding extra iron pills beyond your standard prenatal vitamin.',
    ],
    sections: [
      {
        heading: 'Signs your iron stores may be dipping',
        body: 'Normal pregnancy tiredness is common, but unusual dizziness, pale inner eyelids, shortness of breath on light stairs, or restless legs can point to iron-deficiency anemia—routinely checked via blood tests at prenatal visits.',
      },
      {
        heading: 'Timing iron and calcium apart',
        body: 'Enjoy iron-rich beans, spinach, tofu, lean meat, or fortified cereal with orange slices, strawberries, or bell peppers. Take calcium-rich dairy or separate calcium tablets at a different meal from iron supplements for best absorption and gentler digestion.',
      },
    ],
  },
  {
    id: 'pregnancy-blood-sugar-meals',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Balanced meals and snacks for steady pregnancy blood sugar',
    summary:
      'Practical protein-plus-fiber food pairings to keep energy even and support healthy glucose metabolism in mid-to-late pregnancy.',
    readTime: '4 min read',
    keyTakeaways: [
      'Placental hormones naturally increase insulin resistance in the second half of pregnancy.',
      'Never eat naked carbs alone—pair fruit, toast, or crackers with nuts, cheese, eggs, or hummus.',
      'A gentle 10–15 minute walk after meals helps muscles clear glucose smoothly.',
    ],
    sections: [
      {
        heading: 'Why pairing carbs with protein works',
        body: 'Whether or not you are monitoring for gestational diabetes, pairing slow carbohydrates (oats, brown rice, whole-wheat roti, berries) with protein and healthy fats slows glucose absorption and prevents sudden afternoon shakiness.',
      },
      {
        heading: 'Easy grab-and-go pairings',
        body: 'Keep apple slices with peanut butter, boiled eggs with whole-grain crackers, roasted nuts with plain yogurt, or vegetable soup with lentils ready for steady 3-hour fueling.',
      },
    ],
  },
  {
    id: 'pregnancy-emotional-sleep',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Navigating emotional shifts, vivid dreams, and pregnancy sleep',
    summary:
      'Why heightened hormones change dream recall and sleep quality—plus calm ways to support prenatal mental wellbeing.',
    readTime: '4 min read',
    keyTakeaways: [
      'Vivid dreams and lighter sleep are common due to rising progesterone, nighttime bathroom trips, and physical shifts.',
      'Prenatal anxiety and depression can begin during pregnancy—not just postpartum—and are very treatable.',
      'A consistent wind-down routine and side-lying pillow support protect restorative rest.',
    ],
    sections: [
      {
        heading: 'Understanding prenatal mood waves',
        body: 'Rapid hormone shifts alongside normal excitement and worry about birth or parenting can stir emotional sensitivity. Gentle sunlight walks, talking openly with a trusted partner or friend, and limiting late-night doomscrolling help steady your nervous system.',
      },
      {
        heading: 'When to share feelings with your OB or midwife',
        body: 'If worry feels constant, sleep escapes you even when comfortable, or sadness lingers for more than two weeks, tell your prenatal care team—early counseling and safe support make a major difference.',
      },
    ],
  },
  {
    id: 'pregnancy-urgent-signs',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Urgent pregnancy warning signs that always warrant an immediate call',
    summary:
      'A clear, calm reference of red-flag symptoms in any trimester where contacting your maternity triage line right away keeps you safe.',
    readTime: '4 min read',
    keyTakeaways: [
      'Severe headache with blurred vision, spots, or upper right belly pain can signal preeclampsia and needs urgent evaluation.',
      'Gushing or steady leaking of clear fluid, vaginal bleeding, or regular contractions before 37 weeks need immediate assessment.',
      'In the third trimester, never wait until tomorrow if fetal movements feel noticeably reduced.',
    ],
    sections: [
      {
        heading: 'Blood pressure and infection alerts',
        body: 'Contact your maternity provider or urgent triage right away for fever above 38°C (100.4°F), painful urination with back pain, sudden facial or hand puffiness, or chest pain and shortness of breath.',
      },
      {
        heading: 'Never hesitate to call triage',
        body: 'Maternity teams would always rather check a reassuring symptom early than have you wait at home worrying. Keep your OB or hospital labor triage phone number saved in your phone favorites.',
      },
    ],
  },
  // Post-pregnancy care (+4)
  {
    id: 'postpartum-csection-healing',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'C-section incision care, mobility milestones, and gentle recovery',
    summary:
      'Day-by-day practical tips for protecting abdominal stitches, easing gas pain, and spotting incision infection signs early.',
    readTime: '5 min read',
    keyTakeaways: [
      'Hold a small pillow gently against your lower belly when coughing, laughing, or standing up.',
      'Wash the incision gently with mild soap and water in the shower and pat dry with a clean towel.',
      'Increasing redness, foul drainage, opening edges, or fever require prompt surgical review.',
    ],
    sections: [
      {
        heading: 'Moving smart in the first two weeks',
        body: 'Short, slow walks around your room boost circulation, ease post-surgery trapped gas, and lower blood-clot risk. Avoid lifting anything heavier than your baby, and use high-waisted soft cotton underwear that sits well above your scar line.',
      },
      {
        heading: 'Longer-term scar comfort',
        body: 'Once your incision is fully closed and cleared by your clinician around week 6, gentle scar desensitization with light touch and fragrance-free moisturizer helps keep healing tissue supple and comfortable.',
      },
    ],
  },
  {
    id: 'postpartum-hair-thyroid',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Postpartum hair shedding vs. thyroid and iron checks',
    summary:
      'Why dramatic hair fall around month 3–4 is usually temporary—and how to tell normal shedding apart from postpartum thyroiditis.',
    readTime: '4 min read',
    keyTakeaways: [
      'During pregnancy, high estrogen pauses normal hair shedding; falling estrogen 2–5 months postpartum triggers telogen effluvium.',
      'Temporary shedding typically peaks around months 4–5 and fills back in by baby’s first birthday.',
      'Extreme fatigue, heart racing, sudden weight swings, or hair loss beyond 9 months warrant thyroid and ferritin blood tests.',
    ],
    sections: [
      {
        heading: 'What is happening to your hair cycle',
        body: 'Noticeably fuller pregnancy hair simply enters the resting and shedding phase together a few months after birth. Gentle detangling, loose silk scrunchies, adequate protein, and continuing postnatal vitamins support new baby-hair regrowth.',
      },
      {
        heading: 'Checking for postpartum thyroid shifts',
        body: 'About 5–10% of new mothers experience temporary thyroid inflammation in the first year after birth. Ask your primary doctor or OB to check TSH, free T4, and ferritin if exhaustion feels disproportionate to broken sleep.',
      },
    ],
  },
  {
    id: 'postpartum-rest-boundaries',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Protecting rest windows and setting calm visitor boundaries',
    summary:
      'Practical ways to protect one uninterrupted stretch of sleep, share night duties, and ask visitors for real help instead of hosting.',
    readTime: '4 min read',
    keyTakeaways: [
      'Even one protected 4-hour sleep block dramatically improves postpartum mood, pain tolerance, and healing.',
      'Turn guest visits into practical support—holding baby while you shower, bringing dinner, or folding laundry.',
      'Keep evenings dim and quiet so your nervous system can settle between feeds.',
    ],
    sections: [
      {
        heading: 'Designing realistic sleep shifts',
        body: 'If you have a partner or family helper at home, split the night into shifts—for example, one person handles soothing and diaper changes from 8 PM to 1 AM while the recovering mother sleeps uninterrupted in a quiet room.',
      },
      {
        heading: 'Polite scripts for visitors',
        body: 'Sharing a simple note like “We are resting and bonding in short 30-minute windows right now—feel free to drop off a warm meal on the porch or help with a quick errand” protects your energy without guilt.',
      },
    ],
  },
  {
    id: 'postpartum-fertility-spacing',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Return of ovulation, contraception, and pregnancy spacing',
    summary:
      'Understanding when fertility can resume after birth—even before your first postpartum period arrives—and planning spacing wisely.',
    readTime: '4 min read',
    keyTakeaways: [
      'Ovulation always happens about 14 days before your first postpartum bleed, meaning you can be fertile before seeing a period.',
      'Breastfeeding only suppresses ovulation reliably under strict criteria (exclusive on-demand feeds, no period yet, under 6 months).',
      'Discuss birth control and healthy spacing (often 18+ months between pregnancies) at your 6-week postpartum visit.',
    ],
    sections: [
      {
        heading: 'Why your first period can surprise you',
        body: 'Once night stretches lengthen or formula/solids are introduced, brain hormones wake up the ovaries quickly. Tracking cervical mucus shifts and bleeding dates in BloomCycle helps you spot returning rhythm early.',
      },
      {
        heading: 'Safe options while healing or nursing',
        body: 'Progestin-only methods, non-hormonal copper IUDs, and barrier methods are generally compatible with breastfeeding, while estrogen-containing options are usually delayed in the first several weeks postpartum. Review your medical history with your OB.',
      },
    ],
  },
  // PCOS & hormones (+4)
  {
    id: 'pcos-insulin-resistance-basics',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Understanding insulin resistance in PCOS without restrictive dieting',
    summary:
      'How insulin interacts with ovarian hormone production—and sustainable, non-punitive eating habits that restore steady energy.',
    readTime: '5 min read',
    keyTakeaways: [
      'Roughly 65–75% of people with PCOS have some degree of insulin resistance regardless of body size.',
      'Extreme low-calorie or carb-elimination diets often raise stress hormones and trigger rebound cravings.',
      'Adding fiber, protein, and healthy fats alongside carbs stabilizes glucose sustainably.',
    ],
    sections: [
      {
        heading: 'Why insulin affects ovulation',
        body: 'When cells respond sluggishly to insulin, the pancreas releases extra insulin to move glucose out of the bloodstream. High circulating insulin signals ovarian cells to produce more testosterone and reduces SHBG, which can pause timely egg maturation.',
      },
      {
        heading: 'Add nutrition instead of cutting everything out',
        body: 'Try eating vegetables or a handful of nuts before starchy foods, eating regular meals every 4–5 hours, and enjoying whole carbohydrates paired with protein rather than skipping meals.',
      },
    ],
  },
  {
    id: 'pcos-lean-phenotype',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Lean PCOS explained: why PCOS is not defined by body weight',
    summary:
      'Many people with normal or lower BMI still experience polycystic ovaries, irregular cycles, or elevated androgens—here is what to know.',
    readTime: '4 min read',
    keyTakeaways: [
      'PCOS diagnosis never depends on weight; people of every body shape can meet Rotterdam diagnostic criteria.',
      'Adrenal stress sensitivity and subtle insulin resistance can still drive irregular ovulation in lean PCOS.',
      'Focus on building muscle, nourishing enough calories, and calming nervous-system stress rather than weight loss.',
    ],
    sections: [
      {
        heading: 'Getting taken seriously in clinic',
        body: 'People with lean PCOS are sometimes overlooked or told nothing is wrong until they try to conceive. Bringing logged cycle intervals and documenting acne, unwanted hair growth, or missed ovulation helps clinicians run proper hormone labs.',
      },
      {
        heading: 'Targeted care for lean PCOS',
        body: 'Under-eating or excessive high-intensity cardio can actually worsen cycle irregularity in lean bodies by triggering energy-deficit stress. Prioritize adequate protein, healthy fats, resistance training, and restful sleep.',
      },
    ],
  },
  {
    id: 'pcos-lab-ultrasound-guide',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'Lab tests and ultrasound checklist for a PCOS evaluation',
    summary:
      'What blood tests and pelvic imaging doctors commonly order to confirm PCOS and rule out thyroid, prolactin, or adrenal look-alikes.',
    readTime: '5 min read',
    keyTakeaways: [
      'PCOS is a diagnosis of exclusion—clinicians check TSH, prolactin, and androgen panels to rule out other causes.',
      'Glucose tolerance or HbA1c plus fasting insulin and lipid panels evaluate metabolic health early.',
      'Having many small follicles on ultrasound alone does not equal PCOS without cycle or androgen symptoms.',
    ],
    sections: [
      {
        heading: 'Questions to bring to your bloodwork visit',
        body: 'Ask whether labs should be drawn fasting in the morning or on days 2–5 of a menstrual cycle. Typical hormone checks include total/free testosterone, DHEA-S, LH, FSH, TSH, prolactin, and vitamin D or ferritin if fatigue is present.',
      },
      {
        heading: 'Understanding ultrasound wording',
        body: 'Seeing “polycystic ovarian morphology” on a scan simply means there are many tiny resting egg follicles visible—it is not dangerous ovarian cysts that burst, and in adolescents especially, multi-follicular ovaries are often completely normal.',
      },
    ],
  },
  {
    id: 'pcos-fertility-myths',
    category: 'pcos',
    categoryLabel: 'PCOS & hormones',
    title: 'PCOS and fertility myths: tracking ovulation and egg health',
    summary:
      'Why a PCOS diagnosis does not mean infertility—plus practical ways to monitor fertile signs and explore gentle ovulation support.',
    readTime: '4 min read',
    keyTakeaways: [
      'Most people with PCOS conceive naturally or with first-line lifestyle or gentle ovulation-inducing care.',
      'Standard LH ovulation strips can stay persistently positive in PCOS; pairing cervical mucus notes helps confirm true fertile windows.',
      'Supporting regular cycles before trying to conceive improves overall metabolic and pregnancy health.',
    ],
    sections: [
      {
        heading: 'Clearing up the biggest misconception',
        body: 'Having PCOS means ovulation happens less predictably—not that eggs are absent. In fact, many individuals with PCOS have strong ovarian reserve and respond very well when ovulation timing is supported.',
      },
      {
        heading: 'Smarter tracking with long cycles',
        body: 'Because LH baseline levels can run higher in PCOS, look for clear, slippery egg-white cervical mucus alongside morning basal body temperature rises (or clinician-guided tracking) rather than relying solely on strip lines.',
      },
    ],
  },
  // Pelvic & vaginal care (+4)
  {
    id: 'wellness-yeast-vs-bv',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Yeast infection vs. bacterial vaginosis: why testing matters',
    summary:
      'Compare symptom clues, triggers like antibiotics or scented soaps, and why using the wrong over-the-counter cream prolongs discomfort.',
    readTime: '4 min read',
    keyTakeaways: [
      'Yeast infections typically cause thick white discharge and intense vulvar itching without a strong fishy odor.',
      'Bacterial vaginosis (BV) causes thin grayish-white discharge with a noticeable fishy odor, often stronger after sex or bleeding.',
      'If over-the-counter yeast treatment fails or symptoms recur, get a swab test before self-treating again.',
    ],
    sections: [
      {
        heading: 'Why self-diagnosis goes wrong',
        body: 'Nearly half of people who buy over-the-counter antifungal creams actually have BV, contact dermatitis from laundry detergent, or a mild STI—none of which respond to yeast medication, leaving irritation to linger.',
      },
      {
        heading: 'Reducing repeat flare-ups',
        body: 'Switch to fragrance-free detergent, wear loose cotton underwear at night, avoid internal douching, and ask your doctor about vaginal microbiome recovery if you recently finished a course of oral antibiotics.',
      },
    ],
  },
  {
    id: 'wellness-vaginal-dryness',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Vaginal dryness, comfort during intimacy, and body-safe lubricants',
    summary:
      'Normal reasons moisture fluctuates—from breastfeeding and birth control to stress—plus choosing pH-friendly, irritation-free products.',
    readTime: '4 min read',
    keyTakeaways: [
      'Temporary dryness is common while nursing, after ovulation, on low-dose pills, or after taking antihistamines.',
      'Look for pH-balanced (3.8–4.5), fragrance-free, glycerin-free water- or silicone-based lubricants.',
      'Pain during intimacy is never something to push through—consult a gynecologist or pelvic PT.',
    ],
    sections: [
      {
        heading: 'Reading ingredient labels carefully',
        body: 'Warming gels, flavored formulas, and high-osmolality glycerin or propylene glycol lubricants can irritate delicate mucosal tissue and increase yeast or BV susceptibility. Simple pH-matched water-based or pure silicone options protect tissue comfort.',
      },
      {
        heading: 'Note compatibility with condoms',
        body: 'Water-based and silicone-based lubricants are safe with latex condoms, whereas oil-based products (coconut oil, baby oil, petroleum jelly) break down latex within minutes and should not be paired with latex barriers.',
      },
    ],
  },
  {
    id: 'wellness-sti-screening',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Routine STI screening and cervical checkups as calm preventive care',
    summary:
      'Why routine testing catches quiet, symptom-free infections early and protects long-term pelvic and reproductive health.',
    readTime: '4 min read',
    keyTakeaways: [
      'Common STIs like chlamydia and HPV often cause zero noticeable symptoms for months or years.',
      'Untreated pelvic infections can lead to chronic pelvic pain or fallopian tube scarring—early antibiotics clear them easily.',
      'Annual or new-partner screenings are a normal, shame-free part of adult healthcare.',
    ],
    sections: [
      {
        heading: 'What routine screening actually looks like',
        body: 'Most STI checks require only a quick urine sample, self-collected vaginal swab, or simple blood draw—often without needing a full speculum exam unless you have symptoms or are due for cervical Pap/HPV screening.',
      },
      {
        heading: 'Staying on schedule with cervical care',
        body: 'Follow your local clinical guidelines (commonly starting Pap/HPV screening in your early 20s every 3–5 years depending on age and results) and ask your doctor about HPV vaccination if you have not completed it.',
      },
    ],
  },
  {
    id: 'wellness-perimenopause-shifts',
    category: 'wellness',
    categoryLabel: 'Pelvic & vaginal care',
    title: 'Early perimenopause signs: cycle shifts, sleep, and pelvic comfort',
    summary:
      'How subtle hormone transitions in the late 30s and 40s show up on your calendar—and proactive pelvic and bone-health steps.',
    readTime: '5 min read',
    keyTakeaways: [
      'Often the first sign of perimenopause is cycles getting 2–4 days shorter before they later become longer or skipped.',
      'Fluctuating estrogen can bring night sweats, new PMS sensitivity, vaginal dryness, or bladder urgency.',
      'Strength training, calcium/vitamin D, and talking early with a menopause-informed clinician keep quality of life high.',
    ],
    sections: [
      {
        heading: 'Spotting the early transition',
        body: 'Perimenopause is the multi-year bridge leading up to menopause (defined as 12 consecutive months without a period). Because estrogen can spike unexpectedly high one month and dip low the next, periods may temporarily feel heavier or closer together.',
      },
      {
        heading: 'Supporting pelvic tissues proactively',
        body: 'If you notice bladder leakage when sneezing, recurrent UTIs, or vaginal tenderness in your 40s, mention it promptly—localized vaginal moisturizers, pelvic floor physical therapy, or low-dose local estrogen (when appropriate) restore tissue resilience safely.',
      },
    ],
  },
  // Additional Post-pregnancy care articles (+4)
  {
    id: 'postpartum-night-sweats-hormones',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Postpartum night sweats, chills, and shifting hormone waves',
    summary:
      'Why drenching sweats and temperature swings happen in the first month after birth—and how to tell normal fluid shifts apart from fever.',
    readTime: '4 min read',
    keyTakeaways: [
      'A sharp drop in estrogen and progesterone after delivery signals your kidneys and sweat glands to release extra pregnancy fluid.',
      'Night sweats usually peak in weeks 1–3 postpartum and fade steadily by week 6.',
      'Always check your temperature with a thermometer—a fever of 38°C (100.4°F) or higher needs prompt clinician review.',
    ],
    sections: [
      {
        heading: 'Why your sheets feel damp overnight',
        body: 'During pregnancy your body holds significantly more blood volume and tissue fluid. Once the placenta is delivered, falling hormone levels reset your brain’s thermostat and trigger natural diuresis and sweating so excess fluid clears comfortably.',
      },
      {
        heading: 'Staying comfortable and spotting infection',
        body: 'Sleep on a breathable cotton towel over your sheet, keep loose moisture-wicking pajamas beside the bed, and sip water or electrolyte-rich fluids regularly. Unlike harmless night sweats, sweats accompanied by chills, a fever at or above 38°C (100.4°F), foul-smelling lochia, or breast tenderness require same-day medical contact.',
      },
    ],
  },
  {
    id: 'postpartum-six-week-checkup',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Preparing for your postpartum checkups: what to expect and ask',
    summary:
      'From early blood-pressure checks in week 1 to your comprehensive 6-week visit, know what care teams evaluate and which notes to bring.',
    readTime: '5 min read',
    keyTakeaways: [
      'Current maternal care guidelines recommend an initial check-in within the first 2–3 weeks, followed by a full visit around 6 weeks.',
      'Your visit covers physical healing, blood pressure, thyroid/iron symptoms, mood screening, pelvic floor comfort, and contraception.',
      'Never wait until week 6 if you notice high blood pressure symptoms, heavy bleeding, or persistent emotional distress.',
    ],
    sections: [
      {
        heading: 'What your clinician checks',
        body: 'At your postpartum visits, your OB or midwife checks blood pressure (crucial if you had hypertension or preeclampsia), examines perineal or C-section healing, asks about urinary or bowel control, screens gently for postpartum anxiety or depression, and discusses safe timing for intimacy and future pregnancy spacing.',
      },
      {
        heading: 'Helpful questions to jot down beforehand',
        body: 'Bring a short phone note listing any lingering pelvic heaviness, pain with sitting, milk-supply worries, medications or supplements you take, and whether you would benefit from a referral to pelvic floor physical therapy or lactation support.',
      },
    ],
  },
  {
    id: 'postpartum-digestion-constipation',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Gentle bowel recovery, hemorrhoid comfort, and hydration after birth',
    summary:
      'Why your first postpartum bowel movements can feel intimidating—and practical, strain-free habits that protect healing pelvic tissues.',
    readTime: '4 min read',
    keyTakeaways: [
      'Hospital pain medications, iron supplements, dehydration, and pelvic guarding commonly slow digestion in week 1.',
      'Resting your feet on a small step stool while exhaling gently opens the pelvic floor without straining.',
      'Warm broths, stewed prunes or pears, oats, and doctor-approved stool softeners keep stools soft and comfortable.',
    ],
    sections: [
      {
        heading: 'Avoiding pressure on healing tissues',
        body: 'Straining puts downward stress on perineal stitches, hemorrhoids, and abdominal incisions. Keep a small footstool by the toilet so your knees sit slightly above your hips, lean forward gently with elbows on thighs, and breathe out softly rather than holding your breath.',
      },
      {
        heading: 'Nourishing digestion smoothly',
        body: 'Pair warm fluids (herbal tea, warm water, soups) with gentle soluble fiber like soaked chia, oatmeal, ripe papaya, and cooked vegetables. If you have not had a bowel movement by day 4 postpartum or experience severe pain, ask your care team about safe gentle laxatives.',
      },
    ],
  },
  {
    id: 'postpartum-back-wrist-care',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Preventing feeding neck strain, wrist soreness, and lower-back ache',
    summary:
      'Ergonomic feeding setup tips, recognizing "new-parent thumb" tendonitis early, and gentle posture resets while caring for a newborn.',
    readTime: '4 min read',
    keyTakeaways: [
      'Repeatedly scooping baby with thumbs-up wrists can irritate thumb-side tendons (De Quervain’s tenosynovitis).',
      'Support baby on firm pillows up to chest height so your neck stays upright and shoulders stay relaxed.',
      'Exhale and engage your lower core lightly before lifting car seats, cribs, or strollers.',
    ],
    sections: [
      {
        heading: 'Protecting wrists during constant lifting',
        body: 'When picking up your newborn, scoop smoothly using your palms and forearms rather than hooking under baby’s arms with extended thumbs. If thumb-side wrist pain sharpens when gripping bottles or fastening snaps, ice for 10 minutes and ask a clinician or occupational therapist about a resting thumb-spica splint.',
      },
      {
        heading: 'Two-minute neck and upper-back resets',
        body: 'Between feeds, roll your shoulders backward 10 times, interlace fingers behind your back or rest over a rolled towel along your mid-spine for 60 seconds, and alternate which arm cradles baby so both sides stay balanced.',
      },
    ],
  },
  // Period Food Options: Rated Best to Worst (+4)
  {
    id: 'food-period-cramp-foods-ranked',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Period foods rated best to worst for cramps and heavy flow',
    summary:
      'A clear best-to-worst ranking of everyday proteins, fats, and staple foods based on how well they calm uterine cramps, replenish iron, and prevent bloating.',
    readTime: '5 min read',
    keyTakeaways: [
      'Best period foods pair anti-inflammatory omega-3s, magnesium, and easily absorbed iron.',
      'Very salty processed meats and deep-fried foods raise inflammatory prostaglandins and water retention.',
      'Pairing plant iron with citrus or bell peppers dramatically improves iron uptake on heavy flow days.',
    ],
    foodRatings: [
      {
        tier: 'Best',
        label: 'Best choices — calm cramps & rebuild iron',
        items: [
          'Wild salmon, sardines & mackerel (omega-3 rich)',
          'Cooked lentils, chickpeas & spinach paired with lemon or tomatoes',
          'Pumpkin seeds, walnuts & chia seeds',
          'Fresh ginger, turmeric & leafy greens',
        ],
        note: 'High omega-3s, iron, and magnesium directly ease prostaglandin-driven uterine contractions and replenish blood loss.',
      },
      {
        tier: 'Good',
        label: 'Good choices — steady everyday support',
        items: [
          'Whole eggs & plain Greek yogurt',
          'Lean poultry or firm tofu',
          'Bananas, avocados & cooked sweet potatoes',
          'Whole oats & brown rice',
        ],
        note: 'Gentle on digestion while offering potassium, vitamin B6, and slow-release energy without bloating.',
      },
      {
        tier: 'Limit',
        label: 'Limit during flow — enjoy in small portions',
        items: [
          'Heavy cream sauces & rich melted cheeses',
          'Fatty cuts of red meat with minimal fiber',
          'Refined white bread or white-flour pasta alone',
        ],
        note: 'Higher saturated fat and low fiber can slow sluggish luteal digestion or slightly increase inflammatory messengers.',
      },
      {
        tier: 'Worst',
        label: 'Worst choices — heighten cramps & bloating',
        items: [
          'Ultra-processed deli meats, bacon & sausages',
          'Deep-fried fast food & trans-fat fried snacks',
          'Very salty packaged frozen dinners',
        ],
        note: 'Excess sodium worsens puffiness and breast tenderness, while oxidized frying oils and arachidonic acid amplify cramp intensity.',
      },
    ],
    sections: [
      {
        heading: 'How this rating works',
        body: 'During days 1–4 of your cycle, your body benefits most from foods that lower inflammatory prostaglandins, relax smooth muscle, and restore iron. Foods ranked Best actively support those pathways, while Worst choices trigger fluid retention, blood sugar spikes, or digestive cramping.',
      },
      {
        heading: 'Practical swap on busy days',
        body: 'If you are craving something comforting and savory, swap salty pepperoni pizza or fried takeout for a warm lentil-tomato bowl, salmon with roasted sweet potato, or a veggie omelet with avocado and whole-grain toast.',
      },
    ],
  },
  {
    id: 'food-period-drinks-ranked',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Period drinks rated best to worst: teas, hydration & caffeine',
    summary:
      'From cramp-soothing herbal infusions to caffeinated and sugary beverages, see which drinks hydrate best and which worsen period discomfort.',
    readTime: '4 min read',
    keyTakeaways: [
      'Warm herbal teas like ginger, chamomile, and peppermint actively relax smooth muscle and ease nausea.',
      'Space black tea or coffee at least 1 hour away from iron-rich meals so tannins do not block iron absorption.',
      'Energy drinks, sugary sodas, and alcohol worsen dehydration, cramping, and mood crashes.',
    ],
    foodRatings: [
      {
        tier: 'Best',
        label: 'Best drinks — warm comfort & true hydration',
        items: [
          'Warm fresh ginger tea (eases cramps & nausea)',
          'Chamomile or peppermint tea (calms tension & gas)',
          'Plain warm or room-temperature water with lemon',
          'Unsweetened coconut water (natural potassium)',
        ],
        note: 'Steadily replenishes hydration, counters sodium puffiness, and gently relaxes uterine and digestive muscles.',
      },
      {
        tier: 'Good',
        label: 'Good drinks — nourishing & mineral-rich',
        items: [
          'Warm turmeric-cinnamon milk or fortified soy milk',
          'Fresh vegetable-heavy green smoothies with chia',
          'Low-sodium homemade vegetable or lentil broth',
        ],
        note: 'Adds calcium, vitamin D, and warming comfort without sharp blood sugar spikes.',
      },
      {
        tier: 'Limit',
        label: 'Limit during flow — timing matters',
        items: [
          '1 small cup of morning coffee or matcha',
          'Black or green tea (keep away from iron meals)',
          '100% pure fruit juice diluted with water',
        ],
        note: 'Moderate caffeine can ease mild fatigue, but excessive caffeine constricts blood vessels and can heighten anxiety or breast soreness.',
      },
      {
        tier: 'Worst',
        label: 'Worst drinks — worsen cramps & dehydration',
        items: [
          'Caffeinated energy drinks & multiple espressos',
          'Sugary sodas & artificially sweetened diet colas',
          'Alcohol (cocktails, wine, beer)',
        ],
        note: 'Alcohol depletes magnesium and fragments sleep, while high sugar and heavy caffeine amplify cramps, palpitations, and bloating.',
      },
    ],
    sections: [
      {
        heading: 'Why temperature and timing matter',
        body: 'Warm beverages relax the digestive tract and promote gentle blood flow, whereas icy sugary drinks on an empty stomach can feel jarring when uterine cramps are active. Keeping tea or coffee spaced away from meals preserves iron absorption.',
      },
      {
        heading: 'Easy hydration habit on days 1–3',
        body: 'Keep an insulated mug of ginger-chamomile tea at your desk and refill a water carafe every afternoon—steady hydration often noticeably lightens period headaches by day 2.',
      },
    ],
  },
  {
    id: 'food-period-snacks-ranked',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Period snacks and sweets rated best to worst for cravings & bloat',
    summary:
      'Satisfy sweet and salty menstrual cravings smartly with our best-to-worst ranking of chocolate, fruits, nuts, and packaged snacks.',
    readTime: '4 min read',
    keyTakeaways: [
      '70%+ dark chocolate delivers magnesium and mood-lifting flavanols without excessive sugar crashes.',
      'Roasted pumpkin seeds, almonds, and edamame satisfy salty crunch while replenishing zinc and iron.',
      'Deep-fried potato chips, candy bars, and ultra-processed pastries drive rebound cravings and water retention.',
    ],
    foodRatings: [
      {
        tier: 'Best',
        label: 'Best snacks — satisfy cravings & calm cramps',
        items: [
          '70–85% dark chocolate squares with roasted pumpkin seeds',
          'Fresh berries or sliced kiwi with plain Greek yogurt',
          'Medjool dates stuffed with almond or peanut butter',
          'Dry-roasted almonds, walnuts & Brazil nuts',
        ],
        note: 'Rich in magnesium, antioxidants, fiber, and healthy fats that calm sweet cravings and keep blood sugar steady.',
      },
      {
        tier: 'Good',
        label: 'Good snacks — light, savory & satisfying',
        items: [
          'Lightly salted steamed edamame or roasted chickpeas',
          'Air-popped popcorn with olive oil & nutritional yeast',
          'Cucumber, carrots & bell peppers with hummus',
          'Baked apple slices dusted with cinnamon',
        ],
        note: 'Provides crunch and fullness with helpful plant protein and potassium instead of heavy grease.',
      },
      {
        tier: 'Limit',
        label: 'Limit during flow — occasional treats',
        items: [
          'Milk chocolate or sweetened yogurt cups',
          'Salted pretzels or plain white-flour crackers',
          'Store-bought granola bars high in syrup',
        ],
        note: 'Easy to overeat when tired and offers less magnesium or fiber than whole-food swaps.',
      },
      {
        tier: 'Worst',
        label: 'Worst snacks — trigger crashes & puffiness',
        items: [
          'Deep-fried salted potato chips & cheese puffs',
          'Frosting-heavy donuts, packaged cakes & candy bars',
          'Sugar-alcohol diet candies (sorbitol/maltitol gas triggers)',
        ],
        note: 'Refined sugar spikes insulin and worsens mood swings 90 minutes later, while sugar alcohols and excess salt fuel painful gas and bloating.',
      },
    ],
    sections: [
      {
        heading: 'Why dark chocolate earns the top spot',
        body: 'Unlike sugary milk-chocolate bars that trigger a quick crash, minimally processed 70%+ dark chocolate is genuinely rich in magnesium and iron. Pairing two squares with a small handful of nuts turns a craving into sustained fuel.',
      },
      {
        heading: 'Smart evening sweet ritual',
        body: 'Try warm berries drizzled with melted dark chocolate or sliced banana with peanut butter and cinnamon after dinner to settle late-evening cravings peacefully.',
      },
    ],
  },
  {
    id: 'food-period-breakfast-lunch-ranked',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Daily period meals rated best to worst for energy & digestion',
    summary:
      'Compare breakfast, lunch, and dinner options from best to worst so you know which meals keep you energized and which leave you sluggish on period days.',
    readTime: '5 min read',
    keyTakeaways: [
      'Warm, balanced meals with 20–30g protein, cooked vegetables, and slow carbs prevent mid-afternoon crashes.',
      'Eating cold raw salads without protein or skipping breakfast stresses cortisol and intensifies cramps.',
      'High-sodium instant noodles and greasy takeout worsen fluid retention and menstrual fatigue.',
    ],
    foodRatings: [
      {
        tier: 'Best',
        label: 'Best meals — steady mood, warmth & easy digestion',
        items: [
          'Warm oatmeal cooked with chia, ground flax, walnuts & berries',
          'Lentil, spinach & tomato soup with whole-grain toast',
          'Baked salmon or tofu quinoa bowl with steamed broccoli & tahini',
          'Scrambled eggs with sautéed greens, avocado & citrus on the side',
        ],
        note: 'Combines iron, vitamin C, fiber, and warmth—easy for the gut to digest while keeping blood sugar flat for 4+ hours.',
      },
      {
        tier: 'Good',
        label: 'Good meals — reliable everyday plates',
        items: [
          'Whole-wheat wrap with grilled chicken or hummus & roasted veggies',
          'Brown rice khichdi or mild dal with yogurt & cooked carrots',
          'Peanut butter banana toast on sprouted-grain bread',
        ],
        note: 'Well-rounded comfort meals that avoid heavy grease while keeping fiber and protein balanced.',
      },
      {
        tier: 'Limit',
        label: 'Limit during flow — incomplete fuel',
        items: [
          'Plain buttered white toast or pastry-only breakfast',
          'Large icy raw salads with zero protein or warm grains',
          'Heavy dairy-loaded creamy pasta dishes',
        ],
        note: 'Carb-only breakfasts trigger mid-morning irritability, while very cold raw roughage can worsen gassy period bloating.',
      },
      {
        tier: 'Worst',
        label: 'Worst meals — drain energy & worsen symptoms',
        items: [
          'Skipping breakfast and running on iced coffee alone',
          'High-sodium instant cup noodles or msg-heavy packaged ramen',
          'Greasy deep-fried takeout burgers, fries & creamy shakes',
        ],
        note: 'Skipping meals elevates stress hormones, while high-sodium refined meals leave you bloated, thirsty, and exhausted.',
      },
    ],
    sections: [
      {
        heading: 'Why warm cooked meals feel better on days 1–3',
        body: 'Prostaglandins can make the intestines extra sensitive during menstruation, causing cramping or loose stools. Warm, gently spiced cooked meals (soups, stews, sautéed greens, oats) require less digestive effort than raw icy foods or heavy fried grease.',
      },
      {
        heading: 'Three-step meal check',
        body: 'Before eating on your period, ask: Does my plate have protein, color/fiber, and a healthy fat? Hitting all three turns almost any simple meal into steady hormone-friendly fuel.',
      },
    ],
  },

  // ── MENOPAUSE CARE ──────────────────────────────────────────────────────────
  {
    id: 'menopause-perimenopause-stages',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Perimenopause vs. menopause: Navigating the transition',
    summary:
      'Learn how to tell early perimenopause from menopause itself, why cycles suddenly shorten or skip, and what symptoms are worth tracking for your doctor.',
    readTime: '5 min read',
    keyTakeaways: [
      'Perimenopause often begins in the late 30s to mid-40s as ovulation becomes less predictable.',
      'Menopause is officially marked after 12 consecutive months without a menstrual period (average age 51).',
      'Single-day hormone blood tests often miss perimenopause because estrogen fluctuates sharply week to week.',
    ],
    sections: [
      {
        heading: 'Early clues in your cycle pattern',
        body: 'Before periods stop altogether, cycles frequently shorten by 2–7 days first, then later stretch to 45–60+ days with occasional heavier or lighter flow. You may also notice new PMS tenderness, sleep disruption, or subtle temperature sensitivity even while still bleeding regularly.',
      },
      {
        heading: 'Why symptom tracking beats a single lab draw',
        body: 'During perimenopause, FSH and estradiol swing dramatically from one day to the next, meaning a snapshot lab result can look completely normal despite real symptoms. Bringing 3–6 months of logged cycle lengths, flow changes, hot flashes, and sleep notes helps clinicians diagnose based on clinical pattern rather than a misleading single test.',
      },
      {
        heading: 'When heavy bleeding needs evaluation',
        body: 'Skipping periods can cause the uterine lining to build up thicker before shedding, leading to heavier bleeding. Always check in promptly with a gynecologist if you soak a pad hourly, pass large clots, bleed between periods, or experience any bleeding after 12 full months period-free.',
      },
    ],
  },
  {
    id: 'menopause-hot-flashes-night-sweats',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Calming hot flashes and night sweats step by step',
    summary:
      'Discover practical cooling strategies, trigger tracking, and evidence-based non-hormonal and hormonal options for vasomotor symptoms.',
    readTime: '5 min read',
    keyTakeaways: [
      'Narrowing of the brain’s thermoregulatory zone causes sudden warmth, flushing, and sweating.',
      'Alcohol, spicy food, hot beverages, tight synthetics, and warm bedrooms are common flash triggers.',
      'Both menopausal hormone therapy (MHT) and modern non-hormonal therapies are highly effective when discussed with a clinician.',
    ],
    sections: [
      {
        heading: 'What triggers a sudden heat wave',
        body: 'Fluctuating estrogen narrows the hypothalamus’s comfort zone, so even tiny core temperature rises trigger blood vessel dilation and sweating. Keeping a quick log for two weeks often reveals personal triggers such as evening wine, hot tea, stressful deadlines, or synthetic bedding.',
      },
      {
        heading: 'Fast cooling habits that help right away',
        body: 'Dress in breathable cotton, bamboo, or merino layers you can peel back quickly, keep a glass of cold water bedside, and practice paced slow breathing (inhale 4 seconds, exhale 6 seconds) as soon as a flash begins—studies show paced breathing reduces both intensity and recovery time.',
      },
      {
        heading: 'Medical relief options to discuss',
        body: 'If hot flashes interrupt work or sleep, effective medical care is available. Transdermal estrogen paired with micronized progesterone (for anyone with a uterus) remains the gold standard for eligible patients, while targeted non-hormonal medications—including low-dose SSRIs/SNRIs, gabapentin, or NK3 receptor antagonists—offer strong relief if hormones are not right for you.',
      },
    ],
  },
  {
    id: 'menopause-sleep-brain-fog-mood',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Midlife sleep, brain fog & mood swings explained',
    summary:
      'Understand why waking at 3 a.m. and word-finding slips happen in perimenopause, plus gentle daily routines to restore clear thinking and emotional steadiness.',
    readTime: '5 min read',
    keyTakeaways: [
      'Declining progesterone reduces natural calming GABA signaling, leading to 3 a.m. wake-ups and lighter sleep.',
      'Menopausal brain fog is temporary and linked to sleep fragmentation plus estrogen shifts—not permanent cognitive decline.',
      'Morning daylight, cooler bedroom air, and checking thyroid and ferritin levels help rule out overlapping causes.',
    ],
    sections: [
      {
        heading: 'Why 3 a.m. wakefulness becomes common',
        body: 'Progesterone naturally supports deep calming sleep, while estrogen helps regulate sleep architecture and body temperature. As both shift unevenly, light awakenings and night sweats break restorative sleep cycles—even on nights when you do not notice dripping sweat.',
      },
      {
        heading: 'Clearing midlife brain fog gently',
        body: 'Misplacing words or struggling to focus during perimenopause is frustrating yet widely documented in midlife studies, and memory typically rebounds post-transition. Rely on written reminders without self-judgment, take brief movement breaks every 90 minutes, and keep bedroom temperatures around 17–19°C (63–66°F).',
      },
      {
        heading: 'Rule out look-alike causes of fatigue',
        body: 'Ask your clinician to check thyroid function (TSH), iron/ferritin (especially if perimenopausal periods were heavy), vitamin B12, and vitamin D, and mention loud snoring or daytime sleepiness since sleep apnea risk rises noticeably after menopause.',
      },
    ],
  },
  {
    id: 'menopause-bone-muscle-strength',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Protecting bone density & muscle strength after 40',
    summary:
      'Estrogen shields bone and lean muscle mass; learn how progressive strength training, protein timing, calcium, and vitamin D keep your frame resilient.',
    readTime: '6 min read',
    keyTakeaways: [
      'Up to 10–20% of bone density can be lost during the first 5–7 years around final menstruation without proactive care.',
      'Weight-bearing impact and progressive resistance training signal bones to remodel stronger.',
      'Aim for 1,000–1,200 mg daily calcium (prioritizing food first), adequate vitamin D, and 25–30g protein per meal.',
    ],
    sections: [
      {
        heading: 'Why strength training matters more than endless cardio',
        body: 'While brisk walking supports mood and heart health, muscles pulling against bone during squats, lunges, rows, and overhead presses provide the mechanical signal bones need to stay dense. Just two to three 30-minute strength sessions a week noticeably slows midlife bone and muscle loss.',
      },
      {
        heading: 'Building bone-supportive plates daily',
        body: 'Include calcium-rich foods across the day—such as Greek yogurt, fortified soy or oat milk, calcium-set tofu, sardines, sesame/tahini, and steamed leafy greens—paired with vitamin D3 so your gut absorbs calcium efficiently. Getting 25–30g of protein at breakfast helps preserve lean muscle tissue.',
      },
      {
        heading: 'Know when to request a DEXA scan',
        body: 'Routine bone mineral density screening (DEXA) is generally recommended at age 65, or earlier after menopause if you have risk factors such as early menopause (before 45), low body weight, steroid use, smoking, or a family history of hip fracture.',
      },
    ],
  },
  {
    id: 'menopause-vaginal-bladder-comfort',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Vaginal dryness, bladder changes & pelvic comfort in menopause',
    summary:
      'Genitourinary syndrome of menopause (GSM) affects over half of postmenopausal women yet often goes unspoken—here is how local care restores lasting comfort.',
    readTime: '5 min read',
    keyTakeaways: [
      'Lower estrogen thins vaginal and urethral tissue and raises vaginal pH, increasing dryness, irritation, and UTI risk.',
      'Unlike hot flashes, GSM usually progresses over time unless gently treated.',
      'Hyaluronic acid vaginal moisturizers and ultra-low-dose local vaginal estrogen are safe, targeted, and effective.',
    ],
    sections: [
      {
        heading: 'Recognizing genitourinary syndrome of menopause (GSM)',
        body: 'Symptoms go beyond intimacy discomfort: they include daily friction when walking or wearing fitted clothing, stinging after urination, urinary urgency, or recurring urinary tract infections. As estrogen drops, beneficial Lactobacillus bacteria decline and vaginal pH rises, making tissue more fragile.',
      },
      {
        heading: 'Moisturizers vs. lubricants vs. local estrogen',
        body: 'Regular non-hormonal vaginal moisturizers (especially hyaluronic acid gels applied 2–3 times weekly) hydrate tissue day to day, while pH-balanced water- or silicone-based lubricants reduce friction during intimacy. If symptoms persist, prescription local vaginal estrogen (creams, tablets, or rings) acts directly on pelvic tissue with minimal systemic absorption.',
      },
      {
        heading: 'Everyday habits that protect pelvic tissues',
        body: 'Wash the outer vulva with plain warm water only, choose breathable cotton underwear, stay gently hydrated so urine stays diluted, and consider a pelvic floor physiotherapist if bladder leaks or pelvic heaviness interfere with daily movement.',
      },
    ],
  },
  {
    id: 'menopause-heart-metabolism-nutrition',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Midlife heart health, cholesterol & gentle weight shifts',
    summary:
      'Understand why LDL cholesterol, blood pressure, and abdominal fat shift around menopause—and how fiber, omega-3s, and steady movement protect cardiometabolic health.',
    readTime: '5 min read',
    keyTakeaways: [
      'Estrogen protects arterial flexibility and HDL/LDL balance, so heart checkups become essential after 45.',
      'Crash dieting raises cortisol and strips muscle mass; protein + fiber + walking stabilizes midlife metabolism.',
      'Soluble fiber (oats, beans, flax, chia) and fatty fish directly support healthy LDL cholesterol.',
    ],
    sections: [
      {
        heading: 'Why your lipid panel and waistline may shift',
        body: 'Even without eating more, falling estrogen alters how the body stores energy and clears cholesterol from the bloodstream, slightly favoring visceral fat storage and higher LDL or triglycerides. Viewing this as a natural hormonal transition—rather than a willpower failure—keeps nutrition sustainable.',
      },
      {
        heading: 'Cardiometabolic habits that move the needle',
        body: 'Pair 25–35g of daily fiber (lentils, chickpeas, oats, berries, vegetables, ground flaxseed) with healthy monounsaturated fats (olive oil, avocado, walnuts) and twice-weekly oily fish or algae omega-3s. Taking a 10–15 minute walk after dinner noticeably flattens blood sugar spikes.',
      },
      {
        heading: 'Annual midlife numbers worth knowing',
        body: 'Check blood pressure, fasting lipid panel, and HbA1c regularly during perimenopause and menopause so subtle rises are caught early with food, movement, or medical support.',
      },
    ],
  },
  {
    id: 'menopause-foods-habits-ranked',
    category: 'menopause',
    categoryLabel: 'Menopause care',
    title: 'Menopause foods & daily habits rated best to worst',
    summary:
      'A clear 1-to-4 guide showing which everyday foods and beverages ease hot flashes, support bones, and steady mood—and which ones quietly trigger symptoms.',
    readTime: '6 min read',
    keyTakeaways: [
      'Soy foods, ground flaxseed, fatty fish, leafy greens, and fortified fermented dairy rank at the top.',
      'Alcohol—especially red wine near bedtime—and heavy evening sugar frequently trigger 2 a.m. night sweats.',
      'Swapping a second afternoon coffee for herbal sage or rooibos tea improves both sleep depth and flash frequency.',
    ],
    foodRatings: [
      {
        tier: 'Best',
        label: 'Best choices — bone, heart & temperature support',
        items: [
          'Minimally processed soy (edamame, calcium-set tofu, unsweetened soy milk) for gentle phytoestrogens',
          'Ground flaxseed & chia seeds stirred into oats or yogurt (lignans + soluble fiber)',
          'Salmon, sardines, mackerel & walnuts for omega-3s and bone-friendly vitamin D',
          'Plain Greek yogurt, kefir & dark leafy greens (bok choy, kale, broccoli) for calcium and gut health',
        ],
        note: 'Supports bone mineral density, healthy LDL cholesterol, microbiome estrogen metabolism, and steadier daytime energy.',
      },
      {
        tier: 'Good',
        label: 'Good daily staples — steady midlife nourishment',
        items: [
          'Lentils, chickpeas, black beans & quinoa for plant protein and slow-release energy',
          'Berries, citrus, oats & olive oil for vascular and anti-inflammatory protection',
          'Cooling herbal infusions (iced sage, peppermint, hibiscus, chamomile)',
        ],
        note: 'Keeps afternoon glucose stable without overheating the body or disrupting evening sleep.',
      },
      {
        tier: 'Limit',
        label: 'Limit — watch personal flash & sleep triggers',
        items: [
          'Afternoon espresso or high-caffeine energy drinks after 1 p.m.',
          'Extra-spicy chili dishes or piping-hot soups late in the evening',
          'Salty packaged snacks and processed deli meats that elevate blood pressure',
        ],
        note: 'Tolerance varies individually, so notice whether spicy or caffeinated foods spark flushing within 30–60 minutes.',
      },
      {
        tier: 'Worst',
        label: 'Worst choices — worsen night sweats, bone loss & fatigue',
        items: [
          'Evening alcohol (wine, cocktails, beer) which fragments REM sleep and dilates vessels',
          'Sugary sodas, sweet pastries & refined white-flour snacks causing cortisol rebounds',
          'Deep-fried fast food & trans-fat-heavy snacks driving inflammation and LDL rise',
        ],
        note: 'Even one alcoholic drink late at night can trigger wake-ups and drenching night sweats while depleting restorative sleep.',
      },
    ],
    sections: [
      {
        heading: 'How phytoestrogens work gently in the body',
        body: 'Whole soy isoflavones and flaxseed lignans bind softly to beta-estrogen receptors, offering mild balancing support without behaving like strong pharmaceutical hormones. Including 1–2 servings of whole soy or ground flax daily over 8–12 weeks helps many women notice fewer intense flashes.',
      },
      {
        heading: 'Hydration without waking all night',
        body: 'Sip most of your daily water and herbal tea between morning and late afternoon so bladder tissue stays calm and hydrated without forcing frequent 3 a.m. bathroom trips.',
      },
    ],
  },
];

