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

    const body = document.body;
    body.insertAdjacentHTML('afterbegin', `
<header><div class="bar"><span><a href="../index.html">All lessons</a> · Level ${L.level} · Module ${L.id}</span><span id="pct">0% complete</span></div><div class="prog"><i id="progbar"></i></div></header>
<main>
<div class="hero">
<p class="mute small">${S.esc(L.topic)} · driving question</p>
<h1>${L.question}</h1>
${L.intro}
<div class="card">
<p style="font-weight:500;margin-bottom:4px">Predict first: ${L.predict.q}</p>
<div class="choices" id="pred">${L.predict.options.map((o, i) => `<button data-i="${i}" aria-pressed="false">${o}</button>`).join('')}</div>
<div class="lab locked" id="lab" aria-hidden="true"></div>
<p class="fb" id="fb" aria-live="polite" aria-atomic="true">Pick an answer to unlock the experiment.</p>
</div>
${L.sample === false ? '' : '<p class="small mute" style="margin-top:8px">Data in the experiment are simulated for this lesson.</p>'}
</div>
<section><p class="mute small">The math, now that you've seen it</p><h2>${L.mathTitle}</h2><div id="math">${L.math}</div></section>
${L.derive ? `<section id="derive"><p class="mute small">Why it works</p><h2>The derivation</h2><p class="mute">Try to predict each step before you read it. These are the arguments examiners ask for.</p>${L.derive}</section>` : ''}
<section><p class="mute small">Do it in R</p><h2>${L.rTitle || 'Same idea, in code'}</h2>
${L.rIntro ? `<p>${L.rIntro}</p>` : '<p>Run the code, change a number, and run it again.</p>'}
<label for="rcode" class="small mute">R code (editable)</label>
<textarea class="r" id="rcode" spellcheck="false"></textarea>
<div class="btns"><button class="primary" id="run">Run R code</button><button id="copy">Copy code</button><button id="reset">Reset</button></div>
<div class="out" id="rout" aria-live="polite">Output appears here.</div>
<details class="exp"><summary>Show expected output</summary><pre class="out" id="rexp"></pre></details>
<p class="task"><b>Your turn:</b> ${L.task}</p>
</section>
<section><p class="mute small">Check yourself</p><h2>${L.quiz.length} quick questions</h2><div id="qs"></div>
<p id="score" class="fb" aria-live="polite" aria-atomic="true"></p></section>
${L.defend ? `<section id="defend"><p class="mute small">Exam and committee practice</p><h2>Defend your choices</h2><p>Answer each question out loud or on paper first, then open the model answer.</p>${L.defend.map((d, i) => `<div class="q"><p>${i + 1}. ${d.q}</p><details class="exp"><summary>Show a model answer</summary><div class="why" style="margin:0 0 8px">${d.a}</div></details></div>`).join('')}</section>` : ''}
<section><p class="mute small">Make it stick</p><h2>Explain it back</h2>
<p>Explain the key idea of this lesson in your own words, as if to a student or an examiner. Then copy it with a feedback prompt and paste it into a Claude chat for a critique.</p>
<label for="explain" class="small mute">Your explanation (saved in this browser)</label>
<textarea id="explain" style="width:100%;min-height:140px;font:16px/1.5 Inter,sans-serif;border:1.5px solid var(--line);border-radius:12px;padding:12px;background:var(--bg);color:var(--ink)"></textarea>
<div class="btns"><button id="copyex">Copy with feedback prompt</button></div>
<p class="small mute" id="exmsg" aria-live="polite"></p></section>
<section><p class="mute small">Go deeper</p><h2>Check it against the source</h2><p>${L.read}</p>
${L.next ? `<p>Next: <a href="${L.next[1]}">${L.next[0]}</a></p>` : ''}
<button id="restart">Reset my progress</button></section>
</main>`);

    const $ = id => document.getElementById(id), lab = $('lab'), fb = $('fb');
    const prog = () => { const tot = 2 + L.quiz.length, done = (st.pick !== null) + st.lab + st.ans.filter(a => a !== null).length, p = Math.round(done / tot * 100); $('pct').textContent = p + '% complete'; $('progbar').style.width = p + '%'; };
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
    const unlock = () => { lab.classList.remove('locked'); lab.removeAttribute('aria-hidden'); document.querySelectorAll('#pred button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === st.pick)); };
    document.querySelectorAll('#pred button').forEach(b => b.addEventListener('click', () => { st.pick = +b.dataset.i; save(); unlock(); prog(); say(L.predict.go); }));
    try { L.lab(lab, api); } catch (e) { lab.textContent = 'The experiment could not load: ' + e.message; }
    if (st.pick !== null) { unlock(); if (st.lab) api.done(); else say(L.predict.go); }

    // math
    const km = () => { if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); };
    const ld = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    ld('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js').then(() => ld('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js')).then(km).catch(() => { });

    // R
    const code0 = L.r.code.trim(); $('rcode').value = code0; $('rexp').textContent = L.r.expected.trim();
    $('reset').addEventListener('click', () => { $('rcode').value = code0; });
    $('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('rcode').value); $('copy').textContent = 'Copied'; } catch (e) { $('copy').textContent = 'Select and copy'; } setTimeout(() => $('copy').textContent = 'Copy code', 1500); });
    const out = $('rout');
    $('run').addEventListener('click', async () => {
      out.textContent = 'Starting R in your browser (the first run takes 10–30 seconds)…';
      try {
        if (!window.__webR) window.__webR = (async () => { const m = await import('https://webr.r-wasm.org/latest/webr.mjs'); const r = new m.WebR(); await r.init(); return r; })();
        const r = await Promise.race([window.__webR, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), 60000))]);
        if (L.r.pkgs && !window.__pk) { out.textContent = 'Installing R packages (' + L.r.pkgs.join(', ') + '), this can take a minute…'; await r.installPackages(L.r.pkgs, { quiet: true }); window.__pk = 1; }
        const sh = await new r.Shelter();
        const res = await sh.captureR($('rcode').value, { withAutoprint: true, captureStreams: true, captureConditions: false });
        out.textContent = res.output.map(o => o.data).join('\n') || '(no output)'; sh.purge();
      } catch (e) { out.textContent = 'Live R could not start here (it runs on the GitHub Pages site). Copy the code into RStudio, or open "Show expected output" below.'; }
    });

    // explain it back
    const ex = $('explain'); try { ex.value = localStorage.getItem(key + '-explain') || ''; } catch (e) { }
    ex.addEventListener('input', () => { try { localStorage.setItem(key + '-explain', ex.value); } catch (e) { } });
    $('copyex').addEventListener('click', async () => {
      const t = ex.value.trim(); if (!t) { $('exmsg').textContent = 'Write your explanation first.'; return; }
      const prompt = `I'm studying "${L.title}" (driving question: ${L.question.replace(/<[^>]+>/g, '')}). Here is my explanation. Critique it like a demanding exam examiner: point out anything inaccurate, vague or missing, show where I'd lose marks, then ask me one follow-up question.\n\n${t}`;
      try { await navigator.clipboard.writeText(prompt); $('exmsg').textContent = 'Copied. Paste it into a Claude chat.'; } catch (e) { $('exmsg').textContent = 'Copy was blocked here. Select your text and copy it manually.'; }
    });

    // quiz
    const renderQ = () => {
      $('qs').innerHTML = L.quiz.map((q, i) => `<div class="q"><p>${i + 1}. ${q.q}</p><div class="opts">${q.o.map((o, j) => `<button data-q="${i}" data-o="${j}" class="${st.ans[i] === null ? '' : j === q.a ? 'right' : st.ans[i] === j ? 'wrong' : ''}">${o}</button>`).join('')}</div>${st.ans[i] === null ? '' : `<p class="why"><b>${st.ans[i] === q.a ? 'Right.' : 'Not quite.'}</b> ${q.w}</p>`}</div>`).join('');
      const d = st.ans.filter(a => a !== null).length, r = st.ans.filter((a, i) => a === L.quiz[i].a).length;
      $('score').textContent = d < L.quiz.length ? `Answer all ${L.quiz.length} to finish the module.` : `You got ${r} of ${L.quiz.length}. ${r === L.quiz.length ? 'Module complete.' : 'Reread the math section, then reset your progress to try again.'}`;
      prog();
    };
    $('qs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.q; if (st.ans[i] !== null) return; st.ans[i] = +b.dataset.o; save(); renderQ(); });
    renderQ();
    $('restart').addEventListener('click', () => { try { localStorage.removeItem(key); } catch (e) { } location.reload(); });
  };
})();
