/* =====================================================================
   Original Exam-Style Practice Pack (Prepared by Site — ZERO CSP!)
   Every single question is explicitly labeled: "سؤال مقترح — من إعداد الموقع"
   ===================================================================== */

window.QUESTIONS.push(
  /* --- Agents & PEAS --- */
  {
    id: "op-1", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 1)", topic: "agents",
    stem: "In a smart thermostat controlling room temperature, the heater relay that turns heating on/off is classified as:",
    options: ["Performance measure", "Sensor", "Actuator", "Environment"],
    answer: 2,
    explain: "الـ relay اللي بيشغّل أو يطفي السخان بينفّذ فعل ملموس على البيئة ⇒ Actuator. أما حساس الحرارة فهو Sensor."
  },
  {
    id: "op-2", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 1)", topic: "agents",
    stem: "What is the key difference between a rational agent and an omniscient agent?",
    options: [
      "A rational agent knows the actual outcome of every action before acting",
      "A rational agent maximizes expected performance given available percepts, while an omniscient agent knows the actual future outcomes",
      "An omniscient agent has no sensors",
      "A rational agent always acts randomly"
    ],
    answer: 1,
    explain: "الـ Rational agent بيختار أفضل قرار متاح بناءً على معلوماته الحالية (percepts). أما الـ Omniscient agent (المستحيل عملياً) بيعرف النتيجة المستقبلية الفعلية قبل ما يتصرف!"
  },
  {
    id: "op-3", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 1)", topic: "agents",
    stem: "Which agent type acts using condition-action rules based ONLY on the current percept, ignoring past history and future consequences?",
    options: ["Utility-based agent", "Goal-based agent", "Simple reflex agent", "Planning agent"],
    answer: 2,
    explain: "Simple Reflex Agent بيطبّق قاعدة (if condition then action) على الـ percept الحالي بس!"
  },

  /* --- Uninformed Search --- */
  {
    id: "op-4", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 2)", topic: "uninformed",
    stem: "In Depth-Limited Search (DLS), what is the difference between returning 'cutoff' and returning 'failure'?",
    options: [
      "Both mean no goal exists anywhere in the graph",
      "'cutoff' means no solution was found within depth limit ℓ (one might exist deeper), while 'failure' means the entire reachable space has no solution",
      "'failure' means memory ran out",
      "'cutoff' only occurs when the goal is at depth 0"
    ],
    answer: 1,
    explain: "الـ DLS ليه نوعين من عدم إيجاد الحل: cutoff (ممكن يكون فيه حل أعمق من الليمت ℓ)، و failure (مفيش حل نهائياً حتى لو مفيش ليمت)."
  },
  {
    id: "op-5", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 2)", topic: "uninformed",
    stem: "Which prerequisite is needed to run Bidirectional Search effectively?",
    options: [
      "An admissible heuristic function",
      "A clearly specified goal state and reversible/predecessor actions",
      "All edge weights must be negative",
      "An infinite branching factor"
    ],
    answer: 1,
    explain: "عشان تمشي من البداية للهدف ومن الهدف للبداية في نفس الوقت، لازم تعرف الـ goal state وتقدر تولّد الـ predecessors (الحركات العكسية)."
  },
  {
    id: "op-6", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 2)", topic: "uninformed",
    stem: "In a tree where every edge has cost 1, which search strategy is NOT guaranteed to be optimal?",
    options: ["Breadth-First Search (BFS)", "Uniform-Cost Search (UCS)", "Iterative Deepening Search (IDS)", "Depth-First Search (DFS)"],
    answer: 3,
    explain: "DFS بينزل لأعمق فرع أولاً فممكن يلاقي هدف على عمق 10 قبل هدف قريب على عمق 2 ⇒ مش Optimal ومش Complete!"
  },

  /* --- Informed Search & Heuristics --- */
  {
    id: "op-7", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 3)", topic: "informed",
    stem: "An edge from X to Y has cost c(X,Y) = 5, and h(Y) = 4. If a heuristic assigns h(X) = 10, is this heuristic consistent?",
    options: ["Yes, because 10 > 5 + 4", "No, because consistency requires h(X) ≤ c(X,Y) + h(Y) = 9", "Yes, because h(Y) ≤ h(X)", "Cannot tell without g(X)"],
    answer: 1,
    explain: "شرط الـ Consistency: h(X) ≤ c(X,Y) + h(Y) ⇒ 10 ≤ 5 + 4 = 9 ❌! إذن NOT Consistent."
  },
  {
    id: "op-8", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 3)", topic: "informed",
    stem: "During A* graph search, node C is already on the frontier with g = 9 (and h = 2, f = 11). Later, a cheaper path to C is discovered with g = 6. What should A* do?",
    options: [
      "Ignore the new path because C was already generated",
      "Terminate and return C immediately",
      "Replace C's frontier entry with g = 6 (so f = 8) and update its parent",
      "Average the two g values"
    ],
    answer: 2,
    explain: "لما نلاقي مسار أرخص لنفس النود وهي لسه في الـ frontier، لازم نحدّثها بالـ g الأقل (6) والـ parent الجديد عشان نضمن الـ optimality!"
  },
  {
    id: "op-9", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 3)", topic: "informed",
    stem: "Why can Greedy Best-First Search find a longer (non-optimal) path even when h(n) is admissible?",
    options: [
      "Because it ignores g(n), the cost already paid from the start",
      "Because it uses a FIFO queue",
      "Because it expands the deepest node first",
      "Because h(goal) must be negative"
    ],
    answer: 0,
    explain: "الـ Greedy بيبص لـ h(n) بس ويتجاهل التكلفة المقطوعة g(n)، فممكن يختار طريق طويل جداً في الأول لمجرد إن خطوته الجاية شكلها قريبة من الهدف."
  },

  /* --- Local Search & Hill Climbing --- */
  {
    id: "op-10", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 6)", topic: "local",
    stem: "Which hill-climbing variant generates successors randomly one by one and accepts the first successor that is better than the current state?",
    options: ["Steepest-ascent hill climbing", "First-choice hill climbing", "Stochastic hill climbing", "Random-restart hill climbing"],
    answer: 1,
    explain: "• First-choice: يولّد جيران عشوائياً وياخد أول واحد أحسن.\n• Stochastic: يختار عشوائياً من وسط كل الجيران الصاعدين.\n• Random-restart: يعيد التشغيل من حالة بداية عشوائية."
  },
  {
    id: "op-11", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 6)", topic: "local",
    stem: "What is the key difference between a 'shoulder' and a 'flat local maximum' in a hill-climbing landscape?",
    options: [
      "A shoulder allows a sideways move that can eventually lead uphill; a flat local maximum has no uphill exit",
      "A shoulder is always the global maximum",
      "A flat local maximum is strictly lower than all neighbors",
      "There is no difference between them"
    ],
    answer: 0,
    explain: "الاتنين مناطق مسطحة (plateaus)، لكن الـ Shoulder في طرفه طريق صاعد تقدر تطلع منه، أما الـ Flat local max فمقفول من كل الجهات."
  },

  /* --- Minimax & Alpha-Beta --- */
  {
    id: "op-12", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 4)", topic: "games",
    stem: "In Alpha-Beta pruning, which branch is NEVER pruned completely?",
    options: ["The rightmost branch", "The leftmost branch", "The middle branch", "Every branch can be pruned"],
    answer: 1,
    explain: "أول فرع على الشمال لازم يتفحص بالكامل عشان نطلع أول قيمة حقيقية لـ α و β نبدأ نقارن بيها باقي الشجرة!"
  },
  {
    id: "op-13", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 4)", topic: "games",
    stem: "A MAX node currently has α = 6, and it sits under a MIN ancestor with β = 5. What should Alpha-Beta pruning do?",
    options: [
      "Keep exploring all remaining children",
      "Prune the remaining children of this MAX node immediately (α ≥ β cutoff)",
      "Reset α to −∞",
      "Switch the MAX node to a MIN node"
    ],
    answer: 1,
    explain: "طالما α(6) ≥ β(5)، فالمنافس MIN اللي فوق مستحيل يختار الفرع ده أصلاً ⇒ نعمل cutoff فوراً ونشطب باقي الأبناء!"
  },
  {
    id: "op-14", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 4)", topic: "games",
    stem: "For a MIN node whose two MAX children have values (−5, −2) and (−1, −8), what value does MIN back up?",
    options: ["-2", "-5", "-1", "-8"],
    answer: 0,
    explain: "Child 1 (MAX) = max(−5, −2) = −2.\nChild 2 (MAX) = max(−1, −8) = −1.\nMIN = min(−2, −1) = −2! (انتبه: −2 أصغر من −1 لأن الاتنين سالب!)."
  },

  /* --- Genetic Algorithms --- */
  {
    id: "op-15", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 6)", topic: "ga",
    stem: "Given two parents P1 = 1011001 and P2 = 0100110, what are the offspring after TWO-POINT crossover with cut points after bit 2 and after bit 5?",
    options: ["1000101 and 0111010", "1010110 and 0101001", "1000110 and 0111001", "0100101 and 1011010"],
    answer: 0,
    explain: "نقسم بعد بت 2 وبعد بت 5:\nP1 = 10 | 110 | 01\nP2 = 01 | 001 | 10\nنبدّل الجزء الأوسط ⇒ Child 1 = 1000101، Child 2 = 0111010!"
  },
  {
    id: "op-16", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 6)", topic: "ga",
    stem: "What happens in a Genetic Algorithm if the mutation rate pm is set too high (e.g., 0.8)?",
    options: [
      "It converges instantly to the global optimum",
      "It degenerates into nearly random search and destroys good solutions",
      "It becomes identical to elitism",
      "It skips the fitness evaluation step"
    ],
    answer: 1,
    explain: "نسبة الـ mutation لازم تكون صغيرة جداً (مثلاً 0.001 – 0.05)؛ لو زادت أوي بتخرّب الكروموسومات الكويسة وتقلب الخوارزمية لبحث عشوائي!"
  },

  /* --- Propositional Logic --- */
  {
    id: "op-17", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 7)", topic: "logic",
    stem: "By contraposition, the logical sentence (P ⇒ Q) is always equivalent to:",
    options: ["Q ⇒ P", "¬P ⇒ ¬Q", "¬Q ⇒ ¬P", "P ∧ ¬Q"],
    answer: 2,
    explain: "المعكوس المنطقي (Contrapositive): اعكس الاتجاه وانفِ الطرفين ⇒ (P ⇒ Q) ≡ (¬Q ⇒ ¬P)!"
  },
  {
    id: "op-18", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 7)", topic: "logic",
    stem: "In the Wumpus World, if the agent receives NO breeze in square [1,1] (i.e., ¬B1,1), which statement is entailed?",
    options: ["P1,2 ∨ P2,1", "¬P1,2 ∧ ¬P2,1", "P1,1 is a pit", "Gold is in [1,2]"],
    answer: 1,
    explain: "بما إن B1,1 ⇔ (P1,2 ∨ P2,1)، فعدم وجود نسيم ¬B1,1 معناه مفيش حفرة لا في [1,2] ولا في [2,1] ⇒ ¬P1,2 ∧ ¬P2,1!"
  },

  /* --- ML, KNN & Metrics --- */
  {
    id: "op-19", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 8)", topic: "ml",
    stem: "In an email spam filter, moving an important real email into the spam folder is a:",
    options: ["True Positive (TP)", "True Negative (TN)", "False Positive (FP)", "False Negative (FN)"],
    answer: 2,
    explain: "في فلتر السبام، الـ Positive class هي (Spam). فلو إيميل حقيقي (Actual Negative) اتصنّف سبام (Predicted Positive)، ده False Positive (FP) وده الأخطر في السبام!"
  },
  {
    id: "op-20", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | محاكاة فاينل (Lec 8)", topic: "ml",
    stem: "In a 3-class classification task, the F1 scores for the three classes are 0.75, 0.86, and 0.40. What is the Macro-F1 score?",
    options: ["0.75", "0.67", "0.86", "0.40"],
    answer: 1,
    explain: "Macro-F1 هو متوسط الـ F1 لكل الفئات: (0.75 + 0.86 + 0.40) / 3 = 2.01 / 3 = 0.67 (مثال السلايد بالضبط!)."
  },

  /* ===================================================================
     3 ORIGINAL EXAM-STYLE ESSAYS (with auto-checked numeric inputs!)
     =================================================================== */
  {
    id: "op-e1", type: "essay", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | مقالي محاكاة فاينل (Minimax & Alpha-Beta)", topic: "games", marks: 8,
    stem: "Consider a 2-ply game tree where Root A is MAX with three MIN children B, C, and D:\n• Leaves under B: (4, 2, 7)\n• Leaves under C: (1, 8, 9)\n• Leaves under D: (5, -1, 3)\n\na) Find the minimax values of B, C, D, and Root A.\nb) Which move should MAX choose?\nc) Trace Alpha-Beta pruning left-to-right and list every pruned leaf.",
    calcFields: [
      { id: "b", label: "Node B (MIN)", answer: 2, tol: 0 },
      { id: "c", label: "Node C (MIN)", answer: 1, tol: 0 },
      { id: "d", label: "Node D (MIN)", answer: -1, tol: 0 },
      { id: "a", label: "Root A (MAX)", answer: 2, tol: 0 }
    ],
    solutionHtml: `
      <pre>a) Minimax values:
   B = min(4, 2, 7)  = 2
   C = min(1, 8, 9)  = 1
   D = min(5, -1, 3) = -1
   Root A = max(2, 1, -1) = 2

b) MAX chooses move A → B (value 2).

c) Alpha-Beta Pruning (left-to-right):
   1. Start Root A: α = -∞, β = +∞.
   2. Evaluate B completely: 4, 2, 7 → B = 2. Root updates α = 2.
   3. Enter C (MIN): read leaf 1 → β(C) = 1.
      Since β(1) ≤ α(2) → CUTOFF! Prune leaves 8 and 9!
   4. Enter D (MIN): read leaf 5 → β(D) = 5 (5 > 2, continue).
      Read leaf -1 → β(D) = -1.
      Since β(-1) ≤ α(2) → CUTOFF! Prune leaf 3!
   ⇒ Total pruned leaves: 8, 9 (under C) and 3 (under D).</pre>
    `
  },
  {
    id: "op-e2", type: "essay", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | مقالي محاكاة فاينل (CNF & Resolution)", topic: "logic", marks: 8,
    stem: "Consider the Knowledge Base (KB):\nP ⇒ Q ,  Q ⇒ (R ∨ S) ,  ¬S ,  P\n\na) Convert all sentences to CNF.\nb) Prove that KB ⊨ R using Resolution by contradiction.",
    solutionHtml: `
      <pre>a) CNF Clauses:
   C1: ¬P ∨ Q
   C2: ¬Q ∨ R ∨ S
   C3: ¬S
   C4: P

b) Resolution by contradiction (add negated query C5: ¬R):
   1. Resolve C4 [P]          &amp; C1 [¬P ∨ Q]       ⇒  C6: Q
   2. Resolve C6 [Q]          &amp; C2 [¬Q ∨ R ∨ S]   ⇒  C7: R ∨ S
   3. Resolve C7 [R ∨ S]      &amp; C3 [¬S]           ⇒  C8: R
   4. Resolve C8 [R]          &amp; C5 [¬R]           ⇒  □ (Empty Clause / Contradiction!)

   ⇒ Therefore, KB ∧ ¬R is unsatisfiable, so KB ⊨ R! ✅</pre>
    `
  },
  {
    id: "op-e3", type: "essay", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع | مقالي محاكاة فاينل (Confusion Matrix)", topic: "ml", marks: 6,
    stem: "A medical screening model was tested on 200 patients (Positive = Sick, Negative = Healthy):\nTP = 18, FN = 2, FP = 10, TN = 170.\n\nCalculate Accuracy, Precision, Recall, and F1 score, then briefly explain why Accuracy alone can be misleading here.",
    calcFields: [
      { id: "acc", label: "Accuracy (0–1)", answer: 0.94, tol: 0.005 },
      { id: "prec", label: "Precision (0–1)", answer: 0.6429, tol: 0.005 },
      { id: "rec", label: "Recall (0–1)", answer: 0.9, tol: 0.005 },
      { id: "f1", label: "F1 Score (0–1)", answer: 0.75, tol: 0.005 }
    ],
    solutionHtml: `
      <pre>Accuracy  = (18 + 170) / 200 = 188 / 200 = 0.9400 (94%)
Precision = 18 / (18 + 10)   = 18 / 28   = 0.6429 (64.29%)
Recall    = 18 / (18 + 2)    = 18 / 20   = 0.9000 (90%)
F1 Score  = 2 × (0.6429 × 0.90) / (0.6429 + 0.90) = 0.7500 (75%)</pre>
      <p><b>ليه الـ Accuracy (94%) مضلّلة هنا؟</b> لأن البيانات غير متوازنة (180 سليم مقابل 20 مريض فقط!). فلو موديل غبي قال لكل الناس «سليم» هيجيب <code>180/200 = 90%</code> Accuracy بس هيفوّت كل المرضى! عشان كده في الطب بنبص للـ <b>Recall</b> و <b>F1</b>.</p>
    `
  }
);
