/* =====================================================================
   Complete Question Bank — Dr. Noha Yehia AI Exams + Practice PDF + Original
   Every question has an explicit source tag, topic, answer, and Egyptian Arabic explanation.
   ===================================================================== */

window.SOURCES = [
  { id: "med-mid", label: "ميدترم ميديكل 24/11/2025", short: "ميدترم ميديكل 25", cls: "src-med-mid", desc: "امتحان الميدترم الكامل — برنامج Medical Informatics (د. نهى يحيى) — 30 سؤال MCQ + جراف وشجرة ومثلث consistency." },
  { id: "cyb-mid", label: "ميدترم سايبر 20/04/2026", short: "ميدترم سايبر 26", cls: "src-cyb-mid", desc: "امتحان الميدترم الكامل — برنامج Cyber Security (د. نهى يحيى) — 30 سؤال MCQ + جراف + شجرة 4 مستويات." },
  { id: "fall-final", label: "فاينل حكومي 12/01/2025", short: "فاينل حكومي 25", cls: "src-fall-final", desc: "فاينل Fall 2024/2025 — جامعة بني سويف (د. نهى يحيى) — 4 أسئلة مقالية + 13 سؤال MCQ." },
  { id: "spring-final", label: "فاينل أهلية سايبر 03/06/2026", short: "فاينل أهلية 26", cls: "src-spring-final", desc: "فاينل Spring 2025/2026 CS361 — جامعة بني سويف الأهلية (د. نهى يحيى) — 40 سؤال MCQ + سؤالي مقالي." },
  { id: "pdf-quiz", label: "بنك PDF — Search, Agents & Games", short: "بنك أسئلة PDF", cls: "src-pdf", desc: "20 سؤال MCQ مع الإجابة النموذجية من ملف المراجعة المرفق." },
  { id: "original", label: "سؤال مقترح — من إعداد الموقع", short: "سؤال مقترح", cls: "src-original", desc: "أسئلة إضافية لمحاكاة الفاينل تغطي باقي الأفكار المتوقعة (GA, CSP, Logic, Search, ML)." }
];

window.TOPICS = [
  { id: "agents", label: "Agents & PEAS" },
  { id: "uninformed", label: "Uninformed Search" },
  { id: "informed", label: "Informed Search & Heuristics" },
  { id: "local", label: "Local Search & Hill Climbing" },
  { id: "games", label: "Minimax & Alpha-Beta" },
  { id: "csp", label: "CSP" },
  { id: "ga", label: "Genetic Algorithms" },
  { id: "logic", label: "Propositional Logic & Resolution" },
  { id: "ml", label: "ML Basics & Confusion Matrix" },
  { id: "knn", label: "KNN" }
];

