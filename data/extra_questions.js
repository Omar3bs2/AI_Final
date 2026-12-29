/* =====================================================================
   Extra Questions:
   - Cyber Security Midterm 19/11/2026 (Dr. Noha Yehia, 30 MCQs)
   - Fall 2024/2025 Final missing MCQs (from 61-page PDF)
   - Revision Lecture Exam A* Essay (Q4, 8 marks) + KNN MCQs
   - Fall 2024/2025 Midterm 27/11/2024 Essays (Q1, Q1A, Q2, Q3)
   - High-yield Revision Sheet (61-page PDF) unique MCQs
   ===================================================================== */

window.SOURCES.push(
  { id: "cyb-nov26", label: "ميدترم سايبر 19/11/2026", short: "ميدترم سايبر نوفمبر 26", cls: "src-cyb-mid", desc: "امتحان الميدترم الكامل — برنامج Cyber Security (د. نهى يحيى) — 30 سؤال MCQ + جراف + شجرة بقيم سالبة + TSP Hill Climbing." },
  { id: "rev-exam", label: "امتحان محاضرة المراجعة (PDF)", short: "امتحان المراجعة", cls: "src-fall-final", desc: "الامتحان المحلول في محاضرة المراجعة (تم تخطي س19–21 للمحاضرة الخامسة الملغية) — شامل A* و KNN MCQs." },
  { id: "fall24-mid", label: "ميدترم حكومي 27/11/2024 (مقالي)", short: "ميدترم حكومي 24", cls: "src-med-mid", desc: "4 أسئلة مقالية محلولة من ميدترم Fall 2024/2025 (PEAS، DFS & UCS، A*، شجرة Minimax 3 فروع)." },
  { id: "sheet61", label: "شيت المراجعة (61 صفحة) — أسئلة إضافية", short: "شيت 61 صفحة", cls: "src-original", desc: "أهم الأسئلة الإضافية الفريدة من شيت الطالب (Part 2 + إعداد الطالب) على المحاضرات 1–8 (ليست من امتحانات د. نهى)." }
);

