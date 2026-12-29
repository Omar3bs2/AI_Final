/* =====================================================================
   Dr. Noha Yehia's Exam Tricks, Cheat Sheets & Interactive Demo Traces
   ===================================================================== */

window.DEMO_TRACES = {
  astar: {
    name: "A* Search — f(n) = g(n) + h(n)",
    finalPath: "S → B → E → G (cost = 11)",
    pathEdges: ["S->B", "B->E", "E->G"],
    steps: [
      { active: "S", visited: ["S"], frontier: "B(f=9), C(f=11), D(f=17)", text: "نبدأ بـ S (g=0, h=9). نولّد أبناءها: B(2+7=9)، C(1+10=11)، D(10+7=17)." },
      { active: "B", visited: ["S","B"], frontier: "E(f=10), C(f=11), D(f=17)", text: "أقل f هي B(9) فنخرجها ونولّد E(g=9, h=1, f=10)." },
      { active: "E", visited: ["S","B","E"], frontier: "C(f=11), F(f=11), G(f=11), D(f=17)", text: "نخرج E(10) ونولّد F(10+1=11) و G(11+0=11). تساوي 3 نودز عند f=11!" },
      { active: "C", visited: ["S","B","E","C"], frontier: "F(f=11), G(f=11), D(f=17)", text: "بالترتيب الأبجدي نخرج C(11) الأول! (حتى لو G موجودة في الـ frontier!)" },
      { active: "F", visited: ["S","B","E","C","F"], frontier: "G(f=11), D(f=17)", text: "نخرج F(11) تاني نود أبجدياً. مسارها إلى G يكلف 13 (أغلى من 11)." },
      { active: "G", visited: ["S","B","E","C","F","G"], frontier: "D(f=17)", path: ["S","B","E","G"], text: "أخيراً نخرج Goal G(11)! لاحظ الفرق: Visit Order = SBECFG، لكن Final Path = SBEG فقط!" }
    ]
  },
  ucs: {
    name: "Uniform-Cost Search — g(n)",
    finalPath: "S → B → E → G (cost = 11)",
    pathEdges: ["S->B", "B->E", "E->G"],
    steps: [
      { active: "S", visited: ["S"], frontier: "C(1), B(2), D(10)", text: "نخرج S(0) ونضيف أبناءها مرتّبين بأقل g(n)." },
      { active: "C", visited: ["S","C"], frontier: "B(2), D(10), G(16)", text: "نخرج C(1) ونضيف G(16). لا نتوقف لأننا لسه ما عملناش pop للـ Goal!" },
      { active: "B", visited: ["S","C","B"], frontier: "E(9), D(10), G(16)", text: "نخرج B(2) ونضيف E(9)." },
      { active: "E", visited: ["S","C","B","E"], frontier: "D(10), F(10), G(11)", text: "نخرج E(9) ونضيف F(10) ونحدّث G إلى (11)." },
      { active: "D", visited: ["S","C","B","E","D"], frontier: "F(10), G(11)", text: "تساوي D(10) و F(10) — أبجدياً نخرج D الأول." },
      { active: "F", visited: ["S","C","B","E","D","F"], frontier: "G(11)", text: "نخرج F(10)." },
      { active: "G", visited: ["S","C","B","E","D","F","G"], frontier: "—", path: ["S","B","E","G"], text: "نخرج G(11)! Visit Order = SCBEDFG (كل اللي اتفحص) vs Final Path = SBEG!" }
    ]
  },
  dfs: {
    name: "Depth-First Search (Alphabetical)",
    finalPath: "S → B → E → F → G (cost = 13)",
    pathEdges: ["S->B", "B->E", "E->F", "F->G"],
    steps: [
      { active: "S", visited: ["S"], frontier: "Stack: [B, C, D]", text: "نبدأ بـ S وندخل أول ابن أبجدياً (B)." },
      { active: "B", visited: ["S","B"], frontier: "Stack: [E, C, D]", text: "من B نكمّل لتحت إلى E." },
      { active: "E", visited: ["S","B","E"], frontier: "Stack: [F, G, C, D]", text: "عند E فيه F و G — أبجدياً لازم ندخل F الأول!" },
      { active: "F", visited: ["S","B","E","F"], frontier: "Stack: [G, C, D]", text: "من F ندخل G (الهدف)." },
      { active: "G", visited: ["S","B","E","F","G"], frontier: "—", path: ["S","B","E","F","G"], text: "وصلنا G! هنا Visit Order = Final Path = SBEFG لأن مفيش backtracking حصل." }
    ]
  },
  greedy: {
    name: "Greedy Best-First — h(n)",
    finalPath: "S → B → E → G (cost = 11)",
    pathEdges: ["S->B", "B->E", "E->G"],
    steps: [
      { active: "S", visited: ["S"], frontier: "B(h=7), D(h=7), C(h=10)", text: "تساوي B(7) و D(7) — أبجدياً نختار B." },
      { active: "B", visited: ["S","B"], frontier: "E(h=1), D(h=7), C(h=10)", text: "من B نولّد E(h=1) وهي الأصغر فوراً." },
      { active: "E", visited: ["S","B","E"], frontier: "G(h=0), F(h=1), D(h=7), C(h=10)", text: "من E نولّد G(h=0) و F(h=1)." },
      { active: "G", visited: ["S","B","E","G"], frontier: "F(h=1), D(h=7), C(h=10)", path: ["S","B","E","G"], text: "نخرج G(0) فوراً! هنا Visit Order = Final Path = SBEG." }
    ]
  }
};

