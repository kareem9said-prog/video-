(function () {
  // Comprehensive Built-in Arabic Knowledge Base for Instant Offline Explanations
  const KNOWLEDGE_BASE = [
    {
      keys: ["onlystatic", "الثبات الخالص", "ثبات خالص", "ستاتيك", "statics", "tension", "tensión", "التوتر"],
      title: "الثبات الخالص (OnlyStatic / Tensión)",
      simple: "تخصص تنافسي في Calisthenics يركز بالكامل على مهارات الثبات الأيزومتري والانتقالات البطيئة عالية القوة (مثل Planche وMaltese وFront Lever وVictorian وIron Cross) دون الاعتماد على الحركات الهوائية الديناميكية أو اللفات حول البار.",
      why: "يسمح بتوجيه كامل طاقة الجهاز العصبي والكتلة العضلية نحو أقصى قوة نسبية للذراع المستقيمة (Straight-Arm Strength) وجودة الخط الجسدي.",
      athletes: "تهيمن عليه المدرسة الفرنسية (Valentin OTZ، Iliesse Belasri، Daï-Long، Onizuka، Leevan، Elie، Nathan Bosech، Melvyn، Vincent Kali) إلى جانب نخبة التوتر الإسبانية (Elfo SW، Víctor Bonillo، Javier Latorre، José López).",
      tip: "إذا كان هدفك الثبات الخالص، اجعل 80% من طاقتك الذهنية والعصبية للمهارات الثابتة في بداية الحصة قبل الإرهاق، واضبط جودة الخط الجسدي."
    },
    {
      keys: ["autoregulation", "التنظيم الذاتي", "ذاتية التنظيم", "التدريب بالحدس", "routine = scam", "الروتين"],
      title: "التنظيم الذاتي (Autoregulation) ومناهضة الروتين الجامد",
      simple: "نظام تدريبي يعتمد على تكييف شدة وحجم الحصة اليومية بناءً على جاهزيتك العصبية والعضلية الفعلية في ذلك اليوم بدلاً من الالتزام الأعمى بجدول ثابت بالأرقام.",
      why: "لأن مهارات الذراع المستقيمة (Planche/Maltese) حساسة جداً لإرهاق الجهاز العصبي المركزي والأوتار؛ فإجبار الجسم على نفس الأرقام في يوم تعب قد يؤدي إلى ركود أو إصابة.",
      athletes: "يقود هذا المبدأ الفرنسي Valentin Blanc (Valentin OTZ) عبر شعاره الشهير 'Routine = scam / Adaptation = success' وموازنة نسبة التعب إلى التعافي (Fatigue-Recovery Ratio).",
      tip: "ابدأ الحصة بمجموعة تقييم تقنية؛ إذا كانت السرعة والثبات ممتازين ارفع الشدة، وإذا شعرت ببطء عصبي أو ثقل مفاصل خفّض الشدة واكتفِ بالعمل التقني."
    },
    {
      keys: ["activation", "التفعيل العصبي", "تفعيل", "تهيئة الجهاز العصبي", "head trajectory"],
      title: "التفعيل العصبي المسبق (Neural Activation)",
      simple: "مجموعات سريعة ومحددة تُؤدى قبل التمرين الرئيسي بهدف 'إيقاظ' الجهاز العصبي المركزي ورفع تجنيد الوحدات الحركية دون التسبب في تعب عضلي.",
      why: "حسب Nathan Bosech (عند الدقيقة 07:16 في مقابلة The Jacked Vegan)، يتيح التفعيل بلوغ الجاهزية القصوى سريعاً وزيادة إجمالي حجم التدريب عالي الجودة دون إطالة الإحماء.",
      athletes: "يشرحه بالتفصيل Nathan Bosech (مع تحذيره عند 10:47 من آلام المفاصل والإجهاد الذهني إذا أُفرط فيه)، كما يربطه Valentin OTZ بمسار الرأس (Head Trajectory & Activation).",
      tip: "استخدم 1–2 ثانية من محاولة متدرجة سريعة مع تركيز ذهني كامل، وتجنب الإفراط فيه إذا كنت مبتدئاً أو تعاني من إجهاد مفصلي."
    },
    {
      keys: ["70%", "85%", "الفشل العضلي", "failure", "فشل", "تحت القصوى", "شدة", "intensity"],
      title: "التدريب تحت الفشل العضلي (نطاق الشدة 70%–85%)",
      simple: "أداء المجموعات بجهد قوي ومؤثر (70% إلى 85% من أقصى قدراتك) مع التوقف قبل الانهيار التام للشكل أو الفشل العضلي.",
      why: "التدريب للفشل الدائم في مهارات الثبات يستنزف الجهاز العصبي والأوتار لعدة أيام، بينما يتيح نطاق 70%–85% تكراراً أعلى أسبوعياً وجودة تقنية نظيفة ومستمرة.",
      athletes: "القاعدة الصريحة لـ Nathan Bosech (05:27 في LaU87u0jEhk): «تخصصي، شديد، متكرر، عند 70%–85% دون فشل في كل جلسة» — وهو عكس فلسفة المخاطرة القصوى لدى Elfo SW.",
      tip: "أوقف الثبات أو التكرار فور شعورك بأن الكتفين يفقدان التبعيد أو المرفق يبدأ بالانثناء؛ آخر ثانية مشوهة تضر أكثر مما تنفع."
    },
    {
      keys: ["gtg", "grease the groove", "تزييت الأخدود"],
      title: "أسلوب Grease The Groove (GTG)",
      simple: "ممارسة المهارة أو التمرين بشكل متكرر جداً على مدار اليوم أو الأسبوع بمجموعات قصيرة مريحة بعيدة تماماً عن التعب والفشل.",
      why: "يعزز الكفاءة العصبية والذاكرة الحركية (المسار بين الدماغ والعضلة) بحيث تصبح الحركة أكثر كفاءة وسهولة عصبياً دون تراكم إجهاد عضلي كبير.",
      athletes: "وثّق الفرنسي Leevan (@Leevan_ns) استخدامه الصريح لأسلوب GTG لتطوير قوة السحب (STRONGER IN PULL !? GTG & TRAINING).",
      tip: "اختر 40%–50% من أقصى مدة ثبات أو تكرار لديك (مثلاً 3–4 ثوانٍ إذا كان أقصاك 8 ثوانٍ) وكررها بانتعاش كامل على فترات متباعدة."
    },
    {
      keys: ["tut", "time under tension", "زمن التوتر"],
      title: "زمن التوتر (Time Under Tension — TUT)",
      simple: "إجمالي الوقت الفعلي (بالثواني) الذي تبقى فيه العضلات والأوتار تحت حمل ميكانيكي حقيقي خلال المجموعة أو الحصة الكاملة.",
      why: "في مهارات الثبات، التكرارات السريعة قد تخفي ضعف السيطرة؛ بينما يفرض التركيز على TUT إتقان الوضعية وبناء التكيف البنيوي للأوتار والأكتاف.",
      athletes: "يؤكد عليه Nathan Bosech صراحةً (عند 08:11 في bPDq7FEMjyA): «ركّز على بناء زمن التوتر بدلاً من مجرد عدّ التكرارات».",
      tip: "احسب إجمالي ثواني الثبات النظيف في الحصة (مثلاً 40–60 ثانية موزعة على مجموعات قصيرة نظيفة) واسعَ لتطوير جودتها قبل القفز لتدرج أصعب."
    },
    {
      keys: ["straddle", "سترادل", "5 ضغطات", "10 ثوان", "تدرج", "full planche"],
      title: "قاعدة الترقية من Straddle Planche إلى Full Planche",
      simple: "معيار عملي يحدد اللحظة المناسبة للانتقال من فتح الساقين (Straddle) إلى إغلاقهما (Full Planche) دون إضاعة شهور في 'تجميل' وضعية وسيطة.",
      why: "حسب Nathan Bosech (عند 0:38 في zjMvfP16-m4)، تختلف زاوية الحوض وتوزيع الكتلة في Straddle كلياً عن Full Planche، لذا فإن الإفراط في صقل شكل Straddle يضيع وقتاً ستعيد تعلمه لاحقاً.",
      athletes: "صاغها Nathan Bosech: اتبع مسار Tuck ← Advanced Tuck ← Straddle حتى تحقق 5 Straddle Presses + ثبات 10 ثوانٍ، ثم انتقل تدريجياً للعمل على Full Planche.",
      tip: "بمجرد بلوغ هذا المعيار، اجعل Full Planche (أو Half Lay / النزول من Handstand) محورك الأساسي، واحتفظ بـ Straddle داخل الكومبوهات أو أيام الحجم."
    },
    {
      keys: ["protraction", "تبعيد", "lean", "الميلان", "المسار الحركي", "trajectory", "القبضة المحايدة", "neutral grip"],
      title: "الركائز الميكانيكية للـ Planche (Lean / Protraction / Trajectory)",
      simple: "مجموعة الضبطيات الهندسية للجسم التي تجعل القوة تعمل بكفاءة: ميلان الكتف فوق المعصم (Lean)، تبعيد لوحي الكتف وتقويس أعلى الظهر (Protraction)، قفل المرفقين، شد الجذع والألوية، وقبضة محايدة مسطحة.",
      why: "كما يلخص Valentin OTZ: «الكفاءة الميكانيكية تساوي القوة»؛ خطأ بسيط بمقدار 3 سم في زاوية الكتف أو المعصم قد يضاعف الحمل المطلوب دون داعٍ.",
      athletes: "Valentin Blanc (مسار الرأس، التمديد الكلي، التنفس، طول البارات) وNathan Bosech (قرب الكتف من المعصم لاستثمار المرونة، والقبضة المسطحة لحماية الإبهام).",
      tip: "صوّر نفسك دائماً من الجانب وتأكد من استقامة المرفقين وخط الورك والكتفين وتفعيل الألوية (Glutes)؛ كما قال فالنتان: Planche هي قوة جذع بقدر ما هي قوة أكتاف."
    },
    {
      keys: ["polarized", "استقطاب", "حجم خام", "raw volume", "300", "هجين", "hybrid", "basic-fit", "صالة حديدية", "gym"],
      title: "الهندسة الاستقطابية والدمج مع الصالة الحديدية (Polarized & Hybrid)",
      simple: "فصل واضح بين أيام 'حجم مهاري ضخم' (تكرارات كثيرة لبناء التحمل البنيوي) وأيام 'شدة قصوى' (مهارات صعبة جداً)، مع الاستعانة بتمارين الأوزان في الصالة الحديدية لزيادة الكتلة العضلية وحماية المفاصل.",
      why: "يكسر الانغلاق التقليدي على وزن الجسم الصرف؛ فبناء كتلة عضلية فعالة في الأكتاف والصدر والظهر والبايسبس يرفع السقف الميكانيكي لمهارات مثل Maltese وPlanche.",
      athletes: "Daï-Long Huynh (جلسات 300 تكرار مهاري + 100 Maltese/Planche + أيام شدة + جلسة 4 ساعات هجينة) وIliesse Belasri (Basic-Fit + Bulking) وMelvyn (قادم من الصالة).",
      tip: "لا تجمع الحجم الهائل والشدة القصوى في نفس اليوم؛ خصص يوماً للشدة العصبية النظيفة ويوماً آخر للحجم أو التضخيم التكميلي بالأوزان."
    },
    {
      keys: ["g.o.d set", "god set", "الهرم التنازلي", "descending", "326", "خافي أليس", "javi", "الكثافة الأيضية"],
      title: "هرم THE G.O.D SET التنازلي (خافي أليس — Strength Endurance)",
      simple: "بروتوكول تحمل قوة هندسي يجمع بين العقلة والـ Muscle-Up والمتوازي في 3 كتل: (1× 40-1-40 براحة 9 د) ← (2× 30-1-30 براحة 6 د) ← (3× 20-1-20 براحة 3 د) بإجمالي 326 تكراراً.",
      why: "مع انخفاض التكرارات لكل مجموعة، يزداد عدد المجموعات وتنخفض الراحة بسرعة أكبر، مما يرفع الكثافة الأيضية تدريجياً من 6.67 إلى 5.90 ثم 4.39 ثانية راحة لكل تكرار، فيدرّب الجسم على العمل تحت تراكم حمض اللاكتيك.",
      athletes: "صممه ووثّقه بالتفصيل البطل الإسباني Javi Alés (@JaviAles27) استعداداً لأقوى تحديات القوة والتحمل.",
      tip: "يمكنك تطبيق نفس المبدأ الرياضي بأرقام تتناسب مع مستواك (مثلاً 1×12 ثم 2×9 ثم 3×6 مع تقليص الراحة بنسبة متناسبة 3←2←1 دقيقة)."
    },
    {
      keys: ["deadstop", "rest-pause", "drop-cluster", "عنقودية", "بار باريانز", "bar barians", "سلالم", "stair"],
      title: "التكرارات العنقودية (Drop-Cluster) واختبار Bar Barians",
      simple: "أسلوب Deadstop Cluster (مثل 20 ← 15 ← 10 ← 5 ضغط مع توقف كامل وراحة تساوي عدد التكرارات بالثواني: 20ث ← 15ث ← 10ث) يلغي الارتداد المطاطي ويفجّر التحمل اللاهوائي. أما Bar Barians فهو سباق قياسي لـ 150 تكراراً بأسرع زمن.",
      why: "يمنع الغش بالزخم ويعلم العضلة إنتاج قوة متكررة تحت إرهاق موضعي حاد، وهو ما قلص زمن خافي أليس في Bar Barians من 4:52 دقيقة إلى 2:23 دقيقة (-51%).",
      athletes: "Javi Alés (مجموعات Deadstop والـ 100 Reps وBar Barians) ومنصة Podcastenia مع Yerai Alonso (السلالم التكرارية Stair Routines).",
      tip: "اختبر نفسك في تحدٍ قياسي ثابت كل 8–12 أسبوعاً لقياس تطور سرعة إنجازك التحملي بالأرقام الحقيقية."
    },
    {
      keys: ["pelican", "بيليكان", "iron cross", "بايسبس", "تمزق الصدر", "إصابة", "وتر", "أوتار"],
      title: "حماية الأوتار (Pelican) ومخاطر أحمال الذراع المستقيمة",
      simple: "تمارين Pelican تضع وتر البايسبس والكتف الأمامي تحت تمدد محكوم لتقوية الأنسجة الضامة، بينما تشير إصابات النخبة (تمزق صدر Daï-Long في Iron Cross وإصابة بايسبس Onizuka) إلى أن الأوتار تتكيف أبطأ بكثير من العضلات.",
      why: "حتى مع الإحماء الجيد (كما صرّح Daï-Long بتهكم بعد إصابته في أبريل 2023)، قد يتجاوز الحمل الوتري الحاد قدرة النسيج إذا تراكم الإجهاد المجهري.",
      athletes: "Leevan وMelvyn (دمج Pelican مع حجم Planche)، مقابل تجارب التأهيل لـ 12 شهراً لدى Daï-Long Huynh وRyan Onizuka.",
      tip: "لا تتسرع في مهارات الذراع المستقيمة القصوى (Iron Cross / Maltese / Supinated Planche)؛ أضف تكييفاً تدريجياً للبايسبس والساعدين (مثل Pelican وبروتوكول الساعدين) واستجب مبكراً لأي ألم وتري."
    },
    {
      keys: ["دوبامين", "dopamine", "الشاشات", "النوم", "التعافي السلوكي", "الكحول", "ميلفين", "melvyn"],
      title: "هندسة التعافي السلوكي-العصبي (نموذج Melvyn)",
      simple: "التعامل مع التعافي كنظام حياة كامل خارج ساعات التمرين: جودة نوم عميقة، ضبط محفزات الدوبامين، تقليل الشاشات قبل النوم، والامتناع عن الكحول.",
      why: "مهارات القوة الثابتة تعتمد جوهرياً على كفاءة الجهاز العصبي المركزي (CNS)؛ قلة النوم أو الاستنزاف الذهني الرقمي يخفض الأداء العصبي حتى لو كانت العضلات سليمة.",
      athletes: "Melvyn في مقابلته المطولة بـ CALIVOLUTION PODCAST (الفصول 01:40:12 إلى 01:58:42)، والذي صعد إلى العالمية خلال عامين فقط.",
      tip: "إذا توقف تقدمك رغم انتظام تمرينك، راجع ساعات نومك وجودته وتعرضك للشاشات ليلاً قبل تغيير جدولك التدريبي."
    },
    {
      keys: ["maltese", "مالتيز", "victorian", "فيكتوريان", "rings", "حلقات", "front lever touch", "oahs"],
      title: "المهارات النخبوية القصوى (Maltese / Victorian / Rings / FL Touch)",
      simple: "ذروة القوة النسبية في Calisthenics: الـ Maltese هو ثبات أفقي بقبضة أوسع وذراعين منخفضتين قريباً من مستوى البار، الـ Victorian هو نظيره المقلوب للسحب (الوجه للأعلى)، وFront Lever Touch هو سحب الجذع لملامسة البار مع استقامة الجسم.",
      why: "تتطلب هذه المهارات روافع ميكانيكية بالغة القسوة وضغطاً هائلاً على أوتار البايسبس والصدر والكتف، وتزيد صعوبتها أضعافاً على الحلقات (Rings) لعدم استقرارها.",
      athletes: "Daï-Long Huynh وValentin OTZ (Maltese)، José López (أفضل Victorian في إسبانيا + FL Touch + OAHS)، Ryan Onizuka (30 FL Pull-Ups وVictorian)، وElie (نخبة الحلقات عالمياً).",
      tip: "لا تقترب من هذه المهارات قبل إتقان الأساسيات الكاملة (Full Planche / Full Front Lever نظيفين) مع برنامج تكييف أوتار طويل الأمد."
    },
    {
      keys: ["مقارنة", "الفرق", "فرنسا وإسبانيا", "المدرسة الفرنسية", "المدرسة الإسبانية"],
      title: "الفرق الجوهري بين المدرسة الفرنسية والمدرسة الإسبانية",
      simple: "فرنسا تمثل مختبرات فرق تخصصية (OTZ ← Neo Strength) تركز بشدة على OnlyStatic والميكانيكا العصبية ودمج الحديد، بينما إسبانيا تمثل نظاماً متعدد التخصصات (Tensión + Freestyle نسائي عالمي + Strength Endurance هندسي) تغذيه بطولات مفتوحة كبرى (SWUB وBarmania وTEI Cup).",
      why: "طبيعة البطولات المحلية والبيئة الاجتماعية تشكلان أسلوب البرمجة: الفرق المغلقة الفرنسية تدفع التخصص الدقيق في الثبات، والبطولات الإسبانية المتنوعة تنتج أبطالاً في التحمل والـ Freestyle والتوتر معاً.",
      athletes: "فرنسا: Valentin OTZ، Iliesse، Daï-Long، Nathan، Melvyn، Leevan، Onizuka، Elie. إسبانيا: Elfo SW، Javi Alés، Blanca Almohalla، Aina Moreno، José López، Javier Latorre، Víctor Bonillo.",
      tip: "أفضل ما يمكن تعلمه هو الدمج الذكي: خذ دقة الميكانيكا وضبط الشدة والتعافي العصبي من الفرنسيين، وخذ وضوح التخطيط الزمني (مثل الـ 7 أسابيع) وهندسة التحمل من الإسبان."
    },
    {
      keys: ["التحضير", "البطولات", "tapering", "7 أسابيع", "periodization", "التحقيب", "swub", "isn"],
      title: "التحقيب والتحضير للبطولات (Periodization & Competition Prep)",
      simple: "كيفية تعديل التدريب والغذاء والراحة قبل المنافسة للوصول إلى ذروة الأداء (Peak) دون إرهاق متراكم.",
      why: "تُظهر الدراسة ثلاثة أنماط واقعية: التحقيب المحدد بالأسابيع (خطة 7 أسابيع لـ Javi Alés)، التخصيص الغذائي والنفسي والأولويات (Iliesse Belasri)، وخفض الحمل المرن والجاهزية المستمرة (الجلسات الخفيفة لـ Onizuka وElie قبيل ISN، وصعود Leevan للمنصة دون تحضير خاص).",
      athletes: "Javi Alés (TEI CUP 7-Week Prep)، Iliesse Belasri (فصول التحضير والتغذية)، Blanca Almohalla (-1 semana)، وLeevan/Onizuka/Elie.",
      tip: "قبل أي اختبار أو بطولة بـ 5 إلى 7 أيام، خفّض الحجم التدريبي بشكل ملحوظ مع الإبقاء على لمسات سريعة وخفيفة من الشدة للحفاظ على الجاهزية العصبية (Tapering)."
    }
  ];

  // Clean HTML tags for searching
  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  }

  // Search full report for contextual snippets
  function findReportContext(query) {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const data = window.REPORT_DATA;
    const matches = [];
    const words = q.split(/\s+/).filter(w => w.length >= 2);

    function scoreText(text) {
      const lower = text.toLowerCase();
      let score = 0;
      if (lower.includes(q)) score += 10;
      words.forEach(w => {
        if (lower.includes(w)) score += 2;
      });
      return score;
    }

    // Search athletes
    data.athletes.forEach(a => {
      const fullText = `${a.nameAr} ${a.nameEn} ${a.specialty} ${a.summary} ` +
        a.sections.map(s => s.title + " " + stripHtml(s.content)).join(" ");
      const s = scoreText(fullText);
      if (s > 0) {
        matches.push({
          score: s,
          source: `ملف اللاعب: ${a.nameAr} (${a.countryLabel})`,
          snippet: a.summary.slice(0, 260) + (a.summary.length > 260 ? "..." : ""),
          jumpId: `athlete-${a.id}`
        });
      }
    });

    // Search disciplines
    data.disciplines.items.forEach(d => {
      const txt = d.title + " " + d.paragraphs.map(stripHtml).join(" ");
      const s = scoreText(txt);
      if (s > 0) {
        matches.push({
          score: s,
          source: `التحليل التخصصي: ${d.title}`,
          snippet: stripHtml(d.paragraphs[0]).slice(0, 260) + "...",
          jumpId: "sec-disciplines"
        });
      }
    });

    // Search fatigue & comparison & conclusions
    [
      { id: "sec-fatigue", name: "إدارة التعب والتحضير للبطولات", text: data.fatigueComp.paragraphs.map(stripHtml).join(" ") },
      { id: "sec-podcasts", name: "منظومة البودكاستات والحوارات", text: data.podcasts.paragraphs.map(stripHtml).join(" ") },
      { id: "sec-conclusions", name: "الخلاصة التطبيقية وفجوات البحث", text: data.conclusions.paragraphs.map(stripHtml).join(" ") }
    ].forEach(sec => {
      const s = scoreText(sec.text);
      if (s > 0) {
        matches.push({
          score: s,
          source: sec.name,
          snippet: sec.text.slice(0, 260) + "...",
          jumpId: sec.id
        });
      }
    });

    return matches.sort((a, b) => b.score - a.score).slice(0, 3);
  }

  // Offline smart explanation generator
  function generateOfflineExplanation(query) {
    const q = query.trim().toLowerCase();
    const matchedConcepts = [];

    KNOWLEDGE_BASE.forEach(item => {
      let score = 0;
      item.keys.forEach(k => {
        if (q.includes(k.toLowerCase()) || k.toLowerCase().includes(q)) {
          score += 5;
        }
      });
      if (item.title.toLowerCase().includes(q)) score += 6;
      if (score > 0) matchedConcepts.push({ score, item });
    });

    matchedConcepts.sort((a, b) => b.score - a.score);
    const contextMatches = findReportContext(query);

    let html = "";

    if (matchedConcepts.length > 0) {
      const top = matchedConcepts.slice(0, 2);
      top.forEach(({ item }) => {
        html += `
          <div class="ai-concept-card">
            <div class="ai-concept-title">💡 ${item.title}</div>
            <p><strong>الشرح المبسط:</strong> ${item.simple}</p>
            <p><strong>لماذا يهم برمجياً؟</strong> ${item.why}</p>
            <p><strong>من يطبقه في التقرير؟</strong> ${item.athletes}</p>
            <div class="ai-tip"><strong>🎯 كيف تستفيد منه عملياً:</strong> ${item.tip}</div>
          </div>
        `;
      });
    }

    if (contextMatches.length > 0) {
      html += `<div class="ai-context-block"><div class="ai-context-head">📌 مواضع مرتبطة مباشرة داخل التقرير:</div>`;
      contextMatches.forEach(m => {
        html += `
          <div class="ai-context-item" onclick="window.scrollToSection('${m.jumpId}')">
            <div class="ai-context-src">${m.source} <span>↗ انتقال</span></div>
            <p>${m.snippet}</p>
          </div>
        `;
      });
      html += `</div>`;
    }

    if (!html) {
      html = `
        <div class="ai-concept-card">
          <div class="ai-concept-title">🔍 تحليل النص المطلوب</div>
          <p>لم يطابق استفسارك مصطلحاً محدداً في القاموس الفوري المدمج، ولكن يمكنك:</p>
          <ul>
            <li>تجربة كتابة اسم مصطلح إنجليزي أو عربي (مثل: <code>Activation</code>، <code>GTG</code>، <code>TUT</code>، <code>OnlyStatic</code>، <code>Straddle</code>، <code>G.O.D SET</code>، <code>Pelican</code>، <code>Autoregulation</code>).</li>
            <li>أو كتابة اسم أي لاعب من الـ 17 (مثل: <em>فالنتان</em>، <em>ناثان</em>، <em>داي-لونغ</em>، <em>خافي أليس</em>، <em>إلفو</em>، <em>ميلفين</em>).</li>
            <li>أو تفعيل <strong>وضع Gemini AI المباشر</strong> من الأعلى بإدخال مفتاح API مجاني للحصول على شرح حي ومخصص لأي جملة أو سؤال مفتوح!</li>
          </ul>
        </div>
      `;
    }

    return html;
  }

  // Live Gemini API call (optional, uses user's own localStorage API key)
  async function generateGeminiExplanation(query, apiKey) {
    const contextMatches = findReportContext(query);
    const ctxText = contextMatches.map(m => `[${m.source}]: ${m.snippet}`).join("\n");

    const prompt = `أنت خبير متخصص في رياضة الكاليسثنكس (Calisthenics) وبرمجة تدريب المحترفين.
اشرح للطالب/الرياضي السؤال أو الفقرة التالية باللغة العربية الواضحة والعملية، مع إبقاء المصطلحات الفنية بالإنجليزية، وبناءً على تقرير تحليل محترفي فرنسا وإسبانيا.

السؤال أو النص المحدد من التقرير:
"""
${query}
"""

سياق ذو صلة من التقرير:
${ctxText || "التقرير يغطي 17 محترفاً من فرنسا وإسبانيا (Valentin OTZ, Iliesse, Daï-Long, Nathan Bosech, Leevan, Melvyn, Onizuka, Elie, Elfo SW, Javi Alés, Blanca, José López وغيرها)."}

قدّم الشرح منظماً في نقاط موجزة وواضحة:
1. المعنى ببساطة.
2. الأساس العلمي/البرمجي وراءه.
3. كيف يظهر في تجارب المحترفين بالتقرير.
4. نصيحة تطبيقية مباشرة للتدريب.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 1024 }
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`فشل الاتصال بـ Gemini API (كود ${res.status}). تأكد من صحة المفتاح. ${errBody.slice(0, 120)}`);
    }

    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("لم يتم استلام نص من Gemini API.");

    // Simple markdown formatting to HTML
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n\n+/g, "</p><p>")
      .replace(/\n/g, "<br>")
      .replace(/^/, "<div class='ai-live-answer'><div class='ai-live-badge'>✨ شرح حي عبر Gemini AI</div><p>")
      .replace(/$/, "</p></div>");
  }

  window.initAIExplainer = function () {
    const drawer = document.getElementById("aiDrawer");
    const openBtn = document.getElementById("openAiBtn");
    const closeBtn = document.getElementById("closeAiBtn");
    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    const messages = document.getElementById("aiMessages");
    const apiKeyInput = document.getElementById("geminiApiKey");
    const saveKeyBtn = document.getElementById("saveApiKeyBtn");
    const keyStatus = document.getElementById("apiKeyStatus");
    const floatingBtn = document.getElementById("selectionExplainBtn");

    // Load saved key
    const savedKey = localStorage.getItem("calisthenics_gemini_api_key") || "";
    if (savedKey) {
      apiKeyInput.value = savedKey;
      keyStatus.textContent = "✅ وضع Gemini AI المباشر مُفعّل (محفوظ محلياً في متصفحك فقط)";
      keyStatus.style.color = "#34d399";
    }

    saveKeyBtn.addEventListener("click", () => {
      const k = apiKeyInput.value.trim();
      if (k) {
        localStorage.setItem("calisthenics_gemini_api_key", k);
        keyStatus.textContent = "✅ تم حفظ المفتاح محلياً — سيتم استخدام Gemini AI للشرح الحي";
        keyStatus.style.color = "#34d399";
      } else {
        localStorage.removeItem("calisthenics_gemini_api_key");
        keyStatus.textContent = "ℹ️ تم مسح المفتاح — يعمل الآن الوضع الذكي المدمج بدون إنترنت";
        keyStatus.style.color = "#94a3b8";
      }
    });

    function openDrawer(prefillQuery) {
      drawer.classList.add("open");
      if (prefillQuery) {
        input.value = prefillQuery;
        handleAsk(prefillQuery);
      } else {
        input.focus();
      }
    }

    function closeDrawer() {
      drawer.classList.remove("open");
    }

    openBtn.addEventListener("click", () => openDrawer());
    closeBtn.addEventListener("click", closeDrawer);

    // Quick suggestion chips
    document.querySelectorAll(".ai-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.q;
        openDrawer(q);
      });
    });

    async function handleAsk(question) {
      const q = (question || input.value).trim();
      if (!q) return;
      input.value = "";

      // Append user bubble
      const userMsg = document.createElement("div");
      userMsg.className = "ai-msg user";
      userMsg.textContent = q;
      messages.appendChild(userMsg);

      // Append loading bubble
      const botMsg = document.createElement("div");
      botMsg.className = "ai-msg bot";
      botMsg.innerHTML = `<div class="ai-loading">جاري تحليل وشرح المفهوم...</div>`;
      messages.appendChild(botMsg);
      messages.scrollTop = messages.scrollHeight;

      const activeKey = (localStorage.getItem("calisthenics_gemini_api_key") || "").trim();
      if (activeKey) {
        try {
          const liveHtml = await generateGeminiExplanation(q, activeKey);
          botMsg.innerHTML = liveHtml;
        } catch (err) {
          botMsg.innerHTML = `<div class="ai-err">⚠️ ${err.message}<br>تم التحويل تلقائياً للشرح المدمج الفوري:</div>` + generateOfflineExplanation(q);
        }
      } else {
        // Slight delay for natural feel
        setTimeout(() => {
          botMsg.innerHTML = generateOfflineExplanation(q);
          messages.scrollTop = messages.scrollHeight;
        }, 180);
      }
      messages.scrollTop = messages.scrollHeight;
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      handleAsk();
    });

    // Highlight-to-explain floating tooltip
    let selectedTextCache = "";
    document.addEventListener("mouseup", (e) => {
      if (drawer.contains(e.target) || floatingBtn.contains(e.target)) return;
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : "";
      if (text.length >= 3 && text.length <= 500) {
        selectedTextCache = text;
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        floatingBtn.style.top = `${Math.max(12, rect.top + window.scrollY - 46)}px`;
        floatingBtn.style.left = `${Math.min(window.innerWidth - 220, Math.max(12, rect.left + rect.width / 2 - 95))}px`;
        floatingBtn.classList.add("visible");
      } else {
        floatingBtn.classList.remove("visible");
      }
    });

    floatingBtn.addEventListener("click", () => {
      floatingBtn.classList.remove("visible");
      if (selectedTextCache) {
        openDrawer(`اشرح لي هذا الجزء من التقرير: "${selectedTextCache}"`);
      }
    });

    // Expose globally
    window.askAIExplainer = openDrawer;
  };
})();
