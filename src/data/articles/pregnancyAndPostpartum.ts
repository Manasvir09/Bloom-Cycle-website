import type { HealthArticle } from '../articlesData';

export const PREGNANCY_ARTICLES: HealthArticle[] = [
  {
    id: 'pregnancy-trimester-nutrition',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Prenatal nutrition essentials across every trimester',
    summary: 'Key nutrients—folate, iron, choline, calcium, and DHA—plus gentle strategies for managing first-trimester nausea.',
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
    summary: 'How to stay comfortably active during pregnancy, protect your lower back, and recognize warning signs to call your care team.',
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
    id: 'pregnancy-early-signs-dating',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Calculating pregnancy weeks from your last period start',
    summary: 'Why pregnancy dating starts on day 1 of your last period and what early ultrasound scans confirm.',
    readTime: '3 min read',
    keyTakeaways: [
      'Obstetric weeks count from the first day of your last menstrual period (LMP), about 2 weeks before conception.',
      'Your logged BloomCycle start date helps providers estimate due dates accurately.',
      'First-trimester dating ultrasounds refine due dates if your cycles are longer than 28 days.',
    ],
    sections: [
      {
        heading: 'Why weeks start at LMP',
        body: 'Because most people know when bleeding started more reliably than the exact hour of ovulation, clinicians count 40 weeks from LMP. Early ultrasounds adjust this if you ovulate later.',
      },
      {
        heading: 'Early symptom checklist',
        body: 'Missed periods, tender breasts, heightened smell, fatigue, and frequent urination are classic early clues—take a home urine test on or after your expected period day for accurate results.',
      },
    ],
  },
  {
    id: 'pregnancy-morning-sickness',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Practical relief for morning sickness and food aversions',
    summary: 'Calm pregnancy nausea any hour of the day with steady snacks, cold foods, ginger, and vitamin B6 guidance.',
    readTime: '4 min read',
    keyTakeaways: [
      'An empty stomach worsens nausea—keep plain crackers or dry toast beside your bed.',
      'Cold foods emit fewer odors than hot dishes and are often easier to tolerate.',
      'If you cannot keep liquids down for 24 hours, call your OB/midwife promptly for hydration care.',
    ],
    sections: [
      {
        heading: 'Gentle stomach habits',
        body: 'Sip chilled lemon water, ginger tea, or electrolyte ice pops between meals rather than chugging fluids with food. Small snacks every 2 hours keep blood sugar steady.',
      },
      {
        heading: 'When nausea is hyperemesis',
        body: 'Severe persistent vomiting, dizziness, dark urine, or weight loss requires medical support—effective pregnancy-safe anti-nausea medications are available.',
      },
    ],
  },
  {
    id: 'pregnancy-folate-iron-dha',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Decoding prenatal vitamins: folate, iron, iodine, and DHA',
    summary: 'What to look for on prenatal supplement labels and how to prevent stomach upset from iron.',
    readTime: '4 min read',
    keyTakeaways: [
      '400–600 mcg of folic acid/folate daily helps protect early brain and spinal cord development.',
      'Taking prenatal vitamins with an evening meal or snack reduces nausea.',
      'Check whether your prenatal includes DHA and choline or if a paired capsule is helpful.',
    ],
    sections: [
      {
        heading: 'Smart timing for absorption',
        body: 'Iron absorbs best away from calcium-heavy dairy or calcium antacids. If your prenatal causes constipation, ask your clinician about gentler bisglycinate iron forms and extra fiber.',
      },
      {
        heading: 'Tailoring to dietary preferences',
        body: 'Plant-based eaters can look for algae-derived DHA and adequate vitamin B12, iodine, and choline.',
      },
    ],
  },
  {
    id: 'pregnancy-heartburn-digestion',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Easing pregnancy heartburn, reflux, and constipation',
    summary: 'How progesterone and a growing uterus slow digestion—and upright posture and meal tweaks that bring relief.',
    readTime: '4 min read',
    keyTakeaways: [
      'Eat 5–6 smaller meals instead of 3 heavy dinners and stay upright for 45 minutes afterward.',
      'Elevate your upper torso slightly with a wedge pillow if nighttime reflux wakes you.',
      'Prunes, kiwi, oats, chia seeds, and warm water keep bowels moving gently.',
    ],
    sections: [
      {
        heading: 'Why reflux peaks in trimester three',
        body: 'Progesterone relaxes the valve between stomach and esophagus while the growing baby presses upward. Avoiding very spicy, fried, or peppermint-heavy foods late at night often helps.',
      },
      {
        heading: 'Safe over-the-counter options',
        body: 'Always ask your prenatal provider before starting antacids or stool softeners so they fit your overall iron and calcium plan.',
      },
    ],
  },
  {
    id: 'pregnancy-gestational-diabetes-care',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Understanding gestational diabetes screening and steady meals',
    summary: 'What happens during the 24–28 week glucose screen and how protein-paired meals support healthy blood sugar.',
    readTime: '5 min read',
    keyTakeaways: [
      'Placental hormones naturally create mild insulin resistance in mid-to-late pregnancy.',
      'Pairing carbs with protein, fiber, and healthy fat smooths post-meal glucose curves.',
      'A gentle 10–15 minute walk after meals helps muscles clear glucose efficiently.',
    ],
    sections: [
      {
        heading: 'Why routine screening matters',
        body: 'Gestational diabetes often causes zero noticeable symptoms, yet keeping blood sugar balanced protects both parent and baby from oversized birth weight and blood pressure risks.',
      },
      {
        heading: 'Everyday balanced snacks',
        body: 'Try apple slices with peanut butter, boiled eggs with whole-grain crackers, or plain Greek yogurt with almonds and berries.',
      },
    ],
  },
  {
    id: 'pregnancy-blood-pressure-preeclampsia',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Monitoring blood pressure and preeclampsia warning signs',
    summary: 'Know which symptoms—like sudden facial swelling or flashing vision—need immediate evaluation after 20 weeks.',
    readTime: '4 min read',
    keyTakeaways: [
      'Mild ankle puffiness by evening is common, whereas sudden face/hand swelling needs checking.',
      'Severe headache that won’t fade, blurred vision, or upper right belly pain are urgent red flags.',
      'Never skip prenatal blood pressure and urine checks in the third trimester.',
    ],
    sections: [
      {
        heading: 'Recognizing preeclampsia early',
        body: 'Preeclampsia is a pregnancy blood-pressure condition that can appear after week 20 or even postpartum. Early detection allows safe monitoring and timely delivery planning.',
      },
      {
        heading: 'Home cuff tips',
        body: 'If your provider recommends home checks, rest quietly for 5 minutes with feet flat on the floor and your arm supported at heart height before measuring.',
      },
    ],
  },
  {
    id: 'pregnancy-round-ligament-back',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Relieving round ligament twinges and lower back strain',
    summary: 'Simple stretches, belly support bands, and slow transitions when rolling over or standing up.',
    readTime: '4 min read',
    keyTakeaways: [
      'Sharp brief groin twinges when rolling over or sneezing are often stretching round ligaments.',
      'Move smoothly—exhale and brace gently when rising from bed or chairs.',
      'A soft maternity support belt can take pressure off the lower back during walks.',
    ],
    sections: [
      {
        heading: 'Supporting shifting joints',
        body: 'Relaxin hormone loosens pelvic ligaments to prepare for birth, which can make hips and sacroiliac joints feel achy. Cat-cow stretches and warm baths soothe tight muscles.',
      },
      {
        heading: 'Distinguishing normal aches from contractions',
        body: 'Round ligament pain fades quickly when you rest or change position, whereas rhythmic tightening cramps that intensify and become regular should be reported to labor triage.',
      },
    ],
  },
  {
    id: 'pregnancy-sleep-comfort',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Better sleep setups for the second and third trimesters',
    summary: 'Pillow positioning, leg cramp relief, and calming nighttime routines when getting comfortable feels tricky.',
    readTime: '4 min read',
    keyTakeaways: [
      'Tuck a pillow between knees and ankles plus a small wedge under your belly.',
      'Flex your toes upward toward your shin if a calf cramp strikes at night.',
      'Shift fluids earlier in the day to cut down 3 a.m. bathroom trips slightly.',
    ],
    sections: [
      {
        heading: 'Side-lying ergonomics',
        body: 'Either left or right side-lying is fine for comfort—keeping hips stacked and knees cushioned prevents morning hip ache.',
      },
      {
        heading: 'Calming restless legs',
        body: 'Gentle calf stretches before bed, magnesium-rich evening snacks, and checking iron/ferritin levels with your doctor can ease nighttime leg restlessness.',
      },
    ],
  },
  {
    id: 'pregnancy-kick-counts-guide',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'How and when to track baby’s daily movement patterns',
    summary: 'Learning your baby’s unique active windows in the third trimester—and why calling promptly matters if movement slows.',
    readTime: '4 min read',
    keyTakeaways: [
      'Starting around 28 weeks, notice your baby’s usual busy hours—often after meals or at bedtime.',
      'Many providers suggest feeling 10 distinct movements (kicks, rolls, flutters) within 2 hours.',
      'If movements feel noticeably weaker or fewer than usual, call labor & delivery right away.',
    ],
    sections: [
      {
        heading: 'Learning your baby’s baseline',
        body: 'Every baby has a different rhythm. Lie quietly on your side after a meal or cool drink and pay attention to kicks, rolls, and pokes.',
      },
      {
        heading: 'Never wait until morning if worried',
        body: 'Do not rely on home Doppler apps to reassure yourself about decreased movement—clinicians always welcome a quick check at triage.',
      },
    ],
  },
  {
    id: 'pregnancy-pelvic-prep-birth',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Breathwork and pelvic relaxation to prepare for birth',
    summary: 'How slow exhales, hip circles, and gentle perineal awareness help you feel grounded as delivery nears.',
    readTime: '4 min read',
    keyTakeaways: [
      'Jaw relaxation and slow exhales help release pelvic floor tension during contractions.',
      'Sitting on a birth ball encourages upright pelvic mobility in late pregnancy.',
      'Ask your provider before starting perineal massage around week 34–35.',
    ],
    sections: [
      {
        heading: 'Training the release, not just the squeeze',
        body: 'During labor, the pelvic floor needs to lengthen and soften. Practicing deep belly breaths where your pelvic muscles drop down on the inhale prepares your body intuitively.',
      },
      {
        heading: 'Creating a flexible birth preferences note',
        body: 'Jot down your top wishes for pain relief, movement, and skin-to-skin time while staying open to safe adjustments if plans shift.',
      },
    ],
  },
  {
    id: 'pregnancy-hospital-bag-checklist',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Practical hospital bag essentials to pack by week 36',
    summary: 'Skip overpacking and bring the items birthing parents actually use—extra-long charger, cozy robe, and going-home outfits.',
    readTime: '3 min read',
    keyTakeaways: [
      'Pack ID, insurance card, birth plan, lip balm, hair ties, and a 10-foot phone charger.',
      'Bring loose dark pajamas or front-button nightgowns plus slip-on sandals for swollen feet.',
      'Install and inspect the infant car seat before week 37.',
    ],
    sections: [
      {
        heading: 'For your comfort',
        body: 'Your own pillow in a colored pillowcase, travel toiletries, nursing bras, high-waisted cotton underwear, and snacks for after delivery make hospital recovery feel much cozier.',
      },
      {
        heading: 'For baby',
        body: 'Two soft sleepers (newborn and 0–3 month sizes), a warm swaddle blanket, and a properly fitted rear-facing car seat.',
      },
    ],
  },
  {
    id: 'pregnancy-dental-skin-changes',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Pregnancy skincare, sun spots, and sensitive gums',
    summary: 'Why gums bleed more easily, how to care for melasma safely, and skincare ingredients to pause until after birth.',
    readTime: '4 min read',
    keyTakeaways: [
      'Routine dental cleanings are safe and strongly recommended during pregnancy.',
      'Daily mineral sunscreen (zinc oxide/titanium dioxide) prevents pregnancy melasma from darkening.',
      'Pause retinoids/retinol and high-dose salicylic peels during pregnancy; azelaic acid is generally gentle.',
    ],
    sections: [
      {
        heading: 'Oral health matters too',
        body: 'Increased blood flow makes gums puffy and prone to bleeding when brushing. Use a soft-bristled brush, floss gently, and let your dentist know you’re expecting.',
      },
      {
        heading: 'Simple, safe skin routine',
        body: 'Stick to a mild cleanser, vitamin C or azelaic acid serum if desired, plain moisturizer, and broad-spectrum SPF 30+.',
      },
    ],
  },
  {
    id: 'pregnancy-vaccines-travel-safety',
    category: 'pregnancy',
    categoryLabel: 'Pregnancy care',
    title: 'Safe travel habits and routine prenatal screenings',
    summary: 'Tips for road trips, flights, compression socks, and keeping routine checkups on schedule.',
    readTime: '4 min read',
    keyTakeaways: [
      'Stretch legs and walk every 1–2 hours during flights or drives to prevent blood clots.',
      'Wear your seatbelt low under your belly across your hip bones, with shoulder strap between breasts.',
      'Check airline cutoffs (often 36 weeks domestic) and carry a copy of prenatal records when traveling.',
    ],
    sections: [
      {
        heading: 'Planning trips in the second trimester',
        body: 'Weeks 14–28 are often the most comfortable travel window—nausea has usually eased and energy is higher. Graduated compression socks reduce ankle swelling on flights.',
      },
      {
        heading: 'Staying on top of routine tests',
        body: 'Keep scheduled anatomy scans, GBS swabs around week 36, and recommended maternal vaccinations on your calendar.',
      },
    ],
  },
];