window.QUESTIONS = [
  /* ===================================================================
     1) MEDICAL INFORMATICS MIDTERM — 24/11/2025 (Q1–Q30)
     =================================================================== */
  {
    id: "med-1", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س1", topic: "agents",
    stem: "In a PEAS description for a vacuum drone that cleans ceilings, the Performance measure would include:",
    options: ["Number of walls detected", "Amount of dust removed per minute", "Battery model", "Height of the ceiling"],
    answer: 1,
    explain: "الـ Performance Measure هي المقياس اللي بنحكم بيه على نجاح الـ agent. فكمية التراب اللي اتشالت في الدقيقة هي مقياس للأداء فعلاً، إنما موديل البطارية وارتفاع السقف مش مقاييس نجاح.",
    trick: "Performance Measure = حاجة بتقيس «الأداء والجودة» زي الدقة، السرعة، النظافة، الأمان، استهلاك الطاقة."
  },
  {
    id: "med-2", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س2", topic: "agents",
    stem: "In a delivery drone, which PEAS component represents the GPS receiver?",
    options: ["Performance Measure", "Environment", "Actuators", "Sensors"],
    answer: 3,
    explain: "الـ GPS receiver بيستقبل معلومات عن الموقع ويدخلها للـ agent (percepts)، فده أكيد Sensors. الحاجة اللي بتحرك الدرون (زي المراوح) هي Actuators.",
    trick: "أي جهاز «بيقيس أو بيستقبل أو بيشوف» = Sensor. أي حاجة «بتنفّذ حركة أو فعل» = Actuator."
  },
  {
    id: "med-3", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س3", topic: "agents",
    stem: "A vacuum-cleaner robot operating while people walk around is typically a ............ environment.",
    options: ["Static", "Deterministic", "Dynamic", "Episodic"],
    answer: 2,
    explain: "لأن الناس بتتحرك حوالين الروبوت والبيئة بتتغير وهو لسه بيفكر وياخد قرار، يبقى البيئة Dynamic مش Static.",
    trick: "Dynamic = العالم بيتغير أثناء تفكير الـ agent (زي السواقة أو ناس بتتحرك). Static = العالم مستنيك تفكر (زي الشطرنج بدون تايمر)."
  },
  {
    id: "med-4", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س4", topic: "agents",
    stem: "A face recognition agent that labels each face independently is a ............ environment.",
    options: ["Episodic", "Sequential", "Partially Observable", "Multi-agent"],
    answer: 0,
    explain: "كلمة «independently» هي المفتاح! كل صورة/وش لوحده حلقة مستقلة ومالوش تأثير على الصورة اللي بعدها، فده Episodic.",
    trick: "Episodic = كل قرار مستقل عن اللي بعده. Sequential = القرار الحالي بيأثر على المستقبل (زي الشطرنج)."
  },
  {
    id: "med-5", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س5", topic: "agents",
    stem: "A deterministic environment is one in which:",
    options: ["The environment cannot change randomly", "The next state depends only on the current state and action", "Probability guides the next state", "The agent receives no percepts"],
    answer: 1,
    explain: "التعريف الرسمي للبيئة الـ Deterministic هو إن الحالة التالية (next state) محددة تماماً بالحالة الحالية والفعل اللي عمله الـ agent — مفيش عشوائية.",
    trick: "احفظ الجملة دي حرفياً لأن د. نهى جابتها نصاً في الميدترمين والفاينل!"
  },
  {
    id: "med-6", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س6", topic: "agents",
    stem: "In the ........ agent, goals alone are not enough to generate high-quality behavior in most environments.",
    options: ["Reflex", "Planning", "Goal-based", "Cost-based"],
    answer: 2,
    explain: "في الكتاب (Russell & Norvig): في الـ Goal-based agent الأهداف لوحدها مش كفاية عشان تفرّق بين مسارين بيوصلوا لنفس الهدف، عشان كده بنحتاج الـ Utility-based agent!"
  },
  {
    id: "med-7", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س7", topic: "uninformed",
    stem: "Which of the following search algorithms is an example of uninformed search?",
    options: ["A* search", "Depth-First Search (DFS)", "Best-First Search", "Greedy Search"],
    answer: 1,
    explain: "الـ DFS من الـ Uninformed (Blind) Search لأنه مابيستخدمش أي heuristic h(n). الباقيين كلهم Informed Search."
  },
  {
    id: "med-8", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س8", topic: "uninformed",
    stem: "Which data structure is used to implement Depth-First search?",
    options: ["Stack", "Queue", "Heap", "All of them"],
    answer: 0,
    explain: "الـ DFS شغال بمبدأ LIFO (Last-In First-Out) وده بيتنفذ بـ Stack (أو Recursion). أما BFS بـ Queue، و UCS / A* بـ Priority Queue (Heap)."
  },
  {
    id: "med-9", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س9", topic: "informed",
    stem: "A* search combines ----------",
    options: ["uniform-cost and breadth-first search.", "greedy search and iterative deepening.", "breadth-first search and iterative deepening.", "uniform-cost and greedy search."],
    answer: 3,
    explain: "معادلة A* هي f(n) = g(n) + h(n). الجزء g(n) جاي من Uniform-Cost Search، والجزء h(n) جاي من Greedy Best-First Search."
  },
  {
    id: "med-10", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س10", topic: "informed",
    stem: "Greedy Best-First Search uses evaluation function:",
    options: ["f(n) = g(n)", "f(n) = h(n)", "f(n) = g(n) + h(n)", "f(n) = h(n) - g(n)"],
    answer: 1,
    explain: "الـ Greedy بيبص للـ heuristic فقط f(n) = h(n) ومش بيهتم بالتكلفة اللي دفعها g(n)."
  },
  {
    id: "med-11", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س11", topic: "informed",
    stem: "What conditions must the heuristic satisfy to guarantee A* search optimality?",
    options: ["Admissibility", "Consistency", "Both A and B", "None of the mentioned"],
    answer: 2,
    explain: "في مناهج د. نهى الإجابة المعتمدة Both A and B (Admissible في الـ tree search، و Consistent في الـ graph search — وطبعاً أي consistent هي أصلاً admissible)."
  },
  {
    id: "med-12", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س12", topic: "uninformed",
    stem: "............ means that the algorithm is guaranteed to find a solution when there is one.",
    options: ["Completeness", "Optimality", "Time complexity", "Space complexity"],
    answer: 0,
    explain: "Completeness = هل الخوارزمية مضمونة تلاقي حل لو موجود؟ أما Optimality = هل الحل اللي لقيته هو الأفضل/الأقل تكلفة؟"
  },
  {
    id: "med-13", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س13", topic: "local",
    stem: "In local search, a plateau is a region where ..........:",
    options: ["local maximum exists", "terminal state exists", "neighboring states have equal value", "global maximum exists"],
    answer: 2,
    explain: "الـ Plateau عبارة عن منطقة مسطحة كل الـ neighboring states فيها ليهم نفس قيمة الـ evaluation function، فالـ hill climbing بيحتار يروح فين."
  },
  {
    id: "med-14", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س14", topic: "informed",
    stem: "Given the graph above (start S, goal G):\nWhat is g(n) at the start node S?",
    diagram: { fn: "medSearchGraph", caption: "جراف ميدترم ميديكل 24/11/2025 (S → G)" },
    options: ["9", "7", "0", "10"],
    answer: 2,
    explain: "الـ g(n) هي التكلفة الفعلية المقطوعة من البداية لحد n. عند البداية S لسه ممشيناش أي خطوة، إذن g(S) = 0. (الرقم 9 ده h(S) مش g(S)!)."
  },
  {
    id: "med-15", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س15", topic: "informed",
    stem: "Given the graph above (start S, goal G):\nWhat is the actual cost from S → B?",
    diagram: { fn: "medSearchGraph" },
    options: ["7", "2", "9", "11"],
    answer: 1,
    explain: "وزن السهم من S إلى B مكتوب عليه مباشرة: 2! (7 ده h(B)، و9 ده f(B) = 2 + 7)."
  },
  {
    id: "med-16", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س16", topic: "uninformed",
    kind: "expansion",
    stem: "Using Depth-First search, what is sequence of visited nodes if the nodes are expanded alphabetically?",
    diagram: { fn: "medSearchGraph" },
    options: ["SCG", "SBCDEG", "SBCD", "SBEFG"],
    answer: 3,
    explain: "نتتبع DFS بالترتيب الأبجدي:\nS → أبناؤها (B, C, D) نختار B.\nB → E.\nE → أبناؤها (F, G) وبالأبجدي نختار F.\nF → G (Goal!).\nالترتيب: S → B → E → F → G = SBEFG.",
    trick: "في DFS: لو وصلت لـ E وعندك F و G، الترتيب الأبجدي يجبرك تدخل F الأول قبل G!"
  },
  {
    id: "med-17", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س17", topic: "uninformed",
    kind: "expansion",
    stem: "Using depth-limited search with limit = 2, what is the sequence of visited nodes?",
    diagram: { fn: "medSearchGraph" },
    options: ["SCG", "SBCD", "SBECD", "SBEFG"],
    answer: 2,
    explain: "في Depth-Limited (limit = 2) نمشي DFS أبجدي:\n• S (depth 0)\n• B (depth 1) → E (depth 2, نقف عشان وصلنا limit!)\n• نرجع لـ S → C (depth 1)\n• (ملحوظة رياضية دقيقة: C عندها ابن G عند depth 2، فلو كمّلت تفحص أبناء C هتزور G وتقف فتطلع SBECG. لكن في اختيارات ورقة الامتحان الإجابة المعتمدة هي SBECD على أساس إنها اختارت C ثم D من depth 1 بدون فحص G)."
  },
  {
    id: "med-18", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س18", topic: "uninformed",
    kind: "expansion",
    stem: "Using uniform-cost search, what is sequence of visited nodes?",
    diagram: { fn: "medSearchGraph" },
    options: ["SBCDEG", "SCBEDFG", "SBCD", "SBEG"],
    answer: 1,
    explain: "نتتبع UCS بأقل g(n):\n1) نخرج S(0) → نضيف C(1), B(2), D(10).\n2) نخرج C(1) → نضيف G(16).\n3) نخرج B(2) → نضيف E(9).\n4) نخرج E(9) → نضيف F(10), G(11).\n5) تساوي D(10) و F(10) — أبجدياً D ثم F.\n6) نخرج G(11) — وصلنا!\nإذن Visit Order = SCBEDFG.",
    trick: "بص للاختيار (d) SBEG! ده الـ Final Path (المسار النهائي بتكلفة 11)، مش الـ Visit Order! دي التريكة اللي اتكررت في امتحانات د. نهى."
  },
  {
    id: "med-19", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س19", topic: "informed",
    kind: "expansion",
    stem: "Using Greedy Best-First search, what is sequence of visited nodes based on the given heuristics?",
    diagram: { fn: "medSearchGraph" },
    options: ["SCG", "SBCDEG", "SBCD", "SBEG"],
    answer: 3,
    explain: "Greedy يختار أقل h(n) فقط:\n1) نخرج S(h=9) → نضيف B(7), C(10), D(7). تساوي B و D، أبجدياً نختار B.\n2) نخرج B → نضيف E(h=1).\n3) E أقل h=1 في الـ frontier → نخرج E → نضيف F(1), G(0).\n4) نخرج G(h=0) (Goal!).\nالترتيب: SBEG."
  },
  {
    id: "med-20", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س20", topic: "informed",
    kind: "expansion",
    stem: "Using A* search, what is sequence of visited nodes based on the given heuristics?",
    diagram: { fn: "medSearchGraph" },
    options: ["SCG", "SBCDEG", "SBCD", "SBECFG"],
    answer: 3,
    explain: "نتتبع A* بـ f(n) = g(n) + h(n):\n1) S(0+9=9) → نضيف B(2+7=9), C(1+10=11), D(10+7=17).\n2) نخرج B(9) → نضيف E(9+1=10).\n3) نخرج E(10) → نضيف F(10+1=11), G(11+0=11).\n4) الآن في الـ frontier تساوي 3 نودز عند f=11: C(11), F(11), G(11)!\nبالترتيب الأبجدي: نخرج C ثم F ثم G!\nإذن Visit Order = SBECFG."
  },
  {
    id: "med-21", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س21", topic: "games",
    stem: "Consider the game tree (root A is MAX, children visited left to right).\nUsing standard minimax, the minimax game value of node B is ......",
    diagram: { fn: "medGameTree", args: [false], caption: "شجرة ميدترم ميديكل 24/11/2025" },
    options: ["3", "2", "1", "6"],
    answer: 2,
    explain: "النود B في مستوى MIN وأبناؤها: E=3, F=2, G=1. إذن B = min(3, 2, 1) = 1.",
    pencilNote: "⚠️ تنبيه: في صورة الامتحان القديمة مكتوب بالقلم الرصاص (2) — وده غلط! الحل الرياضي الصح هو 1."
  },
  {
    id: "med-22", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س22", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node C is ......",
    diagram: { fn: "medGameTree", args: [false] },
    options: ["7", "8", "9", "6"],
    answer: 0,
    explain: "النود C في مستوى MIN وأبناؤها: H=7, I=8, J=9. إذن C = min(7, 8, 9) = 7.",
    pencilNote: "⚠️ تنبيه: مكتوب بالقلم الرصاص في الصورة (8) — وده غلط! الصحيح هو 7."
  },
  {
    id: "med-23", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س23", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node D is ......",
    diagram: { fn: "medGameTree", args: [false] },
    options: ["4", "5", "6", "7"],
    answer: 0,
    explain: "النود D في مستوى MIN وأبناؤها: K=4, L=6, M=5. إذن D = min(4, 6, 5) = 4.",
    pencilNote: "⚠️ تنبيه: مكتوب بالقلم الرصاص (5) — وده غلط! الصحيح هو 4."
  },
  {
    id: "med-24", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س24", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node A is ......",
    diagram: { fn: "medGameTree", args: [false] },
    options: ["4", "5", "6", "7"],
    answer: 3,
    explain: "الجذر A في مستوى MAX، إذن A = max(B, C, D) = max(1, 7, 4) = 7.",
    pencilNote: "⚠️ تنبيه: مكتوب بالقلم الرصاص (5) — الصحيح هو 7."
  },
  {
    id: "med-25", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س25", topic: "games",
    stem: "What move will be selected by MAX player using minimax?",
    diagram: { fn: "medGameTree", args: [true], caption: "الشجرة بعد الحل الكامل + Alpha-Beta Pruning" },
    options: ["A", "B", "C", "D"],
    answer: 2,
    explain: "بما إن B=1, C=7, D=4، فاللاعب MAX عند A يختار أعلى قيمة وهي C (قيمة 7)."
  },
  {
    id: "med-26", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س26", topic: "games",
    stem: "The nodes (leaves or interior nodes) that alpha-beta algorithm prunes are:",
    diagram: { fn: "medGameTree", args: [true] },
    options: ["F and G", "I and J", "L and M", "I, J, L, and M"],
    answer: 2,
    explain: "نتتبع Alpha-Beta من الشمال لليمين:\n1) نخلص B = 1 ⇒ α عند A تبقى 1.\n2) ندخل C: نفحص H=7 (β=7 > 1، نكمّل)، I=8، J=9 ⇒ C=7 ⇒ α عند A تبقى 7.\n3) ندخل D (MIN): نفحص K=4 ⇒ β(D) = 4.\nالآن β(4) ≤ α(7) ⇒ نعمل Cutoff فوراً ونقصّ L و M!"
  },
  {
    id: "med-27", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س27", topic: "csp",
    stem: "---------- is the basic uninformed algorithm for solving CSPs.",
    options: ["Backtracking search", "BFS", "Hill climbing search", "Iterative deepening"],
    answer: 0,
    explain: "الخوارزمية الأساسية غير الموجّهة لحل مسائل الـ CSP هي Backtracking Search (نوع من DFS بيفرّض قيمة لمتغير واحد في كل خطوة ويرجع لو حصل conflict)."
  },
  {
    id: "med-28", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س28", topic: "csp",
    stem: "You're solving the 8-Queens problem. Which of the following is an efficient technique to reduce the number of invalid states checked, especially when assigning a queen to a new row?",
    options: ["Arc consistency", "Forward checking", "Minimum remaining values (MRV)", "All of them"],
    answer: 3,
    explain: "كل التقنيات دي (Arc Consistency, Forward Checking, MRV) بتقلل بشكل كبير عدد الحالات غير الصالحة اللي بنجربها في 8-Queens و CSP عموماً."
  },
  {
    id: "med-29", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س29", topic: "csp",
    stem: "In CSP, if you are choosing which variable to assign next, which heuristic would select the variable with the smallest domain size (fewest legal values left)?",
    options: ["Arc consistency", "Forward checking", "Minimum remaining values (MRV)", "All of them"],
    answer: 2,
    explain: "الـ MRV (بيسمّوها Fail-First heuristic) بتختار المتغير اللي فاضل له أقل عدد قيم مسموح بها (smallest domain) عشان لو هيفشل يفشل بدري."
  },
  {
    id: "med-30", type: "mcq", source: "med-mid", sourceRef: "ميدترم ميديكل 24/11/2025 — د. نهى | س30", topic: "informed",
    stem: "Consider the search problem shown below, A is the start node and G is the goal node.\nThe heuristic function {h(A) = 4, h(B) = 3, h(G) = 0} is ...................",
    diagram: { fn: "consistencyGraph", args: [4, 3, 0], caption: "A→G (6), A→B (2), B→G (3) مع h(A)=4, h(B)=3, h(G)=0" },
    options: ["Consistent but not admissible", "admissible but not consistent", "admissible and consistent", "Not admissible and not consistent"],
    answer: 2,
    explain: "1) نفحص Admissibility (h(n) ≤ h*(n)):\n• h*(G)=0 ≥ h(G)=0 ✅\n• h*(B)=3 ≥ h(B)=3 ✅\n• h*(A)=min(6, 2+3)=5 ≥ h(A)=4 ✅\n⇒ Admissible!\n\n2) نفحص Consistency (h(u) ≤ c(u,v) + h(v)):\n• A→G: 4 ≤ 6 + 0 = 6 ✅\n• A→B: 4 ≤ 2 + 3 = 5 ✅\n• B→G: 3 ≤ 3 + 0 = 3 ✅\n⇒ Consistent كمان!"
  },

  /* ===================================================================
     2) CYBER SECURITY MIDTERM — 20/04/2026 (Q1–Q30)
     =================================================================== */
  {
    id: "cyb-1", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س1", topic: "agents",
    stem: "In a PEAS description for a vacuum drone that cleans ceilings, the Performance measure would include:",
    options: ["Number of walls detected", "Amount of dust removed per minute", "Battery model", "Height of the ceiling"],
    answer: 1,
    explain: "سؤال مكرر نصاً من ميدترم ميديكل! Amount of dust removed per minute هو المقياس الوحيد للأداء."
  },
  {
    id: "cyb-2", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س2", topic: "agents",
    stem: "In a delivery drone, which PEAS component represents the GPS receiver?",
    options: ["Performance Measure", "Environment", "Actuators", "Sensors"],
    answer: 3,
    explain: "سؤال مكرر نصاً — الـ GPS receiver بيستقبل إحداثيات الموقع فهو Sensor."
  },
  {
    id: "cyb-3", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س3", topic: "agents",
    stem: "A vacuum-cleaner robot operating while people walk around is typically a ............ environment.",
    options: ["Static", "Deterministic", "Dynamic", "Episodic"],
    answer: 2,
    explain: "البيئة بتتغير أثناء عمل الروبوت بسبب حركة الناس ⇒ Dynamic."
  },
  {
    id: "cyb-4", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س4", topic: "agents",
    stem: "A face recognition agent that labels each face independently is a ............ environment.",
    options: ["Episodic", "Sequential", "Partially Observable", "Multi-agent"],
    answer: 0,
    explain: "تصنيف كل وجه بشكل مستقل ⇒ Episodic."
  },
  {
    id: "cyb-5", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س5", topic: "agents",
    stem: "A deterministic environment is one in which:",
    options: ["The environment cannot change randomly", "The next state depends only on the current state and action", "Probability guides the next state", "The agent receives no percepts"],
    answer: 1,
    explain: "الحالة القادمة محددة كلياً بالحالة الحالية + الفعل المنفَّذ."
  },
  {
    id: "cyb-6", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س6", topic: "uninformed",
    stem: "The ............ search can find the best depth limit by gradually increasing it until a goal is found.",
    options: ["Depth-limited", "Iterative deepening", "Depth-first", "Bidirectional"],
    answer: 1,
    explain: "Iterative Deepening Search (IDS) بيجرب l=0, ثم l=1, ثم l=2 وهكذا لحد ما يلاقي الهدف، فبيجمع بين ذكاء الذاكرة بتاع DFS وكمال/أمثلية BFS!"
  },
  {
    id: "cyb-7", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س7", topic: "uninformed",
    stem: "Which of the following search algorithms is an example of uninformed search?",
    options: ["A* search", "Depth-First Search (DFS)", "Best-First Search", "Greedy Search"],
    answer: 1,
    explain: "DFS هو الوحيد في الاختيارات اللي مابيستخدمش heuristic."
  },
  {
    id: "cyb-8", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س8", topic: "uninformed",
    stem: "Which data structure is used to implement Breadth-First search?",
    options: ["Stack", "Queue", "Heap", "All of them"],
    answer: 1,
    explain: "BFS بيشتغل مستوى بمستوى بمبدأ FIFO، وده بيتنفذ بـ Queue!",
    trick: "ميدترم ميديكل سأل عن DFS (Stack)، ميدترم سايبر غيّرها لـ BFS (Queue)! ركز بتقرأ اسم الخوارزمية كويس."
  },
  {
    id: "cyb-9", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س9", topic: "local",
    stem: "In hill climbing, a state is a local maximum if:",
    options: ["It has at least one neighbor with a higher value", "It has no neighbor with a higher value", "It has no neighbor with a lower value", "It is the first state visited"],
    answer: 1,
    explain: "في تعظيم الدالة (maximization)، الحالة بتبقى local maximum لما مفيش ولا neighbor حوالين منها قيمته أعلى منها."
  },
  {
    id: "cyb-10", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س10", topic: "local",
    stem: "Which technique is commonly used to reduce getting stuck in local maxima?",
    options: ["Depth-first search", "Random-restart", "Backtracking", "A* search"],
    answer: 1,
    explain: "Random-restart Hill Climbing بيعيد التشغيل من حالات بداية عشوائية مختلفة عشان يزيد فرصة الوصول للـ global maximum."
  },
  {
    id: "cyb-11", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س11", topic: "informed",
    stem: "What conditions must the heuristic satisfy to guarantee A* search optimality?",
    options: ["Admissibility", "Consistency", "Both A and B", "None of the mentioned"],
    answer: 2,
    explain: "Admissible + Consistent (سؤال مكرر نصاً في الميدترمين)."
  },
  {
    id: "cyb-12", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س12", topic: "local",
    stem: "Hill climbing can get stuck at a local maximum because it:",
    options: ["Tries all possible paths before choosing", "Uses backtracking automatically", "Never allows downward moves", "Stores all visited states"],
    answer: 2,
    explain: "لأنه دايماً بيتحرك للـ neighbor الأعلى فقط ومبيسمحش أبداً بحركة لتحت (downward move) ولا بيعمل backtracking."
  },
  {
    id: "cyb-13", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س13", topic: "local",
    stem: "In local search, a plateau is a region where ..........:",
    options: ["local maximum exists", "terminal state exists", "neighboring states have equal value", "global maximum exists"],
    answer: 2,
    explain: "نفس سؤال ميدترم ميديكل — منطقة مستوية كل الجيران فيها متساويين."
  },
  {
    id: "cyb-14", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س14", topic: "uninformed",
    kind: "expansion",
    stem: "Using DFS, what is the order of visited nodes until the goal is reached?",
    diagram: { fn: "cyberSearchGraph", caption: "جراف ميدترم سايبر 20/04/2026 (S → G)" },
    options: ["S, A, D, E, F, G", "S, D, E, F, G", "S, A, B, C, E, F, G", "S, A, B, E, F, G"],
    answer: 2,
    explain: "DFS بالترتيب الأبجدي:\nS → A → B → C (طريق مسدود! نرجع لـ B) → E → F → G.\nالترتيب: S, A, B, C, E, F, G.",
    trick: "لاحظ إن C طريق مسدود لكننا دخلناه ورجعنا منه، ولازم يتكتب في الـ visited nodes!"
  },
  {
    id: "cyb-15", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س15", topic: "informed",
    kind: "expansion",
    stem: "Using Greedy Best-First Search, what is the order of visited nodes until the goal is reached?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["S, D, E, F, G", "S, D, A, E, F, G", "S, D, A", "S, A, D, E, F, G"],
    answer: 0,
    explain: "Greedy بيبص لـ h(n) فقط:\n• S → أبناؤها A(h=10), D(h=9) → نختار D!\n• D → E(h=7) → F(h=3.5) → G(h=0) (Goal!).\nالترتيب: S, D, E, F, G."
  },
  {
    id: "cyb-16", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س16", topic: "informed",
    stem: "Using Greedy Best-First Search, which node is expanded immediately after S?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["A", "B", "D", "E"],
    answer: 2,
    explain: "لأن h(D) = 9 أقل من h(A) = 10، فـ Greedy بيختار D مباشرة بعد S."
  },
  {
    id: "cyb-17", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س17", topic: "informed",
    stem: "In A*, what are the f-values of nodes A and D when they are first generated from S?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["f(A)=10, f(D)=9", "f(A)=13, f(D)=13", "f(A)=3, f(D)=4", "f(A)=11, f(D)=11"],
    answer: 1,
    explain: "• f(A) = g(A) + h(A) = 3 + 10 = 13.\n• f(D) = g(D) + h(D) = 4 + 9 = 13.\nالاتنين متساويين عند 13!"
  },
  {
    id: "cyb-18", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س18", topic: "informed",
    stem: "Using A* and assuming ties are broken left-to-right, which node is expanded immediately after S?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["A", "B", "D", "E"],
    answer: 0,
    explain: "لما f(A) = 13 و f(D) = 13 متساويين، وكسر التعادل (tie-breaking) أبجدي/left-to-right، يبقى A هي اللي تتوسّع الأول!"
  },
  {
    id: "cyb-19", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س19", topic: "informed",
    kind: "expansion",
    stem: "Using A*, what is the order of expanded nodes until the goal is selected?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["S, A, B, C, E, F, G", "S, A, B, E, F, G", "S, D, E, F, G", "S, A, D, E, F, G"],
    answer: 3,
    explain: "1) نخرج S → نضيف A(3+10=13), D(4+9=13).\n2) تساوي 13 → نخرج A(13) → نضيف B(7+6=13) و D(8+9=17, مرفوضة لأن D عندها 13).\n3) تساوي D(13) و B(13) (لو مشينا بقاعدة الدكتورة D قبل B لأنها أُضيفت أولاً في الـ FIFO queue) → نخرج D(13) → نضيف E(6+7=13).\n4) نخرج E(13) → نضيف F(10+3.5=13.5).\n5) نخرج F(13.5) → نضيف G(13.5+0=13.5).\n6) نخرج G(13.5)!\n⇒ الترتيب المعتمد في الامتحان: S, A, D, E, F, G (ولو B خرجت أبجدياً قبل D كانت هتبقى S, A, B, D, E, F, G — ومش موجودة في الاختيارات).",
    trick: "قارن س19 بـ س20! س19 سأل عن order of expanded nodes فحطّينا A معانا، إنما س20 سأل عن final path فحذفنا A!"
  },
  {
    id: "cyb-20", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س20", topic: "informed",
    kind: "path",
    stem: "Using A*, what final path is returned to the goal?",
    diagram: { fn: "cyberSearchGraph" },
    options: ["S A D E F G", "S D E F G", "S A B E F G", "S A B C"],
    answer: 1,
    explain: "المسار الأمثل (Final Path) من S إلى G تكلفته: 4 (S→D) + 2 (D→E) + 4 (E→F) + 3.5 (F→G) = 13.5. النود A ملهاش علاقة بالمسار الفائز S → D → E → F → G!",
    trick: "الفرق الجوهري: expanded nodes = S, A, D, E, F, G | final path = S, D, E, F, G."
  },
  {
    id: "cyb-21", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س21", topic: "games",
    stem: "Consider this 4-level game tree (root A is MAX, children left to right).\nUsing standard minimax, the minimax game value of node E is ......",
    diagram: { fn: "cyberGameTree", args: [false], caption: "شجرة ميدترم سايبر 20/04/2026 (4 مستويات)" },
    options: ["2", "5", "3", "7"],
    answer: 2,
    explain: "E في مستوى MAX وأبناؤها K=2, L=3 ⇒ E = max(2, 3) = 3."
  },
  {
    id: "cyb-22", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س22", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node C is ......",
    diagram: { fn: "cyberGameTree", args: [false] },
    options: ["0", "4", "5", "2"],
    answer: 0,
    explain: "تحت C: G(MAX)=0، و H(MAX)=max(4,5)=5. وبما إن C مستوى MIN ⇒ C = min(0, 5) = 0."
  },
  {
    id: "cyb-23", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س23", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node B is ......",
    diagram: { fn: "cyberGameTree", args: [false] },
    options: ["2", "5", "7", "3"],
    answer: 3,
    explain: "تحت B: E=max(2,3)=3، و F=max(5,7)=7. وبما إن B مستوى MIN ⇒ B = min(3, 7) = 3."
  },
  {
    id: "cyb-24", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س24", topic: "games",
    stem: "Using standard minimax algorithm, the minimax game value of node A is ......",
    diagram: { fn: "cyberGameTree", args: [false] },
    options: ["0", "2", "3", "7"],
    answer: 2,
    explain: "B = 3, C = 0, D = min(max(2,1), max(7,6)) = min(2, 7) = 2.\nالجذر A (MAX) = max(3, 0, 2) = 3."
  },
  {
    id: "cyb-25", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س25", topic: "games",
    stem: "Which move should MAX choose from the root A?",
    diagram: { fn: "cyberGameTree", args: [true], caption: "الشجرة بعد الحل الكامل + تقليم Alpha-Beta" },
    options: ["A → B", "A → C", "A → D", "A → H"],
    answer: 0,
    explain: "أعلى قيمة من أبناء A هي B (قيمة 3)، إذن الحركة المثلى هي A → B."
  },
  {
    id: "cyb-26", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س26", topic: "games",
    stem: "Using Alpha-Beta pruning from left to right, which subtree can be pruned after evaluating G = 0 under node C?",
    diagram: { fn: "cyberGameTree", args: [true] },
    options: ["I", "H", "O", "D"],
    answer: 1,
    explain: "بعد ما خلّصنا فرع B=3، أصبحت α عند الجذر A = 3.\nلما دخلنا C (MIN) وقيمنا G = 0، أصبحت β عند C = 0.\nبما إن β(0) ≤ α(3) ⇒ نعمل cutoff ونقصّ الفرع التاني تحت C وهو H (ومعاه أوراقه P=4 و R=5)!"
  },
  {
    id: "cyb-27", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س27", topic: "csp",
    stem: "---------- is the basic uninformed algorithm for solving CSPs.",
    options: ["Backtracking search", "BFS", "Hill climbing search", "Iterative deepening"],
    answer: 0,
    explain: "سؤال مكرر نصاً: Backtracking search."
  },
  {
    id: "cyb-28", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س28", topic: "csp",
    stem: "Which technique immediately removes values from the domains of unassigned variables that conflict with the current assignment?",
    options: ["LCV", "MRV", "Degree heuristic", "Forward checking"],
    answer: 3,
    explain: "Forward Checking أول ما تعيّن قيمة لمتغير، بيدخل على الـ domains بتاع جيرانه اللي لسه متعينوش ويشطب القيم اللي بتتعارض معاها فوراً."
  },
  {
    id: "cyb-29", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س29", topic: "csp",
    stem: "The heuristic that chooses the variable involved in the largest number of constraints with other unassigned variables is:",
    options: ["LCV", "MRV", "Degree heuristic", "Forward checking"],
    answer: 2,
    explain: "الـ Degree Heuristic بتختار المتغير المرتبط بأكبر عدد قيود (constraints) مع متغيرات تانية لسه متعيّنتش — وبتُستخدم كتكسير تعادل بعد MRV!"
  },
  {
    id: "cyb-30", type: "mcq", source: "cyb-mid", sourceRef: "ميدترم سايبر 20/04/2026 — د. نهى | س30", topic: "informed",
    stem: "Consider the search problem shown below, A is the start node and G is the goal node.\nThe heuristic function {h(A) = 4, h(B) = 1, h(G) = 0} is ...................",
    diagram: { fn: "consistencyGraph", args: [4, 1, 0], caption: "لاحظ فرق h(B)=1 هنا عن h(B)=3 في ميدترم ميديكل!" },
    options: ["Consistent but not admissible", "admissible but not consistent", "admissible and consistent", "Not admissible and not consistent"],
    answer: 1,
    explain: "1) Admissibility (h(n) ≤ h*(n)):\n• h*(G)=0 ≥ 0 ✅\n• h*(B)=3 ≥ 1 ✅\n• h*(A)=min(6, 2+3)=5 ≥ 4 ✅\n⇒ Admissible!\n\n2) Consistency (h(u) ≤ c(u,v) + h(v)):\n• A→G: 4 ≤ 6 + 0 = 6 ✅\n• A→B: 4 ≤ 2 + 1 = 3 ❌ (غلط!)\n⇒ Not consistent!",
    trick: "شوف ذكاء د. نهى! نفس المثلث في ميدترم ميديكل (h(B)=3) طلع Consistent، وفي سايبر غيرت رقم واحد (h(B)=1) فطلع NOT Consistent!"
  },

  /* ===================================================================
     3) FALL 2024/2025 FINAL EXAM — 12/01/2025 (4 Essays + 13 MCQs)
     =================================================================== */
  {
    id: "fall-e1", type: "essay", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س1 (10 درجات)", topic: "games", marks: 10,
    stem: "In the game tree provided below, it is currently Max's turn to make a move.\na) Label each node with its minimax value. [4 Marks]\nb) Determine which move would be selected by MAX. [1 Mark]\nc) Assume children are visited left-to-right. Cross-out each node pruned by alpha-beta pruning. [5 Marks]",
    diagram: { fn: "fallFinalGameTree", args: [false], caption: "شجرة فاينل حكومي Fall 2024/2025 (12-1-2025)" },
    solvedDiagram: { fn: "fallFinalGameTree", args: [true], caption: "الشجرة بعد حساب Minimax وتقليم Alpha-Beta" },
    calcFields: [
      { id: "left", label: "Left MIN value", answer: 8, tol: 0 },
      { id: "right", label: "Right MIN value", answer: 5, tol: 0 },
      { id: "root", label: "Root MAX value", answer: 8, tol: 0 }
    ],
    solutionHtml: `
      <p><b>a) قيم Minimax لكل نود (من تحت لفوق):</b></p>
      <pre>Level 3 (MAX):
  L1 = max(8, 3) = 8
  L2 = max(8, 9, 5) = 9
  R1 = max(7, 10) = 10
  R2 = max(5, 3) = 5
  R3 = max(13, 6) = 13

Level 2 (MIN):
  Left  = min(8, 9) = 8
  Right = min(10, 5, 13) = 5

Level 1 (Root MAX):
  Root = max(8, 5) = 8</pre>
      <p><b>b) الحركة المختارة:</b> الـ MAX عند الجذر هيختار <b>الفرع الشمال (Left move)</b> لأن قيمته 8 أعلى من 5.</p>
      <p><b>c) تقليم Alpha-Beta (من الشمال لليمين):</b></p>
      <ul>
        <li>بنخلص <code>L1 = 8</code> ⇒ عند Left (MIN): <code>β = 8</code>.</li>
        <li><b>ملاحظة مهمة (non-strict cutoff α ≥ β):</b> لما ندخل L2 (MAX) ونقرأ أول ورقة <code>8</code>، تصبح <code>α = 8 ≥ β(8)</code>، فممكن نشطب الورقتين <b>9 و 5</b>! (لو الدكتورة بتقص بـ ≥).</li>
        <li>نرجع للجذر MAX: تصبح <code>α = 8</code>.</li>
        <li>ندخل Right (MIN): نفحص R1 = max(7, 10) = 10 ⇒ <code>β = 10</code> (لسه &gt; 8 فنكمّل).</li>
        <li>نفحص R2 = max(5, 3) = 5 ⇒ <code>β = 5</code>. الآن <b><code>β(5) ≤ α(8)</code> ⇒ CUTOFF أكيد!</b></li>
        <li><b>الفرع المقطوع بالتأكيد:</b> الـ subtree بتاعة <b>R3 بالكامل (الأوراق 13 و 6)</b>!</li>
      </ul>
    `,
    trick: "في الامتحان اكتب شرط كل Cutoff بوضوح (α ≥ β أو β ≤ α) واشطب على الأوراق والـ edges بخط واضح — حتى لو اختلف التصحيح بين strict/non-strict، توضيحك للـ α≥β بيضمنلك الدرجة الكاملة!"
  },
  {
    id: "fall-e2", type: "essay", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س2 (10 درجات)", topic: "logic", marks: 10,
    stem: "Consider the following Knowledge Base (KB) in Propositional Logic:\nP ⇒ (R ∨ S) ,  ¬P ⇒ (R ∨ S) ,  ¬S ,  (R ∨ U) ⇒ Q\n\na) Convert the sentences to CNF. [5 Marks]\nb) Show that the query sentence Q is entailed by KB using Resolution contradiction. [5 Marks]",
    solutionHtml: `
      <p><b>a) التحويل إلى CNF (Conjunctive Normal Form):</b></p>
      <pre>1) P ⇒ (R ∨ S)     ≡  ¬P ∨ R ∨ S
2) ¬P ⇒ (R ∨ S)    ≡  ¬(¬P) ∨ R ∨ S  ≡  P ∨ R ∨ S
3) ¬S              ≡  ¬S
4) (R ∨ U) ⇒ Q     ≡  ¬(R ∨ U) ∨ Q
                   ≡  (¬R ∧ ¬U) ∨ Q   (De Morgan's Law)
                   ≡  (¬R ∨ Q) ∧ (¬U ∨ Q)  (Distributive Law)
   ⇒ Clauses:
     4a) ¬R ∨ Q
     4b) ¬U ∨ Q</pre>
      <p><b>b) الإثبات بـ Resolution Refutation (لإثبات KB ⊨ Q):</b></p>
      <p>نضيف نفي المطلوب: <code>5) ¬Q</code> ثم ندور على التناقض <code>□</code>:</p>
      <pre>6) Resolve (1) [¬P ∨ R ∨ S]  &amp;  (2) [P ∨ R ∨ S]   ⇒  R ∨ S
7) Resolve (6) [R ∨ S]       &amp;  (3) [¬S]          ⇒  R
8) Resolve (7) [R]           &amp;  (4a) [¬R ∨ Q]     ⇒  Q
9) Resolve (8) [Q]           &amp;  (5) [¬Q]          ⇒  □ (Empty Clause / Contradiction!)</pre>
      <p>بما إننا وصلنا لـ <b>Empty Clause (Contradiction)</b>، إذن <b><code>KB ⊨ Q</code></b> (مثبت!). ✅</p>
    `,
    trick: "دايماً لو لقيت (A ∨ B) ⇒ C، لازم توزّع النفي بـ De Morgan وتفكّها لـ TWO clauses: (¬A ∨ C) و (¬B ∨ C)!"
  },
  {
    id: "fall-e3a", type: "essay", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س3-A (8 درجات)", topic: "ml", marks: 8,
    stem: "Given the confusion matrix below (Total = 185), calculate: Accuracy, Precision, Recall, and F1 score.",
    tableHtml: `
      <div class="data-table-wrap">
        <table class="exam-table">
          <thead><tr><th>185</th><th>Predicted: NO</th><th>Predicted: Yes</th><th>Row Total</th></tr></thead>
          <tbody>
            <tr><th>Actual: No</th><td>55 (TN)</td><td>15 (FP)</td><td>70</td></tr>
            <tr><th>Actual: Yes</th><td>10 (FN)</td><td>105 (TP)</td><td>115</td></tr>
            <tr><th>Col Total</th><td>65</td><td>120</td><td>185</td></tr>
          </tbody>
        </table>
      </div>
    `,
    calcFields: [
      { id: "acc", label: "Accuracy (0–1)", answer: 0.8649, tol: 0.005 },
      { id: "prec", label: "Precision (0–1)", answer: 0.875, tol: 0.005 },
      { id: "rec", label: "Recall (0–1)", answer: 0.913, tol: 0.005 },
      { id: "f1", label: "F1 Score (0–1)", answer: 0.8936, tol: 0.005 }
    ],
    solutionHtml: `
      <p>أول حاجة نطلع القيم صح (خلي بالك ترتيب العمود NO الأول و Yes التاني!):</p>
      <pre>TP = 105  (Actual Yes, Predicted Yes)
TN = 55   (Actual No,  Predicted No)
FP = 15   (Actual No,  Predicted Yes)
FN = 10   (Actual Yes, Predicted No)
Total = 105 + 55 + 15 + 10 = 185</pre>
      <pre>Accuracy  = (TP + TN) / Total = (105 + 55) / 185 = 160 / 185 = 0.8649 (86.49%)
Precision = TP / (TP + FP)    = 105 / (105 + 15) = 105 / 120 = 0.8750 (87.50%)
Recall    = TP / (TP + FN)    = 105 / (105 + 10) = 105 / 115 = 0.9130 (91.30%)
F1 Score  = 2 × (P × R) / (P + R) = 2 × (0.875 × 0.9130) / (0.875 + 0.9130)
          = 1.5978 / 1.7880   = 0.8936 (89.36%)</pre>
    `,
    trick: "تريكة د. نهى القاتلة: في فاينل حكومي حطّت عمود NO على الشمال و Yes على اليمين! وفي فاينل أهلية حطّت Positive على الشمال! اقرأ أسماء الصفوف والأعمدة قبل ما تكتب TP/TN/FP/FN!"
  },
  {
    id: "fall-e3b", type: "essay", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س3-B (7 درجات)", topic: "knn", marks: 7,
    stem: "Consider the 'drinking items' rated on Sweetness and Fizziness (scale 1 to 10).\nA new drink X has Sweetness = 8 and Fizziness = 2.\nUse K-Nearest Neighbour (Euclidean distance) to identify the Drink type of X using K = 1 then K = 3.",
    tableHtml: `
      <div class="data-table-wrap">
        <table class="exam-table">
          <thead><tr><th>Sweetness</th><th>Fizziness</th><th>Drink Type</th></tr></thead>
          <tbody>
            <tr><td>7</td><td>8</td><td>Energy booster</td></tr>
            <tr><td>9</td><td>1</td><td>Health drink</td></tr>
            <tr><td>4</td><td>8</td><td>Cold drink</td></tr>
            <tr><td>8</td><td>9</td><td>Energy booster</td></tr>
            <tr><td>9</td><td>2</td><td>Health drink</td></tr>
          </tbody>
        </table>
      </div>
    `,
    calcFields: [
      { id: "d1", label: "d to (7,8)", answer: 6.0828, tol: 0.02 },
      { id: "d2", label: "d to (9,1)", answer: 1.4142, tol: 0.02 },
      { id: "d3", label: "d to (4,8)", answer: 7.2111, tol: 0.02 },
      { id: "d4", label: "d to (8,9)", answer: 7.0, tol: 0.02 },
      { id: "d5", label: "d to (9,2)", answer: 1.0, tol: 0.02 }
    ],
    solutionHtml: `
      <p><b>المعادلة:</b> <code>d = √((x₁ − x₂)² + (y₁ − y₂)²)</code> مع النقطة الجديدة <code>X = (8, 2)</code>:</p>
      <pre>1) (7, 8) [Energy booster]: √((8−7)² + (2−8)²) = √(1 + 36)  = √37 ≈ 6.083
2) (9, 1) [Health drink]:   √((8−9)² + (2−1)²) = √(1 + 1)   = √2  ≈ 1.414  (#2)
3) (4, 8) [Cold drink]:     √((8−4)² + (2−8)²) = √(16 + 36) = √52 ≈ 7.211
4) (8, 9) [Energy booster]: √((8−8)² + (2−9)²) = √(0 + 49)  = √49 = 7.000
5) (9, 2) [Health drink]:   √((8−9)² + (2−2)²) = √(1 + 0)   = √1  = 1.000  (#1 أقرب)</pre>
      <p><b>• Using K = 1:</b> أقرب نقطة هي <code>(9, 2)</code> ⇒ <b>Health drink</b>.</p>
      <p><b>• Using K = 3:</b> أقرب 3 نقاط هم: <code>(9,2) Health drink</code>، <code>(9,1) Health drink</code>، <code>(7,8) Energy booster</code>.<br />
      التصويت: 2 Health drink مقابل 1 Energy booster ⇒ <b>Health drink</b>!</p>
    `
  },
  {
    id: "fall-q4-1", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-1", topic: "agents",
    stem: "In a robot designed to clean your house, which component of PEAS represents the robot's cleaning brushes?",
    options: ["Performance Measure", "Environment", "Actuators", "Sensors"],
    answer: 2,
    explain: "الفُرَش هي الجزء اللي بينفذ فعل التنظيف على الأرضية ⇒ Actuators."
  },
  {
    id: "fall-q4-2", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-2", topic: "agents",
    stem: "An Autonomous taxi driver environment is a ............. environment.",
    options: ["Episodic", "Static", "Stochastic", "Fully Observable"],
    answer: 2,
    explain: "بيئة قيادة التاكسي فيها عشوائية وعدم يقين (حوادث، مشاة، عربيات تانية) فهي Stochastic (وكمان Dynamic, Partially Observable, Sequential, Multi-agent, Continuous)."
  },
  {
    id: "fall-q4-3", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-3", topic: "agents",
    stem: "If the next state of the environment is completely determined by the current state and the action executed by the agent then it is .............",
    options: ["fully observable", "deterministic", "static", "sequential"],
    answer: 1,
    explain: "تعريف البيئة Deterministic."
  },
  {
    id: "fall-q4-4", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-4", topic: "informed",
    stem: "A* search combines -----------",
    options: ["uniform-cost and breadth-first search.", "greedy search and iterative deepening.", "breadth-first search and iterative deepening.", "uniform-cost and greedy search."],
    answer: 3,
    explain: "f(n) = g(n) [UCS] + h(n) [Greedy]."
  },
  {
    id: "fall-q4-5", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-5", topic: "ga",
    stem: "In genetic algorithms, Roulette Wheel algorithm is used to perform the .............. operation.",
    options: ["encoding", "selection", "evaluation", "crossover"],
    answer: 1,
    explain: "عجلة الحظ (Roulette Wheel) بتختار الآباء بنسبة تتناسب مع الـ fitness بتاعتهم ⇒ Selection."
  },
  {
    id: "fall-q4-6", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-6", topic: "ga",
    stem: "........... is the genetic operator that introduces random changes in an individual's genetic material.",
    options: ["Mutation", "Crossover", "Elitism", "Selection"],
    answer: 0,
    explain: "Mutation (الطفرة) هي اللي بتعمل تغيير عشوائي صغير (زي قلب bit من 0 لـ 1) للحفاظ على التنوع."
  },
  {
    id: "fall-q4-7", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-7", topic: "ga",
    stem: "........... is the genetic operator which combines genetic material from two parents to create offspring.",
    options: ["Mutation", "Cross-over", "Encoding", "selection"],
    answer: 1,
    explain: "Crossover (التزاوج) هو دمج جينات أبوين لإنتاج أبناء جدد."
  },
  {
    id: "fall-q4-8", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-8", topic: "local",
    stem: "In the following figure, State 1 is ----------------",
    diagram: { fn: "hillClimbingCurve", caption: "منحنى دالة الهدف من فاينل حكومي 12/01/2025" },
    options: ["Local maximum", "global maximum", "Plateau", "fixed state"],
    answer: 1,
    explain: "النقطة 1 هي أعلى قمة في المنحنى كله (State Space كله) ⇒ Global Maximum."
  },
  {
    id: "fall-q4-9", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-9", topic: "local",
    stem: "In the figure above, State 2 is ----------------",
    diagram: { fn: "hillClimbingCurve" },
    options: ["Local maximum", "global maximum", "Plateau", "fixed state"],
    answer: 0,
    explain: "النقطة 2 قمة أعلى من جيرانها المباشرين لكن أقل من القمة العالمية (1) ⇒ Local Maximum."
  },
  {
    id: "fall-q4-10", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-10", topic: "local",
    stem: "In the figure above, State 3 is ----------------",
    diagram: { fn: "hillClimbingCurve" },
    options: ["Local maximum", "global maximum", "Plateau", "fixed state"],
    answer: 2,
    explain: "النقطة 3 على الجزء الأفقي المسطح اللي القيمة فيه ثابتة ⇒ Plateau (أو Shoulder)."
  },
  {
    id: "fall-q4-11", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-11", topic: "logic",
    stem: "In the knowledge-based agent, the operation ........ adds a new sentence to the knowledge base.",
    options: ["Infer", "Tell", "Ask", "Query"],
    answer: 1,
    explain: "الـ KB ليه عمليتين أساسيتين: TELL بتضيف جملة جديدة للقاعدة، و ASK بتسأل القاعدة وتستنتج إجابة."
  },
  {
    id: "fall-q4-12", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-12", topic: "logic",
    stem: "A sentence is ............ if and only if it is true in every possible interpretation.",
    options: ["Satisfiable", "Unsatisfiable", "Valid", "Invalid"],
    answer: 2,
    explain: "Valid (Tautology) = صحيحة في كل الصفوف/النماذج الممكنة (زي A ∨ ¬A)."
  },
  {
    id: "fall-q4-13", type: "mcq", source: "fall-final", sourceRef: "فاينل حكومي 12/01/2025 — د. نهى | س4-13", topic: "logic",
    stem: "A sentence is ............ if it is true in no interpretation.",
    options: ["Satisfiable", "Unsatisfiable", "Valid", "Invalid"],
    answer: 1,
    explain: "Unsatisfiable (Contradiction) = غلط في كل النماذج الممكنة (زي A ∧ ¬A)."
  },

  /* ===================================================================
     4) SPRING 2025/2026 FINAL — BNSU CS361 (03-06-2026) (40 MCQs + 2 Essays)
     =================================================================== */
  {
    id: "spr-1", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س1", topic: "agents",
    stem: "........ are observations that allow the agent to infer the world state.",
    options: ["Performance measure", "Actuators", "Environment", "Sensors"],
    answer: 3,
    explain: "الـ Sensors هي اللي بتجمع الملاحظات (percepts) من البيئة عشان الـ agent يفهم حالة العالم."
  },
  {
    id: "spr-2", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س2", topic: "agents",
    stem: "Which of the following is a dynamic environment?",
    options: ["chess", "taxi driver", "spam filter", "tic-tac-toe"],
    answer: 1,
    explain: "الـ Taxi driver بيئة Dynamic لأن الطريق والناس بيتغيروا طول الوقت. الشطرنج وإكس-أو وفلتر السبام كلهم Static."
  },
  {
    id: "spr-3", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س3", topic: "uninformed",
    stem: "Which of the following search algorithms is an example of uninformed search?",
    options: ["A* search", "Best-First Search", "Depth First search", "Greedy best first Search"],
    answer: 2,
    explain: "DFS لا يستخدم heuristic فهو Uninformed search."
  },
  {
    id: "spr-4", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س4", topic: "uninformed",
    stem: "Which data structure is used to implement Depth-First search?",
    options: ["Stack", "Queue", "heap", "All of them"],
    answer: 0,
    explain: "DFS = Stack (LIFO)."
  },
  {
    id: "spr-5", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س5", topic: "local",
    stem: "In hill climbing, a state is a local maximum if:",
    options: ["It has at least one neighbor with a higher value", "It has no neighbor with a higher value", "It has no neighbor with a lower value", "It is the first state visited"],
    answer: 1,
    explain: "لا يوجد neighbor قيمته أعلى منها."
  },
  {
    id: "spr-6", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س6", topic: "local",
    stem: "A plateau in hill climbing is:",
    options: ["A state that is worse than all neighbors", "The highest point globally among all neighbors", "A guaranteed sign of a local maximum", "A flat area where neighbor states have the same evaluation value"],
    answer: 3,
    explain: "منطقة مسطحة كل الجيران فيها متساويين في التقييم."
  },
  {
    id: "spr-7", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س7", topic: "ga",
    stem: "In genetic algorithms, Roulette Wheel algorithm is used to perform the .............. operation.",
    options: ["encoding", "selection", "evaluation", "crossover"],
    answer: 1,
    explain: "Selection!"
  },
  {
    id: "spr-8", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س8", topic: "ga",
    stem: "........... is the genetic operator that introduces random changes in an individual's genetic material.",
    options: ["Mutation", "Crossover", "Elitism", "Selection"],
    answer: 0,
    explain: "Mutation."
  },
  {
    id: "spr-9", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س9", topic: "ga",
    stem: "........... is the genetic operator which combines genetic material from two parents to create offspring.",
    options: ["Mutation", "Cross-over", "Encoding", "selection"],
    answer: 1,
    explain: "Cross-over."
  },
  {
    id: "spr-10", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س10", topic: "ga",
    stem: "A fitness function is used to:",
    options: ["Encode chromosomes into bits", "Determine how good a solution/individual is", "Decide the population size", "Choose the crossover point only"],
    answer: 1,
    explain: "الـ Fitness Function بتقيّم جودة كل حل/فرد في الـ population."
  },
  {
    id: "spr-11", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س11", topic: "ga",
    stem: "Which is a correct order of main GA steps (typical loop)?",
    options: ["Mutation → Selection → Fitness → Crossover", "Crossover → Fitness → Mutation → Selection", "Selection → Mutation → Crossover → Fitness", "Fitness → Selection → Crossover → Mutation"],
    answer: 3,
    explain: "الترتيب الطبيعي في كل جيل: نقيّم (Fitness) → نختار الآباء (Selection) → نتزاوج (Crossover) → نعمل طفرة (Mutation)!"
  },
  {
    id: "spr-12", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س12", topic: "ga",
    stem: "Elitism means:",
    options: ["Keeping the best individuals unchanged", "Only the best individuals reproduce", "Mutating the best individual every time", "Doing crossover only on low-fitness individuals"],
    answer: 0,
    explain: "Elitism = نحتفظ بأحسن أفراد الجيل الحالي وننسخهم زي ما هما للجيل الجديد بدون ما نخاطر بتخريبهم بـ crossover أو mutation."
  },
  {
    id: "spr-13", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س13", topic: "logic",
    stem: "A sentence is ............ if and only if it is true in every possible interpretation.",
    options: ["Satisfiable", "Unsatisfiable", "Valid", "Invalid"],
    answer: 2,
    explain: "Valid (Tautology)."
  },
  {
    id: "spr-14", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س14", topic: "logic",
    stem: "Given two logical variables A and B:\nThe expression (A ∨ ¬A) is:",
    options: ["valid", "invalid", "unsatisfiable", "None of the mentioned"],
    answer: 0,
    explain: "سواء A=True أو A=False، الناتج دايماً True! إذن هي Valid (Tautology)."
  },
  {
    id: "spr-15", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س15", topic: "logic",
    stem: "The expression (A ∧ ¬A) is:",
    options: ["Valid", "invalid", "unsatisfiable", "None of the mentioned"],
    answer: 2,
    explain: "مستحيل A و ¬A يكونوا True في نفس الوقت ⇒ دايماً False ⇒ Unsatisfiable."
  },
  {
    id: "spr-16", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س16", topic: "logic",
    stem: "What does the set {A, B} entail?",
    options: ["B", "A ∧ B", "A ∨ B", "All of the mentioned"],
    answer: 3,
    explain: "لما A=True و B=True تكون النتيجة True لكل من: B، و A∧B، و A∨B! إذن الإجابة All of the mentioned."
  },
  {
    id: "spr-17", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س17", topic: "logic",
    stem: "What does the set {A ⇒ B} entail?",
    options: ["B", "A ∧ B", "A ∨ ¬A", "None of the mentioned"],
    answer: 2,
    explain: "A⇒B لوحدها لا تستلزم B (ممكن A=F, B=F) ولا A∧B. لكن أي مجموعة جمل بتستلزم التوتولوجي (A ∨ ¬A) لأنها True في كل النماذج!",
    trick: "سؤال خبيث جداً! افتكر إن أي KB دايماً بيستلزم (A ∨ ¬A) لأن m⊨KB ⇒ m⊨Tautology."
  },
  {
    id: "spr-18", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س18", topic: "logic",
    stem: "What does the set {A ∨ ¬A} entail?",
    options: ["B", "A ∧ B", "A ∨ B", "None of the mentioned"],
    answer: 3,
    explain: "التوتولوجي {A ∨ ¬A} متحققة في كل الصفوف، فلا تقدر تضمن B ولا A∧B ولا A∨B (جرب A=False, B=False!) ⇒ None of the mentioned."
  },
  {
    id: "spr-19", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س19", topic: "ml",
    stem: ".......... are the input variables or attributes used by the model to make predictions.",
    options: ["Features", "Labels", "Models", "Training set"],
    answer: 0,
    explain: "الـ Features هي الأعمدة/المتغيرات المدخلة (inputs) اللي الموديل بيتعلم منها."
  },
  {
    id: "spr-20", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س20", topic: "ml",
    stem: ".......... is a subset of the data used to evaluate the model's final performance.",
    options: ["Features", "Training set", "Testing set", "Measure matrix"],
    answer: 2,
    explain: "Testing set بتُستخدم فقط لتقييم الأداء النهائي للموديل على بيانات ماشافهاش قبل كده."
  },
  {
    id: "spr-21", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س21", topic: "ml",
    stem: "To predict continuous values, .......... can be used as a machine learning model.",
    options: ["Classification", "Regression", "Clustering", "None of the mentioned"],
    answer: 1,
    explain: "قيم رقمية مستمرة (سعر، حرارة، راتب) ⇒ Regression. فئات (spam/not spam) ⇒ Classification."
  },
  {
    id: "spr-22", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س22", topic: "ml",
    stem: "Which of the following types of machine learning requires labeled data to train the model?",
    options: ["Unsupervised", "Reinforcement", "Supervised", "Semi-supervised"],
    answer: 2,
    explain: "Supervised Learning بيحتاج بيانات عليها إجابات/تصنيفات (labels)."
  },
  {
    id: "spr-23", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س23", topic: "ml",
    stem: "Teaching the model to recognize patterns and make predictions based on the input features is known as ....",
    options: ["Data acquisition", "Model training", "Model testing", "Model deployment"],
    answer: 1,
    explain: "دي مرحلة Model Training."
  },
  {
    id: "spr-24", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س24", topic: "ml",
    stem: "In a binary classification problem, what is the meaning of a false positive?",
    options: ["The model correctly predicts the negative class.", "The model incorrectly predicts the positive class when it is actually negative.", "The model correctly predicts the positive class.", "The model incorrectly predicts the negative class when it is actually positive."],
    answer: 1,
    explain: "False = توقع غلط، Positive = توقع إنه Positive ⇒ إذن الموديل قال Positive لكن الحقيقة كانت Negative!"
  },
  {
    id: "spr-25", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س25", topic: "ml",
    stem: "Predicting whether an email is spam or not spam, which type of ML problem is this?",
    options: ["Regression", "Classification", "Clustering", "Reinforcement learning"],
    answer: 1,
    explain: "فئتين محددتين (spam / not spam) ⇒ Binary Classification."
  },
  {
    id: "spr-26", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س26", topic: "ml",
    stem: "Which of the following scenarios best fits unsupervised learning?",
    options: ["Predicting future stock prices", "Predicting student grades", "Grouping customers by purchasing behavior", "Detecting the sentiment of product reviews"],
    answer: 2,
    explain: "تجميع العملاء (Grouping / Clustering) بدون labels مسبقة هو مثال كلاسيكي على Unsupervised Learning."
  },
  {
    id: "spr-27", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س27", topic: "ml",
    stem: "Which of the following is an example of a regression problem?",
    options: ["Detecting whether a tumor is malignant or benign", "Sorting emails into folders", "Classifying handwritten digits (0-9)", "Predicting tomorrow's temperature"],
    answer: 3,
    explain: "درجة حرارة بكرة رقم مستمر (مثلاً 27.4°C) ⇒ Regression."
  },
  {
    id: "spr-28", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س28", topic: "ml",
    stem: "Which of the following is a categorical feature?",
    options: ["Age", "Height", "Gender", "Temperature"],
    answer: 2,
    explain: "Gender فئات (Male/Female) مش أرقام قياس مستمرة ⇒ Categorical (Nominal)."
  },
  {
    id: "spr-29", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س29", topic: "ml",
    stem: "A feature that can take an infinite number of possible values within a range is called ..... feature.",
    options: ["Discrete", "Continuous", "Nominal", "Ordinal"],
    answer: 1,
    explain: "Continuous = عدد لا نهائي من القيم داخل مدى (زي الطول، الوزن، درجة الحرارة)."
  },
  {
    id: "spr-30", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س30", topic: "ml",
    stem: "The feature \"Customer satisfaction rating: 1-3\" is best classified as ......... feature.",
    options: ["Discrete", "Continuous", "Nominal", "Ordinal"],
    answer: 3,
    explain: "تقييم الرضا 1-3 (ضعيف / متوسط / ممتاز) فئات ليها ترتيب منطقي ⇒ Ordinal!"
  },
  {
    id: "spr-31", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س31", topic: "ml",
    stem: "......... learning is a type of machine learning in which the agent interacts with an environment and learns through feedback (rewards or penalties)?",
    options: ["Supervised", "Unsupervised", "Reinforcement", "Semi-supervised"],
    answer: 2,
    explain: "التعلم بالثواب والعقاب (rewards / penalties) هو Reinforcement Learning."
  },
  {
    id: "spr-32", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س32", topic: "ml",
    stem: "Overfitting occurs when a model performs .....",
    options: ["Well on both training and testing", "Well on training data but poorly on test", "Poorly on both training and testing", "Poorly on training data but well on test"],
    answer: 1,
    explain: "Overfitting = الموديل «حفظ» بيانات التدريب، فبيجيب عالي في Training ووحش في Testing! (إنما وحش في الاتنين = Underfitting)."
  },
  {
    id: "spr-33", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س33", topic: "ml",
    stem: "What is the formula to calculate Precision?",
    options: ["TP / (TP + FP)", "TP / (TP + FN)", "TN / (TN + FP)", "(TP + TN) / (TP + FP + FN + TN)"],
    answer: 0,
    explain: "Precision = من كل اللي الموديل قال عليهم Positive، كام واحد طلع صح فعلاً؟ = TP / (TP + FP)."
  },
  {
    id: "spr-34", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س34", topic: "ml",
    stem: "What is the formula to calculate Recall?",
    options: ["TP / (TP + FP)", "TP / (TP + FN)", "TN / (TN + FP)", "(TP + TN) / (TP + FP + FN + TN)"],
    answer: 1,
    explain: "Recall = من كل الحالات الـ Positive الحقيقية، كام واحدة الموديل قدر يكتشفها؟ = TP / (TP + FN)."
  },
  {
    id: "spr-35", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س35", topic: "ml",
    stem: "The false positive (FP) value is the number of cases where the model predicts ......... and the actual is .........",
    options: ["Negative, Negative", "Negative, Positive", "Positive, Positive", "Positive, Negative"],
    answer: 3,
    explain: "FP = توقع Positive والحقيقة Negative."
  },
  {
    id: "spr-36", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س36", topic: "ml",
    stem: "Tumor dataset (Malignant = positive, Benign = negative, total = 30).\nThe false negative value is ..........",
    tableHtml: `
      <div class="data-table-wrap">
        <table class="exam-table">
          <thead><tr><th>Truth \\ Predicted</th><th>Malignant (+)</th><th>Benign (-)</th></tr></thead>
          <tbody>
            <tr><th>Malignant (+)</th><td>8 (TP)</td><td>2 (FN)</td></tr>
            <tr><th>Benign (-)</th><td>3 (FP)</td><td>17 (TN)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    options: ["8", "3", "2", "17"],
    answer: 2,
    explain: "FN = الحقيقة Malignant (+) والتوقع Benign (-) = 2."
  },
  {
    id: "spr-37", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س37", topic: "ml",
    stem: "Using the tumor confusion matrix above, what is the Accuracy of the model?",
    options: ["0.667", "0.889", "0.727", "0.833"],
    answer: 3,
    explain: "Accuracy = (TP + TN) / Total = (8 + 17) / 30 = 25 / 30 = 0.833."
  },
  {
    id: "spr-38", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س38", topic: "ml",
    stem: "Using the tumor confusion matrix above, what is the Precision of the model?",
    options: ["0.667", "0.889", "0.727", "0.8"],
    answer: 2,
    explain: "Precision = TP / (TP + FP) = 8 / (8 + 3) = 8 / 11 = 0.727."
  },
  {
    id: "spr-39", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س39", topic: "ml",
    stem: "Using the tumor confusion matrix above, what is the Recall of the model?",
    options: ["0.667", "0.8", "0.727", "0.833"],
    answer: 1,
    explain: "Recall = TP / (TP + FN) = 8 / (8 + 2) = 8 / 10 = 0.8."
  },
  {
    id: "spr-40", type: "mcq", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س40", topic: "ml",
    stem: "Using the tumor confusion matrix above, what is the F1-score of the model?",
    options: ["0.707", "0.889", "0.761", "0.818"],
    answer: 2,
    explain: "F1 = 2 × (0.7273 × 0.8) / (0.7273 + 0.8) = 1.1636 / 1.5273 = 0.7619 ≈ 0.761 (الاختيار الأقرب في الامتحان)."
  },
  {
    id: "spr-e2", type: "essay", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س2 (6 درجات)", topic: "knn", marks: 6,
    stem: "Consider the following 5 students rated on Study Hours per week and GPA.\nA new student S has Study Hours = 8 and GPA = 3.2.\ni. Using K = 1, what is the predicted grade for Student S?\nii. Using K = 3, what is the predicted grade for Student S?",
    tableHtml: `
      <div class="data-table-wrap">
        <table class="exam-table">
          <thead><tr><th>Study Hours</th><th>GPA</th><th>Grade</th></tr></thead>
          <tbody>
            <tr><td>2</td><td>2.4</td><td>C</td></tr>
            <tr><td>6</td><td>3.0</td><td>B</td></tr>
            <tr><td>10</td><td>3.6</td><td>A</td></tr>
            <tr><td>9</td><td>2.8</td><td>B</td></tr>
            <tr><td>7</td><td>3.3</td><td>A</td></tr>
          </tbody>
        </table>
      </div>
    `,
    calcFields: [
      { id: "s1", label: "d to (2, 2.4)", answer: 6.0531, tol: 0.02 },
      { id: "s2", label: "d to (6, 3.0)", answer: 2.01, tol: 0.02 },
      { id: "s3", label: "d to (10, 3.6)", answer: 2.0396, tol: 0.02 },
      { id: "s4", label: "d to (9, 2.8)", answer: 1.077, tol: 0.02 },
      { id: "s5", label: "d to (7, 3.3)", answer: 1.005, tol: 0.02 }
    ],
    solutionHtml: `
      <p>المسافة الإقليدية للنقطة <code>S = (8, 3.2)</code>:</p>
      <pre>1) (2, 2.4)  [C]: √((8−2)² + (3.2−2.4)²)  = √(36 + 0.64) = √36.64 ≈ 6.053
2) (6, 3.0)  [B]: √((8−6)² + (3.2−3.0)²)  = √(4 + 0.04)  = √4.04  ≈ 2.010  (#3)
3) (10, 3.6) [A]: √((8−10)² + (3.2−3.6)²) = √(4 + 0.16)  = √4.16  ≈ 2.040
4) (9, 2.8)  [B]: √((8−9)² + (3.2−2.8)²)  = √(1 + 0.16)  = √1.16  ≈ 1.077  (#2)
5) (7, 3.3)  [A]: √((8−7)² + (3.2−3.3)²)  = √(1 + 0.01)  = √1.01  ≈ 1.005  (#1 أقرب)</pre>
      <p><b>i) K = 1:</b> أقرب طالب هو <code>(7, 3.3)</code> ⇒ الدرجة المتوقعة <b>A</b>.</p>
      <p><b>ii) K = 3:</b> أقرب 3 طلاب هم: <code>A (1.005)</code>، <code>B (1.077)</code>، <code>B (2.010)</code>.<br />
      الأغلبية: 2 B مقابل 1 A ⇒ الدرجة المتوقعة <b>B</b>!</p>
    `
  },
  {
    id: "spr-e3", type: "essay", source: "spring-final", sourceRef: "فاينل أهلية سايبر 03/06/2026 — د. نهى | س3 (8 درجات)", topic: "logic", marks: 8,
    stem: "Consider the following Knowledge Base (KB) in Propositional logic:\nA ⇒ (B ∨ C) ,  B ⇒ D ,  C ⇒ D ,  D ⇒ E ,  A\n\na. Convert the sentences to CNF.\nb. Show that the query sentence E is entailed by KB using Resolution contradiction.",
    solutionHtml: `
      <p><b>a) التحويل إلى CNF:</b></p>
      <pre>1) ¬A ∨ B ∨ C
