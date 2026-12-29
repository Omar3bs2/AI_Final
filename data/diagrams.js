/* =====================================================================
   Crisp inline SVG Diagrams for Dr. Noha Yehia's AI Exams
   All edge weights, heuristics, and leaf values verified against exam scans.
   ===================================================================== */

window.DIAGRAMS = {
  /* 1. Medical Informatics Midterm (24/11/2025) Search Graph (S -> G) */
  medSearchGraph(opts = {}) {
    const visited = new Set(opts.visited || []);
    const path = new Set(opts.path || []);
    const active = opts.active || null;
    const nodes = [
      { id: "S", h: 9, x: 160, y: 38 },
      { id: "B", h: 7, x: 60, y: 120 },
      { id: "C", h: 10, x: 160, y: 120 },
      { id: "D", h: 7, x: 260, y: 120 },
      { id: "E", h: 1, x: 60, y: 215 },
      { id: "F", h: 1, x: 60, y: 300 },
      { id: "G", h: 0, x: 160, y: 300 }
    ];
    const edges = [
      { from: "S", to: "B", w: 2, lx: 95, ly: 70 },
      { from: "S", to: "C", w: 1, lx: 173, ly: 80 },
      { from: "S", to: "D", w: 10, lx: 224, ly: 70 },
      { from: "B", to: "E", w: 7, lx: 43, ly: 168 },
      { from: "C", to: "G", w: 15, lx: 178, ly: 210 },
      { from: "E", to: "F", w: 1, lx: 43, ly: 258 },
      { from: "E", to: "G", w: 2, lx: 118, ly: 248 },
      { from: "F", to: "G", w: 3, lx: 110, ly: 318 }
    ];
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const pathEdges = new Set(opts.pathEdges || []);

    return `
      <svg viewBox="0 0 320 340" width="320" height="340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medical Informatics Midterm Graph">
        <defs>
          <marker id="arr-med" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/>
          </marker>
          <marker id="arr-path" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L8,3.5 L0,7 z" fill="#059669"/>
          </marker>
        </defs>
        ${edges.map(e => {
          const a = byId[e.from], b = byId[e.to];
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
          const r = 24;
          const x1 = a.x + (dx / len) * r, y1 = a.y + (dy / len) * r;
          const x2 = b.x - (dx / len) * (r + 3), y2 = b.y - (dy / len) * (r + 3);
          const isPathEdge = pathEdges.has(`${e.from}->${e.to}`);
          return `
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
              stroke="${isPathEdge ? '#059669' : '#64748b'}"
              stroke-width="${isPathEdge ? 3.5 : 2}"
              marker-end="url(#${isPathEdge ? 'arr-path' : 'arr-med'})"/>
            <rect x="${e.lx - 11}" y="${e.ly - 10}" width="22" height="17" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
            <text x="${e.lx}" y="${e.ly + 2}" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter, sans-serif" fill="${isPathEdge ? '#059669' : 'var(--text, #111827)'}">${e.w}</text>
          `;
        }).join("")}
        ${nodes.map(n => {
          let fill = "var(--surface, #fff)";
          let stroke = "#4338ca";
          let sw = 2.2;
          if (n.id === active) { fill = "#fef3c7"; stroke = "#d97706"; sw = 3.5; }
          else if (path.has(n.id)) { fill = "#d1fae5"; stroke = "#059669"; sw = 3; }
          else if (visited.has(n.id)) { fill = "#dbeafe"; stroke = "#2563eb"; sw = 2.6; }
          return `
            <g>
              <circle cx="${n.x}" cy="${n.y}" r="24" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
              <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-size="15" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${n.id}</text>
              <text x="${n.x}" y="${n.y + 13}" text-anchor="middle" font-size="10.5" font-weight="600" font-family="JetBrains Mono, monospace" fill="#475569">h=${n.h}</text>
            </g>
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 2. Cyber Security Midterm (20/04/2026) Search Graph (S -> G) */
  cyberSearchGraph() {
    const nodes = [
      { id: "S", h: 11, x: 55, y: 120, hpos: "top" },
      { id: "A", h: 10, x: 150, y: 65, hpos: "top" },
      { id: "D", h: 9, x: 150, y: 175, hpos: "bottom" },
      { id: "B", h: 6, x: 265, y: 65, hpos: "top" },
      { id: "E", h: 7, x: 265, y: 175, hpos: "bottom" },
      { id: "C", h: 4, x: 380, y: 65, hpos: "top" },
      { id: "F", h: 3.5, x: 380, y: 175, hpos: "bottom" },
      { id: "G", h: 0, x: 475, y: 120, hpos: "top" }
    ];
    const edges = [
      { from: "S", to: "A", w: 3, lx: 96, ly: 82 },
      { from: "S", to: "D", w: 4, lx: 96, ly: 162 },
      { from: "A", to: "B", w: 4, lx: 207, ly: 52 },
      { from: "A", to: "D", w: 5, lx: 164, ly: 120 },
      { from: "B", to: "C", w: 4, lx: 322, ly: 52 },
      { from: "B", to: "E", w: 5, lx: 280, ly: 120 },
      { from: "D", to: "E", w: 2, lx: 207, ly: 190 },
      { from: "E", to: "F", w: 4, lx: 322, ly: 190 },
      { from: "F", to: "G", w: 3.5, lx: 438, ly: 160 }
    ];
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    return `
      <svg viewBox="0 0 530 235" width="530" height="235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyber Security Midterm Graph">
        <defs>
          <marker id="arr-cyb" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/>
          </marker>
        </defs>
        ${edges.map(e => {
          const a = byId[e.from], b = byId[e.to];
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
          const r = 21;
          const x1 = a.x + (dx / len) * r, y1 = a.y + (dy / len) * r;
          const x2 = b.x - (dx / len) * (r + 3), y2 = b.y - (dy / len) * (r + 3);
          return `
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="2" marker-end="url(#arr-cyb)"/>
            <rect x="${e.lx - 13}" y="${e.ly - 9}" width="26" height="16" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
            <text x="${e.lx}" y="${e.ly + 3}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="Inter, sans-serif" fill="var(--text, #111827)">${e.w}</text>
          `;
        }).join("")}
        ${nodes.map(n => {
          const hy = n.hpos === "top" ? n.y - 28 : n.y + 34;
          const isGoal = n.id === "G";
          const isStart = n.id === "S";
          return `
            <circle cx="${n.x}" cy="${n.y}" r="21"
              fill="${isGoal ? '#d1fae5' : isStart ? '#eef2ff' : 'var(--surface, #fff)'}"
              stroke="${isGoal ? '#059669' : '#4338ca'}" stroke-width="${isGoal || isStart ? 2.8 : 2}"/>
            <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="14" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${n.id}</text>
            <text x="${n.x}" y="${hy}" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${n.h}</text>
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 3. Medical Informatics Midterm Game Tree (A -> B,C,D -> E..M) */
  medGameTree(showValues = false) {
    const nodes = {
      A: [260, 32],
      B: [95, 108], C: [260, 108], D: [425, 108],
      E: [40, 185], F: [95, 185], G: [150, 185],
      H: [205, 185], I: [260, 185], J: [315, 185],
      K: [370, 185], L: [425, 185], M: [480, 185]
    };
    const vals = { E: 3, F: 2, G: 1, H: 7, I: 8, J: 9, K: 4, L: 6, M: 5 };
    const solved = { A: 7, B: 1, C: 7, D: 4 };
    const links = [
      ["A","B"],["A","C"],["A","D"],
      ["B","E"],["B","F"],["B","G"],
      ["C","H"],["C","I"],["C","J"],
      ["D","K"],["D","L"],["D","M"]
    ];
    return `
      <svg viewBox="0 0 530 230" width="530" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medical Midterm Game Tree">
        <text x="12" y="36" font-size="11" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        <text x="12" y="112" font-size="11" font-weight="800" fill="#dc2626" font-family="Inter, sans-serif">MIN</text>
        ${links.map(([p, c]) => {
          const [x1, y1] = nodes[p], [x2, y2] = nodes[c];
          const pruned = showValues && (c === "L" || c === "M");
          return `<line x1="${x1}" y1="${y1 + 17}" x2="${x2}" y2="${y2 - 17}" stroke="${pruned ? '#dc2626' : '#64748b'}" stroke-width="1.8" ${pruned ? 'stroke-dasharray="4 3"' : ''}/>`;
        }).join("")}
        ${Object.entries(nodes).map(([id, [x, y]]) => {
          const isLeaf = id in vals;
          const pruned = showValues && (id === "L" || id === "M");
          return `
            <circle cx="${x}" cy="${y}" r="17"
              fill="${pruned ? '#fee2e2' : isLeaf ? 'var(--surface, #fff)' : '#eef2ff'}"
              stroke="${pruned ? '#dc2626' : '#4338ca'}" stroke-width="2"/>
            <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${id}</text>
            ${isLeaf ? `<text x="${x}" y="${y + 32}" text-anchor="middle" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${pruned ? '#dc2626' : 'var(--text, #111827)'}">${vals[id]}${pruned ? ' ✕' : ''}</text>` : ""}
            ${!isLeaf && showValues ? `<text x="${x + 25}" y="${y + 4}" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" fill="#059669">${solved[id]}</text>` : ""}
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 4. Cyber Security Midterm 4-level Game Tree (A -> B,C,D -> E..J -> K..V) */
  cyberGameTree(showValues = false) {
    const pos = {
      A: [285, 26],
      B: [105, 84], C: [285, 84], D: [465, 84],
      E: [58, 144], F: [152, 144], G: [248, 144], H: [322, 144], I: [418, 144], J: [512, 144],
      K: [34, 206], L: [82, 206], M: [128, 206], N: [176, 206],
      O: [248, 206],
      P: [298, 206], R: [346, 206],
      S: [394, 206], T: [442, 206], U: [488, 206], V: [536, 206]
    };
    const leaves = { K:2, L:3, M:5, N:7, O:0, P:4, R:5, S:2, T:1, U:7, V:6 };
    const solved = { A:3, B:3, C:0, D:2, E:3, F:7, G:0, H:5, I:2, J:7 };
    const links = [
      ["A","B"],["A","C"],["A","D"],
      ["B","E"],["B","F"],["C","G"],["C","H"],["D","I"],["D","J"],
      ["E","K"],["E","L"],["F","M"],["F","N"],["G","O"],
      ["H","P"],["H","R"],["I","S"],["I","T"],["J","U"],["J","V"]
    ];
    return `
      <svg viewBox="0 0 580 245" width="580" height="245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyber Security Midterm Game Tree">
        <text x="556" y="30" font-size="10" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        <text x="556" y="88" font-size="10" font-weight="800" fill="#dc2626" font-family="Inter, sans-serif">MIN</text>
        <text x="556" y="148" font-size="10" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        <text x="556" y="210" font-size="10" font-weight="800" fill="#dc2626" font-family="Inter, sans-serif">MIN</text>
        ${links.map(([p, c]) => {
          const [x1, y1] = pos[p], [x2, y2] = pos[c];
          const pruned = showValues && ["H","P","R"].includes(c);
          return `<line x1="${x1}" y1="${y1 + 14}" x2="${x2}" y2="${y2 - 14}" stroke="${pruned ? '#dc2626' : '#64748b'}" stroke-width="1.6" ${pruned ? 'stroke-dasharray="4 3"' : ''}/>`;
        }).join("")}
        ${Object.entries(pos).map(([id, [x, y]]) => {
          const isLeaf = id in leaves;
          const pruned = showValues && ["H","P","R"].includes(id);
          return `
            <circle cx="${x}" cy="${y}" r="14"
              fill="${pruned ? '#fee2e2' : isLeaf ? 'var(--surface, #fff)' : '#eef2ff'}"
              stroke="${pruned ? '#dc2626' : '#4338ca'}" stroke-width="1.8"/>
            <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${id}</text>
            ${isLeaf ? `<text x="${x}" y="${y + 27}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="${pruned ? '#dc2626' : 'var(--text, #111827)'}">${leaves[id]}</text>` : ""}
            ${!isLeaf && showValues ? `<text x="${x + 19}" y="${y + 3}" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace" fill="${pruned ? '#dc2626' : '#059669'}">${pruned && id==='H' ? '✕' : solved[id]}</text>` : ""}
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 5. Fall 2024/2025 Final Exam (12-1-2025) Q1 Game Tree */
  fallFinalGameTree(showSolved = false) {
    // Root MAX -> L(MIN), R(MIN)
    // L -> L1 MAX(8,3), L2 MAX(8,9,5)
    // R -> R1 MAX(7,10), R2 MAX(5,3), R3 MAX(13,6)
    const nodes = {
      Root: [275, 28, "MAX", 8],
      L: [135, 96, "MIN", 8],
      R: [395, 96, "MIN", 5],
      L1: [72, 166, "MAX", 8],
      L2: [188, 166, "MAX", 9],
      R1: [302, 166, "MAX", 10],
      R2: [395, 166, "MAX", 5],
      R3: [488, 166, "MAX", 13]
    };
    const leaves = [
      { p: "L1", x: 48, v: 8, pr: false },
      { p: "L1", x: 96, v: 3, pr: false },
      { p: "L2", x: 148, v: 8, pr: false },
      { p: "L2", x: 188, v: 9, pr: "soft" },
      { p: "L2", x: 228, v: 5, pr: "soft" },
      { p: "R1", x: 278, v: 7, pr: false },
      { p: "R1", x: 326, v: 10, pr: false },
      { p: "R2", x: 372, v: 5, pr: false },
      { p: "R2", x: 418, v: 3, pr: false },
      { p: "R3", x: 465, v: 13, pr: "hard" },
      { p: "R3", x: 511, v: 6, pr: "hard" }
    ];
    const links = [
      ["Root","L"],["Root","R"],
      ["L","L1"],["L","L2"],
      ["R","R1"],["R","R2"],["R","R3"]
    ];
    return `
      <svg viewBox="0 0 550 250" width="550" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fall 2024/2025 Final Exam Game Tree">
        <text x="12" y="32" font-size="11" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        <text x="12" y="100" font-size="11" font-weight="800" fill="#dc2626" font-family="Inter, sans-serif">MIN</text>
        <text x="12" y="170" font-size="11" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        ${links.map(([p, c]) => {
          const [x1, y1] = nodes[p], [x2, y2] = nodes[c];
          const isPruned = showSolved && c === "R3";
          const isChosen = showSolved && p === "Root" && c === "L";
          return `<line x1="${x1}" y1="${y1 + 14}" x2="${x2}" y2="${y2 - 14}"
            stroke="${isPruned ? '#dc2626' : isChosen ? '#059669' : '#64748b'}"
            stroke-width="${isChosen ? 3.2 : 1.9}"
            ${isPruned ? 'stroke-dasharray="4 3"' : ''}/>`;
        }).join("")}
        ${leaves.map(l => {
          const [px, py] = nodes[l.p];
          const isHard = showSolved && l.pr === "hard";
          const isSoft = showSolved && l.pr === "soft";
          const stroke = isHard ? "#dc2626" : isSoft ? "#d97706" : "#64748b";
          return `
            <line x1="${px}" y1="${py + 14}" x2="${l.x}" y2="216" stroke="${stroke}" stroke-width="1.6" ${isHard || isSoft ? 'stroke-dasharray="4 3"' : ''}/>
            <text x="${l.x}" y="232" text-anchor="middle" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace" fill="${isHard ? '#dc2626' : isSoft ? '#d97706' : 'var(--text, #111827)'}">${l.v}</text>
            ${isHard ? `<text x="${l.x}" y="246" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">✕</text>` : ""}
            ${isSoft ? `<text x="${l.x}" y="246" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706">α≥β</text>` : ""}
          `;
        }).join("")}
        ${Object.entries(nodes).map(([id, [x, y, role, val]]) => {
          const isHard = showSolved && id === "R3";
          return `
            <circle cx="${x}" cy="${y}" r="14"
              fill="${isHard ? '#fee2e2' : showSolved ? '#d1fae5' : '#eef2ff'}"
              stroke="${isHard ? '#dc2626' : showSolved ? '#059669' : '#4338ca'}" stroke-width="2"/>
            <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" fill="#111827">${showSolved ? val : ''}</text>
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 6. Consistency Triangle Graph (used in both Midterms Q30) */
  consistencyGraph(hA, hB, hG = 0) {
    return `
      <svg viewBox="0 0 280 175" width="280" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Consistency Heuristic Triangle">
        <defs>
          <marker id="arr-con" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L8,3.5 L0,7 z" fill="#475569"/>
          </marker>
        </defs>
        <line x1="83" y1="45" x2="205" y2="45" stroke="#475569" stroke-width="2" marker-end="url(#arr-con)"/>
        <line x1="62" y1="67" x2="62" y2="117" stroke="#475569" stroke-width="2" marker-end="url(#arr-con)"/>
        <line x1="81" y1="130" x2="210" y2="59" stroke="#475569" stroke-width="2" marker-end="url(#arr-con)"/>
        <text x="145" y="37" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" fill="var(--text, #111827)">6</text>
        <text x="45" y="96" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" fill="var(--text, #111827)">2</text>
        <text x="155" y="106" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" fill="var(--text, #111827)">3</text>
        <circle cx="62" cy="45" r="21" fill="#eef2ff" stroke="#4338ca" stroke-width="2.2"/>
        <text x="62" y="50" text-anchor="middle" font-size="15" font-weight="800" font-family="Inter, sans-serif" fill="#111827">A</text>
        <text x="62" y="16" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${hA}</text>
        <circle cx="62" cy="140" r="21" fill="var(--surface, #fff)" stroke="#4338ca" stroke-width="2.2"/>
        <text x="62" y="145" text-anchor="middle" font-size="15" font-weight="800" font-family="Inter, sans-serif" fill="#111827">B</text>
        <text x="62" y="172" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${hB}</text>
        <circle cx="229" cy="45" r="21" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
        <text x="229" y="50" text-anchor="middle" font-size="15" font-weight="800" font-family="Inter, sans-serif" fill="#111827">G</text>
        <text x="229" y="16" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="#059669">h=${hG}</text>
      </svg>
    `;
  },

  /* 7. Fall 2024/2025 Final Exam Hill Climbing Curve */
  hillClimbingCurve() {
    return `
      <svg viewBox="0 0 380 210" width="380" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hill Climbing Objective Function Curve">
        <!-- Axes -->
        <line x1="40" y1="175" x2="355" y2="175" stroke="#475569" stroke-width="2"/>
        <line x1="40" y1="175" x2="40" y2="20" stroke="#475569" stroke-width="2"/>
        <text x="35" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text, #111827)" font-family="Inter, sans-serif">objective function</text>
        <text x="335" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text, #111827)" font-family="Inter, sans-serif">state space</text>
        <!-- Curve: starts low, rises to flat plateau (3), rises sharply to global max (1), drops low, rises to local max (2), drops, smaller bump -->
        <path d="M 42 155 Q 72 150, 86 112 L 116 112 Q 124 44, 134 42 Q 146 42, 160 112 Q 178 164, 198 158 Q 214 148, 224 114 Q 232 98, 240 114 Q 252 146, 260 148 Q 272 126, 286 130 Q 302 154, 326 160"
          fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Point 1: Global max -->
        <circle cx="134" cy="42" r="4.5" fill="#111827"/>
        <text x="148" y="39" font-size="13" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">1</text>
        <!-- Point 2: Local max -->
        <circle cx="232" cy="105" r="4.5" fill="#111827"/>
        <text x="245" y="96" font-size="13" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">2</text>
        <!-- Point 3: Plateau -->
        <circle cx="101" cy="112" r="4.5" fill="#111827"/>
        <text x="87" y="96" font-size="13" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">3</text>
        <!-- Current state -->
        <circle cx="212" cy="144" r="4" fill="#2563eb"/>
        <line x1="212" y1="148" x2="212" y2="175" stroke="#2563eb" stroke-dasharray="3 3"/>
        <text x="212" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb" font-family="Inter, sans-serif">current state</text>
      </svg>
    `;
  },

  /* 8. Cyber Security Midterm 19/11/2026 Directed Weighted Graph (Q11–Q20) */
  cyberNovGraph() {
    const nodes = [
      { id: "S", h: 10, x: 48, y: 120, dy: -28 },
      { id: "A", h: 8, x: 138, y: 52, dy: -28 },
      { id: "B", h: 6, x: 138, y: 188, dy: 34 },
      { id: "C", h: 5, x: 245, y: 52, dy: -28 },
      { id: "D", h: 4, x: 245, y: 130, dy: -26 },
      { id: "E", h: 3, x: 245, y: 208, dy: 34 },
      { id: "F", h: 2, x: 355, y: 88, dy: -26 },
      { id: "G", h: 0, x: 460, y: 120, dy: -28 }
    ];
    const edges = [
      { from:"S", to:"A", w:2, lx:85, ly:76 },
      { from:"S", to:"B", w:5, lx:85, ly:164 },
      { from:"A", to:"C", w:3, lx:192, ly:42 },
      { from:"A", to:"D", w:6, lx:196, ly:86 },
      { from:"B", to:"D", w:2, lx:196, ly:165 },
      { from:"B", to:"E", w:4, lx:192, ly:208 },
      { from:"C", to:"F", w:4, lx:304, ly:60 },
      { from:"D", to:"F", w:3, lx:299, ly:102 },
      { from:"D", to:"G", w:8, lx:355, ly:135 },
      { from:"E", to:"G", w:3, lx:365, ly:178 },
      { from:"F", to:"G", w:2, lx:412, ly:95 }
    ];
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    return `
      <svg viewBox="0 0 510 255" width="510" height="255" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyber Security Nov-2026 Graph">
        <defs>
          <marker id="arr-cn" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/>
          </marker>
        </defs>
        ${edges.map(e => {
          const a = byId[e.from], b = byId[e.to];
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
          const r = 20;
          const x1 = a.x + (dx/len)*r, y1 = a.y + (dy/len)*r;
          const x2 = b.x - (dx/len)*(r+3), y2 = b.y - (dy/len)*(r+3);
          return `
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="2" marker-end="url(#arr-cn)"/>
            <rect x="${e.lx-10}" y="${e.ly-9}" width="20" height="16" rx="4" fill="var(--surface, #fff)" opacity="0.93"/>
            <text x="${e.lx}" y="${e.ly+3}" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" fill="var(--text, #111827)">${e.w}</text>
          `;
        }).join("")}
        ${nodes.map(n => `
          <circle cx="${n.x}" cy="${n.y}" r="20" fill="${n.id==='G'?'#d1fae5':n.id==='S'?'#eef2ff':'var(--surface, #fff)'}" stroke="${n.id==='G'?'#059669':'#4338ca'}" stroke-width="2.2"/>
          <text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="14" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${n.id}</text>
          <text x="${n.x}" y="${n.y+n.dy}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${n.h}</text>
        `).join("")}
      </svg>
    `;
  },

  /* 9. Cyber Security Midterm 19/11/2026 Negative Game Tree (Q21–Q25) */
  cyberNovGameTree(showSolved = false) {
    const pos = {
      A: [280, 28],
      B: [145, 92], C: [415, 92],
      D: [80, 158], E: [210, 158], F: [350, 158], G: [480, 158]
    };
    const leaves = [
      { p:"D", x:42, v:-4, pr:false }, { p:"D", x:80, v:0, pr:false }, { p:"D", x:118, v:-9, pr:false },
      { p:"E", x:172, v:5, pr:false }, { p:"E", x:210, v:-7, pr:true }, { p:"E", x:248, v:3, pr:true },
      { p:"F", x:312, v:-7, pr:false }, { p:"F", x:350, v:-4, pr:false }, { p:"F", x:388, v:-3, pr:false },
      { p:"G", x:442, v:2, pr:true }, { p:"G", x:480, v:8, pr:true }, { p:"G", x:518, v:5, pr:true }
    ];
    const solved = { A:0, B:0, C:-3, D:0, E:5, F:-3, G:8 };
    const links = [["A","B"],["A","C"],["B","D"],["B","E"],["C","F"],["C","G"]];
    return `
      <svg viewBox="0 0 560 238" width="560" height="238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyber Nov-2026 Game Tree">
        <text x="10" y="32" font-size="10.5" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        <text x="10" y="96" font-size="10.5" font-weight="800" fill="#dc2626" font-family="Inter, sans-serif">MIN</text>
        <text x="10" y="162" font-size="10.5" font-weight="800" fill="#4338ca" font-family="Inter, sans-serif">MAX</text>
        ${links.map(([p,c]) => {
          const [x1,y1]=pos[p],[x2,y2]=pos[c];
          const pr = showSolved && c==="G";
          return `<line x1="${x1}" y1="${y1+16}" x2="${x2}" y2="${y2-16}" stroke="${pr?'#dc2626':'#64748b'}" stroke-width="1.9" ${pr?'stroke-dasharray="4 3"':''}/>`;
        }).join("")}
        ${leaves.map(l => {
          const [px,py]=pos[l.p];
          const pr = showSolved && l.pr;
          return `
            <line x1="${px}" y1="${py+16}" x2="${l.x}" y2="208" stroke="${pr?'#dc2626':'#64748b'}" stroke-width="1.6" ${pr?'stroke-dasharray="4 3"':''}/>
            <text x="${l.x}" y="224" text-anchor="middle" font-size="12.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="${pr?'#dc2626':'var(--text, #111827)'}">${l.v}${pr?' ✕':''}</text>
          `;
        }).join("")}
        ${Object.entries(pos).map(([id,[x,y]]) => {
          const pr = showSolved && id==="G";
          return `
            <circle cx="${x}" cy="${y}" r="16" fill="${pr?'#fee2e2':'#eef2ff'}" stroke="${pr?'#dc2626':'#4338ca'}" stroke-width="2"/>
            <text x="${x}" y="${y+5}" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${id}</text>
            ${showSolved ? `<text x="${x+23}" y="${y+4}" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="${pr?'#dc2626':'#059669'}">${pr?'✕':solved[id]}</text>` : ''}
          `;
        }).join("")}
      </svg>
    `;
  },

  /* 10. Cyber Nov-2026 Q30 TSP 4-city Graph */
  cyberNovTsp() {
    const p = { 1:[140,28], 2:[40,175], 3:[240,175], 4:[140,122] };
    const edges = [
      [1,2,4,76,94],[1,3,2,202,94],[1,4,1,153,76],
      [2,3,13,140,188],[2,4,9,86,143],[3,4,8,194,143]
    ];
    return `
      <svg viewBox="0 0 280 205" width="280" height="205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TSP 4-city Graph">
        ${edges.map(([a,b,w,lx,ly]) => `
          <line x1="${p[a][0]}" y1="${p[a][1]}" x2="${p[b][0]}" y2="${p[b][1]}" stroke="#64748b" stroke-width="2"/>
          <rect x="${lx-11}" y="${ly-9}" width="22" height="16" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
          <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="12" font-weight="800" font-family="Inter, sans-serif" fill="var(--text, #111827)">${w}</text>
        `).join("")}
        ${Object.entries(p).map(([id,[x,y]]) => `
          <circle cx="${x}" cy="${y}" r="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2.2"/>
          <text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${id}</text>
        `).join("")}
      </svg>
    `;
  },

  /* 11. Revision Lecture Exam Q4 A* Search Graph */
  revisionAstarGraph() {
    const nodes = [
      { id:"S", h:5, x:50, y:168, dy:32 },
      { id:"A", h:3, x:115, y:88, dy:-26 },
      { id:"B", h:4, x:230, y:36, dy:-22 },
      { id:"C", h:2, x:230, y:118, dy:31 },
      { id:"D", h:6, x:345, y:82, dy:-26 },
      { id:"G", h:0, x:455, y:168, dy:32 }
    ];
    const edges = [
      ["S","A",1,71,122],["S","G",10,255,184],
      ["A","B",2,165,52],["A","C",1,170,116],
      ["B","D",5,292,50],["C","D",3,286,90],
      ["C","G",4,342,155],["D","G",6,412,116]
    ];
    const byId = Object.fromEntries(nodes.map(n=>[n.id,n]));
    return `
      <svg viewBox="0 0 505 210" width="505" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Revision Exam Q4 A* Graph">
        <defs><marker id="arr-rev" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/></marker></defs>
        ${edges.map(([u,v,w,lx,ly]) => {
          const a=byId[u], b=byId[v], dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy), r=19;
          return `<line x1="${a.x+dx/len*r}" y1="${a.y+dy/len*r}" x2="${b.x-dx/len*(r+3)}" y2="${b.y-dy/len*(r+3)}" stroke="#64748b" stroke-width="2" marker-end="url(#arr-rev)"/>
          <rect x="${lx-10}" y="${ly-9}" width="20" height="16" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
          <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Inter, sans-serif" fill="#dc2626">${w}</text>`;
        }).join("")}
        ${nodes.map(n => `
          <circle cx="${n.x}" cy="${n.y}" r="19" fill="${n.id==='G'?'#d1fae5':n.id==='S'?'#eef2ff':'var(--surface, #fff)'}" stroke="${n.id==='G'?'#059669':'#4338ca'}" stroke-width="2.2"/>
          <text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="13.5" font-weight="800" font-family="Inter, sans-serif" fill="#111827">${n.id}</text>
          <text x="${n.x}" y="${n.y+n.dy}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${n.h}</text>
        `).join("")}
      </svg>
    `;
  },

  /* 12. Fall 2024 Midterm (27/11/2024) Q1A DFS & UCS Graph */
  fall24MidQ1Graph() {
    const nodes = {
      S:[200,32], A:[95,105], B:[200,105], C:[305,105], D:[45,185], E:[135,185], G:[235,185]
    };
    const edges = [
      ["S","A",3,136,62],["S","B",1,213,70],["S","C",8,263,62],
      ["A","D",3,58,140],["A","E",7,125,142],["A","G",15,172,135],
      ["B","G",20,227,142],["C","G",5,280,148]
    ];
    return `
      <svg viewBox="0 0 360 220" width="360" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fall 2024 Midterm Q1A Graph">
        <defs><marker id="arr-fm1" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/></marker></defs>
        ${edges.map(([u,v,w,lx,ly]) => {
          const [ax,ay]=nodes[u], [bx,by]=nodes[v], dx=bx-ax, dy=by-ay, len=Math.hypot(dx,dy), r=18;
          return `<line x1="${ax+dx/len*r}" y1="${ay+dy/len*r}" x2="${bx-dx/len*(r+3)}" y2="${by-dy/len*(r+3)}" stroke="#64748b" stroke-width="2" marker-end="url(#arr-fm1)"/>
          <rect x="${lx-10}" y="${ly-9}" width="20" height="15" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
          <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">${w}</text>`;
        }).join("")}
        ${Object.entries(nodes).map(([id,[x,y]]) => `
          <circle cx="${x}" cy="${y}" r="18" fill="${id==='G'?'#d1fae5':id==='S'?'#eef2ff':'var(--surface, #fff)'}" stroke="${id==='G'?'#059669':'#4338ca'}" stroke-width="2.2"/>
          <text x="${x}" y="${y+5}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#111827">${id}</text>
        `).join("")}
      </svg>
    `;
  },

  /* 13. Fall 2024 Midterm (27/11/2024) Q2 A* Graph */
  fall24MidQ2Graph() {
    const nodes = [
      {id:"S",h:6,x:48,y:115,dy:-26}, {id:"A",h:4,x:145,y:50,dy:-26}, {id:"B",h:4,x:145,y:180,dy:32},
      {id:"C",h:4,x:255,y:50,dy:-26}, {id:"D",h:3.5,x:255,y:180,dy:32},
      {id:"E",h:1,x:365,y:50,dy:-26}, {id:"F",h:1,x:365,y:180,dy:32}, {id:"G",h:0,x:462,y:115,dy:-26}
    ];
    const edges = [
      ["S","A",2,90,74],["S","B",3,90,156],["A","C",3,200,39],
      ["B","C",1,196,112],["B","D",3,200,192],["C","E",3,310,39],
      ["C","D",1,269,115],["D","F",2,310,192],["E","G",2,418,74],["F","G",1,418,156]
    ];
    const byId = Object.fromEntries(nodes.map(n=>[n.id,n]));
    return `
      <svg viewBox="0 0 510 228" width="510" height="228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fall 2024 Midterm Q2 A* Graph">
        <defs><marker id="arr-fm2" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 z" fill="#64748b"/></marker></defs>
        ${edges.map(([u,v,w,lx,ly]) => {
          const a=byId[u], b=byId[v], dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy), r=18;
          return `<line x1="${a.x+dx/len*r}" y1="${a.y+dy/len*r}" x2="${b.x-dx/len*(r+3)}" y2="${b.y-dy/len*(r+3)}" stroke="#64748b" stroke-width="2" marker-end="url(#arr-fm2)"/>
          <rect x="${lx-9}" y="${ly-8}" width="18" height="15" rx="4" fill="var(--surface, #fff)" opacity="0.92"/>
          <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">${w}</text>`;
        }).join("")}
        ${nodes.map(n => `
          <circle cx="${n.x}" cy="${n.y}" r="18" fill="${n.id==='G'?'#d1fae5':n.id==='S'?'#eef2ff':'var(--surface, #fff)'}" stroke="${n.id==='G'?'#059669':'#4338ca'}" stroke-width="2.2"/>
          <text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">${n.id}</text>
          <text x="${n.x}" y="${n.y+n.dy}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#4338ca">h=${n.h}</text>
        `).join("")}
      </svg>
    `;
  },

  /* 14. 8-Puzzle Start vs Goal (from 61-page sheet) */
  eightPuzzlePair() {
    const start = [["2","8","3"],["1","6","4"],["7","","5"]];
    const goal  = [["1","2","3"],["8","","4"],["7","6","5"]];
    const drawGrid = (g, ox, title) => `
      <text x="${ox+63}" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text,#111827)">${title}</text>
      ${g.map((row,r) => row.map((v,c) => `
        <rect x="${ox+c*42}" y="${28+r*42}" width="42" height="42" fill="${v===''?'var(--surface-2,#e2e8f0)':'var(--surface,#fff)'}" stroke="#475569" stroke-width="1.8"/>
        <text x="${ox+c*42+21}" y="${28+r*42+27}" text-anchor="middle" font-size="17" font-weight="800" fill="#111827">${v}</text>
      `).join("")).join("")}
    `;
    return `<svg viewBox="0 0 320 165" width="320" height="165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="8-Puzzle Start and Goal">
      ${drawGrid(start, 18, "Start state")}
      <text x="160" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="#4338ca">→</text>
      ${drawGrid(goal, 176, "Goal state")}
    </svg>`;
  },

  /* 15. 4-Queens State (from 61-page sheet) */
  fourQueensBoard() {
    const qpos = new Set(["1,0","0,3","1,2","3,1"]); // row,col -> wait check image p43: col1 row2, col2 row4, col3 row2, col4 row1
    const sq = 42;
    return `<svg viewBox="0 0 215 190" width="215" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4-Queens Board">
      ${[0,1,2,3].map(r => `
        <text x="18" y="${26+r*sq}" text-anchor="middle" font-size="10" fill="var(--text-muted,#64748b)">r${r+1}</text>
        ${[0,1,2,3].map(c => {
          const hasQ = qpos.has(`${r},${c}`);
          return `<rect x="${34+c*sq}" y="${6+r*sq}" width="${sq}" height="${sq}" fill="${(r+c)%2?'#e2e8f0':'#ffffff'}" stroke="#475569" stroke-width="1.2"/>
          ${hasQ ? `<circle cx="${34+c*sq+21}" cy="${6+r*sq+21}" r="14" fill="#111827"/><text x="${34+c*sq+21}" y="${6+r*sq+26}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Q</text>` : ''}`;
        }).join("")}
      `).join("")}
      ${[0,1,2,3].map(c => `<text x="${34+c*sq+21}" y="185" text-anchor="middle" font-size="10" fill="var(--text-muted,#64748b)">c${c+1}</text>`).join("")}
    </svg>`;
  },

  /* 16. Sheet Part 2 Search Tree (Q25–Q29) */
  sheetSearchTree() {
    const pos = { S:[180,28], A:[80,92], B:[180,92], C:[280,92], D:[38,158], E:[122,158], F:[180,158], H:[248,158], I:[316,158], G:[122,222] };
    const edges = [["S","A",4],["S","B",1],["S","C",3],["A","D",2],["A","E",5],["B","F",6],["C","H",2],["C","I",5],["E","G",2]];
    return `<svg viewBox="0 0 360 250" width="360" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Search Tree">
      ${edges.map(([u,v,w]) => {
        const [x1,y1]=pos[u],[x2,y2]=pos[v];
        return `<line x1="${x1}" y1="${y1+16}" x2="${x2}" y2="${y2-16}" stroke="#64748b" stroke-width="1.8"/>
        <text x="${(x1+x2)/2 + (x1===x2?10:0)}" y="${(y1+y2)/2}" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">${w}</text>`;
      }).join("")}
      ${Object.entries(pos).map(([id,[x,y]]) => `
        <circle cx="${x}" cy="${y}" r="16" fill="${id==='G'?'#d1fae5':id==='S'?'#eef2ff':'var(--surface,#fff)'}" stroke="${id==='G'?'#059669':'#4338ca'}" stroke-width="2"/>
        <text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">${id}</text>
      `).join("")}
    </svg>`;
  },

  /* 17. Sheet TSP 4-city Graph (Q24) */
  sheetTspGraph() {
    const p = { 1:[70,32], 2:[210,32], 3:[210,145], 4:[70,145] };
    const edges = [[1,2,3,140,22],[2,3,4,225,88],[3,4,2,140,160],[4,1,5,54,88],[1,3,7,114,68],[4,2,6,166,68]];
    return `<svg viewBox="0 0 280 175" width="280" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TSP Graph">
      ${edges.map(([a,b,w,lx,ly]) => `
        <line x1="${p[a][0]}" y1="${p[a][1]}" x2="${p[b][0]}" y2="${p[b][1]}" stroke="#64748b" stroke-width="2"/>
        <rect x="${lx-10}" y="${ly-9}" width="20" height="15" rx="4" fill="var(--surface,#fff)" opacity="0.93"/>
        <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">${w}</text>
      `).join("")}
      ${Object.entries(p).map(([id,[x,y]]) => `
        <circle cx="${x}" cy="${y}" r="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2.2"/>
        <text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">${id}</text>
      `).join("")}
    </svg>`;
  },

  /* 18. Sheet Landscape Shoulder vs Local Max */
  sheetLandscape() {
    return `<svg viewBox="0 0 380 170" width="380" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hill Climbing Shoulder Landscape">
      <line x1="36" y1="145" x2="355" y2="145" stroke="#475569" stroke-width="2"/>
      <line x1="36" y1="145" x2="36" y2="16" stroke="#475569" stroke-width="2"/>
      <path d="M 38 135 L 78 62 Q 86 52 96 64 L 122 108 Q 140 120 158 84 L 210 84 Q 230 82 246 34 Q 254 22 262 36 L 284 98 L 336 98 L 352 142" fill="rgba(99,102,241,0.12)" stroke="#334155" stroke-width="2.6"/>
      <circle cx="58" cy="99" r="5" fill="#16a34a"/><text x="54" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16a34a">Start</text>
      <circle cx="88" cy="57" r="5" fill="#dc2626"/><text x="88" y="44" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">A</text>
      <circle cx="185" cy="84" r="5" fill="#dc2626"/><text x="185" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">B</text>
      <circle cx="254" cy="27" r="5" fill="#dc2626"/><text x="254" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">C</text>
      <circle cx="310" cy="98" r="5" fill="#dc2626"/><text x="310" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">D</text>
      <text x="195" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted,#64748b)">State space</text>
    </svg>`;
  }
};
