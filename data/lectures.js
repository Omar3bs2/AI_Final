/* =====================================================================
   Lecture Notes Summaries (Lectures 1, 2, 3, 4, 6, 7, 8)
   Distilled from the user's 61-page revision PDF (Lec 5 cancelled/skipped)
   ===================================================================== */

window.LECTURE_NOTES = [
  {
    num: "Lec 1",
    title: "Introduction to AI & Intelligent Agents",
    badgeCls: "src-med-mid",
    points: [
      "<b>Turing Test (1950):</b> NLP, Knowledge Representation, Automated Reasoning, Machine Learning. <b>Total Turing Test</b> يضيف: Computer Vision + Robotics.",
      "<b>Chinese Room (Searle):</b> Weak AI (تحاكي الفهم فقط) vs Strong AI (تفهم فعلاً وعندها وعي).",
      "<b>PEAS:</b> Performance measure (مقياس النجاح)، Environment (البيئة)، Actuators (أدوات الفعل/الحركة)، Sensors (الحساسات).",
      "<b>أنواع الـ Agents:</b> <code>Reflex</code> (الحالة الحالية فقط)، <code>Planning</code> (يحتاج model + goal)، <code>Goal-based</code> (يوصل للهدف بس)، <code>Utility / Cost-based</code> (يقارن الجودة والوقت والتكلفة)."
    ],
    table: `
      <div class="data-table-wrap"><table class="exam-table">
        <thead><tr><th>Task</th><th>Observable</th><th>Agents</th><th>Deterministic</th><th>Episodic</th><th>Static</th><th>Discrete</th></tr></thead>
        <tbody>
          <tr><td>Crossword</td><td>Fully</td><td>Single</td><td>Deterministic</td><td>Sequential</td><td>Static</td><td>Discrete</td></tr>
          <tr><td>Chess + clock</td><td>Fully</td><td>Multi</td><td>Deterministic</td><td>Sequential</td><td>Semi</td><td>Discrete</td></tr>
          <tr><td>Poker</td><td>Partially</td><td>Multi</td><td>Stochastic</td><td>Sequential</td><td>Static</td><td>Discrete</td></tr>
          <tr><td>Backgammon</td><td>Fully</td><td>Multi</td><td>Stochastic</td><td>Sequential</td><td>Static</td><td>Discrete</td></tr>
          <tr><td>Taxi driving</td><td>Partially</td><td>Multi</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td></tr>
          <tr><td>Medical diag.</td><td>Partially</td><td>Single</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td></tr>
        </tbody>
      </table></div>
    `
  },
  {
    num: "Lec 2",
    title: "Uninformed (Blind) Search",
    badgeCls: "src-cyb-mid",
    points: [
      "<b>مكوّنات مسألة البحث:</b> Initial state, Actions, Transition model, Goal test, Path cost (<b>Heuristic مش منهم!</b>).",
      "<b>Frontier (fringe/open):</b> نودز اتولّدت ولسه ما توسّعتش. <b>Explored (closed):</b> نودز اتفحصت خلاص.",
      "<b>مشكلة الـ BFS العملية:</b> الـ Memory (عند b=10, d=10 يحتاج ~10 TB!).",
      "<b>توقيت Goal Test:</b> في <b>UCS</b> بنفحص الهدف لما يتـ <b>dequeue</b> من الـ frontier مش أول ما يتولّد!",
      "<b>DLS فشلان:</b> <code>no solution</code> أو <code>cutoff</code> (مفيش حل جوه الليمت)."
    ],
    table: `
      <div class="data-table-wrap"><table class="exam-table">
        <thead><tr><th>Algorithm</th><th>Frontier</th><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr></thead>
        <tbody>
          <tr><td>BFS</td><td>FIFO Queue</td><td>Yes</td><td>Yes (cost=1)</td><td>O(bᵈ)</td><td>O(bᵈ)</td></tr>
          <tr><td>DFS</td><td>LIFO Stack</td><td>No</td><td>No</td><td>O(bᵐ)</td><td>O(b·m)</td></tr>
          <tr><td>DLS (ℓ)</td><td>LIFO + limit</td><td>if d &lt; ℓ</td><td>No</td><td>O(b^ℓ)</td><td>O(b·ℓ)</td></tr>
          <tr><td>IDS</td><td>Growing DLS</td><td>Yes</td><td>Yes (cost=1)</td><td>O(bᵈ)</td><td>O(b·d)</td></tr>
          <tr><td>Bidirectional</td><td>2 ends</td><td>Yes</td><td>Yes</td><td>O(b^(d/2))</td><td>O(b^(d/2))</td></tr>
          <tr><td>UCS</td><td>PQ by g(n)</td><td>Yes (cost&gt;0)</td><td>Yes</td><td>—</td><td>—</td></tr>
        </tbody>
      </table></div>
    `
  },
  {
    num: "Lec 3",
    title: "Informed (Heuristic) Search",
    badgeCls: "src-med-mid",
    points: [
      "<b>Greedy Best-First:</b> <code>f(n) = h(n)</code> — سريع لكن مش optimal وممكن يدخل loops في tree search.",
      "<b>A*:</b> <code>f(n) = g(n) + h(n)</code> = UCS + Greedy. لو <code>h(n)=0</code> للكل يبقى A* بيتصرف زي UCS بالظبط!",
      "<b>Admissible:</b> <code>h(n) ≤ h*(n)</code> (متفائل — عمره ما يبالغ في التكلفة). <b>Consistent:</b> <code>h(u) ≤ c(u,v) + h(v)</code>.",
      "<b>العلاقة الذهبية:</b> كل <b>Consistent</b> هو <b>Admissible</b>، لكن مش كل Admissible هو Consistent!",
      "<b>8-Puzzle heuristics:</b> <code>h1</code> = misplaced tiles | <code>h2</code> = Manhattan distances (الأقوى لأن <code>h2 ≥ h1</code> دايماً)."
    ]
  },
  {
    num: "Lec 4",
    title: "Adversarial Search (Games)",
    badgeCls: "src-cyb-mid",
    points: [
      "<b>Zero-sum game:</b> قيم الفوز والخسارة متساوية في المقدار ومختلفة في الإشارة.",
      "<b>تعريف اللعبة:</b> <code>S₀, Player(s), Actions(s), Result(s,a), TerminalTest(s), Utility(s,p)</code>.",
      "<b>Minimax Complexity:</b> Time = <code>O(bᵐ)</code>، Space = <code>O(b·m)</code> (زي DFS).",
      "<b>Alpha-Beta Pruning:</b> يبدأ بـ <code>α = −∞, β = +∞</code>. يرجّع <b>نفس قرار Minimax</b> بعدد نودز أقل. التقليم لما <b><code>α ≥ β</code></b> (أو <code>β ≤ α</code>). أول فرع على الشمال مستحيل يتقلّم بالكامل!",
      "<b>أهمية ترتيب الأبناء:</b> لو أحسن حركات اتفحصت الأول، التعقيد بينزل لـ <code>O(b^(m/2))</code>."
    ]
  },
  {
    num: "Lec 6",
    title: "Local Search & Genetic Algorithms",
    badgeCls: "src-fall-final",
    points: [
      "<b>Local Search:</b> المسار غير مهم — المهم الـ goal state (زي 8-Queens و TSP). ميزة ضخمة: <b>ذاكرة قليلة جداً</b>!",
      "<b>Hill Climbing:</b> يقف لما مفيش neighbor أحسن. أنواعه: <code>Stochastic</code> (اختيار عشوائي من الصاعد)، <code>First-choice</code> (أول جار أحسن)، <code>Random-restart</code> (إعادة من نقطة عشوائية عند الوقوف).",
      "<b>مشاكله:</b> Local maximum، Flat local maximum، <b>Shoulder</b> (مسطح لكن ممكن يطلع فوق تاني).",
      "<b>Genetic Algorithms (John Holland):</b> الدورة: <code>Fitness → Selection (Roulette Wheel) → Crossover → Mutation</code> + <b>Elitism</b> (نسخ الأفضل كما هم).",
      "<b>Roulette Wheel:</b> احتمال الاختيار = <code>fitnessᵢ / Σfitness</code>."
    ]
  },
  {
    num: "Lec 7",
    title: "Knowledge-Based Agents & Propositional Logic",
    badgeCls: "src-spring-final",
    points: [
      "<b>KB Agent:</b> يتكوّن من <b>Knowledge Base + Inference System</b>. <code>TELL</code> يضيف جملة، <code>ASK</code> يستعلم.",
      "<b>Wumpus World:</b> Sensors = Stench, Breeze, Glitter, Bump, Scream | Actuators = Turn, Forward, Grab, Release, Shoot | Performance = gold +1000, death −1000, step −1, arrow −10. البيئة: Partially observable, deterministic, sequential, static, discrete, single-agent.",
      "<b>Entailment:</b> <code>KB ⊨ α ⇔ M(KB) ⊆ M(α)</code>. جدول الحقيقة لـ n رمز فيه <code>2ⁿ</code> نموذج (7 رموز = 128).",
      "<b>Valid</b> (True في كل النماذج: <code>A∨¬A</code>) | <b>Satisfiable</b> (True في نموذج واحد على الأقل) | <b>Unsatisfiable</b> (False دايماً: <code>A∧¬A</code>).",
      "<b>تحويل CNF:</b> (1) شيل <code>⇔</code> (2) شيل <code>⇒</code> بـ <code>¬A∨B</code> (3) De Morgan (4) وزّع <code>∨</code> على <code>∧</code>."
    ]
  },
  {
    num: "Lec 8",
    title: "Learning Agents, ML, KNN & Metrics",
    badgeCls: "src-spring-final",
    points: [
      "<b>أنواع ML:</b> <code>Supervised</code> (بيانات labeled: Classification فئات / Regression أرقام مستمرة)، <code>Unsupervised</code> (بدون labels: Clustering)، <code>Reinforcement</code> (ثواب وعقاب).",
      "<b>مراحل Supervised Learning:</b> <code>Data acquisition → Data cleaning → Model training → Model testing → Deployment</code>.",
      "<b>أنواع الـ Features:</b> Numerical (Continuous / Discrete)، Categorical (Nominal بدون ترتيب زي Gender / Ordinal بترتيب زي 1–3 أو Education)، Text, Image, Time-series.",
      "<b>Overfitting:</b> عالي في Train ووحش في Test (حفظ الضوضاء). <b>Underfitting:</b> وحش في الاتنين (متعلمش كفاية).",
      "<b>KNN:</b> Euclidean distance <code>√((x₂−x₁)² + (y₂−y₁)²)</code> — نختار <b>K فردي</b> لمنع التعادل، وبالأقل test error.",
      "<b>Confusion Matrix (N×N لـ N فئات):</b> Accuracy مضللة لو الفئات غير متوازنة! في الطب <b>FN</b> أخطر (عايز Recall عالي)، وفي السبام <b>FP</b> أخطر."
    ]
  }
];