2) ¬B ∨ D
3) ¬C ∨ D
4) ¬D ∨ E
5) A</pre>
      <p><b>b) الإثبات بـ Resolution Refutation (لإثبات KB ⊨ E):</b></p>
      <p>نضيف نفي المطلوب <code>6) ¬E</code>:</p>
      <pre>7) Resolve (5) [A]       &amp; (1) [¬A ∨ B ∨ C]  ⇒  B ∨ C
8) Resolve (7) [B ∨ C]   &amp; (2) [¬B ∨ D]      ⇒  C ∨ D
9) Resolve (8) [C ∨ D]   &amp; (3) [¬C ∨ D]      ⇒  D       (لأن D ∨ D ≡ D)
10) Resolve (9) [D]      &amp; (4) [¬D ∨ E]      ⇒  E
11) Resolve (10) [E]     &amp; (6) [¬E]          ⇒  □ (Empty Clause / Contradiction!)</pre>
      <p>إذن <b><code>KB ⊨ E</code></b>! ✅</p>
    `,
    trick: "لما تدمج (C ∨ D) مع (¬C ∨ D)، بتشطب C و ¬C وتفضل D ∨ D اللي هي بتساوي D!"
  },

  /* ===================================================================
     5) PRACTICE PDF — Search, Agents & Games (20 MCQs)
     =================================================================== */
  {
    id: "pdf-1", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س1", topic: "uninformed",
    stem: "Every plan in a scheduling problem costs one unit per action. Which search guarantees a plan with the fewest actions when the branching factor is finite?",
    options: ["Depth-first search", "Breadth-first search", "Greedy best-first search with an arbitrary heuristic", "Hill climbing"],
    answer: 1,
    explain: "لما كل خطوة تكلفتها ثابتة (1)، BFS مضمون يرجع الحل بأقل عدد خطوات (optimal for uniform step cost)."
  },
  {
    id: "pdf-2", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س2", topic: "informed",
    stem: "An action from U to V costs 4, and h(V) = 3. What is the largest h(U) that satisfies the consistency inequality for this action?",
    options: ["3", "7", "4", "6"],
    answer: 1,
    explain: "شرط الـ Consistency: h(U) ≤ c(U, V) + h(V) = 4 + 3 = 7. إذن أكبر قيمة مسموحة لـ h(U) هي 7."
  },
  {
    id: "pdf-3", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س3", topic: "uninformed",
    stem: "A route planner knows the start and goal locations and can generate predecessors of any location. Which search strategy runs from both ends and looks for a meeting point?",
    options: ["Bidirectional search", "Uniform-cost search", "Depth-limited search", "Iterative deepening search"],
    answer: 0,
    explain: "Bidirectional search بيمشي من الـ start لقدام ومن الـ goal لورا لحد ما الاتنين يتقابلوا في النص، فبيقلل الـ complexity من O(b^d) إلى O(b^(d/2))!"
  },
  {
    id: "pdf-4", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س4", topic: "informed",
    stem: "A* has four frontier entries with (g, h) pairs P = (6, 5), Q = (3, 6), R = (8, 2), and T = (2, 10). Which entry is expanded next?",
    options: ["P", "R", "Q", "T"],
    answer: 2,
    explain: "نحسب f = g + h لكل واحدة: P=11، Q=9، R=10، T=12. الأصغر هو Q (9)!"
  },
  {
    id: "pdf-5", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س5", topic: "agents",
    stem: "An elevator accepts new calls while planning its stops. Which property captures the arrival of calls during planning?",
    options: ["Static", "Episodic", "Dynamic", "Fully observable"],
    answer: 2,
    explain: "الطلبات الجديدة بتيجي أثناء التخطيط (البيئة بتتغير أثناء تفكير الأجنت) ⇒ Dynamic."
  },
  {
    id: "pdf-6", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س6", topic: "agents",
    stem: "A warehouse robot can see only the aisle it currently occupies. Which property describes its access to the current warehouse state?",
    options: ["Partially observable", "Fully observable", "Deterministic", "Episodic"],
    answer: 0,
    explain: "مش شايف كل المخزن، شايف الممر بتاعه بس ⇒ Partially observable."
  },
  {
    id: "pdf-7", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س7", topic: "agents",
    stem: "A scanner classifies each submitted image, and its decision has no effect on later submissions. How is the task structured?",
    options: ["Sequential", "Multi-agent", "Continuous", "Episodic"],
    answer: 3,
    explain: "كل صورة مستقلة عن اللي بعدها ⇒ Episodic."
  },
  {
    id: "pdf-8", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س8", topic: "local",
    stem: "Which strategy gives hill climbing another chance to find a better solution after it stops at a local maximum?",
    options: ["Repeat the run from the same state with the same tie rules", "Remove all improving moves", "Start another run from a randomly chosen state", "Set the neighbor scores equal to the current score"],
    answer: 2,
    explain: "الـ Random-restart hill climbing: ابدأ جولة جديدة من حالة عشوائية."
  },
  {
    id: "pdf-9", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س9", topic: "uninformed",
    stem: "Uniform-cost search has a goal entry of cost 14 and a non-goal entry of cost 8 on its frontier. What should it do next?",
    options: ["Return the cost-14 goal immediately", "Expand the cost-8 entry", "Discard the cost-14 goal", "Expand the shallower entry regardless of cost"],
    answer: 1,
    explain: "UCS لازم يوسّع أقل g(n) الأول؛ مينفعش يوقف عند هدف تكلفته 14 وطالما في نود تكلفتها 8 لسه متفحصتش (ممكن تودّينا لهدف تكلفته 10!).",
    trick: "تريكة ذهبية في UCS و A*: Goal Test يتعمل لما الـ Goal يتـ pop من الـ frontier مش أول ما يتولّد!"
  },
  {
    id: "pdf-10", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س10", topic: "uninformed",
    stem: "A search frontier currently contains B, C, and D in that order. Breadth-first search expands B and generates E followed by F. What is the new frontier?",
    options: ["E, F, C, D", "C, D, E, F", "F, E, C, D", "C, E, D, F"],
    answer: 1,
    explain: "BFS يستخدم Queue (FIFO): نشيل B من الأول، ونضيف E و F في الآخر ⇒ C, D, E, F."
  },
  {
    id: "pdf-11", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س11", topic: "uninformed",
    stem: "One goal can be reached in two actions with costs 6 and 5. Another can be reached in three actions with costs 2, 2, and 3. These are the only goal paths. With positive action costs, what would BFS and UCS return?",
    options: ["Both return the two-action path.", "Both return the three-action path.", "Breadth-first returns the two-action path, and uniform-cost returns the three-action path.", "Breadth-first returns the three-action path, and uniform-cost returns the two-action path."],
    answer: 2,
    explain: "BFS بيهتم بعدد الخطوات بس (2 < 3) فيرجع المسار الأول (تكلفته 11). إنما UCS بيهتم بمجموع التكلفة (2+2+3=7 < 11) فيرجع المسار التاني!"
  },
  {
    id: "pdf-12", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س12", topic: "agents",
    stem: "Two routes both reach the destination. Which agent architecture ranks them using a score that combines travel time and fuel use?",
    options: ["Utility-based agent", "Simple reflex agent", "Goal-based agent using only arrival as its criterion", "Random agent"],
    answer: 0,
    explain: "طالما في دالة تقييم/درجة بتقارن جودة الحلول (الوقت + البنزين) يبقى Utility-based agent!"
  },
  {
    id: "pdf-13", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س13", topic: "games",
    stem: "A MIN position has two possible moves. Each hands control to MAX, and the respective payoff pairs are (4, 12) and (8, 9). What value does MIN back up?",
    options: ["9", "4", "8", "12"],
    answer: 0,
    explain: "MAX هيختار max(4,12)=12 في الفرع الأول و max(8,9)=9 في التاني. وبعدين MIN يختار min(12, 9) = 9."
  },
  {
    id: "pdf-14", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س14", topic: "local",
    stem: "Hill climbing algorithm that maximizes a score. The current score is 12, and three neighbors have scores 13, 18, and 15. What happens next?",
    options: ["It stays at score 12", "It moves to score 18", "It moves to score 13", "It moves to score 15"],
    answer: 1,
    explain: "Steepest-ascent Hill Climbing بيختار أعلى neighbor (18 > 15 > 13 > 12)."
  },
  {
    id: "pdf-15", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س15", topic: "informed",
    stem: "The true cheapest costs to the goal are 8 from X and 3 from Y. The action from X to Y costs 4. A heuristic gives h(X)=8 and h(Y)=3 (others admissible). How should this heuristic be classified?",
    options: ["Admissible and consistent", "Consistent but inadmissible", "Admissible but inconsistent", "Neither admissible nor consistent"],
    answer: 2,
    explain: "Admissible: h(X)=8 ≤ 8 و h(Y)=3 ≤ 3 ✅. Consistency: h(X) ≤ c(X,Y) + h(Y) ⇒ 8 ≤ 4 + 3 = 7 ❌! إذن Admissible but inconsistent."
  },
  {
    id: "pdf-16", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س16", topic: "games",
    stem: "A MAX root can choose X or Y. After X, MIN chooses between payoffs 6 and 10. After Y, MIN chooses between 7 and 8. What is the root's minimax value?",
    options: ["6", "7", "8", "10"],
    answer: 1,
    explain: "X = min(6,10)=6، Y = min(7,8)=7 ⇒ Root = max(6,7) = 7."
  },
  {
    id: "pdf-17", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س17", topic: "informed",
    stem: "A frontier entry has h = 2, while two others have h = 4 and h = 5. Which priority change would make Greedy Best-First Search select the current h = 4 entry next?",
    options: ["Reduce its g to 0", "Revise its h to 1", "Give it the deepest depth", "Give it the fewest children"],
    answer: 1,
    explain: "Greedy بيعتمد على h فقط، فعشان يتختار قبل h=2 لازم تخلي قيمته أقل من 2 (يعني h = 1)."
  },
  {
    id: "pdf-18", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س18", topic: "uninformed",
    stem: "Uniform-cost search has three frontier entries with costs of 12, 7, and 9. Their names are R, X, and S, respectively. Which entry is selected next?",
    options: ["R", "S", "All three are tied", "X"],
    answer: 3,
    explain: "UCS بيختار أقل تكلفة: X تكلفتها 7."
  },
  {
    id: "pdf-19", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س19", topic: "uninformed",
    stem: "On the same finite search tree, which property compares how many nodes an algorithm must keep in memory at once?",
    options: ["Optimality", "Completeness", "Space complexity", "Time complexity"],
    answer: 2,
    explain: "الذاكرة / عدد النودز المخزَّنة في نفس اللحظة = Space complexity."
  },
  {
    id: "pdf-20", type: "mcq", source: "pdf-quiz", sourceRef: "بنك PDF — Search, Agents & Games | س20", topic: "agents",
    stem: "An automated greenhouse opens a roof vent when its controller issues a command. Which item is the actuator in its PEAS description?",
    options: ["Humidity probe", "Target humidity range", "Outside weather", "Vent motor"],
    answer: 3,
    explain: "موتور فتحة السقف (Vent motor) هو اللي بينفّذ الحركة ⇒ Actuator."
  },

  /* ===================================================================
     6) ORIGINAL SUGGESTED EXAM-STYLE QUESTIONS (Filling key Final gaps!)
     =================================================================== */
  {
    id: "orig-1", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "uninformed",
    stem: "Which search algorithm has O(b^d) time complexity like BFS, but only O(bd) space complexity like DFS?",
    options: ["Uniform-Cost Search", "Iterative Deepening Search (IDS)", "Greedy Best-First Search", "A* Graph Search"],
    answer: 1,
    explain: "IDS هو الخيار المفضّل لما مساحة البحث ضخمة والعمق غير معروف لأنه بيجمع بين الكمال والأمثلية بتاع BFS وذاكرة DFS الخطية O(bd)."
  },
  {
    id: "orig-2", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "csp",
    stem: "In CSP value ordering, which heuristic prefers the value that rules out the fewest choices for neighboring variables?",
    options: ["MRV (Minimum Remaining Values)", "Degree Heuristic", "LCV (Least Constraining Value)", "Arc Consistency (AC-3)"],
    answer: 2,
    explain: "لا تخلط بين ترتيب المتغيرات وترتيب القيم!\n• اختيار المتغير (Variable): MRV (أصغر domain) ثم Degree Heuristic (أكبر عدد قيود).\n• اختيار القيمة (Value): LCV (أقل قيمة تضيّق على الجيران — تسيب لهم أكبر مرونة)."
  },
  {
    id: "orig-3", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "ga",
    stem: "In a Genetic Algorithm population with fitness values [10, 30, 60], what is the Roulette Wheel selection probability of the individual with fitness 30?",
    options: ["10%", "30%", "50%", "60%"],
    answer: 1,
    explain: "مجموع الـ fitness = 10 + 30 + 60 = 100. احتمال الاختيار = 30 / 100 = 30%."
  },
  {
    id: "orig-4", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "ga",
    stem: "Given two parent bit-strings P1 = 101100 and P2 = 010011, what are the offspring after single-point crossover right after bit 3?",
    options: ["101011 and 010100", "110011 and 001100", "101111 and 010000", "010011 and 101100"],
    answer: 0,
    explain: "نقسم بعد البت رقم 3:\nP1 = 101 | 100  و  P2 = 010 | 011\nنبدّل الأجزاء اليمنى ⇒ 101011 و 010100!"
  },
  {
    id: "orig-5", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "ml",
    stem: "Underfitting happens when a model performs:",
    options: ["Well on training data, poorly on test data", "Poorly on both training and test data", "Well on both training and test data", "Poorly on training data, well on test data"],
    answer: 1,
    explain: "Underfitting = الموديل بسيط أوي ومتعلمش النمط أصلاً، فبيجيب وحش في التدريب ووحش في الاختبار!"
  },
  {
    id: "orig-6", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "ml",
    stem: "In medical cancer screening where missing an actual sick patient is very dangerous, which metric is most critical to maximize?",
    options: ["Specificity only", "Recall (Sensitivity)", "Precision only", "Training Accuracy"],
    answer: 1,
    explain: "عدم تفويت مريض فعلي يعني تقليل الـ False Negatives (FN)، وده بالضبط هدف رفع الـ Recall = TP / (TP + FN)!"
  },
  {
    id: "orig-7", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "logic",
    stem: "Which CNF conversion correctly represents the biconditional sentence (P ⇔ Q)?",
    options: ["(¬P ∨ Q)", "(P ∨ ¬Q)", "(¬P ∨ Q) ∧ (¬Q ∨ P)", "(P ∧ Q) ∨ (¬P ∧ ¬Q)"],
    answer: 2,
    explain: "P ⇔ Q معناها (P ⇒ Q) ∧ (Q ⇒ P) وبإزالة الـ ⇒ تتحول إلى CNF: (¬P ∨ Q) ∧ (¬Q ∨ P)."
  },
  {
    id: "orig-8", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "knn",
    stem: "In KNN classification, why is an odd value of K (like 3, 5, 7) generally preferred for binary classification?",
    options: ["It runs twice as fast", "It avoids ties during majority voting", "It eliminates the need for distance calculation", "It prevents overfitting completely"],
    answer: 1,
    explain: "عدد فردي من الجيران بيمنع التعادل (زي 2 vs 2) في التصويت بين فئتين."
  },
  {
    id: "orig-9", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "informed",
    stem: "Which statement is ALWAYS true about admissible and consistent heuristics?",
    options: ["Every admissible heuristic is consistent", "Every consistent heuristic is admissible (with h(goal)=0)", "Neither implies the other", "Consistent heuristics overestimate the true cost"],
    answer: 1,
    explain: "Consistent ⇒ Admissible دايماً! لكن العكس مش دايماً صح (زي ما شفنا في ميدترم سايبر س30!)."
  },
  {
    id: "orig-10", type: "mcq", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (مُحاكاة فاينل)", topic: "games",
    stem: "What is the time complexity of Alpha-Beta pruning with ideal (best) move ordering, compared to Minimax O(b^m)?",
    options: ["O(b^m)", "O(b^(m/2))", "O(bm)", "O(log(bm))"],
    answer: 1,
    explain: "مع أفضل ترتيب للحركات، Alpha-Beta بيضاعف العمق اللي تقدر تفحصه في نفس الوقت ⇒ O(b^(m/2))."
  },
  {
    id: "orig-e1", type: "essay", source: "original", sourceRef: "سؤال مقترح — من إعداد الموقع (تدريب مقالي شامل)", topic: "ga", marks: 6,
    stem: "In a Genetic Algorithm maximizing f(x) = x², consider a 4-chromosome population:\nC1 = 0110 (x=6), C2 = 1010 (x=10), C3 = 0011 (x=3), C4 = 1100 (x=12).\n1. Compute the fitness f(x) and Roulette Wheel selection probability for each chromosome.\n2. Perform single-point crossover between C2 and C4 after bit 2.\n3. Flip bit 3 (from left) of the first child as mutation.",
    calcFields: [
      { id: "sum", label: "Total Fitness", answer: 289, tol: 0 },
      { id: "p1", label: "P(C1) %", answer: 12.46, tol: 0.2 },
      { id: "p2", label: "P(C2) %", answer: 34.6, tol: 0.2 },
      { id: "p3", label: "P(C3) %", answer: 3.11, tol: 0.2 },
      { id: "p4", label: "P(C4) %", answer: 49.83, tol: 0.2 }
    ],
    solutionHtml: `
      <pre>1) Fitness f(x) = x²:
   C1 (0110, x=6):   f = 36    → P = 36 / 289  = 12.46%
   C2 (1010, x=10):  f = 100   → P = 100 / 289 = 34.60%
   C3 (0011, x=3):   f = 9     → P = 9 / 289   = 3.11%
   C4 (1100, x=12):  f = 144   → P = 144 / 289 = 49.83%
   Total = 36 + 100 + 9 + 144 = 289

2) Crossover between C2 &amp; C4 after bit 2:
   C2 = 10 | 10   ,   C4 = 11 | 00
   Child 1 = 1000 (x=8, f=64)
   Child 2 = 1110 (x=14, f=196 — تحسّن عن الأبوين!)

3) Mutation (flip bit 3 of Child 1 = 10[0]0):
   Child 1 mutated = 1010 (x=10, f=100)</pre>
    `
  }
];
