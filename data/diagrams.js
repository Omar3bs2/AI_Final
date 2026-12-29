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
  }
};
