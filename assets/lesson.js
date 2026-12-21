/* Shared lesson engine for "Learn statistics by doing". */
(function () {
  // ---------- numeric helpers ----------
  const S = {};
  S.sum = a => a.reduce((s, v) => s + v, 0);
  S.mean = a => S.sum(a) / a.length;
  S.var = a => { const m = S.mean(a); return S.sum(a.map(v => (v - m) ** 2)) / (a.length - 1); };
  S.sd = a => Math.sqrt(S.var(a));
  S.sorted = a => [...a].sort((x, y) => x - y);
  S.quantile = (a, p) => { const s = S.sorted(a), h = (s.length - 1) * p, lo = Math.floor(h); return s[lo] + (h - lo) * ((s[lo + 1] ?? s[lo]) - s[lo]); };
  S.median = a => S.quantile(a, 0.5);
  S.rng = seed => { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
  S.rnorm = (r, mu = 0, sd = 1) => { let u = 0; while (!u) u = r(); return mu + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  S.rnorms = (r, n, mu = 0, sd = 1) => Array.from({ length: n }, () => S.rnorm(r, mu, sd));
  S.shuffle = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  S.cor = (x, y) => { const mx = S.mean(x), my = S.mean(y); let sxy = 0, sxx = 0, syy = 0; x.forEach((v, i) => { sxy += (v - mx) * (y[i] - my); sxx += (v - mx) ** 2; syy += (y[i] - my) ** 2; }); return sxy / Math.sqrt(sxx * syy); };
  S.lm = (x, y) => { const mx = S.mean(x), my = S.mean(y); let sxy = 0, sxx = 0; x.forEach((v, i) => { sxy += (v - mx) * (y[i] - my); sxx += (v - mx) ** 2; }); const b = sxy / sxx, a = my - b * mx; return { a, b, r2: S.cor(x, y) ** 2 }; };
  S.erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  S.pnorm = z => 0.5 * (1 + S.erf(z / Math.SQRT2));
  S.dnorm = (x, m = 0, s = 1) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  S.qnorm = p => { let lo = -10, hi = 10; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; S.pnorm(m) < p ? lo = m : hi = m; } return (lo + hi) / 2; };
  S.lgamma = x => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const v of c) s += v / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  const betacf = (a, b, x) => { let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d; for (let m = 1; m <= 300; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; };
  S.ibeta = (x, a, b) => { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(S.lgamma(a + b) - S.lgamma(a) - S.lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  S.pt = (t, df) => { const x = df / (df + t * t), p = 0.5 * S.ibeta(x, df / 2, 0.5); return t > 0 ? 1 - p : p; };
  S.qt = (p, df) => { let lo = -60, hi = 60; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; S.pt(m, df) < p ? lo = m : hi = m; } return (lo + hi) / 2; };
  S.pf = (f, d1, d2) => f <= 0 ? 0 : S.ibeta(d1 * f / (d1 * f + d2), d1 / 2, d2 / 2);
  S.welch = (x, y) => { const vx = S.var(x) / x.length, vy = S.var(y) / y.length, t = (S.mean(x) - S.mean(y)) / Math.sqrt(vx + vy), df = (vx + vy) ** 2 / (vx ** 2 / (x.length - 1) + vy ** 2 / (y.length - 1)); return { t, df, p: 2 * (1 - S.pt(Math.abs(t), df)) }; };
  S.pgamma = (x, a) => { if (x <= 0) return 0; const gln = S.lgamma(a);
    if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let n = 0; n < 500; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-14) break; } return sum * Math.exp(-x + a * Math.log(x) - gln); }
    let b = x + 1 - a, c = 1 / 1e-300, d = 1 / b, h = d; for (let i = 1; i < 500; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-14) break; } return 1 - Math.exp(-x + a * Math.log(x) - gln) * h; };
  S.pchisq = (x, k) => S.pgamma(x / 2, k / 2);
  S.qchisq = (p, k) => { let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; S.pchisq(m, k) < p ? lo = m : hi = m; } return (lo + hi) / 2; };
  S.qf = (p, d1, d2) => { let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; S.pf(m, d1, d2) < p ? lo = m : hi = m; } return (lo + hi) / 2; };
  S.choose = (n, k) => Math.round(Math.exp(S.lgamma(n + 1) - S.lgamma(k + 1) - S.lgamma(n - k + 1)));
  S.dbinom = (k, n, p) => Math.exp(S.lgamma(n + 1) - S.lgamma(k + 1) - S.lgamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  S.pbinom = (k, n, p) => { let s = 0; for (let i = 0; i <= k; i++) s += S.dbinom(i, n, p); return Math.min(1, s); };
  S.dt = (x, df) => Math.exp(S.lgamma((df + 1) / 2) - S.lgamma(df / 2)) / Math.sqrt(df * Math.PI) * Math.pow(1 + x * x / df, -(df + 1) / 2);
  S.dchisq = (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - S.lgamma(k / 2));
  S.df = (x, d1, d2) => x <= 0 ? 0 : Math.exp(0.5 * (d1 * Math.log(d1 * x) + d2 * Math.log(d2) - (d1 + d2) * Math.log(d1 * x + d2)) - Math.log(x) - (S.lgamma(d1 / 2) + S.lgamma(d2 / 2) - S.lgamma((d1 + d2) / 2)));
  S.fmt = (v, d = 2) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d);
  S.fp = p => p < 0.001 ? "< 0.001" : p.toFixed(3);
  S.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- SVG drawing helpers ----------
  const D = {};
  D.scale = (d0, d1, r0, r1) => v => r0 + (v - d0) * (r1 - r0) / (d1 - d0);
  D.axis = (x, lo, hi, step, y, w, label, fmt = v => v) => {
    let h = `<line x1="${x(lo)}" y1="${y}" x2="${x(hi)}" y2="${y}" stroke="var(--line)" stroke-width="2"/>`;
    for (let v = lo; v <= hi + 1e-9; v += step) h += `<text x="${x(v)}" y="${y + 18}" text-anchor="middle" font-size="12" fill="var(--mute)">${fmt(+v.toFixed(6))}</text>`;
    if (label) h += `<text x="${w - 4}" y="${y + 36}" text-anchor="end" font-size="12" fill="var(--mute)">${label}</text>`;
    return h;
  };
  D.vline = (x, y0, y1, color, label, dash, ly) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${color}" stroke-width="3"${dash ? ' stroke-dasharray="6 4"' : ''}/>` + (label ? `<text x="${x}" y="${ly ?? y0 - 6}" text-anchor="middle" font-size="12" font-weight="600" fill="${color}">${label}</text>` : '');
  // histogram: vals, {lo,hi,bins,w,h,color,ymax}
  D.hist = (vals, o) => {
    const { lo, hi, bins, w, h } = o, bw = (hi - lo) / bins, cnt = Array(bins).fill(0);
    vals.forEach(v => { let i = Math.floor((v - lo) / bw); if (i >= 0 && i < bins) cnt[i]++; else if (v === hi) cnt[bins - 1]++; });
    const ym = o.ymax || Math.max(1, ...cnt), x = D.scale(lo, hi, 24, w - 16), top = o.top ?? 24, base = h - 40;
    let s = '';
    cnt.forEach((c, i) => { const y = base - (base - top) * c / ym; s += `<rect x="${x(lo + i * bw) + 1}" y="${y}" width="${Math.max(0, x(lo + bw) - x(lo) - 2)}" height="${base - y}" rx="2" fill="${o.color || 'var(--b)'}" opacity="${o.op ?? 0.85}"/>`; });
    return { svg: s, x, base, top, counts: cnt };
  };

  // ---------- page builder ----------
  window.Stats = S; window.Draw = D;
  window.Lesson = function (L) {
    const key = 'lesson-' + L.id;
    let st = { pick: null, lab: false, ans: L.quiz.map(() => null), labState: {} };
    try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (s && s.ans && s.ans.length === L.quiz.length) st = Object.assign(st, s); } catch (e) { }
    const save = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) { } };
    document.title = L.title;
    const kt = document.createElement('link'); kt.rel = 'stylesheet'; kt.href = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css'; document.head.appendChild(kt);

    const LV = (window.TOC || []).map(m => m[2]);
    const LN = (window.TOC || []).map(m => m[1]);
    document.documentElement.style.setProperty('--lv', LV[L.level] || LV[1]);
    try { localStorage.setItem('ls-last', JSON.stringify({ id: L.id, title: L.title, href: location.pathname.split('/').pop() })); const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, days = JSON.parse(localStorage.getItem('ls-days') || '[]'); if (!days.includes(k)) { days.push(k); localStorage.setItem('ls-days', JSON.stringify(days.slice(-400))); } } catch (e) { }
    const body = document.body;
    const caps = (() => { const c = (L.r2 && L.r2.code2) || ''; const out = []; const re = /(?:\btitle|\bmain)\s*=\s*(?:sprintf\()?"([^"]+)"/g; let m; while ((m = re.exec(c))) out.push(m[1]); return out; })();
    const figs = ((L.r2 && L.r2.plots) || []).map((src, k) => ({ src, cap: caps[k] || 'Output of the R lab' }));
    const figHTML = (f, k) => `<figure class="fig"><img src="${f.src}" alt="${S.esc(f.cap)}" loading="lazy"><figcaption><b>Figure ${L.id}.${k + 1}.</b> ${S.esc(f.cap.replace(/%[.0-9]*f/g, '…'))}. <span class="mute">Drawn by the R lab with the CRMHL data; run the code to make it yourself.</span></figcaption></figure>`;
    const defs = [];
    const add = (id, title, html) => defs.push({ id, title, html });
    const mins = L.chapter ? Math.max(5, Math.round(L.chapter.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200)) : 0;
    const MANGA = !!(L.comic && window.Cast);
    if (MANGA) { const story = (L.story ? L.story.panels : []).map((p, i) => Object.assign({}, p, { w: p.w || 1, boardText: p.board, board: undefined, chars: (p.chars || []).map(c => Object.assign({}, c, { x: (p.chars.length === 1 ? 160 : c.x < 160 ? 100 : 220) })) })); const pics = L.pictures || []; const panels = story.concat(L.comic.map(p => { if (p.pic === undefined) return p; const pc = pics[p.pic] || {}; if (pc.tip) return Object.assign({ w: 2, bg: '#fff', chars: [{ who: 'sigma', x: 60, mood: pc.mood || 'happy', say: pc.tip }] }, p); if (pc.panel) return Object.assign({ w: 2 }, pc.panel, { boardText: pc.panel.board, board: undefined, cap: p.cap || pc.caption }, p, { pic: undefined }); return Object.assign({ w: 2, svg: pc.svg, cap: p.cap || pc.caption }, p); })); if (false) add('comic', 'The story', window.Cast.story(panels, { id: L.id, chapter: L.title, title: (L.story && L.story.title) || '' })); }
    if (!MANGA) add('sim', 'Simulation: try it before you read', `<p>Make a prediction, then test it in the simulation. Seeing the idea in action first makes the chapter that follows much easier to understand.</p>
<div class="card sim"><p class="simlabel">Simulation ${L.id}</p>
<p style="font-weight:500;margin-bottom:4px">Predict first: ${L.predict.q}</p>
<div class="choices" id="pred">${L.predict.options.map((o, i) => `<button data-i="${i}" aria-pressed="false">${o}</button>`).join('')}</div>
<div class="lab locked" id="lab" aria-hidden="true"></div>
<p class="fb" id="fb" aria-live="polite" aria-atomic="true">Pick an answer to unlock the simulation.</p>
</div>${L.sample === false ? '' : '<p class="small mute" style="margin-top:8px">Data in the simulation are simulated for this lesson.</p>'}`);
    const chap = (() => { if (!L.chapter) return ''; if (!figs.length) return L.chapter; const f = figHTML(figs[0], 0); const i = L.chapter.indexOf('<div class="example">'); if (i >= 0) { const j = L.chapter.indexOf('</div>', i) + 6; return L.chapter.slice(0, j) + f + L.chapter.slice(j); } const k = L.chapter.indexOf('<div class="summary">'); return k >= 0 ? L.chapter.slice(0, k) + f + L.chapter.slice(k) : L.chapter + f; })();
    const decorate = h => { if (!window.Cast) return h; (L.pictures || []).forEach(pc => { const html = pc.tip ? window.Cast.tip(pc.tip, pc.mood) : `<figure class="cartoon">${pc.panel ? window.Cast.panel(pc.panel) : pc.svg}${pc.caption ? `<figcaption>${pc.caption}</figcaption>` : ''}</figure>`; let i = pc.at ? h.indexOf(pc.at) : -1; if (i >= 0) { const j = h.indexOf('</p>', i); i = j >= 0 ? j + 4 : -1; } if (i < 0) { const k = h.indexOf('<div class="summary">'); i = k >= 0 ? k : h.length; } h = h.slice(0, i) + html + h.slice(i); }); return h.replace('<div class="summary">', `<div class="summary chalk"><div class="chalk-owl">${window.Cast.owl('happy', 'wave', 84)}</div>`); };
    if (L.chapter) add('chapter', L.chapterTitle || 'The chapter', `<p class="mute small">About ${mins} minutes of reading</p><div class="book">${decorate(chap)}</div>`);
    add('math-sec', 'The formulas: ' + L.mathTitle.charAt(0).toLowerCase() + L.mathTitle.slice(1), `<div id="math">${L.math}</div>`);
    if (L.derive) add('derive', 'Why it works: the derivation', `<p class="mute">Try to predict each step before you read it.</p>${L.derive}`);
    if (L.practice && !MANGA) add('practice', 'Practice problems', `<p>Every problem has fresh numbers. Work it out on paper first, then check your answer. Aim for a streak of five.</p>
<div class="card pr"><div id="pq"></div><div id="pa"></div><div class="btns" id="pbtn"></div><p class="fb" id="pfb" aria-live="polite" aria-atomic="true">Answer the problem, then tap Check.</p><div id="psol"></div>
<div class="stats"><div class="stat"><span>Current streak</span><b id="pstreak">0</b></div><div class="stat"><span>Solved</span><b id="psolved">0</b></div></div></div>`);
    add('r-sec', 'R lab: ' + (L.rTitle ? L.rTitle.charAt(0).toLowerCase() + L.rTitle.slice(1) : 'the idea in code'), `${L.rIntro ? `<p>${L.rIntro}</p>` : '<p>Run the code, change a number, and run it again.</p>'}
<label for="rcode" class="small mute">R code (editable)</label>
<textarea class="r" id="rcode" spellcheck="false"></textarea>
<div class="btns"><button class="primary" id="run">Run R code</button><button id="copy">Copy code</button><button id="reset">Reset</button></div>
<div class="out" id="rout" aria-live="polite">Output appears here.</div>
<details class="exp"><summary>Show expected output</summary><pre class="out" id="rexp"></pre></details>
<p class="task"><b>Your turn:</b> ${L.task}</p>`);
    if (L.r2) add('case', 'R lab with the CRMHL dataset: ' + L.r2.title.charAt(0).toLowerCase() + L.r2.title.slice(1), `${L.r2.intro}
<p class="small mute">Data: <a href="../case-study.html">about the study and codebook</a> · ${[].concat(L.r2.data, L.r2.extra || []).map(f => `<a href="../data/${f}" download>download ${f}</a>`).join(' · ')} for RStudio (save ${L.r2.extra ? 'them' : 'it'} in your project folder).</p>
<label for="rcode2" class="small mute">R code (editable)</label>
<textarea class="r" id="rcode2" spellcheck="false" style="min-height:320px"></textarea>
<div class="btns"><button class="primary" id="run2">Run R code</button><button id="copy2">Copy code</button><button id="reset2">Reset</button></div>
<div class="out" id="rout2" aria-live="polite">Output appears here. The first run installs ${(L.r2.pkgs || []).join(', ') || 'packages'}, which can take a minute or two.</div>
<details class="exp"><summary>Show expected output</summary><pre class="out" id="rexp2"></pre></details>
${figs.map((f, k) => figHTML(f, k)).join('')}
${L.r2.task ? `<p class="task"><b>Your turn:</b> ${L.r2.task}</p>` : ''}`);
    if (L.challenges && L.challenges.length) add('code-sec', 'Code it yourself', `<p>Your turn to write R. Each challenge comes from someone in the story. Fill in every <code>___</code>, tap <b>Run and check</b>, and see what happens. Stuck? Take a hint, or peek at the solution.</p><p class="small mute" id="cx-count"></p>${L.challenges.map((c, k) => `<div class="card cx" id="cx${k}"><div class="cx-head">${window.Cast && c.who ? `<div class="cx-who">${window.Cast.portrait(c.who, c.mood)}</div>` : ''}<div><p class="cx-title"><span class="cx-badge" id="cxb${k}"></span>Challenge ${k + 1}: ${c.title}</p>${c.ask ? `<p class="cx-ask">${window.Cast && window.Cast.people[c.who] ? `<b>${window.Cast.people[c.who].name}:</b> ` : ''}“${c.ask}”</p>` : ''}</div></div><div class="cx-task">${c.task}</div><label class="small mute" for="cxc${k}">Your R code</label><textarea class="r" id="cxc${k}" spellcheck="false" style="min-height:${Math.max(120, c.starter.trim().split('\n').length * 22 + 30)}px"></textarea><div class="btns"><button class="primary" data-cx="run" data-k="${k}">Run and check</button><button data-cx="hint" data-k="${k}">Hint</button><button data-cx="sol" data-k="${k}">Show solution</button><button data-cx="reset" data-k="${k}">Reset</button></div><p class="fb" id="cxf${k}" aria-live="polite"></p><div class="out" id="cxo${k}">Output appears here.</div><div id="cxh${k}"></div></div>`).join('')}`);
    add('quiz-sec', 'Review questions', `<div id="qs"></div><p id="score" class="fb" aria-live="polite" aria-atomic="true"></p>`);
    if (L.defend) add('defend', 'Exam questions: defend your choices', `<p>Answer each question out loud or on paper first, then open the model answer.</p>${L.defend.map((d, i) => `<div class="q"><p>${i + 1}. ${d.q}</p><details class="exp"><summary>Show a model answer</summary><div class="why" style="margin:0 0 8px">${d.a}</div></details></div>`).join('')}`);
    add('explain-sec', 'Explain it back', `<p>Explain the key idea of this chapter in your own words, as if to a student or an examiner. Then copy it with a feedback prompt and paste it into a Claude chat for a critique.</p>
<label for="explain" class="small mute">Your explanation (saved in this browser)</label>
<textarea id="explain" style="width:100%;min-height:140px;font:16px/1.5 Inter,sans-serif;border:1.5px solid var(--line);border-radius:12px;padding:12px;background:var(--bg);color:var(--ink)"></textarea>
<div class="btns"><button id="copyex">Copy with feedback prompt</button></div>
<p class="small mute" id="exmsg" aria-live="polite"></p>`);
    add('read-sec', 'Further reading', `<p>${L.read}</p>${L.next ? `<p>Next chapter: <a href="${L.next[1]}">${L.next[0]}</a></p>` : ''}<button id="restart">Reset my progress</button>`);

    if (MANGA) {
      const keep = { 'chapter': L.chapterTitle || 'The chapter', 'math-sec': 'The formulas', 'derive': 'Why the formulas work', 'quiz-sec': 'Test yourself', 'r-sec': 'Try it in R', 'case': 'Try it in R with the CRMHL data', 'code-sec': 'Code it yourself' };
      const ord = Object.keys(keep);
      const kept = defs.filter(d => keep[d.id]).sort((a, b) => ord.indexOf(a.id) - ord.indexOf(b.id));
      kept.forEach(d => { d.title = keep[d.id]; });
      const last = kept[kept.length - 1];
      last.html += `<div class="kfooter">${L.next ? `<a class="knext" href="${L.next[1]}">Next chapter: ${L.next[0]} →</a>` : ''}<button id="restart">Reset my progress</button></div>`;
      defs.length = 0; kept.forEach(d => defs.push(d));
    }
    body.insertAdjacentHTML('afterbegin', `
<header class="lhead"><div class="prog"><i id="progbar"></i></div><div class="bar"><span>Chapter ${L.id}</span><span id="pct">0% complete</span></div></header>
<div class="ctitle" id="top"><p class="kicker">Module ${L.level} · ${LN[L.level] || ''}</p><h1><span class="cno">Chapter ${L.id}</span>${S.esc(L.title)}</h1><p class="dq">${L.question}</p></div>
<main>
${`<div class="hero">${L.story && window.Cast && !L.comic ? window.Cast.strip(L.story) : ''}${L.intro}
${L.terms ? `<details class="terms" open><summary>Before you begin: key terms</summary><dl>${L.terms.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></details>` : ''}
<nav class="incontents" aria-label="In this chapter"><p class="small mute" style="margin:0 0 6px">In this chapter</p><ol>${defs.map((d, k) => `<li><a href="#${d.id}"><span class="secno">${L.id}.${k + 1}</span> ${d.title}</a></li>`).join('')}</ol></nav>
</div>`}
${defs.map((d, k) => `<section id="${d.id}"><h2><span class="secno">${L.id}.${k + 1}</span> ${d.title}</h2>${d.html}</section>`).join('\n')}
</main>`);

    const secs = [['top', 'Introduction']].concat(defs.map((d, k) => [d.id, `${L.id}.${k + 1} ${d.title}`]));
    const sh = document.createElement('script'); sh.src = '../assets/shell.js'; sh.onload = () => window.Shell({ prefix: '../', current: L.id, title: `${L.id} ${L.title}`, sections: secs }); document.head.appendChild(sh);
    const $ = id => document.getElementById(id), lab = $('lab'), fb = $('fb');
    const prog = () => { let tot, done; if (MANGA) { let sv = {}; try { sv = JSON.parse(localStorage.getItem(key + '-code') || '{}'); } catch (e) { } const nc = (L.challenges || []).length; st.cx = Object.keys(sv).length; st.cxn = nc; tot = L.quiz.length + nc; done = st.ans.filter(a => a !== null).length + st.cx; try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) { } } else { tot = 2 + L.quiz.length; done = (st.pick !== null) + st.lab + st.ans.filter(a => a !== null).length; } const p = Math.round(done / tot * 100); $('pct').textContent = p + '% complete'; $('progbar').style.width = p + '%'; };
    const say = t => { fb.style.color = 'var(--ink)'; fb.innerHTML = t; };
    const api = {
      S, D, state: st.labState, save,
      say,
      done(extra) {
        if (st.pick === null) return;
        const ok = st.pick === L.predict.answer; st.lab = true; save(); prog();
        fb.style.color = ok ? 'var(--g)' : 'var(--ink)';
        fb.innerHTML = `<b>${ok ? 'Good reasoning.' : 'Look again.'}</b> ${L.predict.reveal}${extra ? ' ' + extra : ''}`;
      },
      slider(parent, o) {
        const id = 'sl-' + o.id; parent.insertAdjacentHTML('beforeend', `<div class="ctl"><label for="${id}">${o.label}</label><input type="range" id="${id}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.value}"><b id="${id}-v"></b></div>`);
        const el = $(id), out = $(id + '-v'), f = o.fmt || (v => v); out.textContent = f(+el.value);
        el.addEventListener('input', () => { out.textContent = f(+el.value); o.on(+el.value); });
        return { el, set(v) { el.value = v; out.textContent = f(+el.value); } };
      },
      button(parent, label, on, cls) { const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.addEventListener('click', on); parent.appendChild(b); return b; },
      stats(parent, items) { parent.insertAdjacentHTML('beforeend', `<div class="stats">${items.map(i => `<div class="stat"><span>${i.label}</span><b id="st-${i.id}" style="color:${i.color || 'var(--ink)'}">–</b></div>`).join('')}</div>`); return (id, v) => { $('st-' + id).textContent = v; }; },
      svg(parent, h, label) { parent.insertAdjacentHTML('beforeend', `<svg role="img" aria-label="${label || ''}" style="height:${h}px"></svg>`); return parent.lastElementChild; },
      resize(el, fn) { const ro = new ResizeObserver(() => fn(el.clientWidth || 600)); ro.observe(el); return () => fn(el.clientWidth || 600); },
      div(parent, cls) { const d = document.createElement('div'); if (cls) d.className = cls; parent.appendChild(d); return d; }
    };
    if (!MANGA) {
    const unlock = () => { lab.classList.remove('locked'); lab.removeAttribute('aria-hidden'); document.querySelectorAll('#pred button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === st.pick)); };
    document.querySelectorAll('#pred button').forEach(b => b.addEventListener('click', () => { st.pick = +b.dataset.i; save(); unlock(); prog(); say(L.predict.go); }));
    try { L.lab(lab, api); } catch (e) { lab.textContent = 'The experiment could not load: ' + e.message; }
    if (st.pick !== null) { unlock(); if (st.lab) api.done(); else say(L.predict.go); }
    }

    // ---- formula decoder: global symbol glossary (lessons can override by display key; meaning null hides a symbol) ----
    const G = [
      [/\\text\{IQR\}/, '\\text{IQR}', 'interquartile range: Q₃ − Q₁, the width of the middle 50% of the data', 1],
      [/\\text\{Var\}|\\text\{var\}/, '\\text{Var}(\\cdot)', 'variance of whatever is inside the parentheses: how much it varies, in squared units', 1],
      [/\\text\{Cov\}|\\text\{cov\}/, '\\text{Cov}(\\cdot,\\cdot)', 'covariance: whether two quantities move together (positive) or in opposite directions (negative)', 1],
      [/SE_|SE =/, 'SE', 'standard error: the standard deviation of an estimate across repeated samples', 1],
      [/\\text\{FWER\}/, '\\text{FWER}', 'familywise error rate: the chance of at least one false positive across a set of tests', 1],
      [/\\text\{obs\}/, '_{\\text{obs}}', 'subscript "obs": the value actually observed in your data', 1],
      [/\\bar\{x\}_(j|1|2|\{)/, '\\bar{x}_j', 'x-bar with a subscript: the mean of one particular group (group j, group 1 or group 2)'],
      [/\\bar\{x\}/, '\\bar{x}', 'x-bar: the sample mean, the average of your data'],
      [/\\bar\{y\}/, '\\bar{y}', 'y-bar: the sample mean of y'],
      [/\\mu_0/, '\\mu_0', 'mu-zero: the population mean claimed by the null hypothesis'],
      [/\\mu(?![_A-Za-z])/, '\\mu', 'mu: the population mean, the true average you usually can\'t see'],
      [/\\sigma_[12]/, '\\sigma_1, \\sigma_2', 'sigma-one, sigma-two: the population standard deviations of groups 1 and 2'],
      [/\\sigma(?![_A-Za-z])/, '\\sigma', 'sigma: the population standard deviation (σ² is the population variance)'],
      [/(?<![A-Za-z\\])s(?![A-Za-z])/, 's', 's: the sample standard deviation (s² is the sample variance); a subscript says which group or variable'],
      [/(?<![A-Za-z\\])n(?![A-Za-z])/, 'n', 'n: the sample size, how many observations; a subscript gives a group\'s size'],
      [/\\sum/, '\\sum', 'sigma (summation sign): add up the expression for every observation; i = 1 to n means from the first to the last'],
      [/x_i|x_\{ij\}|x_1|x_2|x_n/, 'x_i', 'x-sub-i: the value for observation i (i runs from 1 to n)'],
      [/y_i(?![j])|y_\{ij\}/, 'y_i', 'y-sub-i: the outcome value for observation i'],
      [/\\sqrt/, '\\sqrt{\\;}', 'square root'],
      [/\\pm/, '\\pm', 'plus or minus: gives the lower and upper ends of an interval'],
      [/\\approx/, '\\approx', 'approximately equal to'],
      [/\\propto/, '\\propto', 'proportional to: equal up to a constant multiplier'],
      [/\\dot\\sim/, '\\dot\\sim', 'is approximately distributed as'],
      [/(?<!dot)\\sim(?!eq)/, '\\sim', 'is distributed as (follows the distribution on the right)'],
      [/\\Rightarrow/, '\\Rightarrow', 'which implies: the next step follows from the previous one'],
      [/\\le(?![a-z])|\\ge(?![a-z])/, '\\le,\\ \\ge', 'less than or equal to, greater than or equal to'],
      [/E\[|E\\left\[|E\\big\[/, 'E[\\cdot]', 'expected value: the long-run average over all possible samples'],
      [/P\(|P\\left\(|P\\big\(/, 'P(\\cdot)', 'probability of the event inside the parentheses'],
      [/\\mid/, '\\mid', 'read as "given": the probability or average assuming what follows is true'],
      [/\\cap/, '\\cap', 'intersection: both events happen'],
      [/\\bigcup/, '\\bigcup', 'union: at least one of the events happens'],
      [/\\neg/, '\\neg', 'not: the event does not happen'],
      [/H_0/, 'H_0', 'H-zero: the null hypothesis, usually "no effect" or "no difference"'],
      [/(?<![A-Za-z\\])df(?![A-Za-z])/, 'df', 'degrees of freedom: how many values are free to vary after estimating what the formula needs'],
      [/\\alpha/, '\\alpha', 'alpha: the significance level, the false-positive rate you accept (often 0.05)'],
      [/\\beta/, '\\beta', 'beta: a regression coefficient, the effect of a predictor on the outcome; subscript 0 is the intercept'],
      [/\\varepsilon/, '\\varepsilon', 'epsilon: the error term, everything the model doesn\'t explain'],
      [/Q_1|Q_3/, 'Q_1,\\ Q_3', 'first and third quartiles: the values below which 25% and 75% of the data fall'],
      [/(?<![A-Za-z\\])r(?![A-Za-z])/, 'r', 'r: Pearson\'s correlation coefficient, from −1 to 1'],
      [/t\^\{\*\}/, 't^{*}', 't-star: the critical t value that cuts off the outer tails (about 2 for 95% with moderate n)'],
      [/(?<![A-Za-z\\])t(?![A-Za-z^])/, 't', 't: the t statistic, a difference measured in standard errors'],
      [/(?<![A-Za-z\\])z(?![A-Za-z]|_\{1-|_\{\\max)/, 'z', 'z: a z-score, distance from the mean in standard deviations'],
      [/(?<![A-Za-z\\])Z(?![A-Za-z])/, 'Z', 'Z: a test statistic that follows the standard normal distribution (mean 0, SD 1)'],
      [/(?<![A-Za-z\\])p(?![A-Za-z])/, 'p', 'p: the p-value'],
      [/e\^/, 'e', 'e: Euler\'s number, about 2.718, the base of natural logarithms'],
      [/\\log(?!_)/, '\\log', 'natural logarithm (log base e)'],
      [/\\Phi/, '\\Phi', 'Phi: the standard normal cumulative probability, the area to the left of a z value'],
      [/(?<![A-Za-z\\])F(?![A-Za-z_])/, 'F', 'F: the F statistic, a ratio of two variance estimates'],
      [/N\\!\\left\(|N\(/, 'N(\\mu, \\sigma^2)', 'a normal (bell-shaped) distribution with the given mean and variance']
    ];
    const decode = () => {
      document.querySelectorAll('main .math-box').forEach(box => {
        const tex = box.textContent.trim().replace(/^\$\$|\$\$$/g, ''), str = tex.replace(/\\text\{[^}]*\}/g, ' ');
        const seen = new Set(), rows = [];
        (L.symbols || []).concat(G).forEach(([re, disp, mean, raw]) => { if (seen.has(disp) || !re.test(raw ? tex : str)) return; seen.add(disp); if (mean) rows.push([disp, mean]); });
        const say = box.dataset.say; if (!say && !rows.length) return;
        const d = document.createElement('details'); d.className = 'decode';
        d.innerHTML = `<summary>Decode this formula</summary>${say ? `<p><b>In words:</b> ${say}</p>` : ''}${rows.length ? `<p class="small mute" style="margin:8px 0 4px">What each symbol means</p><dl>${rows.map(([a, b]) => `<div><dt>\\(${a}\\)</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}`;
        box.after(d);
      });
    };
    decode();

    // math
    const km = () => { if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); };
    const ld = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    ld('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js').then(() => ld('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js')).then(km).catch(() => { });

    // R
    const getR = async (out) => {
      if (!window.__webR) window.__webR = (async () => { const m = await import('https://webr.r-wasm.org/latest/webr.mjs'); const r = new m.WebR(); await r.init(); return r; })();
      return Promise.race([window.__webR, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), 60000))]);
    };
    window.__pk = window.__pk || {};
    const rbox = (sfx, spec, codeKey, expKey) => {
      const ta = $('rcode' + sfx), out = $('rout' + sfx), code0 = spec[codeKey].trim();
      ta.value = code0; $('rexp' + sfx).textContent = (spec[expKey] || '').trim();
      $('reset' + sfx).addEventListener('click', () => { ta.value = code0; });
      $('copy' + sfx).addEventListener('click', async () => { const b = $('copy' + sfx); try { await navigator.clipboard.writeText(ta.value); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Select and copy'; } setTimeout(() => b.textContent = 'Copy code', 1500); });
      $('run' + sfx).addEventListener('click', async () => {
        out.textContent = 'Starting R in your browser (the first run takes 10–30 seconds)…';
        try {
          const r = await getR();
          const need = (spec.pkgs || []).filter(p => !window.__pk[p]);
          if (need.length) { out.textContent = 'Installing R packages (' + need.join(', ') + '). This can take a minute or two the first time…'; await r.installPackages(need, { quiet: true }); need.forEach(p => window.__pk[p] = 1); }
          for (const f of [].concat(spec.data || [], spec.extra || [])) { if (!window.__pk['data:' + f]) { const t = await (await fetch('../data/' + f)).text(); await r.FS.writeFile('/home/web_user/' + f, new TextEncoder().encode(t)); window.__pk['data:' + f] = 1; } }
          const sh = await new r.Shelter();
          let res;
          try { res = await sh.captureR(ta.value, { withAutoprint: true, captureStreams: true, captureConditions: false, captureGraphics: { width: 640, height: 440 } }); }
          catch (err) { sh.purge(); out.textContent = 'R stopped with an error:\n' + String(err.message || err).replace(/^Error:\s*/, '') + '\n\nRead the message, fix the line it points to, and run again.'; return; }
          out.textContent = res.output.map(o => o.data).join('\n') || (res.images && res.images.length ? '' : '(no output)');
          (res.images || []).forEach(img => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.style.cssText = 'max-width:100%;display:block;margin-top:10px;border-radius:10px;background:#fff'; c.getContext('2d').drawImage(img, 0, 0); out.appendChild(c); });
          sh.purge();
        } catch (e) { out.textContent = 'Live R could not start here (it runs on the GitHub Pages site). Copy the code into RStudio, or open "Show expected output" below.'; }
      });
    };
    rbox('', L.r, 'code', 'expected');
    if (L.r2) rbox('2', L.r2, 'code2', 'expected2');
    if (L.challenges && L.challenges.length) {
      const ck = key + '-code'; let solved = {}; try { solved = JSON.parse(localStorage.getItem(ck) || '{}'); } catch (e) { }
      const count = () => { const n = Object.keys(solved).length; $('cx-count').textContent = `${n} of ${L.challenges.length} challenges solved` + (n === L.challenges.length ? ' — all done!' : ''); L.challenges.forEach((c, k) => { $('cxb' + k).textContent = solved[k] ? '✓ ' : ''; $('cx' + k).classList.toggle('solved', !!solved[k]); }); };
      L.challenges.forEach((c, k) => { const ta = $('cxc' + k); let saved = null; try { saved = localStorage.getItem(ck + k); } catch (e) { } ta.value = saved || c.starter.trim(); ta.addEventListener('input', () => { try { localStorage.setItem(ck + k, ta.value); } catch (e) { } }); });
      count();
      document.querySelectorAll('[data-cx]').forEach(b => b.addEventListener('click', async () => {
        const k = +b.dataset.k, c = L.challenges[k], ta = $('cxc' + k), out = $('cxo' + k), f = $('cxf' + k), h = $('cxh' + k);
        if (b.dataset.cx === 'reset') { ta.value = c.starter.trim(); try { localStorage.removeItem(ck + k); } catch (e) { } f.textContent = ''; return; }
        if (b.dataset.cx === 'hint') { h.innerHTML = `<div class="cx-hint"><b>Hint:</b> ${c.hint}</div>`; return; }
        if (b.dataset.cx === 'sol') { h.innerHTML = `<div class="cx-hint"><b>One solution</b> (tap Run and check after copying it in):<pre class="out">${S.esc(c.solution.trim())}</pre><button class="cx-use">Put it in the editor</button></div>`; h.querySelector('.cx-use').onclick = () => { ta.value = c.solution.trim(); }; return; }
        if (/___/.test(ta.value)) { f.style.color = 'var(--bad)'; f.textContent = 'Fill in every ___ first.'; return; }
        f.style.color = 'var(--ink)'; f.textContent = 'Running…'; out.textContent = 'Starting R in your browser (the first run takes 10–30 seconds)…';
        try {
          const r = await getR();
          const need = (c.pkgs || []).filter(p => !window.__pk[p]);
          if (need.length) { out.textContent = 'Installing ' + need.join(', ') + '…'; await r.installPackages(need, { quiet: true }); need.forEach(p => window.__pk[p] = 1); }
          for (const fl of [].concat(c.data === false ? [] : (c.data || 'school_survey.csv'))) { if (!window.__pk['data:' + fl]) { const t = await (await fetch('../data/' + fl)).text(); await r.FS.writeFile('/home/web_user/' + fl, new TextEncoder().encode(t)); window.__pk['data:' + fl] = 1; } }
          const sh = await new r.Shelter();
          let res;
          const env = await sh.evalR('new.env(parent = globalenv())');
          try { res = await sh.captureR(ta.value, { env, withAutoprint: true, captureStreams: true, captureConditions: false, captureGraphics: { width: 640, height: 440 } }); }
          catch (err) { sh.purge(); out.textContent = 'R stopped with an error:\n' + String(err.message || err).replace(/^Error:\s*/, '') + '\n\nRead the message, fix the line it points to, and run again.'; f.style.color = 'var(--bad)'; f.textContent = 'Your code stopped with an error. Read the output box, fix it, and try again.'; return; }
          out.textContent = res.output.map(o => o.data).join('\n') || (res.images && res.images.length ? '' : '(no output)');
          (res.images || []).forEach(img => { const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; cv.style.cssText = 'max-width:100%;display:block;margin-top:10px;border-radius:10px;background:#fff'; cv.getContext('2d').drawImage(img, 0, 0); out.appendChild(cv); });
          const errs = res.output.filter(o => o.type === 'stderr' && /Error/.test(o.data));
          if (errs.length) { sh.purge(); f.style.color = 'var(--bad)'; f.textContent = 'R stopped with an error (see the red message in the output). Fix that line and run again.'; return; }
          const chk = await sh.captureR(`.ck <- tryCatch({${c.check}}, error = function(e) paste("Something in your code didn't run:", conditionMessage(e))); if (isTRUE(.ck)) cat("__PASS__") else cat(paste(.ck, collapse = " "))`, { env, captureStreams: true, captureConditions: false });
          const msg = chk.output.map(o => o.data).join('').trim();
          sh.purge();
          if (msg === '__PASS__') { f.style.color = 'var(--g)'; f.innerHTML = '✓ ' + (c.win || 'Correct! Look at the output and make sure it makes sense to you.'); solved[k] = 1; try { localStorage.setItem(ck, JSON.stringify(solved)); } catch (e) { } count(); prog(); }
          else { f.style.color = 'var(--bad)'; f.textContent = (errs.length ? 'R reported an error; read the output above. ' : '') + (msg && msg !== 'FALSE' ? msg : 'Not quite yet. Check your code, or take a hint.'); }
        } catch (e) { out.textContent = 'Live R could not start here (it runs on the GitHub Pages site). Copy the code into RStudio, or compare with the solution.'; f.textContent = ''; }
      }));
    }

    // explain it back
    const ex = $('explain'); if (ex) { try { ex.value = localStorage.getItem(key + '-explain') || ''; } catch (e) { }
    ex.addEventListener('input', () => { try { localStorage.setItem(key + '-explain', ex.value); } catch (e) { } });
    $('copyex').addEventListener('click', async () => {
      const t = ex.value.trim(); if (!t) { $('exmsg').textContent = 'Write your explanation first.'; return; }
      const prompt = `I'm studying "${L.title}" (driving question: ${L.question.replace(/<[^>]+>/g, '')}). Here is my explanation. Critique it like a demanding exam examiner: point out anything inaccurate, vague or missing, show where I'd lose marks, then ask me one follow-up question.\n\n${t}`;
      try { await navigator.clipboard.writeText(prompt); $('exmsg').textContent = 'Copied. Paste it into a Claude chat.'; } catch (e) { $('exmsg').textContent = 'Copy was blocked here. Select your text and copy it manually.'; }
    }); }

    const A2 = api, km2 = () => { if (window.renderMathInElement) renderMathInElement($('practice'), { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); };
    // practice generator
    if (L.practice && !MANGA) {
      let ps = { streak: 0, solved: 0 }; try { ps = Object.assign(ps, JSON.parse(localStorage.getItem(key + '-practice') || '{}')); } catch (e) { }
      let seed = Date.now() % 100000, cur = null, answered = false;
      const R = (() => { const r = S.rng(seed); return { r, int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: a => a[Math.floor(r() * a.length)], ints: (n, a, b) => Array.from({ length: n }, () => a + Math.floor(r() * (b - a + 1))) }; })();
      const show = () => { $('pstreak').textContent = ps.streak; $('psolved').textContent = ps.solved; try { localStorage.setItem(key + '-practice', JSON.stringify(ps)); } catch (e) { } };
      const fresh = () => {
        cur = L.practice(R, S); answered = false; $('pq').innerHTML = cur.q; $('psol').innerHTML = ''; $('pfb').style.color = 'var(--ink)'; $('pfb').textContent = 'Answer the problem, then tap Check.';
        if (cur.choices) { $('pa').innerHTML = `<div class="opts">${cur.choices.map((c, i) => `<button data-i="${i}">${c}</button>`).join('')}</div>`; $('pbtn').innerHTML = ''; }
        else { $('pa').innerHTML = `<label for="pin" class="small mute">Your answer${cur.hint ? ' (' + cur.hint + ')' : ''}</label><input id="pin" inputmode="decimal" autocomplete="off" style="display:block;width:100%;min-height:48px;font:18px 'JetBrains Mono',monospace;border:1.5px solid var(--line);border-radius:12px;padding:0 14px;background:var(--bg);color:var(--ink);margin:4px 0">`; $('pbtn').innerHTML = ''; A2.button($('pbtn'), 'Check', check, 'primary'); $('pin').addEventListener('keydown', e => { if (e.key === 'Enter') check(); }); $('pin').addEventListener('input', () => { if ($('pfb').dataset.err) { $('pfb').textContent = ''; delete $('pfb').dataset.err; } }); }
        A2.button($('pbtn'), 'New problem', fresh); A2.button($('pbtn'), 'Show solution', () => { $('psol').innerHTML = `<div class="why" style="margin-top:10px">${cur.sol}</div>`; if (!answered) { answered = true; ps.streak = 0; show(); } km2(); });
        km2();
      };
      const grade = ok => { answered = true; if (ok) { ps.streak++; ps.solved++; } else ps.streak = 0; show(); $('pfb').style.color = ok ? 'var(--g)' : 'var(--bad)'; $('pfb').innerHTML = ok ? `<b>Correct.</b> ${ps.streak >= 5 && ps.streak % 5 === 0 ? 'Five in a row! ' : ''}Tap New problem for another.` : `<b>Not quite.</b> Check the solution below, then try a new problem.`; $('psol').innerHTML = `<div class="why" style="margin-top:10px">${cur.sol}</div>`; km2(); };
      function check() { if (answered) return; const v = $('pin').value.trim().replace(',', '.'); if (v === '' || isNaN(+v)) { $('pfb').style.color = 'var(--bad)'; $('pfb').textContent = 'Enter a number first.'; $('pfb').dataset.err = 1; return; } grade(Math.abs(+v - cur.a) <= (cur.tol ?? 0.011)); }
      $('pa').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || answered) return; const ok = +b.dataset.i === cur.a; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $('pa').querySelectorAll('button')[cur.a].classList.add('right'); grade(ok); });
      fresh(); show();
    }

    const celebrate = () => {
      const box = document.createElement('div'); box.className = 'done-banner'; box.setAttribute('role', 'status');
      box.innerHTML = `<b>Chapter ${L.id} complete.</b> ${L.next ? `<a href="${L.next[1]}">Next: ${L.next[0]} →</a>` : 'You finished the course!'}`;
      $('score').after(box);
      if (document.documentElement.hasAttribute('data-reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cols = ['#e8643c', '#7a5af0', '#2f6fe0', '#1d7a4c', '#c27400', '#0f8f7e'];
      for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.className = 'confetti'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length]; c.style.animationDelay = Math.random() * 0.6 + 's'; c.style.transform = `rotate(${Math.random() * 360}deg)`; document.body.appendChild(c); setTimeout(() => c.remove(), 3200); }
    };

    // quiz
    const renderQ = () => {
      $('qs').innerHTML = L.quiz.map((q, i) => `<div class="q"><p>${i + 1}. ${q.q}</p><div class="opts">${q.o.map((o, j) => `<button data-q="${i}" data-o="${j}" class="${st.ans[i] === null ? '' : j === q.a ? 'right' : st.ans[i] === j ? 'wrong' : ''}">${o}</button>`).join('')}</div>${st.ans[i] === null ? '' : `<p class="why"><b>${st.ans[i] === q.a ? 'Right.' : 'Not quite.'}</b> ${q.w}</p>`}</div>`).join('');
      const d = st.ans.filter(a => a !== null).length, r = st.ans.filter((a, i) => a === L.quiz[i].a).length;
      if (d === L.quiz.length && st.lab && !st.celebrated) { st.celebrated = true; save(); celebrate(); }
      $('score').textContent = d < L.quiz.length ? `Answer all ${L.quiz.length} to finish the module.` : `You got ${r} of ${L.quiz.length}. ${r === L.quiz.length ? 'Module complete.' : 'Reread the math section, then reset your progress to try again.'}`;
      prog();
    };
    $('qs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.q; if (st.ans[i] !== null) return; st.ans[i] = +b.dataset.o; save(); renderQ(); });
    renderQ();
    $('restart').addEventListener('click', () => { try { localStorage.removeItem(key); } catch (e) { } location.reload(); });
  };
})();
