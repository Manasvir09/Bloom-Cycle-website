import type { HealthArticle } from '../articlesData';

export const PERIOD_ARTICLES: HealthArticle[] = [
  {
    id: 'period-cramps-comfort',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Soothing period cramps and managing heavy flow days',
    summary: 'Practical ways to calm prostaglandin-driven uterine cramps with warmth, gentle movement, and knowing when flow needs medical review.',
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
    summary: 'See how estrogen and progesterone ebb and flow from day 1 through your luteal phase—and how they affect mood, skin, and energy.',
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
    id: 'period-tracking-basics',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'How to tell spotting apart from day 1 of your period',
    summary: 'Logging the exact start date keeps your next-month predictions accurate and helps spot subtle hormone patterns.',
    readTime: '3 min read',
    keyTakeaways: [
      'Day 1 is the first day of steady red bleeding that requires a pad, tampon, or cup.',
      'Light brown or pink streaks a day or two before flow are considered spotting.',
      'Consistent day-1 logging sharpens fertile window and period start forecasts.',
    ],
    sections: [
      {
        heading: 'Spotting vs true flow',
        body: 'Spotting is light, intermittent blood that typically appears on tissue without filling protection. True menstrual flow begins when bleeding becomes continuous and bright or dark red.',
      },
      {
        heading: 'Why brown discharge shows up early or late',
        body: 'Brown blood simply means older blood took longer to exit the uterus and oxidized slightly. Seeing a day of brown discharge right before or after your period is usually completely normal.',
      },
    ],
  },
  {
    id: 'menstrual-cups-pads-tampons',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Choosing between pads, tampons, cups, and period underwear',
    summary: 'Compare comfort, wear time, skin sensitivity, and hygiene tips across modern menstrual care products.',
    readTime: '5 min read',
    keyTakeaways: [
      'Change tampons every 4–6 hours and always pick the lowest absorbency needed for your flow.',
      'Medical-grade silicone cups can stay in up to 8–12 hours and preserve natural moisture.',
      'Unscented, breathable cotton pads reduce vulvar friction and irritation.',
    ],
    sections: [
      {
        heading: 'External protection: pads and period briefs',
        body: 'Organic cotton pads and leak-proof underwear are gentle options for overnight wear, teen first cycles, or days when you prefer zero internal pressure.',
      },
      {
        heading: 'Internal options: tampons and menstrual cups',
        body: 'Wash hands thoroughly before inserting or removing internal products. Sterilize menstrual cups by boiling for 5 minutes between cycles and never leave a tampon in past 8 hours.',
      },
    ],
  },
  {
    id: 'irregular-periods-causes',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Everyday reasons a period arrives early or late',
    summary: 'A 2-to-5 day shift isn’t always cause for worry—discover how sleep, illness, exercise, and thyroid health nudge ovulation.',
    readTime: '4 min read',
    keyTakeaways: [
      'Cycle lengths between 21 and 35 days with up to a week of natural variation are common.',
      'Late periods almost always happen because ovulation occurred later than usual.',
      'Thyroid shifts, PCOS, sudden weight changes, and intense training can delay ovulation.',
    ],
    sections: [
      {
        heading: 'The ovulation connection',
        body: 'The time from ovulation to your next period (the luteal phase) stays fairly steady at 11–16 days. When stress, travel, or a cold delays ovulation by a few days, your period naturally shifts back by those same days.',
      },
      {
        heading: 'When irregularity becomes a pattern',
        body: 'If you repeatedly skip cycles, bleed more often than every 21 days, or go 35+ days between bleeds, consult a healthcare provider for simple hormone and thyroid checks.',
      },
    ],
  },
  {
    id: 'pmdd-vs-pms',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Telling typical PMS apart from PMDD mood shifts',
    summary: 'Know when premenstrual irritability crosses into Premenstrual Dysphoric Disorder and what supportive treatments exist.',
    readTime: '5 min read',
    keyTakeaways: [
      'PMS brings mild irritability, cravings, or fatigue that ease once bleeding begins.',
      'PMDD causes severe mood drops, overwhelm, or panic in the 1–2 weeks before menstruation.',
      'Tracking symptoms across 2 full cycles gives clinicians clear diagnostic evidence.',
    ],
    sections: [
      {
        heading: 'How PMDD feels different',
        body: 'PMDD is not simply "bad PMS"—it reflects heightened brain sensitivity to normal luteal hormone shifts, leading to intense sadness, anger, or hopelessness that lifts within days of period onset.',
      },
      {
        heading: 'Getting effective support',
        body: 'Targeted nutrition, CBT, steady sleep, and clinician-guided options can dramatically improve quality of life. You never have to just push through severe pre-period distress.',
      },
    ],
  },
  {
    id: 'heavy-bleeding-anemia',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Recognizing heavy bleeding and low iron fatigue',
    summary: 'Spot signs of iron deficiency—breathlessness, dizziness, pale inner eyelids—and learn when heavy flow needs evaluation.',
    readTime: '4 min read',
    keyTakeaways: [
      'Ferritin tests measure stored iron even when basic hemoglobin still looks borderline.',
      'Fibroids, polyps, thyroid issues, or bleeding disorders can silently cause heavy flow.',
      'Pair iron-rich meals with vitamin C and discuss supplements with your doctor.',
    ],
    sections: [
      {
        heading: 'How heavy is too heavy?',
        body: 'Losing more than 80 mL per cycle—roughly needing to change saturated protection every 1–2 hours, waking up multiple times at night, or passing large clots—is considered heavy menstrual bleeding.',
      },
      {
        heading: 'Signs your iron stores are running low',
        body: 'Persistent exhaustion, cold hands, brittle nails, hair shedding, or dizziness when standing up are classic clues worth checking via a simple blood panel.',
      },
    ],
  },
  {
    id: 'exercise-during-period',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Adapting workouts across your menstrual and luteal days',
    summary: 'You don’t have to skip movement on your period—learn how walking, yoga, and strength training feel across cycle phases.',
    readTime: '4 min read',
    keyTakeaways: [
      'Low-to-moderate movement during menstruation releases endorphins that dull cramp pain.',
      'Peak strength and high-intensity sessions often feel best in the follicular and ovulatory weeks.',
      'Higher heart rate and warmer body temperature are normal during the late luteal phase.',
    ],
    sections: [
      {
        heading: 'Listening to energy cues',
        body: 'On heavy days 1–2, prioritize gentle walks, mobility flows, or lighter weights if you feel fatigued. Once bleeding lightens, most people find stamina rebounds rapidly.',
      },
      {
        heading: 'Hydration and recovery',
        body: 'Progesterone slightly raises core temperature and breathing rate after ovulation, so give yourself extra hydration and cool-down time during workouts before your period.',
      },
    ],
  },
  {
    id: 'period-poop-digestion',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Why digestion and bowel habits shift during your period',
    summary: 'The link between progesterone, prostaglandins, bloating before your period, and looser stools once bleeding begins.',
    readTime: '3 min read',
    keyTakeaways: [
      'High luteal progesterone slows gut motility, often causing pre-period constipation.',
      'Prostaglandins released on day 1 stimulate smooth muscle in both the uterus and bowel.',
      'Warm water, cooked fiber, and smaller meals calm sensitive period digestion.',
    ],
    sections: [
      {
        heading: 'Before vs during your bleed',
        body: 'Just before menstruation, progesterone relaxes intestinal contractions, leading to sluggishness and gas. Once your period starts, prostaglandins trigger the opposite effect—frequent or looser bowel movements.',
      },
      {
        heading: 'Soothing your stomach',
        body: 'Skip very greasy, ultra-spicy, or heavily caffeinated items on days 1–2 if your stomach feels cramp-prone, and lean on warm oats, ginger tea, and steamed veggies.',
      },
    ],
  },
  {
    id: 'teen-first-cycles',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'What to expect in your first few years of menstruation',
    summary: 'A reassuring guide for teens and young adults whose cycles are still finding their natural monthly rhythm.',
    readTime: '4 min read',
    keyTakeaways: [
      'It can take 2–3 years after menarche for cycles to settle into a consistent 21–35 day rhythm.',
      'Up to 45 days between early teen periods can still be part of normal maturation.',
      'Keep a small period pouch in your backpack with pads, spare underwear, and wipes.',
    ],
    sections: [
      {
        heading: 'Why early cycles vary',
        body: 'The brain-ovary communication loop (HPO axis) matures gradually during adolescence. Occasional skipped or irregular months are common early on, though severe pain or very heavy flow always deserves medical care.',
      },
      {
        heading: 'Building body literacy early',
        body: 'Logging dates, discharge, and mood helps you learn what feels normal for your own body without guesswork.',
      },
    ],
  },
  {
    id: 'period-headaches-migraines',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Navigating menstrual headaches and estrogen-drop migraines',
    summary: 'Why headaches strike two days before bleeding starts and practical ways to reduce their intensity.',
    readTime: '4 min read',
    keyTakeaways: [
      'A sharp dip in estrogen right before menstruation can trigger vascular headaches.',
      'Steady hydration, consistent meals, and dark quiet rest help prevent escalation.',
      'Log headache days alongside your cycle to spot predictable timing with your doctor.',
    ],
    sections: [
      {
        heading: 'The pre-period estrogen drop',
        body: 'Menstrual migraines commonly arrive between 2 days before and 3 days into your period as estrogen falls to its monthly low.',
      },
      {
        heading: 'Preventive daily habits',
        body: 'Avoid skipping meals, keep wake times steady, consider magnesium-rich foods, and ask a clinician about targeted relief if migraines interrupt work or school.',
      },
    ],
  },
  {
    id: 'breast-tenderness-luteal',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Why breasts feel tender before your period and how to ease it',
    summary: 'Cyclic breast soreness is driven by normal luteal hormone swelling—here is how supportive wear and diet help.',
    readTime: '3 min read',
    keyTakeaways: [
      'Progesterone and fluid retention cause milk ducts and breast tissue to swell slightly.',
      'Soreness usually fades within 1–2 days after menstrual bleeding begins.',
      'A soft wire-free supportive bra and lower salt intake reduce discomfort.',
    ],
    sections: [
      {
        heading: 'Normal cyclic sensitivity',
        body: 'Feeling heaviness or tenderness in both breasts during the week before your period is a classic sign of ovulatory hormone activity.',
      },
      {
        heading: 'When to get a lump checked',
        body: 'While general cyclical fullness is normal, a new localized lump that does not shrink after your period ends, skin dimpling, or nipple discharge should always be examined by a doctor.',
      },
    ],
  },
  {
    id: 'period-sleep-quality',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Improving sleep when cramps and temperature shifts wake you up',
    summary: 'Simple bedroom, positioning, and evening wind-down tweaks for deeper rest before and during your period.',
    readTime: '4 min read',
    keyTakeaways: [
      'Elevated luteal body temperature can make falling asleep harder in the pre-period week.',
      'Sleeping in a cool room on your side with a pillow between knees relieves uterine tension.',
      'Warm showers 60 minutes before bed help trigger natural sleepiness.',
    ],
    sections: [
      {
        heading: 'Cooling down for deeper rest',
        body: 'After ovulation, core body temperature stays ~0.3–0.5°C higher until bleeding begins. Breathable cotton sheets and a slightly cooler room support uninterrupted REM sleep.',
      },
      {
        heading: 'Overnight leak confidence',
        body: 'Use overnight pads, period briefs, or an emptied menstrual cup right before bed so you can relax fully without waking up worried about leaks.',
      },
    ],
  },
  {
    id: 'travel-stress-cycle-shifts',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'How travel, exams, and high stress shift your cycle dates',
    summary: 'Understand why your period sometimes pauses during intense weeks and returns once life settles.',
    readTime: '4 min read',
    keyTakeaways: [
      'Acute stress signals the hypothalamus to temporarily postpone ovulation.',
      'Jet lag shifts melatonin and circadian hormones that coordinate cycle timing.',
      'One delayed cycle usually resolves on its own without intervention.',
    ],
    sections: [
      {
        heading: 'Your brain prioritizes safety',
        body: 'During illness, exam stress, or long-haul travel, elevated cortisol tells your reproductive axis to wait for calmer conditions before releasing an egg.',
      },
      {
        heading: 'Getting back into rhythm',
        body: 'Prioritize morning sunlight, steady meals, and extra sleep upon returning home—and remember to rule out pregnancy if a period is more than a week late and pregnancy is possible.',
      },
    ],
  },
  {
    id: 'when-to-see-obgyn-period',
    category: 'period',
    categoryLabel: 'Period health',
    title: 'Period red flags: when bleeding or pain needs a doctor visit',
    summary: 'A clear checklist of cycle symptoms that deserve timely medical attention rather than waiting it out.',
    readTime: '4 min read',
    keyTakeaways: [
      'Bleeding after intercourse, between periods, or after menopause always needs evaluation.',
      'Fever with foul-smelling discharge or sudden severe one-sided pelvic pain is urgent.',
      'Bringing 3 months of logged dates makes appointments faster and clearer.',
    ],
    sections: [
      {
        heading: 'Symptoms worth booking an appointment for',
        body: 'Don’t normalize severe pain that causes vomiting or missed school/work, cycles shorter than 21 days or longer than 35 days consistently, or bleeding lasting over 7 days.',
      },
      {
        heading: 'Advocating for yourself',
        body: 'Bring written notes on flow intensity, pain scores, and family history of endometriosis, fibroids, or thyroid conditions so your care team takes your symptoms seriously.',
      },
    ],
  },
];

