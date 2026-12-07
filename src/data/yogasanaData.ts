export type YogaCategory =
  | 'during_pregnancy'
  | 'post_pregnancy'
  | 'periods_irregularity'
  | 'menopause';

export interface YogaCategoryMeta {
  id: YogaCategory;
  order: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  guidanceNote: string;
}

export interface YogaPosture {
  id: string;
  category: YogaCategory;
  categoryLabel: string;
  englishName: string;
  sanskritName: string;
  timing: string;
  focusTag: string;
  summary: string;
  benefits: string[];
  steps: string[];
  breathCue: string;
  caution: string;
  imageSrc: string;
  imageAlt: string;
}

export const YOGA_CATEGORIES: YogaCategoryMeta[] = [
  {
    id: 'during_pregnancy',
    order: '01',
    label: 'During pregnancy',
    shortLabel: 'During pregnancy',
    subtitle: 'Trimester-safe hip opening, lumbar ease & pelvic space',
    guidanceNote:
      'Practice with props (bolsters, cushions, blocks) and avoid belly compression, deep backbends, or lying flat on your back after week 20. Stop if you feel dizziness, pelvic pain, or contractions.',
  },
  {
    id: 'post_pregnancy',
    order: '02',
    label: 'Post pregnancy',
    shortLabel: 'Post pregnancy',
    subtitle: 'Pelvic floor reconnection, gentle core & feeding-posture relief',
    guidanceNote:
      'Begin only after your healthcare provider’s postpartum clearance (often 6 weeks after vaginal birth or 8+ weeks after C-section). Keep movements gentle and check for abdominal coning (diastasis recti).',
  },
  {
    id: 'periods_irregularity',
    order: '03',
    label: 'Periods irregularity',
    shortLabel: 'Periods irregularity',
    subtitle: 'Pelvic circulation, cortisol balance & hormonal steadiness',
    guidanceNote:
      'Steady restorative postures help calm the nervous system and encourage pelvic blood flow during irregular, delayed, or PCOS-affected cycles without overtaxing the body.',
  },
  {
    id: 'menopause',
    order: '04',
    label: 'Menopause',
    shortLabel: 'Menopause',
    subtitle: 'Hot-flash cooling, bone-loading strength & calm midlife sleep',
    guidanceNote:
      'Combine cooling restorative poses (for hot flashes, night sweats, and nervous-system calm) with gentle weight-bearing postures (Warrior II, Tree, Downward Dog) that load hips, spine, and wrists for midlife bone health.',
  },
];