window.TRICK_CARDS = [
  {
    badge: "Search", badgeCls: "src-med-mid",
    title: "📐 Admissible vs Consistent (الفرق في سطر!)",
    formula: "Admissible: h(n) ≤ h*(n)\nConsistent: h(u) ≤ c(u, v) + h(v)",
    body: `<ul>
      <li><b>h*(n)</b> = أقل تكلفة حقيقية من n للـ Goal (احسبها لكل نود الأول!).</li>
      <li><b>Consistent ⇒ Admissible</b> دايماً، لكن العكس مش دايماً صح!</li>
      <li>في امتحان الميدترم د. نهى غيّرت رقم واحد فقط (<code>h(B)=3</code> → <code>h(B)=1</code>) فحولت الإجابة من Consistent إلى Not Consistent!</li>
      <li>Goal لازم يكون <code>h(G) = 0</code>.</li>
    </ul>`
  },
  {
    badge: "Games", badgeCls: "src-cyb-mid",
    title: "✂️ Alpha-Beta Pruning بدون ما تغلط",
    formula: "MAX updates α = max(α, v)\nMIN updates β = min(β, v)\nCutoff when β ≤ α (or α ≥ β)",
    body: `<ul>
      <li>ابدأ دايماً من الجذر بـ <code>α = -∞, β = +∞</code>.</li>
      <li>الأب بيبعت <b>α و β لتحت</b>، والابن بيرجّع <b>قيمته لفوق</b>.</li>
      <li>أول ما تشوف <b>فرع MIN</b> لاقى رقم أقل من أو يساوي <code>α</code> بتاع أبوه الـ MAX ⇒ <b>اشطب باقي إخواته!</b></li>
      <li>في فاينل 2025: وضّح في الرسم هل شطبت عند المساواة (α = β = 8) عشان تاخد الدرجة الكاملة.</li>
    </ul>`
  },
  {
    badge: "ML Metrics", badgeCls: "src-spring-final",
    title: "📊 Confusion Matrix (انتبه لترتيب الأعمدة!)",
    formula: "Acc = (TP+TN)/N  |  Prec = TP/(TP+FP)\nRec = TP/(TP+FN) |  F1 = 2PR/(P+R)",
    body: `<ul>
      <li><b>الفخ المتكرر:</b> أحياناً د. نهى تحط عمود <code>NO</code> على الشمال، وأحياناً <code>Positive</code> على الشمال!</li>
      <li><b>حيلة سريعة للـ Precision vs Recall:</b><br />
        • <b>P</b>recision ⇒ يبدأ بـ P ⇒ في المقام <b>FP</b> (Predicted Positive).<br />
        • <b>R</b>ecall ⇒ الحقيقي (Real) ⇒ في المقام <b>FN</b> (Actual Positive).</li>
      <li>لو سأل عن "عدم تفويت مريض": عايز <b>Recall</b> عالي!</li>
    </ul>`
  },
  {
    badge: "Logic", badgeCls: "src-fall-final",
    title: "🧠 تحويل CNF و Resolution في 4 خطوات",
    formula: "P ⇒ Q  ≡  ¬P ∨ Q\n¬(A ∨ B) ≡ ¬A ∧ ¬B   |   ¬(A ∧ B) ≡ ¬A ∨ ¬B",
    body: `<ul>
      <li>1) شيل <code>⇔</code> وحوّلها لـ <code>(A⇒B) ∧ (B⇒A)</code>.</li>
      <li>2) شيل <code>⇒</code> وحوّلها لـ <code>¬left ∨ right</code>.</li>
      <li>3) دخل النفي جوّا الأقواس بـ De Morgan.</li>
      <li>4) وزّع الـ <code>∨</code> على الـ <code>∧</code> عشان تفصل كل Clause لوحدها.</li>
      <li><b>لإثبات KB ⊨ Q:</b> حطّ <b>¬Q</b> في الـ clauses واعمل Resolution لحد ما توصل لـ <b>□ (Empty Clause)</b>!</li>
    </ul>`
  },
  {
    badge: "CSP", badgeCls: "src-med-mid",
    title: "🧩 اختصارات CSP السريعة",
    formula: "Variable: MRV → Degree\nValue: LCV   |   Propagate: Forward Checking / AC-3",
    body: `<ul>
      <li><b>Backtracking Search:</b> الخوارزمية الأساسية غير الموجّهة لحل الـ CSP.</li>
      <li><b>MRV:</b> يختار المتغير ذو أصغر domain (أقل قيم متبقية).</li>
      <li><b>Degree Heuristic:</b> يختار المتغير المرتبط بأكبر عدد قيود مع متغيرات غير معيّنة.</li>
      <li><b>LCV:</b> يختار القيمة اللي بتستبعد أقل خيارات من الجيران.</li>
      <li><b>Forward Checking:</b> بيشطب القيم المتعارضة فوراً من domains المتغيرات المجاورة.</li>
    </ul>`
  },
  {
    badge: "GA", badgeCls: "src-fall-final",
    title: "🧬 Genetic Algorithms (الترتيب والمصطلحات)",
    formula: "Fitness → Selection → Crossover → Mutation",
    body: `<ul>
      <li><b>Roulette Wheel</b> = طريقة <b>Selection</b> (بنسبة fitnessᵢ / Σfitness).</li>
      <li><b>Crossover</b> = دمج جينات أبوين لإنتاج أبناء.</li>
      <li><b>Mutation</b> = تغيير عشوائي صغير للحفاظ على التنوع ومنع الوقوع في local optimum.</li>
      <li><b>Elitism</b> = نسخ أفضل الأفراد كما هم للجيل القادم بدون تعديل.</li>
    </ul>`
  },
  {
    badge: "KNN", badgeCls: "src-spring-final",
    title: "📏 خطوات حل مسألة KNN المقالية",
    formula: "d = √((x₁ − x₂)² + (y₁ − y₂)²)",
    body: `<ul>
      <li>1) احسب المسافة بين النقطة الجديدة وكل صف في الجدول (سيب خطوة الجذر واضحة عشان الدرجات!).</li>
      <li>2) رتّب الصفوف من <b>الأصغر مسافة</b> للأكبر.</li>
      <li>3) عند <code>K = 1</code>: خد تصنيف أقرب صف واحد فقط.</li>
      <li>4) عند <code>K = 3</code>: خد أقرب 3 صفوف وصوّت للأغلبية (Majority Vote).</li>
    </ul>`
  },
  {
    badge: "معلومة محاضرة", badgeCls: "src-note",
    title: "🚫 تنبيه المحاضرة الخامسة الملغية",
    formula: "Revision Lecture: Q18  ⟶  Q22 (skipped Q19–Q21)",
    body: `<ul>
      <li>في تسجيل محاضرة المراجعة د. نهى عدّت من سؤال 18 إلى 22 مباشرة لأن الأسئلة اللي في النص كانت على <b>المحاضرة الخامسة الملغية</b>.</li>
      <li>ركز في المراجعة على: Agents/PEAS، Uninformed &amp; Informed Search، Local Search/Hill Climbing، Minimax/Alpha-Beta، CSP، GA، Propositional Logic/Resolution، ML Basics/Confusion Matrix، KNN.</li>
    </ul>`
  }
];