export const POSTPARTUM_ARTICLES: HealthArticle[] = [
  {
    id: 'postpartum-fourth-trimester',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Fourth-trimester recovery: healing, lochia, and rest',
    summary: 'What physical healing actually looks like in the first 6 weeks after vaginal or cesarean birth, and how to pace your recovery.',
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
    summary: 'Warm, mineral-rich foods to rebuild depleted stores after birth, plus telling normal baby blues apart from postpartum depression.',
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
    id: 'postpartum-csection-healing',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Cesarean recovery: incision care, mobility, and lifting limits',
    summary: 'Step-by-step guidance for protecting your abdominal incision, easing gas pain, and safely regaining movement.',
    readTime: '5 min read',
    keyTakeaways: [
      'Hold a soft pillow gently against your incision when coughing, laughing, or standing.',
      'Avoid lifting anything heavier than your baby for the first 4–6 weeks.',
      'Short, slow walks around the room prevent blood clots and relieve trapped post-op gas.',
    ],
    sections: [
      {
        heading: 'Daily incision care',
        body: 'Let mild soapy water rinse gently over the incision in the shower and pat dry with a clean towel—never scrub. Wear high-waisted underwear that sits well above the scar line.',
      },
      {
        heading: 'Signs of infection to watch for',
        body: 'Call your doctor right away if the incision becomes increasingly red, warm, swollen, oozes pus, separates, or comes with a fever over 38°C (100.4°F).',
      },
    ],
  },
  {
    id: 'postpartum-perineal-recovery',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Soothing perineal soreness and stitches after vaginal birth',
    summary: 'Practical comfort tools—peri bottles, witch hazel pads, and gentle sitting posture—for your first two weeks home.',
    readTime: '4 min read',
    keyTakeaways: [
      'Spray warm water from a peri bottle while urinating to prevent stinging.',
      'Alternate cold gel packs in the first 24–48 hours with warm 15-minute sitz baths afterward.',
      'Sit on a soft cushion or rolled towel if stitches feel tight on firm chairs.',
    ],
    sections: [
      {
        heading: 'Supporting delicate tissue healing',
        body: 'Dissolvable stitches usually absorb over 2–4 weeks. Pat gently dry after rinsing and allow a few minutes of air-drying each day when resting on an absorbent pad.',
      },
      {
        heading: 'When soreness feels unusual',
        body: 'Pain should gradually improve every few days. Sudden worsening pain, foul odor, or throbbing swelling warrants a quick check to rule out localized infection or hematoma.',
      },
    ],
  },
  {
    id: 'postpartum-first-bowel-movement',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Making the first postpartum bowel movement stress-free',
    summary: 'Why bowels slow down after delivery and how hydration, stool softeners, and footstools protect healing tissues.',
    readTime: '3 min read',
    keyTakeaways: [
      'Take clinician-approved stool softeners in the first week so you never have to strain.',
      'Place a small step stool under your feet to elevate knees and straighten the rectal angle.',
      'Hold a clean pad gently against the perineum for counter-pressure if you have stitches.',
    ],
    sections: [
      {
        heading: 'Why patience and softness matter',
        body: 'Anesthesia, iron pills, dehydration during labor, and fear of tearing all slow bowel activity. Warm prunes, oats, pear juice, and plenty of water work alongside gentle softeners.',
      },
      {
        heading: 'Breathe out instead of pushing',
        body: 'Exhale slowly through pursed lips ("moo" or "blow out candles") rather than holding your breath and bearing down.',
      },
    ],
  },
  {
    id: 'postpartum-breastfeeding-latch',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Early breastfeeding comfort, latch cues, and engorgement',
    summary: 'What a deep, comfortable latch feels like, managing day-3 fullness, and when to ask a lactation consultant for help.',
    readTime: '5 min read',
    keyTakeaways: [
      'Breastfeeding may feel tuggy at first, but sharp pinching or cracked nipples signal latch adjustment is needed.',
      'Bring baby to your breast—not your shoulders hunched down to baby—supported by pillows.',
      'Feed frequently (8–12 times per 24 hours early on) to ease day 3–5 milk engorgement.',
    ],
    sections: [
      {
        heading: 'Reading hunger cues early',
        body: 'Rooting, lip smacking, and bringing hands to mouth are early feeding cues—latching before crying starts makes positioning much calmer for both of you.',
      },
      {
        heading: 'Soothing fullness',
        body: 'Apply cool compresses between feeds if breasts feel rock-hard, and hand-express just enough to soften the areola so baby can latch deeply.',
      },
    ],
  },
  {
    id: 'postpartum-formula-combo-feeding',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Confident formula and combination feeding routines',
    summary: 'Fed is best: safe bottle preparation, paced bottle feeding, and balancing shared night feeds without guilt.',
    readTime: '4 min read',
    keyTakeaways: [
      'Follow exact water-to-powder scoop instructions on infant formula labels.',
      'Use paced bottle feeding—holding baby upright and bottle horizontal—so baby controls the flow.',
      'Combination feeding lets a partner handle a night stretch so you get continuous healing sleep.',
    ],
    sections: [
      {
        heading: 'Bottle hygiene and safety',
        body: 'Wash bottles and nipples with hot soapy water after every feed, sterilize for newborns as advised by your pediatrician, and discard unfinished formula sitting at room temperature past 1–2 hours.',
      },
      {
        heading: 'Supporting your well-being',
        body: 'Whether you breastfeed exclusively, pump, combo-feed, or use formula from day 1, your baby thrives most when you are healthy, rested, and supported.',
      },
    ],
  },
  {
    id: 'postpartum-mastitis-clogged-ducts',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Spotting clogged milk ducts vs mastitis early',
    summary: 'Updated gentle care for tender breast lumps—ice, anti-inflammatory rest, and avoiding aggressive massage.',
    readTime: '4 min read',
    keyTakeaways: [
      'Current guidance favors ice packs, gentle lymphatic sweeping, and regular feeding—not hard deep kneading.',
      'Avoid tight underwire bras or sleeping on your stomach while milk supply regulates.',
      'Fever, chills, body aches, and a hot red wedge on the breast signal mastitis—contact your doctor promptly.',
    ],
    sections: [
      {
        heading: 'Calming breast inflammation',
        body: 'Most "clogged ducts" are localized ductal inflammation. Feed or pump at your normal schedule without over-pumping, apply cool packs after feeds, and ask your doctor about ibuprofen if safe for you.',
      },
      {
        heading: 'When antibiotics are needed',
        body: 'Bacterial mastitis can escalate quickly. Do not wait out flu-like chills and fever—starting treatment early resolves symptoms fast while continuing safe nursing or pumping.',
      },
    ],
  },
  {
    id: 'postpartum-pelvic-floor-rehab',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Rebuilding pelvic floor strength and bladder control gently',
    summary: 'Why leaking when sneezing is common—not permanent—and how postpartum pelvic therapy helps you recover.',
    readTime: '4 min read',
    keyTakeaways: [
      'Start with gentle diaphragmatic breathing in week 1 before rushing into intense core workouts.',
      'Stress urinary incontinence or pelvic heaviness is treatable at any stage after birth.',
      'A pelvic floor physical therapist can assess muscle tone and guide safe progression.',
    ],
    sections: [
      {
        heading: 'Reconnecting breath and core',
        body: 'Inhale gently so your belly and pelvic floor expand; exhale slowly and draw your pelvic floor lightly up and inward as if stopping wind.',
      },
      {
        heading: 'Listening for heaviness cues',
        body: 'If you feel vaginal bulging, dragging pressure after standing, or leaking beyond 6–8 weeks, request a pelvic PT referral at your postpartum visit.',
      },
    ],
  },
  {
    id: 'postpartum-diastasis-recti',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Checking abdominal separation (diastasis recti) safely',
    summary: 'Understanding midline linea alba healing and which movements protect your core in the first 3 months.',
    readTime: '4 min read',
    keyTakeaways: [
      'Nearly all pregnancies stretch the abdominal midline—healing happens gradually over months.',
      'Roll onto your side before sitting up from bed ("log roll") instead of doing crunches.',
      'Watch for doming or coning down the center of your belly during exercises.',
    ],
    sections: [
      {
        heading: 'Supporting midline tension',
        body: 'Rather than rushing into planks or sit-ups, practice heel slides, glute bridges, and side-lying clamshells while exhaling smoothly to engage deep transverse abdominis muscles.',
      },
      {
        heading: 'Patience with body timeline',
        body: 'Connective tissue remodeling takes 6–12 months—steady progressive strength beats aggressive early ab routines.',
      },
    ],
  },
  {
    id: 'postpartum-hair-shedding-skin',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Postpartum hair shedding and night sweats explained',
    summary: 'Why hair falls out around month 3–4 and night sweats soak pajamas early on—and when both settle down.',
    readTime: '3 min read',
    keyTakeaways: [
      'Dropping estrogen triggers normal postpartum night sweats in the first 2–3 weeks.',
      'Postpartum hair shedding (telogen effluvium) peaks around months 3–5 and regrows by baby’s first birthday.',
      'Check iron (ferritin) and thyroid if shedding feels extreme or continues past 12 months.',
    ],
    sections: [
      {
        heading: 'What happens to pregnancy hair',
        body: 'High pregnancy estrogen paused your normal daily hair shedding. Months after delivery, those extra resting hairs shed all at once—alarming in the shower, yet temporary.',
      },
      {
        heading: 'Gentle scalp care',
        body: 'Avoid tight high ponytails, use a wide-tooth detangling comb, keep protein and iron steady, and sleep on breathable cotton sheets during early night sweats.',
      },
    ],
  },
  {
    id: 'postpartum-sleep-shifts',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Surviving newborn nights with protected sleep shifts',
    summary: 'How splitting overnight duties into 4-hour blocks preserves maternal healing and emotional resilience.',
    readTime: '4 min read',
    keyTakeaways: [
      'A single uninterrupted 4-hour sleep block dramatically improves mood and healing compared to 1-hour fragments.',
      'Follow safe infant sleep basics: flat firm mattress, baby on back, no loose blankets.',
      'Accept practical daytime help—meals, laundry, or holding baby while you nap.',
    ],
    sections: [
      {
        heading: 'Designing realistic night shifts',
        body: 'If you have a partner or family helper, split the night—for example, 8 p.m. to midnight while someone else handles soothing/diapers, then swap. Even breastfeeding parents benefit when a partner handles burping and settling.',
      },
      {
        heading: 'Resting without pressure',
        body: 'If daytime naps don’t come easily, lying quietly in dim light with your eyes closed still lowers stress hormones.',
      },
    ],
  },
  {
    id: 'postpartum-first-period-return',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'What changes when your menstrual cycle returns after birth',
    summary: 'Timing differences between formula feeding and breastfeeding—and why your first postpartum period may feel heavier.',
    readTime: '4 min read',
    keyTakeaways: [
      'Non-lactating parents often see a first period 6–12 weeks postpartum; breastfeeding can delay it months.',
      'You ovulate about 2 weeks BEFORE your first postpartum bleed arrives.',
      'The first 1–2 cycles can be heavier or irregular before settling into a new baseline.',
    ],
    sections: [
      {
        heading: 'Updating BloomCycle after pregnancy',
        body: 'Log your first postpartum period in the calendar so your cycle averages recalculate cleanly—some people notice slightly different cycle lengths or cramp levels post-pregnancy.',
      },
      {
        heading: 'Remember ovulation comes first',
        body: 'Because ovulation precedes bleeding, discuss reliable postpartum birth spacing options with your OB/midwife even before periods resume.',
      },
    ],
  },
  {
    id: 'postpartum-six-week-visit',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'Making the most of your 6-week postpartum checkup',
    summary: 'A handy checklist covering physical healing, mental health screening, contraception, and pelvic symptoms.',
    readTime: '4 min read',
    keyTakeaways: [
      'Write down questions beforehand—sleep deprivation makes it easy to forget at the clinic.',
      'Discuss persistent leaking, painful scarring, mood shifts, and thyroid/iron follow-ups.',
      'Six weeks is a checkpoint, not a deadline—true recovery continues all year.',
    ],
    sections: [
      {
        heading: 'Topics worth bringing up',
        body: 'Ask your provider to check stitches or scar healing, blood pressure (especially if elevated in pregnancy), contraception timing, and clearance for swimming, intimacy, or strength workouts.',
      },
      {
        heading: 'Advocating for longer support',
        body: 'If you don’t feel fully ready at week 6, ask for a follow-up at 12 weeks or a pelvic physiotherapy referral.',
      },
    ],
  },
  {
    id: 'postpartum-partner-support',
    category: 'postpartum',
    categoryLabel: 'Post-pregnancy care',
    title: 'How partners and family can truly help a new mother',
    summary: 'Skip holding the baby while mom cleans—practical ways loved ones protect recovery in the fourth trimester.',
    readTime: '3 min read',
    keyTakeaways: [
      'Drop off ready-to-reheat nourishing meals rather than expecting to be hosted as guests.',
      'Take over diaper changes, bottle washing, groceries, and laundry automatically.',
      'Check in gently on the mother’s emotional state, not only the baby’s milestones.',
    ],
    sections: [
      {
        heading: 'Caring for the caregiver',
        body: 'Refill the new parent’s water bottle every time she sits down to feed, keep visits short (20–30 minutes), and watch for signs of exhaustion or overwhelm so she never has to ask twice.',
      },
      {
        heading: 'Creating a gentle visitor boundary',
        body: 'It is completely okay to pause visitors during the first two weeks so healing, feeding, and bonding come first.',
      },
    ],
  },
];