export const YOGA_POSTURES: YogaPosture[] = [
  // ── 01. DURING PREGNANCY ───────────────────────────────────────────────────
  {
    id: 'during_butterfly',
    category: 'during_pregnancy',
    categoryLabel: 'During pregnancy',
    englishName: 'Butterfly Pose',
    sanskritName: 'Baddha Konasana',
    timing: 'Trimesters 1–3 · 6–8 slow breaths',
    focusTag: 'Pelvic mobility & hip openness',
    summary:
      'Gently opens the inner thighs and pelvic floor while relieving lower-back tightness and supporting comfortable circulation through all three trimesters.',
    benefits: [
      'Softens tight hip adductors and eases lower-back heaviness',
      'Encourages relaxed pelvic floor awareness in preparation for labor',
      'Improves blood flow through the pelvis and legs',
    ],
    steps: [
      'Sit tall on the edge of a folded blanket or bolster so your pelvis tilts slightly forward.',
      'Bring the soles of your feet together and let your knees soften outward without forcing them down.',
      'Place cushions or folded towels under each outer knee if your hips feel tight.',
      'Rest your hands lightly around your ankles or shins, lengthen your spine, and breathe calmly.',
    ],
    breathCue:
      'Inhale to lengthen up through the crown of your head; exhale to let your thighs and pelvic floor soften.',
    caution:
      'Avoid bouncing the knees. If you experience pubic symphysis pain (SPD), keep your feet slightly farther from your pelvis and use firm support under both knees.',
    imageSrc: '/src/assets/yogasana/during_butterfly.svg',
    imageAlt:
      'Sketched transparent-background drawing of Butterfly Pose (Baddha Konasana) during pregnancy',
  },
  {
    id: 'during_cat_cow',
    category: 'during_pregnancy',
    categoryLabel: 'During pregnancy',
    englishName: 'Gentle Cat-Cow Stretch',
    sanskritName: 'Marjaryasana–Bitilasana',
    timing: 'Trimesters 1–3 · 5–8 smooth rounds',
    focusTag: 'Spine relief & baby positioning',
    summary:
      'Takes pressure off the lower spine and abdominal wall by shifting the weight of the growing bump forward into a supported tabletop flow.',
    benefits: [
      'Relieves lumbar stiffness and mid-back tension as posture shifts',
      'Gently mobilizes the pelvis without compressing the belly',
      'Creates comfortable space in the torso for deeper breathing',
    ],
    steps: [
      'Come onto hands and knees with a folded blanket under your knees and wrists aligned beneath shoulders.',
      'Widen your knees slightly more than hip-width so your belly hangs comfortably.',
      'On an inhale, move to a neutral-to-soft chest lift without dipping deeply into the lower back.',
      'On an exhale, gently press into your palms and round your upper and mid-back like a soft cat arch.',
    ],
    breathCue:
      'Inhale slowly as you broaden across your collarbones; exhale fully as you draw your shoulder blades apart.',
    caution:
      'Skip extreme lumbar sagging ("deep Cow") during pregnancy to protect your lower back and stretched abdominal connective tissue. Fold your mat under wrists or use fists if wrists feel tender.',
    imageSrc: '/src/assets/yogasana/during_cat_cow.svg',
    imageAlt:
      'Sketched transparent-background drawing of Gentle Cat-Cow Stretch (Marjaryasana-Bitilasana) during pregnancy',
  },
  {
    id: 'during_malasana',
    category: 'during_pregnancy',
    categoryLabel: 'During pregnancy',
    englishName: 'Supported Garland Squat',
    sanskritName: 'Malasana',
    timing: 'Trimesters 1–3 · 5 deep breaths',
    focusTag: 'Pelvic floor length & hip stamina',
    summary:
      'A bolstered deep squat that widens the pelvic outlet and relieves sacral pressure while keeping knees and ankles steadily supported.',
    benefits: [
      'Encourages natural pelvic floor lengthening and relaxation',
      'Relieves tailbone and lower-back tension from prolonged sitting',
      'Builds gentle leg stability when practiced with a block or cushion',
    ],
    steps: [
      'Place a yoga block or stack of firm cushions behind you at a comfortable seat height.',
      'Step your feet wider than hip-width with toes turned slightly outward at 45 degrees.',
      'Slowly bend your knees and lower your hips onto the block so your weight is comfortably supported.',
      'Bring palms together at your chest and rest elbows lightly against inner knees.',
    ],
    breathCue:
      'Inhale wide into your lower ribs and back; exhale slowly while visualizing your pelvic floor softening.',
    caution:
      'Avoid deep squats if your provider has noted placenta previa, cervical shortening, preterm labor signs, or breech positioning after week 34.',
    imageSrc: '/src/assets/yogasana/during_malasana.svg',
    imageAlt:
      'Sketched transparent-background drawing of Supported Garland Squat (Malasana) during pregnancy',
  },
  {
    id: 'during_balasana',
    category: 'during_pregnancy',
    categoryLabel: 'During pregnancy',
    englishName: "Wide-Knee Child's Pose",
    sanskritName: 'Balasana',
    timing: 'Trimesters 1–3 · 60–90 seconds',
    focusTag: 'Restorative calm & back release',
    summary:
      'A comforting resting posture using a bolster under the chest so your belly stays completely free of pressure while your shoulders and hips unwind.',
    benefits: [
      'Gently stretches hips, ankles, and upper-back muscles',
      'Calms breath rate and reduces evening pelvic fatigue',
      'Offers safe chest elevation in second and third trimesters',
    ],
    steps: [
      'Kneel on a padded mat with your big toes touching and knees spread wide apart.',
      'Place a bolster or thick pillows lengthwise directly in front of your torso.',
      'Walk your hands forward and rest your chest and cheek gently onto the bolster.',
      'Keep your belly softly suspended between your thighs with zero pressure.',
    ],
    breathCue:
      'Take unhurried belly breaths, feeling your lower back expand upward on every inhale.',
    caution:
      'Turn your head to the opposite side halfway through so your neck stays balanced. Rise slowly using your hands to press up.',
    imageSrc: '/src/assets/yogasana/during_balasana.svg',
    imageAlt:
      "Sketched transparent-background drawing of Wide-Knee Child's Pose (Balasana) during pregnancy",
  },
  {
    id: 'during_side_savasana',
    category: 'during_pregnancy',
    categoryLabel: 'During pregnancy',
    englishName: 'Side-Lying Restorative Pose',
    sanskritName: 'Parsva Savasana',
    timing: 'Trimester 2–3 essential · 3–5 minutes',
    focusTag: 'Circulation & deep rest',
    summary:
      'Replaces flat-on-back relaxation in mid-to-late pregnancy, cradling your head, belly, and top leg for unobstructed blood flow and nervous-system rest.',
    benefits: [
      'Supports optimal blood flow to both you and baby compared with flat supine rest',
      'Aligns the sacroiliac joints with a bolster between knees and ankles',
      'Eases ribcage tightness and prepares the body for restful sleep',
    ],
    steps: [
      'Lie comfortably on your left side with a supportive pillow beneath your head and neck.',
      'Tuck a bolster or thick pillow beneath your top bent knee and shin to keep hips level.',
      'Slide a thin folded towel lightly under the side of your belly if it feels heavy.',
      'Rest your top hand gently on your ribs or belly and close your eyes.',
    ],
    breathCue:
      'Breathe in softly for 4 counts and lengthen your exhale to 6 counts to settle heart rate.',
    caution:
      'Keep your top knee and ankle supported at the same hip height so your lower back does not twist.',
    imageSrc: '/src/assets/yogasana/during_side_savasana.svg',
    imageAlt:
      'Sketched transparent-background drawing of Side-Lying Restorative Pose (Parsva Savasana) during pregnancy',
  },

  // ── 02. POST PREGNANCY ────────────────────────────────────────────────────
  {
    id: 'post_bridge',
    category: 'post_pregnancy',
    categoryLabel: 'Post pregnancy',
    englishName: 'Gentle Bridge Pose',
    sanskritName: 'Setu Bandhasana',
    timing: '6+ weeks postpartum · 5–6 breaths',
    focusTag: 'Glute stability & pelvic lift',
    summary:
      'Rebuilds posterior-chain and pelvic-floor coordination smoothly without putting forward crunching strain on healing abdominal muscles.',
    benefits: [
      'Strengthens glutes and hamstrings to support postpartum posture',
      'Pairs naturally with exhale-led pelvic floor engagement',
      'Opens tight chest and hip flexors from nursing or carrying baby',
    ],
    steps: [
      'Lie on your back with knees bent, feet planted hip-width apart, and arms relaxed alongside your body.',
      'Exhale softly to feel your lower ribs settle and pelvic floor gently lift.',
      'Press evenly through your heels to float your hips just a few inches off the mat.',
      'Hold for 2–3 calm breaths or lower smoothly on an exhale, one vertebra at a time.',
    ],
    breathCue:
      'Inhale to prepare on the mat; exhale as you gently engage your glutes and float your hips upward.',
    caution:
      'Wait for postpartum medical clearance before lifting into Bridge. Keep the lift modest so your lower back does not arch or your belly bulge.',
    imageSrc: '/src/assets/yogasana/post_bridge.svg',
    imageAlt:
      'Sketched transparent-background drawing of Gentle Bridge Pose (Setu Bandhasana) post pregnancy',
  },
  {
    id: 'post_apanasana',
    category: 'post_pregnancy',
    categoryLabel: 'Post pregnancy',
    englishName: 'Knees-to-Chest Rock',
    sanskritName: 'Apanasana',
    timing: '4–6+ weeks postpartum · 6–8 breaths',
    focusTag: 'Lumbar decompression & rest',
    summary:
      'A soothing supine release that eases lower-back tightness from lifting, rocking, and feeding your newborn while calming abdominal tension.',
    benefits: [
      'Gently lengthens tight lower-back muscles without straining the core',
      'Supports digestion and relieves postpartum pelvic heaviness',
      'Encourages slow diaphragmatic breathing during busy caregiving days',
    ],
    steps: [
      'Lie flat on your mat with shoulders relaxed away from your ears and head supported on a thin folded towel if needed.',
      'Draw one knee at a time loosely toward your chest, keeping thighs slightly wider than your torso for comfort.',
      'Cup your hands lightly below your knees or behind your thighs.',
      'Take slow breaths and sway gently side to side by an inch or two.',
    ],
    breathCue:
      'Inhale as knees drift slightly away from your chest; exhale as thighs settle closer without pulling with your neck.',
    caution:
      'Bring one leg up at a time rather than lifting both straight legs together to protect healing core muscles.',
    imageSrc: '/src/assets/yogasana/post_apanasana.svg',
    imageAlt:
      'Sketched transparent-background drawing of Knees-to-Chest Rock (Apanasana) post pregnancy',
  },
  {
    id: 'post_sphinx',
    category: 'post_pregnancy',
    categoryLabel: 'Post pregnancy',
    englishName: 'Gentle Sphinx Pose',
    sanskritName: 'Salamba Bhujangasana',
    timing: '6–8+ weeks postpartum · 5 breaths',
    focusTag: 'Upper-back opening & posture reset',
    summary:
      'Counters rounded feeding and baby-carrying shoulders by gently lifting the chest on supportive forearms with minimal lumbar pressure.',
    benefits: [
      'Counteracts forward slouching across the chest and thoracic spine',
      'Stimulates gentle core lengthening without intense abdominal crunching',
      'Relieves neck and upper-shoulder fatigue',
    ],
    steps: [
      'Lie face-down on a comfortable mat with legs hip-width apart and tops of feet resting softly.',
      'Prop yourself onto your forearms with elbows directly beneath or slightly ahead of your shoulders.',
      'Press lightly through your forearms to broaden your chest forward rather than cranking your lower back.',
      'Keep your gaze angled gently forward and down so the back of your neck stays long.',
    ],
    breathCue:
      'Inhale across the front of your chest and collarbones; exhale to soften your shoulders away from your ears.',
    caution:
      'If you had a C-section, wait until your incision is fully healed externally and internally and cleared by your doctor; place a thin folded blanket under your pelvis if tender.',
    imageSrc: '/src/assets/yogasana/post_sphinx.svg',
    imageAlt:
      'Sketched transparent-background drawing of Gentle Sphinx Pose (Salamba Bhujangasana) post pregnancy',
  },
  {
    id: 'post_happy_baby',
    category: 'post_pregnancy',
    categoryLabel: 'Post pregnancy',
    englishName: 'Happy Baby Pose',
    sanskritName: 'Ananda Balasana',
    timing: '4+ weeks postpartum · 5–8 breaths',
    focusTag: 'Pelvic floor release & hip ease',
    summary:
      'Releases tension held deep in the pelvic floor, hips, and sacrum—especially helpful if your pelvic muscles feel tight or fatigued after delivery.',
    benefits: [
      'Relaxes hypertonic or overworked pelvic floor muscles',
      'Decompresses the sacrum and gently opens outer hips',
      'Offers peaceful nervous-system grounding in under two minutes',
    ],
    steps: [
      'Lie comfortably on your back and bend both knees wide toward your outer ribs.',
      'Point the soles of your feet gently toward the ceiling, keeping your tailbone resting heavy on the mat.',
      'Hold your outer shins, ankles, or outer edges of your feet—whichever lets your shoulders stay relaxed on the floor.',
      'Stay still or rock softly side to side across your lower back.',
    ],
    breathCue:
      'Inhale down into your lower belly and pelvic bowl; exhale slowly through parted lips to let tension melt.',
    caution:
      'Hold behind your thighs or use a yoga strap if reaching your feet causes your shoulders or tailbone to lift off the mat.',
    imageSrc: '/src/assets/yogasana/post_happy_baby.svg',
    imageAlt:
      'Sketched transparent-background drawing of Happy Baby Pose (Ananda Balasana) post pregnancy',
  },
  {
    id: 'post_eagle_arms',
    category: 'post_pregnancy',
    categoryLabel: 'Post pregnancy',
    englishName: 'Seated Eagle Arms',
    sanskritName: 'Garudasana Arms in Sukhasana',
    timing: 'Anytime postpartum · 5 breaths per side',
    focusTag: 'Shoulder & neck tension relief',
    summary:
      'Targets the tight space between the shoulder blades caused by cradling, feeding, and lifting a growing baby—doable even while seated on a chair or cushion.',
    benefits: [
      'Stretches rhomboids, upper trapezius, and posterior deltoids',
      'Eases neck stiffness and tension headaches from caregiving posture',
      'Safe to practice early postpartum with zero abdominal strain',
    ],
    steps: [
      'Sit cross-legged on a cushion (or upright in a chair) with your spine comfortably tall.',
      'Extend arms forward, cross your right elbow under your left, and bend elbows upright.',
      'Bring backs of hands or palms softly together, lifting elbows slightly to shoulder height.',
      'Hold for 5 steady breaths, release gently, then switch which arm crosses underneath.',
    ],
    breathCue:
      'Inhale right into the space between your shoulder blades; exhale to drop shoulders down away from your ears.',
    caution:
      'If wrapping forearms feels tight on your wrists or shoulders, simply give yourself a warm bear hug holding opposite shoulder blades.',
    imageSrc: '/src/assets/yogasana/post_eagle_arms.svg',
    imageAlt:
      'Sketched transparent-background drawing of Seated Eagle Arms Shoulder Release post pregnancy',
  },

  // ── 03. PERIODS IRREGULARITY ───────────────────────────────────────────────
  {
    id: 'irreg_supta_baddha',
    category: 'periods_irregularity',
    categoryLabel: 'Periods irregularity',
    englishName: 'Reclined Bound Angle',
    sanskritName: 'Supta Baddha Konasana',
    timing: 'Any cycle phase · 2–3 minutes',
    focusTag: 'Pelvic circulation & calm',
    summary:
      'A classic restorative posture for irregular cycles and PCOS that supports gentle pelvic blood flow while quieting stress hormones over a supportive bolster.',
    benefits: [
      'Encourages relaxed circulation around the ovaries, uterus, and pelvic floor',
      'Activates the parasympathetic nervous system to help lower elevated cortisol',
      'Relieves abdominal cramping and lower-back fullness',
    ],
    steps: [
      'Place a yoga bolster or stacked firm pillows lengthwise behind your lower back.',
      'Sit just in front of the bolster, bring the soles of your feet together, and let knees open wide.',
      'Tuck folded blankets or blocks beneath each outer thigh so your hips feel completely supported.',
      'Recline your spine smoothly along the bolster and rest hands gently on your lower belly or palms-up beside you.',
    ],
    breathCue:
      'Breathe slowly into your lower abdomen (4 counts in, 6 counts out) so the pelvic area feels warm and unhurried.',
    caution:
      'Never let your knees hang unsupported in mid-air if your inner thighs strain—always prop them on pillows so your hips truly release.',
    imageSrc: '/src/assets/yogasana/irreg_supta_baddha.svg',
    imageAlt:
      'Sketched transparent-background drawing of Reclined Bound Angle Pose (Supta Baddha Konasana) for periods irregularity',
  },
  {
    id: 'irreg_paschimottanasana',
    category: 'periods_irregularity',
    categoryLabel: 'Periods irregularity',
    englishName: 'Seated Forward Fold',
    sanskritName: 'Paschimottanasana',
    timing: 'Follicular & luteal phases · 6–8 breaths',
    focusTag: 'Endocrine soothe & stress relief',
    summary:
      'Gently compresses and warms the lower abdomen while quieting mental fatigue and stress—two common drivers of delayed or unpredictable ovulation.',
    benefits: [
      'Gently stimulates abdominal and pelvic organs through rhythmic breath',
      'Calms anxious racing thoughts that disrupt hypothalamic-pituitary rhythm',
      'Lengthens tight hamstrings and lower-back fascia',
    ],
    steps: [
      'Sit tall on a folded blanket with both legs extended forward and toes pointing softly upward.',
      'Bend your knees slightly if your hamstrings or lower back feel tight.',
      'Inhale to lift through your spine, then hinge forward from your hip creases rather than rounding your neck.',
      'Rest your hands comfortably on your shins, ankles, or beside your calves and soften your gaze.',
    ],
    breathCue:
      'Inhale to create subtle length along your spine; exhale to soften deeper into your fold without pulling.',
    caution:
      'Keep knees gently bent if you feel pulling behind the knee joint or rounding in the low lumbar spine.',
    imageSrc: '/src/assets/yogasana/irreg_paschimottanasana.svg',
    imageAlt:
      'Sketched transparent-background drawing of Seated Forward Fold (Paschimottanasana) for periods irregularity',
  },
  {
    id: 'irreg_janu_sirsasana',
    category: 'periods_irregularity',
    categoryLabel: 'Periods irregularity',
    englishName: 'Head-to-Knee Forward Bend',
    sanskritName: 'Janu Sirsasana',
    timing: 'Cycle regulation & PMS · 5 breaths per side',
    focusTag: 'One-sided pelvic massage',
    summary:
      'Combines gentle hip opening on one side with soothing forward flexion on the other to ease pelvic stagnation and balance energy.',
    benefits: [
      'Gently massages the lower abdomen, liver, and pelvic region on each side',
      'Helps ease menstrual cramps, bloating, and premenstrual irritability',
      'Accessible alternative when a full two-leg fold feels too intense',
    ],
    steps: [
      'Sit upright with your right leg extended forward and bend your left knee, placing the sole of your left foot against your right inner thigh.',
      'Support your bent knee with a folded towel if it lifts high off the mat.',
      'Square your chest gently toward your extended leg and hinge smoothly forward from the hips.',
      'Hold for 5 slow breaths, then rise up calmly and repeat on the second side.',
    ],
    breathCue:
      'Inhale across your ribs; exhale slowly to let your forehead and shoulders soften toward your shin.',
    caution:
      'Avoid forcing your forehead to your knee; rest your hands on your shin or a strap so breathing stays effortless.',
    imageSrc: '/src/assets/yogasana/irreg_janu_sirsasana.svg',
    imageAlt:
      'Sketched transparent-background drawing of Head-to-Knee Forward Bend (Janu Sirsasana) for periods irregularity',
  },
  {
    id: 'irreg_camel',
    category: 'periods_irregularity',
    categoryLabel: 'Periods irregularity',
    englishName: 'Supported Camel Pose',
    sanskritName: 'Ustrasana',
    timing: 'Follicular vitality · 4–5 breaths',
    focusTag: 'Thyroid & abdominal circulation',
    summary:
      'A gentle kneeling chest and throat opener with hands supporting the lower back, supporting vitality and gentle circulation through the front body.',
    benefits: [
      'Opens the front pelvis, hip flexors, and lower abdomen after prolonged sitting',
      'Encourages gentle stimulation across the chest and throat region',
      'Combats sluggish cycle fatigue without exhausting cardio intensity',
    ],
    steps: [
      'Kneel upright with knees hip-width apart on a padded mat or folded blanket.',
      'Place both palms firmly on your lower back / sacrum with fingers pointing downward.',
      'Engage your thighs lightly, draw elbows toward each other, and lift your sternum toward the ceiling.',
      'Keep your chin gently tucked or gaze angled forward-up rather than dropping your head back.',
    ],
    breathCue:
      'Inhale to lift your chest upward; exhale steadily while keeping your hips stacked gently over your knees.',
    caution:
      'Keep hands supporting your lower back rather than reaching for heels if you feel any lower-back pinch, dizziness, or heavy menstrual cramping.',
    imageSrc: '/src/assets/yogasana/irreg_camel.svg',
    imageAlt:
      'Sketched transparent-background drawing of Supported Camel Pose (Ustrasana) for periods irregularity',
  },
  {
    id: 'irreg_viparita_karani',
    category: 'periods_irregularity',
    categoryLabel: 'Periods irregularity',
    englishName: 'Legs-Up-the-Wall',
    sanskritName: 'Viparita Karani',
    timing: 'Luteal & irregular cycles · 3–5 minutes',
    focusTag: 'Hormone-calming reset',
    summary:
      'One of the simplest evening postures to quiet high stress, refresh tired legs, and support steady hormonal signaling across irregular cycles.',
    benefits: [
      'Reduces stress-driven nervous tension linked to missed or late periods',
      'Encourages effortless venous return and eases heavy legs or PMS swelling',
      'Soothes lower-back fatigue before sleep',
    ],
    steps: [
      'Place a folded blanket a few inches from an open wall and sit sideways beside it.',
      'Gently swing both legs up the wall as you lower your back and shoulders onto the floor.',
      'Adjust your distance from the wall so your hamstrings feel comfortable and soft.',
      'Let arms rest open beside you with palms facing up and breathe quietly for 3–5 minutes.',
    ],
    breathCue:
      'Let each exhale feel effortless and heavy, allowing your shoulders and jaw to soften into the mat.',
    caution:
      'If you experience heavy flow and traditional yoga inversions feel uncomfortable, place your calves over a chair seat instead of straight up the wall.',
    imageSrc: '/src/assets/yogasana/irreg_viparita_karani.svg',
    imageAlt:
      'Sketched transparent-background drawing of Legs-Up-the-Wall Pose (Viparita Karani) for periods irregularity',
  },

  // ── 04. MENOPAUSE ──────────────────────────────────────────────────────────
  {
    id: 'menopause_fish',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Supported Fish Pose',
    sanskritName: 'Matsyasana',
    timing: 'Evening & hot-flash relief · 2–4 minutes',
    focusTag: 'Chest opening & cooling breath',
    summary:
      'Opens tight shoulders and ribs over a soft bolster to ease shallow breathing, relieve mid-back stiffness, and cool nervous-system heat during hot flashes.',
    benefits: [
      'Expands chest and lungs to support slower, cooling diaphragmatic breaths',
      'Counters rounded upper-back posture and daytime fatigue',
      'Activates calming vagus-nerve tone before sleep',
    ],
    steps: [
      'Place a folded bolster or rolled blanket horizontally across your mat beneath your mid-upper back (right under your shoulder blades).',
      'Rest a second low pillow under your head so your neck stays long rather than dropping sharply backward.',
      'Extend your legs forward comfortably (or keep knees bent with feet flat if your lower back feels tight).',
      'Open your arms wide at your sides with palms facing upward and breathe evenly.',
    ],
    breathCue:
      'Inhale across your open collarbones for 4 counts; exhale softly through your mouth or nose for 6 counts to cool body heat.',
    caution:
      'Never let your head hang unsupported if you feel neck strain or dizziness; add extra height beneath your head so your chin remains slightly lower than your forehead.',
    imageSrc: '/src/assets/yogasana/menopause_fish.svg',
    imageAlt:
      'Sketched transparent-background drawing of Supported Fish Pose (Matsyasana) for menopause',
  },
  {
    id: 'menopause_warrior_two',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Warrior II Pose',
    sanskritName: 'Virabhadrasana II',
    timing: '3–5 slow breaths per side',
    focusTag: 'Hip & leg bone density',
    summary:
      'A grounded standing posture that builds leg and hip strength while loading the femur and pelvis gently—essential support for protecting bone mineral density in midlife.',
    benefits: [
      'Applies healthy weight-bearing resistance to hips, knees, and ankles',
      'Builds lower-body stamina and core stability without jarring impact',
      'Boosts focus and steadiness during low-energy days',
    ],
    steps: [
      'Step your feet wide apart along your mat, turning your front foot straight ahead and back foot slightly angled inward.',
      'Bend your front knee smoothly over your front ankle while keeping your back leg straight and strong.',
      'Lift both arms parallel to the floor at shoulder height with shoulders relaxed down.',
      'Gaze steadily over your front fingertips for 3–5 breaths, then repeat on the opposite side.',
    ],
    breathCue:
      'Inhale to broaden across your chest and fingertips; exhale to root down evenly through both feet.',
    caution:
      'Shorten your stance and keep a gentler knee bend if you have knee sensitivity, and practice near a wall or chair back if balance feels unsteady.',
    imageSrc: '/src/assets/yogasana/menopause_warrior_two.svg',
    imageAlt:
      'Sketched transparent-background drawing of Warrior II Pose (Virabhadrasana II) for menopause',
  },
  {
    id: 'menopause_tree',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Tree Pose',
    sanskritName: 'Vrksasana',
    timing: '20–30 seconds per side',
    focusTag: 'Balance, focus & bone loading',
    summary:
      'Trains single-leg balance and loads the standing hip bone gently while quieting racing thoughts and midlife brain fog.',
    benefits: [
      'Stimulates hip and ankle bone remodeling through single-leg weight bearing',
      'Sharpens concentration and proprioceptive balance to reduce fall risk',
      'Strengthens subtle stabilizing muscles around the pelvis',
    ],
    steps: [
      'Stand tall near a wall or sturdy chair back, shifting your weight smoothly onto your left foot.',
      'Place the sole of your right foot gently against your left ankle or inner calf (avoid pressing directly onto the knee joint).',
      'Bring palms together at your heart center or reach arms smoothly overhead like branches.',
      'Fix your gaze on one still point ahead for 4–5 calm breaths, then switch sides.',
    ],
    breathCue:
      'Breathe smoothly without holding your breath; imagine roots pressing down through your standing heel on every exhale.',
    caution:
      'Always keep your foot below or above the knee joint—never sideways against the knee—and keep fingertips lightly on a wall whenever needed.',
    imageSrc: '/src/assets/yogasana/menopause_tree.svg',
    imageAlt:
      'Sketched transparent-background drawing of Tree Pose (Vrksasana) for menopause',
  },
  {
    id: 'menopause_seated_twist',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Seated Spinal Twist',
    sanskritName: 'Ardha Matsyendrasana',
    timing: '5 slow breaths per side',
    focusTag: 'Spine mobility & digestion',
    summary:
      'Gently rotates the thoracic and mid-spine to relieve stiffness, support comfortable digestion and bloating, and refresh sluggish midlife energy.',
    benefits: [
      'Maintains healthy rotational mobility across the ribcage and upper back',
      'Gently massages abdominal organs to ease midlife bloating',
      'Releases shoulder and hip tension after desk work',
    ],
    steps: [
      'Sit upright on a folded blanket with legs extended, bend your right knee, and place your right foot outside your left thigh (or keep your bottom leg straight).',
      'Rest your right hand gently on the floor behind your pelvis to lengthen your spine tall.',
      'Inhale to lift through the crown of your head; exhale to turn smoothly toward your bent knee, hugging your thigh softly with your opposite forearm.',
      'Stay for 5 calm breaths, unwind slowly to center, and repeat on the other side.',
    ],
    breathCue:
      'Inhale to grow taller along your spine; exhale to rotate a fraction deeper without forcing your neck.',
    caution:
      'If you have known osteoporosis or osteopenia in the spine, keep twists very gentle and upright rather than pulling strongly with your arms.',
    imageSrc: '/src/assets/yogasana/menopause_seated_twist.svg',
    imageAlt:
      'Sketched transparent-background drawing of Seated Spinal Twist (Ardha Matsyendrasana) for menopause',
  },
  {
    id: 'menopause_down_dog',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Supported Downward-Facing Dog',
    sanskritName: 'Adho Mukha Svanasana',
    timing: '4–6 steady breaths',
    focusTag: 'Wrist, arm & spine strength',
    summary:
      'Loads the wrists, shoulders, and spine evenly while lengthening stiff calves and hamstrings; using yoga blocks under hands eases wrist pressure.',
    benefits: [
      'Provides gentle bone-loading resistance for wrists, forearms, and shoulders',
      'Relieves tight calves, Achilles tendons, and lower-back compression',
      'Refreshes circulation and clears afternoon sluggishness',
    ],
    steps: [
      'Start on hands and knees with palms placed flat on two low yoga blocks (or directly on your mat) slightly ahead of your shoulders.',
      'Tuck your toes under, keep knees generously bent, and lift your sitting bones smoothly up and back.',
      'Press evenly through your index-finger knuckles and thumb base so your neck hangs relaxed between upper arms.',
      'Pedal one heel softly at a time or hold steadily for 4–6 calm breaths.',
    ],
    breathCue:
      'Inhale down along the length of your spine; exhale to soften your heels and shoulders without locking your knees.',
    caution:
      'Keep knees bent if hamstrings feel tight, use blocks or a chair seat if wrists feel tender, and skip if you experience vertigo or unmanaged high blood pressure.',
    imageSrc: '/src/assets/yogasana/menopause_down_dog.svg',
    imageAlt:
      'Sketched transparent-background drawing of Supported Downward-Facing Dog (Adho Mukha Svanasana) for menopause',
  },
  {
    id: 'menopause_wide_fold',
    category: 'menopause',
    categoryLabel: 'Menopause',
    englishName: 'Cooling Bolster Forward Fold',
    sanskritName: 'Upavistha Konasana',
    timing: 'Before bed or night sweats · 2–3 minutes',
    focusTag: 'Cooling calm & deep sleep prep',
    summary:
      'A soothing wide-legged seated fold over an upright bolster that cools internal heat, quiets evening anxiety, and loosens tight inner thighs.',
    benefits: [
      'Significantly lowers sympathetic stress arousal linked to night sweats',
      'Gently stretches hamstrings and groin muscles with zero strain',
      'Prepares mind and body for deeper uninterrupted sleep',
    ],
    steps: [
      'Sit on the edge of a folded blanket and open your legs comfortably into a wide V (not your maximum stretch).',
      'Stand or angle a firm bolster (or stacked pillows) directly in front of your pelvis.',
      'Hinge softly forward from your hips and rest your chest, forearms, and forehead or cheek onto the bolster.',
      'Close your eyes and stay for 2–3 unhurried minutes, turning your cheek halfway through.',
    ],
    breathCue:
      'Let each exhale lengthen slowly across your lower back, softening your jaw, belly, and inner thighs.',
    caution:
      'Place small rolled towels behind your knees if the backs of your knees feel overly stretched, and add cushion height under the bolster so your spine feels supported.',
    imageSrc: '/src/assets/yogasana/menopause_wide_fold.svg',
    imageAlt:
      'Sketched transparent-background drawing of Cooling Bolster Forward Fold (Upavistha Konasana) for menopause',
  },
];