window.QUESTIONS.push(
  /* ===================================================================
     A) CYBER SECURITY MIDTERM — 19/11/2026 (Q1–Q30)
     =================================================================== */
  {
    id: "cn-1", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س1", topic: "agents",
    stem: "For an autonomous hospital robot, which PEAS item is a performance measure?",
    options: ["The robot camera", "Number of medications delivered correctly", "Hospital corridors", "Motorized wheels"],
    answer: 1,
    explain: "عدد الأدوية اللي اتوصّلت بشكل صحيح هو مقياس جودة الأداء (Performance measure). الكاميرا = Sensor، الممرات = Environment، العجلات = Actuators."
  },
  {
    id: "cn-2", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س2", topic: "agents",
    stem: "In a self-driving ambulance, a LiDAR scanner is classified as which PEAS component?",
    options: ["Actuator", "Performance measure", "Sensor", "Environment"],
    answer: 2,
    explain: "الـ LiDAR بيمسح المحيط ويجمع مسافات وأبعاد ⇒ Sensor."
  },
  {
    id: "cn-3", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س3", topic: "agents",
    stem: "A robot navigating among moving patients and staff operates in an environment that is:",
    options: ["Static", "Dynamic", "Fully observable by definition", "Episodic by definition"],
    answer: 1,
    explain: "لأن المرضى والموظفين بيتحركوا والروبوت بيفكر ويتحرك ⇒ Dynamic."
  },
  {
    id: "cn-4", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س4", topic: "agents",
    stem: "An agent independently classifies each scanned X-ray without previous images affecting later decisions operates in a ............ environment:",
    options: ["Sequential", "Dynamic", "Episodic", "Multi-agent"],
    answer: 2,
    explain: "كلمة independently و بدون تأثير الصور السابقة على التالية ⇒ Episodic."
  },
  {
    id: "cn-5", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س5", topic: "agents",
    stem: "The deterministic environment is one in which................:",
    options: ["The agent receives no percepts", "Probability guides the next state", "The environment cannot change randomly", "The next state depends only on the current state and action"],
    answer: 3,
    explain: "نفس التعريف الحرفي المتكرر في كل امتحانات د. نهى!"
  },
  {
    id: "cn-6", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س6", topic: "uninformed",
    stem: "The ............ search can find the best depth limit by gradually increasing it until a goal is found.",
    options: ["Depth-limited search", "Iterative deepening search", "Depth-first search", "Bidirectional search"],
    answer: 1,
    explain: "Iterative Deepening Search (IDS) بيزوّد الليمت تدريجياً: 0, 1, 2, ..."
  },
  {
    id: "cn-7", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س7", topic: "uninformed",
    stem: "Which algorithm uses a FIFO frontier so the shallowest discovered node is expanded first?",
    options: ["Breadth-first search", "Depth-first search", "Greedy search", "Hill climbing"],
    answer: 0,
    explain: "FIFO Queue + shallowest node first = Breadth-First Search (BFS)."
  },
  {
    id: "cn-8", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س8", topic: "informed",
    stem: "Which search selects a node using only h(n)?",
    options: ["A* search", "Uniform-cost", "Iterative deepening", "Greedy best-first"],
    answer: 3,
    explain: "Greedy Best-First بيستخدم f(n) = h(n) فقط."
  },
  {
    id: "cn-9", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س9", topic: "informed",
    stem: "Which expression gives the A* priority value for a node n?",
    options: ["f(n)=h(n)-g(n)", "f(n)=g(n)+h(n)", "f(n)=g(n)×h(n)", "f(n)=g(n) only"],
    answer: 1,
    explain: "f(n) = g(n) + h(n)."
  },
  {
    id: "cn-10", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س10", topic: "uninformed",
    stem: "............ means that the algorithm is guaranteed to find the best solution.",
    options: ["Completeness", "Optimality", "Efficiency", "Complexity"],
    answer: 1,
    explain: "ضمان إيجاد «أفضل» حل = Optimality (إنما ضمان إيجاد «أي» حل لو موجود = Completeness)."
  },
  {
    id: "cn-11", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س11", topic: "uninformed", kind: "expansion",
    stem: "Using DFS from S with successors considered alphabetically, what is the order of visits until G is reached?",
    diagram: { fn: "cyberNovGraph", caption: "جراف ميدترم سايبر 19/11/2026 (S → G)" },
    options: ["S, B, D, G", "S, A, D, G", "S, A, C, F, G", "S, A, C, D, G"],
    answer: 2,
    explain: "DFS بالترتيب الأبجدي: S → A → C → F → G مباشرة!"
  },
  {
    id: "cn-12", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س12", topic: "uninformed", kind: "expansion",
    stem: "Using depth limited with a limit of 2, what is the order of visited nodes? Assume S is at depth 0.",
    diagram: { fn: "cyberNovGraph" },
    options: ["S, A, C, F, G", "S, B, D, F, G", "S, A, B, C, D, E", "S, A, C, D, B, E"],
    answer: 3,
    explain: "DFS بليمت 2 (S عند depth 0):\n• S(0) → A(1) → C(2, نقف!) → D(2, نقف!)\n• نرجع لـ S → B(1) → (D اتزارت خلاص) → E(2, نقف!).\nالترتيب: S, A, C, D, B, E."
  },
  {
    id: "cn-13", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س13", topic: "informed", kind: "path",
    stem: "Using greedy best-first search from S, which sequence of nodes is selected until G?",
    diagram: { fn: "cyberNovGraph" },
    options: ["S, B, E, G", "S, A, C, F, G", "S, B, D, F, G", "S, A, D, G"],
    answer: 0,
    explain: "Greedy بأقل h(n):\n• S → A(h=8), B(h=6) ⇒ نختار B!\n• B → D(h=4), E(h=3) ⇒ نختار E!\n• E → G(h=0)!\nالترتيب: S, B, E, G."
  },
  {
    id: "cn-14", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س14", topic: "informed",
    stem: "What is the total path cost using greedy best-first algorithm?",
    diagram: { fn: "cyberNovGraph" },
    options: ["A", "12", "11", "D"],
    answer: 1,
    explain: "مسار Greedy هو S → B → E → G: التكلفة = 5 + 4 + 3 = 12! (مش أمثل، لأن S→A→C→F→G تكلفته 11!)."
  },
  {
    id: "cn-15", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س15", topic: "informed",
    stem: "After expanding S, what are the A* f-values of its newly generated children A and B?",
    diagram: { fn: "cyberNovGraph" },
    options: ["f(A)=8, f(B)=6", "f(A)=10, f(B)=11", "f(A)=2, f(B)=5", "f(A)=12, f(B)=10"],
    answer: 1,
    explain: "f(A) = g(A) + h(A) = 2 + 8 = 10.\nf(B) = g(B) + h(B) = 5 + 6 = 11."
  },
  {
    id: "cn-16", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س16", topic: "informed",
    stem: "Using A* search, which node will be expanded immediately after node A?",
    diagram: { fn: "cyberNovGraph" },
    options: ["C", "D", "B", "E"],
    answer: 0,
    explain: "بعد ما نوسّع A(g=2)، نضيف أبناءها:\n• C: g = 2+3 = 5, h = 5 ⇒ f(C) = 10!\n• D: g = 2+6 = 8, h = 4 ⇒ f(D) = 12.\n• ومعانا B في الـ frontier عند f(B) = 11.\nأصغر قيمة هي C(10)!"
  },
  {
    id: "cn-17", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س17", topic: "informed", kind: "expansion",
    stem: "Using A*, with ties in f broken alphabetically, what is the order of visited nodes up to G?",
    diagram: { fn: "cyberNovGraph" },
    options: ["S, A, B, C, D, F, G", "S, B, D, F, G", "S, A, C, F, G", "S, A, B, E, G"],
    answer: 0,
    explain: "تتبع A* رياضياً:\n1) S(10) → A(10), B(11)\n2) A(10) → C(10), D(12)\n3) C(10) → F(9+2=11)\n4) الآن تعادل f=11: B(11), F(11)! أبجدياً نخرج B(11) → D(7+4=11), E(9+3=12)\n5) تعادل D(11), F(11) → D(11) → F(11) → G(11)!\nإذن الترتيب الرياضي الدقيق: S, A, C, B, D, F, G (أقرب اختيار في الورقة هو a حيث بدّلت B و C في الترتيب، بينما c هو المسار النهائي فقط!)."
  },
  {
    id: "cn-18", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س18", topic: "informed", kind: "path",
    stem: "Using A* search, which sequence of nodes is selected until G? (Final Path)",
    diagram: { fn: "cyberNovGraph" },
    options: ["S → B → D → F → G", "S → A → D → G", "S → A → C → F → G", "S → B → E → G"],
    answer: 2,
    explain: "المسار الأمثل (Final Path): S → A → C → F → G بتكلفة 2 + 3 + 4 + 2 = 11!"
  },
  {
    id: "cn-19", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س19", topic: "informed",
    stem: "Replace ONLY h(B) with 7 (all other h-values unchanged). For node B, the heuristic is:",
    diagram: { fn: "cyberNovGraph" },
    options: ["Admissible and consistent", "Admissible but not consistent", "Consistent but not admissible", "Neither admissible nor consistent"],
    answer: 1,
    explain: "• h*(B) = min(B→D→F→G = 2+3+2 = 7, B→E→G = 4+3 = 7) = 7.\n• h(B) = 7 ≤ h*(B) = 7 ⇒ Admissible! ✅\n• فحص Consistency على سهم B→D: h(B) ≤ c(B,D) + h(D) ⇒ 7 ≤ 2 + 4 = 6 ❌ (غلط!)\n⇒ Admissible but NOT consistent!"
  },
  {
    id: "cn-20", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س20", topic: "informed",
    stem: "Replace ONLY h(C) with 7 (all other h-values unchanged). For node C, the heuristic is:",
    diagram: { fn: "cyberNovGraph" },
    options: ["Admissible and consistent", "Admissible but not consistent", "Consistent but not admissible", "Neither admissible nor consistent"],
    answer: 3,
    explain: "• h*(C) = C→F→G = 4 + 2 = 6.\n• h(C) = 7 > 6 ⇒ NOT Admissible! ❌\n• وطالما مش admissible يبقى أكيد NOT Consistent كمان (7 > 4 + 2 = 6) ❌\n⇒ Neither admissible nor consistent!"
  },
  {
    id: "cn-21", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س21", topic: "games",
    stem: "Game tree (Root A=MAX, next MIN, then MAX, left-to-right).\nUsing minimax, what is the value of MAX node D?",
    diagram: { fn: "cyberNovGameTree", args: [false], caption: "شجرة ميدترم سايبر 19/11/2026 (قيم سالبة!)" },
    options: ["-4", "0", "-9", "4"],
    answer: 1,
    explain: "أبناء D هم: -4, 0, -9. وبما إن D مستوى MAX ⇒ D = max(-4, 0, -9) = 0 (انتبه للإشارات السالبة!)."
  },
  {
    id: "cn-22", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س22", topic: "games",
    stem: "Using minimax, what is the value of MIN node C?",
    diagram: { fn: "cyberNovGameTree", args: [false] },
    options: ["-3", "-7", "8", "5"],
    answer: 0,
    explain: "تحت C: F = max(-7, -4, -3) = -3، و G = max(2, 8, 5) = 8.\nإذن C (MIN) = min(-3, 8) = -3."
  },
  {
    id: "cn-23", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س23", topic: "games",
    stem: "Using minimax, what is the value of the root MAX node A?",
    diagram: { fn: "cyberNovGameTree", args: [false] },
    options: ["6", "-9", "0", "8"],
    answer: 2,
    explain: "B = min(D=0, E=5) = 0. C = -3.\nالجذر A (MAX) = max(0, -3) = 0."
  },
  {
    id: "cn-24", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س24", topic: "games",
    stem: "Using Alpha-Beta pruning (left to right), which leaf nodes will be pruned in subtree B?",
    diagram: { fn: "cyberNovGameTree", args: [true], caption: "الشجرة بعد الحل الكامل وتقليم Alpha-Beta" },
    options: ["0 and -9", "5, -7 and 3", "3", "-7 and 3"],
    answer: 3,
    explain: "نخلص D = 0 ⇒ β(B) = 0.\nندخل E (MAX) ونقرأ أول ورقة = 5 ⇒ α(E) = 5 ≥ β(B) = 0!\nفوراً نشطب باقي أوراق E وهي: -7 و 3!"
  },
  {
    id: "cn-25", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س25", topic: "games",
    stem: "Using Alpha-Beta pruning (left to right), which leaf nodes will be pruned in subtree C?",
    diagram: { fn: "cyberNovGameTree", args: [true] },
    options: ["-4 and -3", "2, 5 and 8", "-3", "8 and 5"],
    answer: 1,
    explain: "بعد فرع B=0 ⇒ α(A) = 0.\nندخل C (MIN) ونقيّم F = max(-7, -4, -3) = -3 ⇒ β(C) = -3.\nبما إن β(-3) ≤ α(0) ⇒ نعمل Cutoff ونقصّ فرع G بالكامل (أوراق 2 و 8 و 5)!"
  },
  {
    id: "cn-26", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س26", topic: "local",
    stem: "Standard hill climbing stops when:",
    options: ["It finds any unvisited state", "No neighboring state has a higher value", "The root node is reached", "Every state in the space has been evaluated"],
    answer: 1,
    explain: "بيقف أول ما يلاقي إن مفيش ولا neighbor قيمته أعلى من الحالية."
  },
  {
    id: "cn-27", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س27", topic: "local",
    stem: "A plateau in the hill-climbing search landscape is a region where:",
    options: ["All states have different evaluations", "Neighboring states have equal evaluation values", "Only one global maximum is present", "Path costs are always zero"],
    answer: 1,
    explain: "نفس السؤال المتكرر في كل الامتحانات!"
  },
  {
    id: "cn-28", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س28", topic: "local",
    stem: "Which of the following is NOT a variant of the Hill-Climbing algorithm?",
    options: ["Steepest-first", "Random-restart", "Stochastic", "First-choice"],
    answer: 0,
    explain: "في سلايدات د. نهى الأنواع التلاتة هي: Stochastic، First-choice، و Random-restart (والأساسي Steepest-ascent مش Steepest-first!)."
  },
  {
    id: "cn-29", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س29", topic: "local",
    stem: "Hill climbing may fail to reach the global maximum because it:",
    options: ["Must store all explored paths", "Always explores every possible successor chain", "Automatically backtracks to every branch", "May stop at a local maximum without considering distant states"],
    answer: 3,
    explain: "لأنه بيبص للجيران المباشرين فقط ومابيسمحش بحركة لتحت أو backtracking."
  },
  {
    id: "cn-30", type: "mcq", source: "cyb-nov26", sourceRef: "ميدترم سايبر 19/11/2026 — د. نهى | س30", topic: "local",
    stem: "Given the TSP graph below, the initial route is 2 → 3 → 4 → 1 (cost 26). Using Hill-Climbing, which route will be selected in the next step?",
    diagram: { fn: "cyberNovTsp", caption: "جراف TSP — ميدترم سايبر 19/11/2026 (دورة مغلقة)" },
    options: ["3 → 2 → 4 → 1", "2 → 3 → 1 → 4", "1 → 3 → 4 → 2", "2 → 4 → 3 → 1"],
    answer: 3,
    explain: "نحسب تكلفة كل دورة مغلقة:\n• البداية 2→3→4→1→2: 13+8+1+4 = 26\n• (a) 3→2→4→1→3: 13+9+1+2 = 25\n• (b) 2→3→1→4→2: 13+2+1+9 = 25\n• (d) 2→4→3→1→2: 9+8+2+4 = 23 (تبديل مدينتين متجاورتين 3 و 4!)\n(ملحوظة: (c) 1→3→4→2→1 هي نفس الدورة العكسية بتكلفة 23، لكن (d) هي الـ adjacent swap المباشر للـ route الابتدائي)."
  },

  /* ===================================================================
     B) MISSING MCQs FROM FALL 2024/2025 FINAL (found in 61-page PDF)
     =================================================================== */
  {
    id: "fall-q4-14", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-14", topic: "logic",
    stem: "A knowledge-based agent includes a knowledge base and ............",
    options: ["an inference system", "a search system", "a location system", "an approval system"],
    answer: 0,
    explain: "أي KB Agent بيتكون من جزئين أساسيين: Knowledge Base (KB) + Inference Engine/System."
  },
  {
    id: "fall-q4-15", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-15", topic: "ml",
    stem: "To predict continuous values, ............ can be used as a machine learning model.",
    options: ["Classification", "Regression", "Clustering", "None of the mentioned"],
    answer: 1,
    explain: "القيم الرقمية المستمرة ⇒ Regression."
  },
  {
    id: "fall-q4-16", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-16", topic: "local",
    stem: "Hill-Climbing often gets stuck for:",
    options: ["Local maxima or minima", "Shoulders", "Plateaux", "All of the mentioned"],
    answer: 3,
    explain: "التلاتة (local maxima/minima، shoulders، plateaux) بيوقفوا الـ Hill Climbing!"
  },
  {
    id: "fall-q4-17", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-17", topic: "ml",
    stem: "Which type of machine learning requires labeled data?",
    options: ["Unsupervised", "Reinforcement", "Supervised", "Semi-supervised"],
    answer: 2,
    explain: "Supervised Learning بيعتمد على بيانات مُعنونة (labeled)."
  },
  {
    id: "fall-q4-19", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-19", topic: "ml",
    stem: "............ is a type of ML in which the agent interacts with an environment and learns through rewards or penalties.",
    options: ["Supervised", "Unsupervised", "Reinforcement", "Semi-supervised"],
    answer: 2,
    explain: "Reinforcement Learning."
  },
  {
    id: "fall-q4-20", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-20", topic: "agents",
    stem: "............ are observations that allow the agent to infer the world state.",
    options: ["Performance measure", "Actuators", "Environment", "Sensors"],
    answer: 3,
    explain: "Sensors."
  },
  {
    id: "fall-q4-22", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-22", topic: "ml",
    stem: "What is the main goal of a classification model?",
    options: ["To predict continuous values", "To assign labels to categories", "To reduce dimensionality", "To group similar points into clusters"],
    answer: 1,
    explain: "تحديد الفئة / التصنيف (discrete class label) هو هدف الـ Classification."
  },
  {
    id: "fall-q4-23", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-23", topic: "ml",
    stem: "In binary classification, what is a false positive?",
    options: ["Correctly predicting negative", "Predicting positive when it is actually negative", "Correctly predicting positive", "Predicting negative when it is actually positive"],
    answer: 1,
    explain: "توقّع Positive بينما الحقيقة Negative."
  },
  {
    id: "fall-q4-25", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-25", topic: "uninformed",
    stem: "............ determines how much memory is needed to perform the search.",
    options: ["Completeness", "Optimality", "Time complexity", "Space complexity"],
    answer: 3,
    explain: "Space complexity."
  },

  /* ===================================================================
     C) REVISION LECTURE EXAM (9-page PDF — Q18->Q22 skipped Lec 5!)
     =================================================================== */
  {
    id: "rev-q25", type: "mcq", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — د. نهى | س25 (بعد تخطي س19–21)", topic: "logic",
    stem: "The expression (A ⇒ B) is equivalent to:",
    options: ["B ∧ A", "¬A ∨ B", "B ∧ ¬A", "¬B ∨ A"],
    answer: 1,
    explain: "قاعدة إزالة الاستلزام (Implication Elimination): (A ⇒ B) ≡ (¬A ∨ B)!"
  },
  {
    id: "rev-q37", type: "mcq", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — د. نهى | س37 (KNN)", topic: "knn",
    stem: "Student S = (8, 3.2). What is the Euclidean distance between S (8, 3.2) and (2, 2.4)?",
    options: ["√(36 + 0.64)", "√(36 + 0.16)", "√(64 + 0.64)", "√(64 + 0.16)"],
    answer: 0,
    explain: "(8 − 2)² = 6² = 36، و (3.2 − 2.4)² = (0.8)² = 0.64 ⇒ √(36 + 0.64)."
  },
  {
    id: "rev-q38", type: "mcq", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — د. نهى | س38 (KNN)", topic: "knn",
    stem: "Student S = (8, 3.2). What is the distance between S (8, 3.2) and (6, 3.0)?",
    options: ["√(2 + 0.04)", "√(4 + 0.16)", "√(4 + 0.04)", "√(2 + 0.16)"],
    answer: 2,
    explain: "(8 − 6)² = 4، و (3.2 − 3.0)² = 0.04 ⇒ √(4 + 0.04)."
  },
  {
    id: "rev-q39", type: "mcq", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — د. نهى | س39 (KNN)", topic: "knn",
    stem: "Student S = (8, 3.2). What is the distance between S (8, 3.2) and (10, 3.6)?",
    options: ["√(4 + 0.04)", "√(4 + 0.16)", "√(2 + 0.16)", "√(2 + 0.04)"],
    answer: 1,
    explain: "(8 − 10)² = 4، و (3.2 − 3.6)² = 0.16 ⇒ √(4 + 0.16)."
  },
  {
    id: "rev-q40", type: "mcq", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — د. نهى | س40 (KNN)", topic: "knn",
    stem: "Student S = (8, 3.2). What is the distance between S (8, 3.2) and (9, 2.8)?",
    options: ["√(0 + 0.04)", "√(1 + 0.04)", "√(0 + 0.16)", "√(1 + 0.16)"],
    answer: 3,
    explain: "(8 − 9)² = 1، و (3.2 − 2.8)² = 0.16 ⇒ √(1 + 0.16)."
  },
  {
    id: "rev-e4", type: "essay", source: "rev-exam", sourceRef: "امتحان محاضرة المراجعة — س4 (A* Search — 8 درجات)", topic: "informed", marks: 8,
    stem: "Use A* to find the shortest path from S to G. Trace step by step (Frontier & Explored), then give the cost and the path. Break ties alphabetically.",
    diagram: { fn: "revisionAstarGraph", caption: "جراف A* — امتحان محاضرة المراجعة (Q4)" },
    calcFields: [{ id: "cost", label: "Optimal Path Cost", answer: 6, tol: 0 }],
    solutionHtml: `
      <div class="data-table-wrap"><table class="exam-table">
        <thead><tr><th>Iteration</th><th>Frontier: node(g+h=f, parent)</th><th>Explored</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>S(0+5=5)</td><td>—</td><td>Expand S: add A(1+3=4), G(10+0=10)</td></tr>
          <tr><td>2</td><td>A(4, S), G(10, S)</td><td>S</td><td>Expand A: add B(3+4=7), C(2+2=4)</td></tr>
          <tr><td>3</td><td>C(4, A), B(7, A), G(10, S)</td><td>S, A</td><td>Expand C: add D(5+6=11); update G to 6+0=6!</td></tr>
          <tr><td>4</td><td>G(6, C), B(7, A), D(11, C)</td><td>S, A, C</td><td>G is dequeued → STOP!</td></tr>
        </tbody>
      </table></div>
      <p><b>Final Path:</b> <code>S → A → C → G</code> | <b>Total Cost:</b> <code>1 + 1 + 4 = 6</code> ✅</p>
    `,
    trick: "لاحظ في الخطوة 3: لما فتحنا C، حدّثنا تكلفة G من 10 إلى 6! وده سبب إننا مبنوقفش لما نشوف G أول مرة في الخطوة 1!"
  },

  /* ===================================================================
     D) FALL 2024/2025 MIDTERM (27/11/2024) — 4 REAL ESSAYS (from 61-page PDF)
     =================================================================== */
  {
    id: "fm24-e1", type: "essay", source: "fall24-mid", sourceRef: "ميدترم حكومي 27/11/2024 — د. نهى | س1 (4 درجات)", topic: "agents", marks: 4,
    stem: "For the agent Autonomous Taxi:\n(1) Give the PEAS description.\n(2) Give the characteristics of its task environment.",
    solutionHtml: `
      <ul>
        <li><b>P (Performance):</b> safe, fast, legal, comfortable trip, maximize profits.</li>
        <li><b>E (Environment):</b> roads, other traffic, pedestrians, customers.</li>
        <li><b>A (Actuators):</b> steering wheel, accelerator, brake, signal, horn.</li>
        <li><b>S (Sensors):</b> cameras, LiDAR, speedometer, GPS, odometer, engine sensors.</li>
      </ul>
      <div class="data-table-wrap"><table class="exam-table">
        <thead><tr><th>Observable</th><th>Agents</th><th>Deterministic</th><th>Episodic</th><th>Static</th><th>Discrete</th></tr></thead>
        <tbody><tr><td>Partially</td><td>Multi</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td></tr></tbody>
      </table></div>
    `
  },
  {
    id: "fm24-e1a", type: "essay", source: "fall24-mid", sourceRef: "ميدترم حكومي 27/11/2024 — د. نهى | س1A (6 درجات)", topic: "uninformed", marks: 6,
    stem: "Show how DFS and Uniform Cost Search find a solution from S to G; give the frontier and explored lists (ties alphabetical).",
    diagram: { fn: "fall24MidQ1Graph", caption: "جراف ميدترم حكومي 27/11/2024 (Q1A)" },
    calcFields: [{ id: "ucscost", label: "UCS Optimal Cost", answer: 13, tol: 0 }],
    solutionHtml: `
      <p><b>DFS (Expansion &amp; Path: <code>S, A, D, E, G</code>):</b></p>
      <pre>1) Frontier: [S]               | Explored: —
2) Frontier: [A, B, C]         | Explored: S
3) Frontier: [D, E, G, B, C]   | Explored: S, A
4) Frontier: [E, G, B, C]      | Explored: S, A, D
5) Frontier: [G, B, C]         | Explored: S, A, D, E
6) Frontier: [B, C]            | Explored: S, A, D, E, G  (Goal!)</pre>
      <p><b>UCS (Expansion: <code>S, B, A, D, C, E, G</code> | Final Path: <code>S → C → G</code>, Cost = 13):</b></p>
      <pre>1) Frontier: [S0]                    | Explored: —
2) Frontier: [B1, A3, C8]            | Explored: S
3) Frontier: [A3, C8, G21]           | Explored: S, B
4) Frontier: [D6, C8, E10, G18]      | Explored: S, B, A
5) Frontier: [C8, E10, G18]          | Explored: S, B, A, D
6) Frontier: [E10, G13]              | Explored: S, B, A, D, C
7) Frontier: [G13]                   | Explored: S, B, A, D, C, E
8) Frontier: []                      | Explored: S, B, A, D, C, E, G (Cost=13!)</pre>
    `
  },
  {
    id: "fm24-e2", type: "essay", source: "fall24-mid", sourceRef: "ميدترم حكومي 27/11/2024 — د. نهى | س2 (6 درجات)", topic: "informed", marks: 6,
    stem: "Find the shortest path from S to G using A*. Trace step by step, give the cost and path (alphabetical ties).",
    diagram: { fn: "fall24MidQ2Graph", caption: "جراف ميدترم حكومي 27/11/2024 (Q2)" },
    calcFields: [{ id: "acost", label: "A* Optimal Cost", answer: 8, tol: 0 }],
    solutionHtml: `
      <pre>it | Frontier (f)    | Explored
0  | S6              | —
1  | A6, B7          | S
2  | B7, C9          | S, A
3  | C8, D9.5        | S, A, B       (C via B: g=4, h=4, f=8!)
4  | E8, D8.5        | S, A, B, C    (D via C: g=5, h=3.5, f=8.5!)
5  | D8.5, G9        | S, A, B, C, E (G via E: g=9, h=0, f=9)
6  | F8, G9          | S, A, B, C, E, D
7  | G8              | S, A, B, C, E, D, F  (G via F: g=8!)
8  | —               | S, A, B, C, E, D, F, G (Goal!)</pre>
      <p><b>Final Path:</b> <code>S → B → C → D → F → G</code> | <b>Total Cost:</b> <code>3 + 1 + 1 + 2 + 1 = 8</code> ✅</p>
    `
  },

  /* ===================================================================
     E) HIGH-YIELD UNIQUE MCQs FROM 61-PAGE SHEET (clearly tagged!)
     =================================================================== */
  {
    id: "sh-1", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 1 | تدريب (ليس من امتحان)", topic: "agents",
    stem: "Which pair of capabilities is added in the Total Turing Test?",
    options: ["Computer vision and robotics", "NLP and knowledge representation", "Automated reasoning and machine learning", "Machine learning and NLP"],
    answer: 0,
    explain: "الـ Total Turing Test بيضيف الجوانب الفيزيائية: Computer Vision + Robotics."
  },
  {
    id: "sh-2", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 1 | تدريب (ليس من امتحان)", topic: "agents",
    stem: "In Searle's Chinese Room argument, the position that a machine only simulates the ability to understand Chinese is called:",
    options: ["Total AI", "Weak AI", "Rational AI", "Strong AI"],
    answer: 1,
    explain: "Weak AI = محاكاة الذكاء فقط بدون فهم حقيقي. Strong AI = فهم ووعي حقيقي."
  },
  {
    id: "sh-3", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 1 | تدريب (ليس من امتحان)", topic: "agents",
    stem: "Chess played with a clock is classified as:",
    options: ["Semi-dynamic", "Episodic", "Fully dynamic", "Fully static"],
    answer: 0,
    explain: "الرقعة نفسها مبتتغيرش لكن الـ performance score (الوقت المتبقي) بيتغير ⇒ Semi-dynamic!"
  },
  {
    id: "sh-4", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 1 | تدريب (ليس من امتحان)", topic: "agents",
    stem: "Whether the rules of the environment (transition model and rewards) are known is strictly a property of:",
    options: ["The number of agents", "The physical environment itself", "The size of the state space", "The agent's state of knowledge"],
    answer: 3,
    explain: "Known / Unknown خاصية مرتبطة بـ «معرفة الـ agent نفسه» مش بالبيئة الفيزيائية."
  },
  {
    id: "sh-5", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 1 | تدريب (ليس من امتحان)", topic: "agents",
    stem: "Which of the following is an example of an interface agent?",
    options: ["A warehouse robot", "A part-picking robot", "A recommender system", "An autonomous taxi"],
    answer: 2,
    explain: "الـ Interface agents برامج بدون جسم فيزيائي زي أنظمة التوصية والمساعدين الشخصيين."
  },
  {
    id: "sh-6", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 2 | تدريب (ليس من امتحان)", topic: "uninformed",
    stem: "Which of the following is NOT part of the formal definition of a search problem?",
    options: ["Path cost", "Initial state", "Heuristic function", "Transition model"],
    answer: 2,
    explain: "الـ Heuristic function معلومة إضافية بنستخدمها في الـ Informed search فقط ومش جزء من التعريف الرسمي للمسألة."
  },
  {
    id: "sh-7", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 2 | تدريب (ليس من امتحان)", topic: "uninformed",
    stem: "In the search tree below (start S, goal G), Iterative Deepening runs DLS with ℓ = 0, 1, 2, 3. Total nodes visited (counting repeats) until G is found:",
    diagram: { fn: "sheetSearchTree", caption: "شجرة البحث — شيت 61 صفحة (ص15)" },
    options: ["18", "14", "10", "19"],
    answer: 3,
    explain: "ℓ=0: S (1)\nℓ=1: S, A, B, C (4)\nℓ=2: S, A, D, E, B, F, C, H, I (9)\nℓ=3: S, A, D, E, G (5)\nالمجموع: 1 + 4 + 9 + 5 = 19!"
  },
  {
    id: "sh-8", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 2 | تدريب (ليس من امتحان)", topic: "uninformed",
    stem: "Using uniform-cost search on the search tree above (start S, goal G), what is the sequence of visited nodes?",
    diagram: { fn: "sheetSearchTree" },
    options: ["S, B, C, A, H, D, F, I, E, G", "S, B, F, C, H, I, A, D, E, G", "S, B, C, A, D, F, H, I, E, G", "S, A, B, C, D, E, F, H, I, G"],
    answer: 0,
    explain: "حسب g(n): S(0), B(1), C(3), A(4), H(5), D(6), F(7), I(8), E(9), G(11)!"
  },
  {
    id: "sh-9", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 3 | تدريب (ليس من امتحان)", topic: "informed",
    stem: "In the 8-puzzle below, what are h1 (number of misplaced tiles) and h2 (sum of Manhattan distances) for the start state?",
    diagram: { fn: "eightPuzzlePair", caption: "8-Puzzle — شيت 61 صفحة (ص25)" },
    options: ["h1 = 4, h2 = 5", "h1 = 5, h2 = 6", "h1 = 3, h2 = 4", "h1 = 4, h2 = 7"],
    answer: 0,
    explain: "• Misplaced tiles: البلاطات 2، 8، 1، 6 في غير مكانها (المربع الفاضي لا يُحسب!) ⇒ h1 = 4.\n• Manhattan distances: (2: 1)، (8: 2)، (1: 1)، (6: 1) ⇒ المجموع h2 = 1 + 2 + 1 + 1 = 5!"
  },
  {
    id: "sh-10", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 3 | تدريب (ليس من امتحان)", topic: "informed",
    stem: "If h(n) = 0 for every node, A* behaves exactly like:",
    options: ["Depth-first search", "Hill climbing", "Uniform-cost search", "Greedy best-first"],
    answer: 2,
    explain: "f(n) = g(n) + 0 = g(n) ⇒ ده بالضبط Uniform-Cost Search!"
  },
  {
    id: "sh-11", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 4 | تدريب (ليس من امتحان)", topic: "games",
    stem: "Time and space complexity of Minimax are respectively:",
    options: ["O(bᵐ) and O(bᵐ)", "O(m^b) and O(b·m)", "O(bᵐ) and O(b·m)", "O(b·m) and O(bᵐ)"],
    answer: 2,
    explain: "Minimax بيشتغل زي DFS: الوقت O(bᵐ) والذاكرة O(b·m)."
  },
  {
    id: "sh-12", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 4 | تدريب (ليس من امتحان)", topic: "games",
    stem: "MAX root with two MIN children: B has leaves (4, 6) and C has leaves (3, 9). Which leaf is pruned by alpha-beta (left to right)?",
    options: ["3", "No leaf is pruned", "6", "9"],
    answer: 3,
    explain: "B = min(4,6) = 4 ⇒ α(Root) = 4. ندخل C ونقرأ 3 ⇒ β(C) = 3 ≤ α(4) ⇒ نشطب 9!"
  },
  {
    id: "sh-13", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 6 | تدريب (ليس من امتحان)", topic: "local",
    stem: "In the landscape below, the flat area B (upward progress still possible) is a:",
    diagram: { fn: "sheetLandscape", caption: "Hill Climbing Landscape — شيت 61 صفحة (ص43)" },
    options: ["Shoulder", "Flat local maximum", "Local maximum", "Global maximum"],
    answer: 0,
    explain: "المنطقة المستوية اللي لسه ممكن تطلع فوق منها اسمها Shoulder!"
  },
  {
    id: "sh-14", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 6 | تدريب (ليس من امتحان)", topic: "local",
    stem: "In the 4-queens state below, h = number of attacking pairs (same row or diagonal). What is h?",
    diagram: { fn: "fourQueensBoard", caption: "4-Queens — شيت 61 صفحة (ص43)" },
    options: ["4", "2", "3", "1"],
    answer: 1,
    explain: "الملكتين في الصف r2 (c1 و c3) بيضربوا بعض = 1.\nالملكة في (r2, c3) و (r4, c1) مفيش، إنما (r1, c4) و (r2, c3) على نفس القُطر = 1!\nالمجموع h = 2!"
  },
  {
    id: "sh-15", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 6 | تدريب (ليس من امتحان)", topic: "local",
    stem: "TSP graph below: start tour 1-3-2-4 (cost 22), neighbors by swapping adjacent cities, minimize cost. First move is to:",
    diagram: { fn: "sheetTspGraph", caption: "TSP — شيت 61 صفحة (ص44)" },
    options: ["Stay at 1-3-2-4", "3-1-2-4, cost 18", "1-3-4-2, cost 18", "1-2-3-4, cost 14"],
    answer: 3,
    explain: "تبديل 3 و 2 يدينا 1-2-3-4: التكلفة 3 + 4 + 2 + 5 = 14 (أقل تكلفة!)."
  },
  {
    id: "sh-16", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 6 | تدريب (ليس من امتحان)", topic: "ga",
    stem: "For F(x) = 15x − x², the fitness of chromosome 0110 is:",
    options: ["50", "56", "36", "54"],
    answer: 3,
    explain: "0110 بالثنائي = 4 + 2 = 6. بالتعويض: F(6) = 15(6) − 6² = 90 − 36 = 54!"
  },
  {
    id: "sh-17", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 7 | تدريب (ليس من امتحان)", topic: "logic",
    stem: "With 7 proposition symbols, the number of models to enumerate in a truth table is:",
    options: ["14", "128", "64", "49"],
    answer: 1,
    explain: "عدد الصفوف = 2ⁿ = 2⁷ = 128!"
  },
  {
    id: "sh-18", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 7 | تدريب (ليس من امتحان)", topic: "logic",
    stem: "In terms of model sets, KB ⊨ α means:",
    options: ["M(KB) ∩ M(α) = ∅", "M(KB) = ∅", "M(α) ⊆ M(KB)", "M(KB) ⊆ M(α)"],
    answer: 3,
    explain: "كل عالم/نموذج بيكون فيه KB صحيح لازم α تكون صحيحة فيه ⇒ M(KB) ⊆ M(α)!"
  },
  {
    id: "sh-19", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 7 | تدريب (ليس من امتحان)", topic: "logic",
    stem: "Which sentence is already in CNF?",
    options: ["¬(A ∧ B)", "(A ∨ ¬B) ∧ (B ∨ C)", "(A ∧ B) ∨ C", "A ⇒ (B ∨ C)"],
    answer: 1,
    explain: "CNF = AND بين أقواس OR من literals فقط ⇒ (A ∨ ¬B) ∧ (B ∨ C)!"
  },
  {
    id: "sh-20", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 7 | تدريب (ليس من امتحان)", topic: "logic",
    stem: "Resolving (A ∨ B) with (¬B ∨ C) gives:",
    options: ["A ∨ C", "B ∨ C", "the empty clause", "A ∧ C"],
    answer: 0,
    explain: "نشطب المتعاكسين B و ¬B وتبقى A ∨ C."
  },
  {
    id: "sh-21", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 8 | تدريب (ليس من امتحان)", topic: "ml",
    stem: "TP = 40, TN = 30, FP = 20, FN = 10. What are Accuracy, Precision, and Recall?",
    options: ["0.70, 0.67, 0.80", "0.80, 0.70, 0.67", "0.57, 0.60, 0.80", "0.70, 0.80, 0.67"],
    answer: 0,
    explain: "Total = 100.\n• Acc = (40+30)/100 = 0.70\n• Prec = 40/(40+20) = 40/60 = 0.67\n• Rec = 40/(40+10) = 40/50 = 0.80"
  },
  {
    id: "sh-22", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 8 | تدريب (ليس من امتحان)", topic: "ml",
    stem: "If Precision = 0.5 and Recall = 1.0, what is the F1-score?",
    options: ["0.50", "0.67", "1.50", "0.75"],
    answer: 1,
    explain: "F1 = 2 × (0.5 × 1.0) / (0.5 + 1.0) = 1.0 / 1.5 ≈ 0.67!"
  },
  {
    id: "sh-23", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 8 | تدريب (ليس من امتحان)", topic: "ml",
    stem: "For a classification problem with 4 classes, the confusion matrix size is:",
    options: ["2 × 2", "4 × 2", "4 × 4", "1 × 4"],
    answer: 2,
    explain: "مصفوفة الالتباس دايماً N × N حيث N عدد الفئات ⇒ 4 × 4!"
  },
  {
    id: "sh-24", type: "mcq", source: "sheet61", sourceRef: "شيت 61 صفحة — محاضرة 8 | تدريب (ليس من امتحان)", topic: "knn",
    stem: "The Euclidean distance between (1, 2) and (4, 6) is:",
    options: ["3.5", "25", "5", "7"],
    answer: 2,
    explain: "√((4−1)² + (6−2)²) = √(9 + 16) = √25 = 5!"
  }
);