export const FOOD_ARTICLES: HealthArticle[] = [
  {
    id: 'food-iron-magnesium',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Iron, magnesium, and anti-inflammatory foods for your period',
    summary: 'Nourishing meal ideas to replenish lost iron, ease muscle tension, and curb bloating during menstruation.',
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
    summary: 'Simple meal-building principles to support insulin sensitivity, reduce afternoon crashes, and support ovulatory health.',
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
    id: 'food-seed-cycling-overview',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Pumpkin, flax, sesame, and sunflower seeds in everyday meals',
    summary: 'How mineral-rich culinary seeds deliver zinc, lignans, vitamin E, and selenium across your month.',
    readTime: '4 min read',
    keyTakeaways: [
      'Ground flaxseeds provide plant lignans and soluble fiber that support healthy gut clearance.',
      'Pumpkin and sesame seeds are concentrated sources of zinc and calcium.',
      'Sunflower seeds pack vitamin E and selenium—great stirred into yogurt or salads.',
    ],
    sections: [
      {
        heading: 'Nutrient value beyond the trend',
        body: 'Whether you follow traditional seed rotation or enjoy all four seeds daily, adding 1–2 tablespoons of freshly ground flax, pumpkin, sesame, or sunflower seeds upgrades smoothies, porridge, and roasted vegetables effortlessly.',
      },
      {
        heading: 'Prep tip for absorption',
        body: 'Grind flaxseeds before eating (or store pre-ground flax in the fridge) so your body can access their omega-3 fats and fiber instead of passing whole seeds intact.',
      },
    ],
  },
  {
    id: 'food-bloating-relief',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Foods and herbal teas that ease pre-period bloating',
    summary: 'Calm water retention and uncomfortable fullness in your luteal phase without restrictive dieting.',
    readTime: '3 min read',
    keyTakeaways: [
      'Potassium-rich cucumber, sweet potato, coconut water, and banana counter sodium retention.',
      'Ginger, peppermint, and fennel teas relax digestive spasms naturally.',
      'Skipping carbonated drinks for a few days reduces trapped abdominal gas.',
    ],
    sections: [
      {
        heading: 'Why fluid retention peaks before day 1',
        body: 'Hormonal fluctuations in the late luteal phase encourage kidneys to hold slightly more water and sodium. Paradoxically, drinking more plain water helps your body flush excess fluid.',
      },
      {
        heading: 'Easy gentle dinners',
        body: 'Try roasted squash soup with ginger, steamed rice with sautéed zucchini and salmon, or warm fennel tea after evening meals.',
      },
    ],
  },
  {
    id: 'food-vegetarian-iron',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'High-iron plant food pairings for vegetarian cycles',
    summary: 'Maximize non-heme iron absorption from beans, greens, tofu, and millets using smart culinary combinations.',
    readTime: '4 min read',
    keyTakeaways: [
      'Non-heme plant iron absorbs up to 3x better when eaten with vitamin C.',
      'Cooking acidic tomato sauces in a cast-iron skillet adds natural dietary iron.',
      'Soaking and sprouting legumes lowers phytates that otherwise block mineral uptake.',
    ],
    sections: [
      {
        heading: 'Power pairings for your plate',
        body: 'Squeeze fresh lemon over spinach dal, toss chickpeas with red bell pepper and parsley, or enjoy pumpkin seeds alongside strawberries or kiwi.',
      },
      {
        heading: 'Watch tea and coffee timing',
        body: 'Polyphenols in tea, coffee, and cocoa bind iron in the gut. Enjoy your morning brew between meals rather than alongside your main iron source.',
      },
    ],
  },
  {
    id: 'food-calcium-vitamin-d',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Calcium and vitamin D for PMS calm and lifelong bone strength',
    summary: 'Studies show adequate calcium and vitamin D ease premenstrual mood swings while protecting future bone density.',
    readTime: '4 min read',
    keyTakeaways: [
      'Women build peak bone mass in their teens and twenties—steady calcium matters early.',
      'Yogurt, fortified soy/almond milk, tofu set with calcium, and sardines are top sources.',
      'Vitamin D is required for intestinal calcium absorption.',
    ],
    sections: [
      {
        heading: 'Meeting daily calcium targets',
        body: 'Aim for three calcium-rich servings daily—such as plain yogurt with chia, calcium-set tofu stir-fry, tahini dressing, or leafy bok choy and broccoli.',
      },
      {
        heading: 'Mind your vitamin D status',
        body: 'Indoor workdays and sunscreen reduce skin vitamin D synthesis. Ask your provider to check 25-hydroxy vitamin D levels at your annual physical.',
      },
    ],
  },
  {
    id: 'food-healthy-fats-hormones',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Why healthy fats are essential building blocks for hormones',
    summary: 'Reproductive hormones rely on dietary fats and cholesterol—learn which oils, nuts, and fish nourish ovulation.',
    readTime: '4 min read',
    keyTakeaways: [
      'Extremely low-fat diets can disrupt estrogen production and lead to missed periods.',
      'Extra-virgin olive oil, walnuts, avocado, and wild fatty fish calm inflammation.',
      'Include a thumb-sized portion of healthy fat with every meal for vitamin absorption.',
    ],
    sections: [
      {
        heading: 'Hormones need building blocks',
        body: 'Estrogen, progesterone, and vitamin D are steroid hormones synthesized from lipid precursors. Eating adequate healthy fats supports regular ovulatory signaling and satiety.',
      },
      {
        heading: 'Anti-inflammatory omega balance',
        body: 'Swap deep-fried refined seed oils for cold-pressed olive oil dressings, chia pudding, hemp hearts, and grilled mackerel or sardines twice a week.',
      },
    ],
  },
  {
    id: 'food-caffeine-period-cramps',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Timing coffee and matcha to avoid cramp flare-ups and jitters',
    summary: 'How caffeine interacts with blood vessels, cortisol, and sleep—plus gentler morning rituals during menstruation.',
    readTime: '3 min read',
    keyTakeaways: [
      'Caffeine constricts blood vessels slightly, which can intensify cramps for sensitive people.',
      'Drinking coffee after breakfast rather than on an empty stomach blunts cortisol spikes.',
      'Roasted barley, rooibos, or ginger-turmeric lattes offer cozy low-caffeine swaps.',
    ],
    sections: [
      {
        heading: 'Does coffee worsen cramps?',
        body: 'For some women, high caffeine narrows uterine blood vessels and increases anxiety during the pre-period week. Notice how your body responds by tracking caffeine on heavy days.',
      },
      {
        heading: 'Smarter coffee habits',
        body: 'Eat a few bites of protein and fiber first, stop caffeine 8–9 hours before bedtime, and switch to herbal infusions after lunch.',
      },
    ],
  },
  {
    id: 'food-gut-estrogen-detox',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Cruciferous veggies and fiber for healthy estrogen balance',
    summary: 'Support your liver and gut microbiome (the estrobolome) so used hormones exit smoothly every day.',
    readTime: '4 min read',
    keyTakeaways: [
      'Broccoli, cauliflower, cabbage, and kale contain compounds that aid liver hormone processing.',
      'Aim for 25–30g of daily fiber from oats, berries, beans, and veggies for regular elimination.',
      'Constipation allows metabolized estrogen to recirculate in the body.',
    ],
    sections: [
      {
        heading: 'The gut-hormone connection',
        body: 'Your gut bacteria help package used estrogen for removal via stool. When fiber and hydration fall short, sluggish digestion can amplify breast tenderness and heavy periods.',
      },
      {
        heading: 'Easy ways to eat more greens',
        body: 'Roast cauliflower with turmeric, shred red cabbage into grain bowls, or toss steamed broccoli florets into pasta with garlic and olive oil.',
      },
    ],
  },
  {
    id: 'food-hydration-electrolytes',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Smart hydration and natural electrolytes for energy and focus',
    summary: 'Why plain water sometimes isn’t enough during heavy flow, workouts, or hot weather—and easy homemade mixes.',
    readTime: '3 min read',
    keyTakeaways: [
      'Mild dehydration amplifies menstrual headaches, fatigue, and sugar cravings.',
      'Add a pinch of sea salt and citrus juice to water after sweaty exercise.',
      'Broths, watermelon, cucumber, and herbal teas all count toward daily fluids.',
    ],
    sections: [
      {
        heading: 'Balancing fluids across the cycle',
        body: 'Estrogen and progesterone influence fluid regulation inside cells. Keeping a reusable bottle nearby and sipping steadily beats chugging large amounts right before bed.',
      },
      {
        heading: 'Simple homemade electrolyte refresher',
        body: 'Stir 500 mL cool water with the juice of half a lime, a tiny pinch of salt, and a splash of coconut water or orange juice.',
      },
    ],
  },
  {
    id: 'food-luteal-cravings',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Satisfying pre-period chocolate and carb cravings wisely',
    summary: 'Honor your body’s genuine ~100–200 calorie luteal metabolic bump without triggering blood sugar rollercoasters.',
    readTime: '4 min read',
    keyTakeaways: [
      'Resting metabolism rises slightly in the luteal phase, genuinely increasing appetite.',
      'Pair dark chocolate or fruit with nuts or yogurt to slow sugar absorption.',
      'Roasted sweet potatoes and oats calm cravings for comforting carbohydrates.',
    ],
    sections: [
      {
        heading: 'Why cravings feel stronger before your period',
        body: 'Falling estrogen lowers brain serotonin slightly before menstruation, prompting cravings for quick carbohydrates and chocolate. Working with this biology—rather than starving yourself—prevents late-night binges.',
      },
      {
        heading: 'Comforting balanced snacks',
        body: 'Try dates stuffed with almond butter and dark chocolate chips, warm cinnamon oatmeal, or spiced roasted chickpeas.',
      },
    ],
  },
  {
    id: 'food-thyroid-selenium-iodine',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Nutrients that support thyroid health and regular ovulation',
    summary: 'Your thyroid sets the metabolic pace for your ovaries—explore selenium, iodine, zinc, and iron food sources.',
    readTime: '4 min read',
    keyTakeaways: [
      'Just 1–2 Brazil nuts a few times a week supply ample selenium for thyroid enzymes.',
      'Iodized salt, seaweed, dairy, and eggs provide essential iodine without mega-dosing.',
      'Both underactive and overactive thyroids can trigger irregular or heavy periods.',
    ],
    sections: [
      {
        heading: 'Food first for thyroid care',
        body: 'Moderate, consistent intake of iodine, selenium, zinc, and iron keeps thyroid hormone conversion humming. Avoid extreme kelp supplements unless advised by a doctor, as excess iodine can backfire.',
      },
      {
        heading: 'When to check thyroid labs',
        body: 'If you notice unexplained weight shifts, cold intolerance, dry skin, and cycle changes together, ask for a simple TSH and free T4 blood test.',
      },
    ],
  },
  {
    id: 'food-zinc-immunity-skin',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Zinc-rich whole foods for skin clarity and cycle health',
    summary: 'Discover how this trace mineral supports follicle maturation, immune repair, and calmer hormonal skin.',
    readTime: '3 min read',
    keyTakeaways: [
      'Zinc helps regulate sebum production and calm acne-related inflammation.',
      'Top sources include pumpkin seeds, oysters, lentils, cashews, and beef.',
      'Taking high-dose zinc pills on an empty stomach can cause nausea—food sources are gentler.',
    ],
    sections: [
      {
        heading: 'Everyday zinc boosters',
        body: 'Sprinkle toasted pepitas on salads, blend cashews into creamy sauces, or enjoy hearty chickpea and quinoa bowls throughout the week.',
      },
      {
        heading: 'Balance with copper',
        body: 'Whole nuts, seeds, cocoa, and legumes naturally supply zinc alongside copper in safe proportions.',
      },
    ],
  },
  {
    id: 'food-fermented-probiotics',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Probiotic and prebiotic foods for gut and vaginal flora',
    summary: 'How fermented foods and plant fibers cultivate beneficial Lactobacillus bacteria across your whole body.',
    readTime: '4 min read',
    keyTakeaways: [
      'Plain live-culture yogurt, kefir, sauerkraut, kimchi, and dosa batter deliver helpful microbes.',
      'Prebiotic fibers in garlic, onions, oats, and slightly green bananas feed good bacteria.',
      'Limit added sugars when choosing yogurt to avoid feeding yeast.',
    ],
    sections: [
      {
        heading: 'Microbiome crosstalk',
        body: 'A diverse gut microbiome supports immune resilience and shares beneficial strains that help maintain healthy vaginal acidity.',
      },
      {
        heading: 'Daily fermented bites',
        body: 'Add two spoonfuls of sauerkraut beside eggs, sip unsweetened lassi or kefir, or top oats with plain probiotic yogurt.',
      },
    ],
  },
  {
    id: 'food-meal-prep-busy-weeks',
    category: 'food',
    categoryLabel: 'Food options',
    title: 'Five 15-minute hormone-friendly bowls for busy weeks',
    summary: 'Fast mix-and-match meal formulas using pantry staples so nourishing yourself never feels like a chore.',
    readTime: '4 min read',
    keyTakeaways: [
      'Stock pre-washed greens, canned beans, tinned salmon, eggs, and frozen berries.',
      'Formula: 1 base green + 1 protein + 1 slow carb + 1 colorful topping + olive oil/lemon.',
      'Batch-cook one grain (quinoa or brown rice) on Sunday to assemble lunches in 3 minutes.',
    ],
    sections: [
      {
        heading: 'Three savory favorites',
        body: '1) Mediterranean chickpea, cucumber, feta, and olive bowl. 2) Warm quinoa with soft-boiled eggs, sautéed spinach, and avocado. 3) Baked salmon over brown rice with edamame and sesame.',
      },
      {
        heading: 'Two quick sweet-savory options',
        body: '4) Greek yogurt bowl with berries, walnuts, and ground flax. 5) Warm savory oats cooked in broth with a poached egg and herbs.',
      },
    ],
  },
];
