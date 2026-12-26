/* The cast: original characters drawn in SVG for the comic strips and pictures.
   Cast.panel(spec) -> SVG string for one comic panel (viewBox 320 x 240)
   Cast.strip(story) -> HTML for a strip of panels
   Cast.owl(mood) -> SVG of Sigma the owl
   Cast.tip(text, mood) -> HTML tip box with Sigma */
(function () {
  const P = {
    rivera: { name: 'Ms. Rivera', skin: '#b47a52', hair: '#2b1d14', style: 'bun', shirt: '#2a9d8f', glasses: true, role: 'school counselor who runs the CRMHL study' },
    mateo: { name: 'Mateo', skin: '#c99068', hair: '#1d1410', style: 'curly', shirt: '#f4a261', hood: true, role: '6th grader, curious and a bit skeptical' },
    linh: { name: 'Linh', skin: '#f2cda8', hair: '#151515', style: 'bob', shirt: '#7a5af0', role: '8th grader who loves data' },
    amara: { name: 'Amara', skin: '#5b3826', hair: '#160d08', style: 'puffs', shirt: '#e9c46a', role: '7th grader and student council rep' },
    santos: { name: 'Principal Santos', skin: '#7a4d2f', hair: '#9a9a9a', style: 'short', shirt: '#264653', tie: true, mustache: true, role: 'principal who wants clear answers fast' },
  };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function hair(c) {
    const h = c.hair;
    switch (c.style) {
      case 'bun': return { back: `<ellipse cx="0" cy="-92" rx="29" ry="29" fill="${h}"/><circle cx="0" cy="-124" r="12" fill="${h}"/>`, front: `<path d="M-27,-92 Q-24,-118 0,-118 Q24,-118 27,-92 Q14,-108 0,-106 Q-14,-108 -27,-92Z" fill="${h}"/>` };
      case 'curly': { let s = ''; for (let a = -170; a <= -10; a += 22) { const r = a * Math.PI / 180; s += `<circle cx="${(29 * Math.cos(r)).toFixed(1)}" cy="${(-90 + 29 * Math.sin(r)).toFixed(1)}" r="10" fill="${h}"/>`; } return { back: `<ellipse cx="0" cy="-92" rx="28" ry="27" fill="${h}"/>`, front: s }; }
      case 'bob': return { back: `<path d="M-31,-66 L-31,-95 Q-30,-122 0,-122 Q30,-122 31,-95 L31,-66 Q20,-62 18,-70 L-18,-70 Q-20,-62 -31,-66Z" fill="${h}"/>`, front: `<path d="M-27,-92 Q-26,-118 0,-118 Q26,-118 27,-92 L27,-96 Q8,-98 2,-108 Q-6,-98 -27,-96Z" fill="${h}"/>` };
      case 'puffs': return { back: `<circle cx="-26" cy="-114" r="15" fill="${h}"/><circle cx="26" cy="-114" r="15" fill="${h}"/><ellipse cx="0" cy="-94" rx="28" ry="26" fill="${h}"/>`, front: `<path d="M-26,-94 Q-24,-116 0,-116 Q24,-116 26,-94 Q12,-106 0,-105 Q-12,-106 -26,-94Z" fill="${h}"/>` };
      case 'short': return { back: '', front: `<path d="M-27,-90 Q-28,-104 -22,-106 L-22,-96 Z M27,-90 Q28,-104 22,-106 L22,-96 Z" fill="${h}"/>` };
    }
    return { back: '', front: '' };
  }

  function face(c, mood) {
    let s = '';
    const ey = -88;
    if (mood === 'surprised') s += `<circle cx="-9" cy="${ey}" r="4.5" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="9" cy="${ey}" r="4.5" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="-9" cy="${ey}" r="2" fill="#222"/><circle cx="9" cy="${ey}" r="2" fill="#222"/>`;
    else if (mood === 'happy' || mood === 'excited') s += `<path d="M-13,${ey + 1} Q-9,${ey - 4} -5,${ey + 1}" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M5,${ey + 1} Q9,${ey - 4} 13,${ey + 1}" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    else s += `<ellipse cx="-9" cy="${ey}" rx="3.2" ry="4" fill="#222"/><ellipse cx="9" cy="${ey}" rx="3.2" ry="4" fill="#222"/><circle cx="-8" cy="${ey - 1.5}" r="1.2" fill="#fff" opacity="1"/><circle cx="10" cy="${ey - 1.5}" r="1.2" fill="#fff" opacity="1"/>`;
    const brow = { worried: [`M-14,${ey - 9} L-5,${ey - 6}`, `M14,${ey - 9} L5,${ey - 6}`], think: [`M-14,${ey - 8} L-5,${ey - 9}`, `M5,${ey - 11} L14,${ey - 8}`], surprised: [`M-14,${ey - 11} Q-9,${ey - 14} -5,${ey - 11}`, `M5,${ey - 11} Q9,${ey - 14} 14,${ey - 11}`], angry: [`M-14,${ey - 10} L-5,${ey - 7}`, `M14,${ey - 10} L5,${ey - 7}`] }[mood];
    if (brow) s += brow.map(d => `<path d="${d}" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('');
    if (c.glasses) s += `<circle cx="-9" cy="${ey}" r="7.5" fill="none" stroke="#333" stroke-width="1.6"/><circle cx="9" cy="${ey}" r="7.5" fill="none" stroke="#333" stroke-width="1.6"/><line x1="-1.5" y1="${ey}" x2="1.5" y2="${ey}" stroke="#333" stroke-width="1.6"/>`;
    s += `<circle cx="-15" cy="-78" r="3.5" fill="#e76f51" opacity=".25"/><circle cx="15" cy="-78" r="3.5" fill="#e76f51" opacity=".25"/>`;
    if (c.mustache) s += `<path d="M-9,-75 Q0,-80 9,-75 Q0,-73 -9,-75Z" fill="${c.hair}"/>`;
    const my = -72;
    const mouth = {
      happy: `<path d="M-8,${my - 1} Q0,${my + 7} 8,${my - 1} Z" fill="#7a2e2e"/>`,
      excited: `<path d="M-9,${my - 2} Q0,${my + 10} 9,${my - 2} Z" fill="#7a2e2e"/>`,
      smile: `<path d="M-7,${my} Q0,${my + 5} 7,${my}" stroke="#5a2a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      worried: `<path d="M-6,${my + 3} Q0,${my - 2} 6,${my + 3}" stroke="#5a2a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      angry: `<path d="M-6,${my + 3} Q0,${my - 2} 6,${my + 3}" stroke="#5a2a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      think: `<path d="M-5,${my + 1} L6,${my - 1}" stroke="#5a2a2a" stroke-width="2.2" stroke-linecap="round"/>`,
      surprised: `<ellipse cx="0" cy="${my + 1}" rx="4" ry="5" fill="#7a2e2e"/>`,
    }[mood] || `<path d="M-7,${my} Q0,${my + 5} 7,${my}" stroke="#5a2a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    return s + mouth;
  }

  function person(c, mood, pose) {
    const hr = hair(c), skin = c.skin;
    let s = '';
    // torso
    s += `<path d="M-46,8 Q-46,-44 -18,-52 L18,-52 Q46,-44 46,8 Z" fill="${c.shirt}"/>`;
    if (c.hood) s += `<path d="M-20,-52 Q0,-36 20,-52" stroke="#00000033" stroke-width="5" fill="none"/>`;
    if (c.tie) s += `<path d="M-10,-52 L0,-42 L10,-52 Z" fill="#fff"/><path d="M-4,-44 L4,-44 L6,-8 L0,0 L-6,-8 Z" fill="#c0392b"/>`;
    if (c.glasses && !c.tie) s += `<path d="M-14,-52 L0,-30 L14,-52" stroke="#00000022" stroke-width="3" fill="none"/>`;
    // arms
    if (pose === 'wave') s += `<path d="M38,-34 Q58,-60 56,-96" stroke="${c.shirt}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="56" cy="-102" r="9" fill="${skin}"/>`;
    else if (pose === 'point') s += `<path d="M38,-34 Q66,-50 84,-62" stroke="${c.shirt}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="88" cy="-64" r="8" fill="${skin}"/><path d="M92,-66 L102,-70" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>`;
    else if (pose === 'chin') s += `<path d="M30,-30 Q30,-52 14,-62" stroke="${c.shirt}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="10" cy="-64" r="8" fill="${skin}"/>`;
    else if (pose === 'clipboard') s += `<rect x="-30" y="-48" width="38" height="46" rx="4" fill="#c49a6c" transform="rotate(-8)"/><rect x="-26" y="-42" width="30" height="36" rx="2" fill="#fff" transform="rotate(-8)"/><path d="M-22,-34 h20 M-22,-27 h16 M-22,-20 h22" stroke="#7a5af0" stroke-width="2" transform="rotate(-8)"/><circle cx="-24" cy="-10" r="8" fill="${skin}"/>`;
    else if (pose === 'phone') s += `<rect x="12" y="-62" width="18" height="30" rx="3" fill="#222"/><rect x="14" y="-59" width="14" height="22" rx="1" fill="#8ecae6"/><circle cx="20" cy="-34" r="8" fill="${skin}"/>`;
    // neck + head
    s += `<rect x="-8" y="-62" width="16" height="14" fill="${skin}"/>`;
    s = hr.back + s;
    s += `<ellipse cx="-27" cy="-86" rx="5" ry="7" fill="${skin}"/><ellipse cx="27" cy="-86" rx="5" ry="7" fill="${skin}"/>`;
    s += `<ellipse cx="0" cy="-88" rx="27" ry="29" fill="${skin}"/>`;
    s += hr.front + face(c, mood);
    return s;
  }

  function owl(mood, pose) {
    let s = `<path d="M-30,-4 Q-36,-60 -26,-80 L-30,-100 L-14,-88 Q0,-94 14,-88 L30,-100 L26,-80 Q36,-60 30,-4 Z" fill="#8d6e63"/>`;
    s += `<ellipse cx="0" cy="-36" rx="20" ry="26" fill="#efe3d6"/><text x="0" y="-26" text-anchor="middle" font-size="24" font-family="Georgia,serif" fill="#8d6e63">&#963;</text>`;
    const wingL = pose === 'wave' ? `<path d="M-28,-50 Q-58,-70 -50,-98 Q-38,-74 -24,-62Z" fill="#6d4c41"/>` : `<path d="M-28,-60 Q-44,-36 -30,-10 Q-24,-34 -22,-56Z" fill="#6d4c41"/>`;
    s += wingL + `<path d="M28,-60 Q44,-36 30,-10 Q24,-34 22,-56Z" fill="#6d4c41"/>`;
    s += `<circle cx="-12" cy="-70" r="12" fill="#fff" stroke="#5d4037" stroke-width="2"/><circle cx="12" cy="-70" r="12" fill="#fff" stroke="#5d4037" stroke-width="2"/>`;
    if (mood === 'happy') s += `<path d="M-18,-69 Q-12,-76 -6,-69" stroke="#222" stroke-width="2.6" fill="none"/><path d="M6,-69 Q12,-76 18,-69" stroke="#222" stroke-width="2.6" fill="none"/>`;
    else s += `<circle cx="${mood === 'think' ? -9 : -11}" cy="${mood === 'think' ? -73 : -69}" r="5" fill="#222"/><circle cx="${mood === 'think' ? 15 : 11}" cy="${mood === 'think' ? -73 : -69}" r="5" fill="#222"/><circle cx="-9" cy="-72" r="1.6" fill="#fff"/><circle cx="13" cy="-72" r="1.6" fill="#fff"/>`;
    s += `<path d="M-5,-60 L5,-60 L0,-50 Z" fill="#f4a261"/><path d="M-14,-4 v6 M-8,-4 v6 M8,-4 v6 M14,-4 v6" stroke="#f4a261" stroke-width="3" stroke-linecap="round"/>`;
    // graduation cap
    s += `<path d="M-24,-96 L0,-106 L24,-96 L0,-86 Z" fill="#222"/><rect x="-12" y="-96" width="24" height="7" fill="#222"/><path d="M20,-97 L24,-80" stroke="#e9c46a" stroke-width="2"/><circle cx="24" cy="-79" r="2.5" fill="#e9c46a"/>`;
    return s;
  }

  function bg(kind, text) {
    const W = 320, H = 240;
    switch (kind) {
      case 'office': return `<rect width="${W}" height="${H}" fill="#f3e9dc"/><rect x="214" y="22" width="82" height="64" rx="4" fill="#bde0fe" stroke="#a1785c" stroke-width="5"/><line x1="255" y1="22" x2="255" y2="86" stroke="#a1785c" stroke-width="3"/><rect x="20" y="30" width="58" height="44" rx="3" fill="#fff" stroke="#ccc"/><path d="M28,64 v-8 M38,64 v-18 M48,64 v-12 M58,64 v-24 M68,64 v-14" stroke="#2a9d8f" stroke-width="6"/><rect y="200" width="${W}" height="40" fill="#d4b896"/><path d="M286,200 q-4,-28 6,-40 q4,18 -2,40 M292,200 q8,-22 20,-26 q-8,16 -14,26" fill="#4c956c"/><rect x="280" y="196" width="20" height="18" rx="3" fill="#bc6c25"/>`;
      case 'class': return `<rect width="${W}" height="${H}" fill="#e7efe9"/><rect x="18" y="14" width="284" height="92" rx="6" fill="#2f5d50" stroke="#a1785c" stroke-width="6"/>${text ? `<text x="160" y="96" text-anchor="middle" font-family="'Comic Sans MS','Chalkboard SE',cursive" font-size="${text.length > 22 ? 14 : 18}" fill="#f1f1e6">${esc(text)}</text>` : ''}<rect y="206" width="${W}" height="34" fill="#c9a77c"/>`;
      case 'hall': { let l = ''; for (let i = 0; i < 9; i++) l += `<rect x="${6 + i * 35}" y="40" width="31" height="150" rx="3" fill="${i % 2 ? '#5fa8d3' : '#62b6cb'}"/><path d="M${12 + i * 35},60 h18 M${12 + i * 35},66 h18 M${12 + i * 35},72 h18" stroke="#1b4965" stroke-width="2"/><rect x="${28 + i * 35}" y="110" width="4" height="12" rx="2" fill="#1b4965"/>`; return `<rect width="${W}" height="${H}" fill="#eef3f8"/>${l}<rect y="200" width="${W}" height="40" fill="#cfd8dc"/>`; }
      case 'night': return `<rect width="${W}" height="${H}" fill="#1d3557"/><circle cx="270" cy="44" r="20" fill="#f1faee"/><circle cx="262" cy="38" r="20" fill="#1d3557"/>${[[40, 30], [90, 60], [150, 24], [200, 70], [60, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<rect y="200" width="${W}" height="40" fill="#457b9d"/>`;
      case 'meeting': return `<rect width="${W}" height="${H}" fill="#f6eee3"/><rect x="24" y="18" width="150" height="84" rx="4" fill="#fff" stroke="#999" stroke-width="2"/><path d="M40,90 L70,70 L100,78 L130,44 L160,34" stroke="#e76f51" stroke-width="4" fill="none"/>${text ? `<text x="99" y="34" text-anchor="middle" font-size="11" font-family="Inter,sans-serif" fill="#555">${esc(text)}</text>` : ''}<rect y="204" width="${W}" height="36" fill="#8d6e63"/>`;
      default: return `<rect width="${W}" height="${H}" fill="${kind && kind.startsWith('#') ? kind : '#eef1f6'}"/>`;
    }
  }

  function wrap(t, n) { const w = String(t).split(/\s+/), L = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > n) { if (cur) L.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); } if (cur) L.push(cur); return L; }

  function bubble(text, x, y, tx, ty, kind) {
    const lines = wrap(text, 24), lh = 15, w = Math.min(196, Math.max(...lines.map(l => l.length)) * 6.6 + 22), h = lines.length * lh + 14;
    let bx = Math.max(4, Math.min(316 - w, x - w / 2));
    const think = kind === 'think';
    let s = '';
    if (think) s += `<circle cx="${tx}" cy="${ty}" r="3" fill="#fff" stroke="#333" stroke-width="1.5"/><circle cx="${(tx + x) / 2}" cy="${(ty + y + h) / 2}" r="5" fill="#fff" stroke="#333" stroke-width="1.5"/>`;
    else s += `<path d="M${Math.max(bx + 12, Math.min(bx + w - 12, tx)) - 7},${y + h - 2} L${tx},${ty} L${Math.max(bx + 12, Math.min(bx + w - 12, tx)) + 7},${y + h - 2} Z" fill="#fff" stroke="#333" stroke-width="1.5"/>`;
    s += `<rect x="${bx}" y="${y}" width="${w}" height="${h}" rx="${think ? 18 : 12}" fill="#fff" stroke="#333" stroke-width="1.5"/>`;
    if (!think) s += `<path d="M${Math.max(bx + 12, Math.min(bx + w - 12, tx)) - 6},${y + h - 1.5} h12" stroke="#fff" stroke-width="3"/>`;
    s += `<text font-family="'Comic Sans MS','Chalkboard SE','Marker Felt',Inter,sans-serif" font-size="12.5" fill="#222">${lines.map((l, i) => `<tspan x="${bx + w / 2}" y="${y + 17 + i * lh}" text-anchor="middle">${esc(l)}</tspan>`).join('')}</text>`;
    return { s, h };
  }

  function panel(sp) {
    let s = bg(sp.bg, sp.board);
    const chars = sp.chars || [];
    // props behind characters
    if (sp.prop) s += sp.prop;
    chars.forEach(ch => {
      const sc = ch.scale || (ch.who === 'sigma' ? 0.95 : 1.12), x = ch.x, y = ch.y || 252;
      const g = ch.who === 'sigma' ? owl(ch.mood, ch.pose) : person(P[ch.who], ch.mood || 'smile', ch.pose);
      s += `<g transform="translate(${x},${y}) scale(${ch.flip ? -sc : sc},${sc})">${g}</g>`;
    });
    // bubbles: stack top-down in order
    let top = 8;
    chars.forEach(ch => {
      if (!ch.say && !ch.think) return;
      const sc = ch.scale || (ch.who === 'sigma' ? 0.95 : 1.12), headY = (ch.y || 252) - (ch.who === 'sigma' ? 110 : 122) * sc;
      const b = bubble(ch.say || ch.think, ch.bx ?? ch.x, top, ch.x, Math.max(top + 20, headY), ch.think ? 'think' : 'say');
      s += b.s; top += b.h + 8;
    });
    if (sp.over) s += sp.over;
    if (sp.caption) { const L = wrap(sp.caption, 46); s += `<rect x="0" y="${240 - L.length * 14 - 10}" width="320" height="${L.length * 14 + 10}" fill="#fff4c2" opacity=".95"/>` + L.map((l, i) => `<text x="8" y="${240 - L.length * 14 + 6 + i * 14}" font-size="11.5" font-family="Inter,sans-serif" font-style="italic" fill="#5b4a1a">${esc(l)}</text>`).join(''); }
    return `<svg viewBox="0 0 320 240" role="img" aria-label="${esc(sp.alt || chars.filter(c => c.say).map(c => (P[c.who] ? P[c.who].name : 'Sigma') + ': ' + c.say).join(' '))}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }

  function strip(story) {
    return `<figure class="comic"><figcaption class="comic-title">${story.title ? esc(story.title) : 'The story'}</figcaption><div class="panels">${story.panels.map((p, i) => `<div class="panel"><span class="pno">${i + 1}</span>${panel(p)}</div>`).join('')}</div></figure>`;
  }

  function owlSVG(mood, pose, w) { return `<svg viewBox="-60 -112 120 120" width="${w || 90}" aria-hidden="true">${owl(mood, pose)}</svg>`; }
  function tip(text, mood) { return `<div class="sigma-tip"><div class="sigma-owl">${owlSVG(mood || 'smile', mood === 'wave' ? 'wave' : '', 78)}</div><div class="sigma-say"><b>Sigma says</b>${text}</div></div>`; }
  function portrait(who, mood) { return `<svg viewBox="-60 -140 120 140" width="96" aria-hidden="true">${who === 'sigma' ? owl(mood || 'happy', 'wave') : person(P[who], mood || 'happy', who === 'linh' ? 'clipboard' : '')}</svg>`; }


  /* ---------- Manga pages: HTML bubbles over black-and-white art ---------- */
  function art(sp, vb) {
    let s = bg(sp.bg, sp.boardText);
    if (sp.prop) s += sp.prop;
    (sp.chars || []).forEach(ch => {
      const sc = ch.scale || (ch.who === 'sigma' ? 0.95 : 1.12), y = ch.y || 252;
      const g = ch.who === 'sigma' ? owl(ch.mood, ch.pose) : person(P[ch.who], ch.mood || 'smile', ch.pose);
      s += `<g transform="translate(${ch.x},${y}) scale(${ch.flip ? -sc : sc},${sc})">${g}</g>`;
    });
    if (sp.over) s += sp.over;
    return `<svg viewBox="${vb || '0 92 320 158'}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  }
  function bubbles(sp) {
    let h = '';
    if (sp.cap) h += `<div class="mcap">${sp.cap}</div>`;
    (sp.chars || []).forEach(ch => {
      const t = ch.say || ch.think; if (!t) return;
      const side = ch.x < 150 ? 'l' : ch.x > 170 ? 'r' : 'c';
      const nm = ch.who === 'sigma' ? 'Sigma' : (P[ch.who] ? P[ch.who].name : '');
      h += `<div class="mb ${side}${ch.think ? ' think' : ''}${ch.shout ? ' shout' : ''}" aria-label="${esc(nm)}"><span class="mb-who">${esc(nm)}</span>${t}</div>`;
    });
    return h;
  }
  function mpanel(sp) {
    const w = sp.w || 2, cls = `mp w${w}${sp.board ? ' hasboard' : ''}${sp.svg ? ' hassvg' : ''}`;
    if (sp.svg) return `<div class="${cls}">${sp.cap ? `<div class="mcap">${sp.cap}</div>` : ''}<div class="mp-svg">${sp.svg}</div>${bubbles({ chars: sp.chars })}</div>`;
    const top = bubbles(sp);
    const board = sp.board ? `<div class="mboard">${sp.board}</div>` : '';
    const sfx = sp.sfx ? `<div class="msfx">${esc(sp.sfx)}</div>` : '';
    const hasArt = (sp.chars && sp.chars.length) || sp.prop || (sp.bg && !sp.board && !sp.svg);
    return `<div class="${cls}">${sfx}<div class="mp-top">${top}</div>${board}${hasArt ? `<div class="art${sp.close ? ' close' : ''}">${art(sp, sp.close ? '0 100 320 120' : sp.board ? '0 150 320 100' : w === 1 ? '35 78 250 172' : undefined)}</div>` : ''}</div>`;
  }
  function page(panels, title) {
    return `<div class="manga">${title ? `<div class="manga-title">${esc(title)}</div>` : ''}<div class="mgrid">${panels.map(mpanel).join('')}</div></div>`;
  }
  /* ---------- Comic book: pages of panels, close-ups, lettered bubbles ---------- */
  const txt = t => String(t || '').replace(/<[^>]+>/g, '');
  const ink = g => g.replace(/<(ellipse|circle|rect|path)\b([^>]*?)(\/?)>/g, (m, t, a, sl) => (/stroke=|opacity=/.test(a) || !/fill="(?!none)/.test(a)) ? m : `<${t}${a} stroke="#111" stroke-width="1.6"${sl}>`);
  function splitText(t, max) {
    if (txt(t).length <= max * 1.2) return [t];
    const parts = String(t).replace(/([.!?])\s+(?=[A-Z"“(¿])/g, '$1\u0001').split('\u0001');
    const out = []; let cur = '';
    parts.forEach(s => { if (cur && txt(cur + ' ' + s).length > max) { out.push(cur); cur = s; } else cur = cur ? cur + ' ' + s : s; });
    if (cur) out.push(cur);
    return out;
  }
  function beats(panels) {
    const out = [];
    panels.forEach(p => {
      if (p.svg || p.board) { out.push({ kind: 'full', p }); return; }
      const chars = p.chars || [];
      const sp = chars.filter(c => c.say || c.think);
      if (!sp.length) { out.push({ kind: 'scene', p, chars, speak: [], cap: p.cap, sfx: p.sfx }); return; }
      const lens = sp.map(c => txt(c.say || c.think).length), tot = lens.reduce((a, b) => a + b, 0);
      const S = (c, t) => ({ c, t, think: !!c.think, shout: !!c.shout });
      if (tot <= 120 && lens.every(l => l <= 85)) { out.push({ kind: chars.length > 1 ? 'two' : 'close', p, chars, focus: sp[0], speak: sp.map(c => S(c, c.say || c.think)), cap: p.cap, sfx: p.sfx }); return; }
      let first = true;
      sp.forEach(c => splitText(c.say || c.think, 105).forEach(t => {
        const two = first && chars.length > 1;
        out.push({ kind: two ? 'two' : 'close', p, chars: two ? chars : [c], focus: c, speak: [S(c, t)], cap: first ? p.cap : '', sfx: first ? p.sfx : '' });
        first = false;
      }));
    });
    return out;
  }
  function focusLines(cx, cy) {
    let s = '';
    for (let i = 0; i < 72; i++) {
      const a = i / 72 * 2 * Math.PI, r1 = 92 + (i * 37 % 46), w = 0.5 + (i * 53 % 9) / 4;
      const x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1 * 0.85, x2 = cx + Math.cos(a) * 420, y2 = cy + Math.sin(a) * 420;
      s += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}" stroke="#111" stroke-width="${w.toFixed(2)}"/>`;
    }
    return s;
  }
  const DRAMA = ['surprised', 'angry'];
  function scene(chars, bgk, vb, drama, fx, fy) {
    let s = drama ? `<rect x="-200" y="-200" width="720" height="640" fill="#fff"/>${focusLines(fx, fy)}` : bg(bgk);
    chars.forEach(ch => {
      const g = ch.who === 'sigma' ? owl(ch.mood, ch.pose) : person(P[ch.who], ch.mood || 'smile', ch.pose);
      s += `<g transform="translate(${ch.x},${ch.y}) scale(${ch.flip ? -ch.scale : ch.scale},${ch.scale})">${ink(g)}</g>`;
    });
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  }
  const nameOf = c => c.who === 'sigma' ? 'Sigma' : (P[c.who] ? P[c.who].name : '');
  function bub(s, align) { return `<div class="kb ${align}${s.think ? ' think' : ''}${s.shout ? ' shout' : ''}"><span class="vh">${esc(nameOf(s.c))}: </span>${s.t}</div>`; }
  function artPanel(b, shape, k) {
    const p = b.p, solo = b.kind === 'close' || (b.kind === 'scene' && b.chars.length === 1), drama = !!b.sfx || (solo && (b.speak || []).some(s => s.shout || DRAMA.includes(s.c.mood)));
    let svg, bubs = '', side = 'top';
    if (b.kind === 'close' || (b.kind === 'scene' && b.chars.length === 1)) {
      const c = b.focus || b.chars[0], owlc = c.who === 'sigma';
      const x = shape === 'wide' ? (c.x > 160 ? 236 : 84) : 160;
      const ch = Object.assign({}, c, { x, y: owlc ? 252 : 262, scale: shape === 'wide' ? (owlc ? 1.6 : 1.85) : (owlc ? 1.35 : 1.5), flip: shape === 'wide' ? x > 160 : !!c.flip });
      svg = scene([ch], p.bg, shape === 'wide' ? '0 40 320 210' : '0 0 320 252', drama, x, owlc ? 160 : 140);
      side = shape === 'wide' ? (x > 160 ? 'sl' : 'sr') : 'top';
      bubs = (b.speak || []).map(s => bub(s, side === 'top' ? 'tc' : side === 'sl' ? 'tr' : 'tl')).join('');
    } else {
      const chars = (b.chars || []).map(c => Object.assign({}, c, { y: c.who === 'sigma' ? 252 : 262, scale: c.who === 'sigma' ? 1 : 1.12 }));
      svg = scene(chars, p.bg, '0 30 320 232', drama, 160, 150);
      bubs = (b.speak || []).map(s => bub(s, s.c.x < 150 ? 'tl' : s.c.x > 170 ? 'tr' : 'tc')).join('');
    }
    const cap = b.cap ? `<div class="kcap">${b.cap}</div>` : '';
    const sfx = b.sfx ? `<div class="ksfx">${esc(b.sfx)}</div>` : '';
    return `<div class="kp ${shape}" style="flex:${b.flex || 1}"><div class="kart">${svg}</div>${sfx}<div class="kbs ${side}">${cap}${bubs}</div></div>`;
  }
  function headIcon(c) {
    const g = c.who === 'sigma' ? owl(c.mood || 'happy') : person(P[c.who], c.mood || 'smile', '');
    return `<svg class="khead" viewBox="${c.who === 'sigma' ? '-40 -112 80 80' : '-38 -128 76 76'}" aria-hidden="true">${ink(g)}</svg>`;
  }
  function splitMath(h) {
    return String(h).replace(/\$\$([\s\S]*?)\$\$/g, (m, f) => {
      const parts = []; let d = 0, cur = '', i = 0;
      while (i < f.length) {
        const ch = f[i];
        if (ch === '{') d++; else if (ch === '}') d--;
        if (d === 0 && f.startsWith('\\qquad', i)) { parts.push(cur); cur = ''; i += 6; continue; }
        cur += ch; i++;
      }
      parts.push(cur);
      return parts.filter(x => x.trim()).map(x => '$$' + x.trim().replace(/^,\s*/, '') + '$$').join('');
    });
  }
  function fullPanel(b) {
    const p = b.p;
    const cap = p.cap ? `<div class="kcap">${p.cap}</div>` : '';
    const talk = (p.chars || []).filter(c => c.say || c.think).map(c => `<div class="ktalk">${headIcon(c)}${bub({ c, t: c.say || c.think, think: !!c.think }, 'tl')}</div>`).join('');
    if (p.svg) return `<div class="kp full fig">${cap}<div class="kfig">${p.svg}</div>${talk}</div>`;
    return `<div class="kp full">${cap}${talk}<div class="kboard">${splitMath(p.board)}</div></div>`;
  }
  function estH(row) {
    const b = row[0];
    if (b.kind === 'full') { const t = txt(b.p.board || ''); return 90 + t.length / 34 * 22 + ((b.p.board || '').split('$$').length - 1) / 2 * 50 + (b.p.svg ? 220 : 0); }
    return row.length === 2 || b.kind === 'two' ? 250 : 210;
  }
  function layout(bs) {
    const R = []; let q = [];
    const flush = () => { if (q.length) R.push(q); q = []; };
    bs.forEach(b => {
      const L = (b.speak || []).reduce((a, s) => a + txt(s.t).length, 0);
      if (b.kind === 'full' || (b.kind === 'two' && (b.speak.length > 1 || L > 60)) || L > 95 || (b.kind === 'scene' && b.chars.length !== 1)) { flush(); R.push([b]); return; }
      q.push(b); if (q.length === 2) flush();
    });
    flush();
    let flip = false;
    R.forEach(r => { if (r.length === 2) { const a = txt(r[0].speak.map(s => s.t).join(' ')).length + 20, c = txt(r[1].speak.map(s => s.t).join(' ')).length + 20; let f = Math.min(0.62, Math.max(0.38, a / (a + c))); if (Math.abs(f - 0.5) < 0.05) f = flip ? 0.42 : 0.58; flip = !flip; r[0].flex = f.toFixed(2); r[1].flex = (1 - f).toFixed(2); } });
    return R;
  }
  function book(panels, meta) {
    meta = meta || {};
    const rows = layout(beats(panels));
    const pages = []; let cur = [], h = 0;
    rows.forEach(r => { const e = estH(r); if (cur.length && h + e > 1150) { pages.push(cur); cur = []; h = 0; } cur.push(r); h += e; });
    if (cur.length) pages.push(cur);
    let k = 0;
    const rowHTML = r => r[0].kind === 'full' ? fullPanel(r[0]) : `<div class="krow${r.length === 1 ? ' one' : ''}${r.length === 1 && r[0].kind === 'two' ? ' two' : ''}">${r.map(b => artPanel(b, r.length === 1 ? 'wide' : 'half', k++)).join('')}</div>`;
    const cast = [{ who: 'linh', x: 52, mood: 'happy', pose: 'clipboard' }, { who: 'mateo', x: 118, mood: 'smile' }, { who: 'rivera', x: 188, mood: 'smile', pose: 'wave', flip: true }, { who: 'amara', x: 258, mood: 'excited', flip: true }].map(c => Object.assign(c, { y: 262, scale: 0.92 }));
    const splash = `<section class="kpage splash"><div class="kno">${esc(meta.id || '')}</div><div class="ktitle">Chapter ${esc(meta.id || '')}</div><h3 class="ksub">${esc(meta.chapter || '')}</h3>${meta.title ? `<p class="kep">${esc(meta.title)}</p>` : ''}<div class="ksplash">${scene(cast, 'class', '0 60 320 200', false)}<div class="kowl">${owlSVG('happy', 'wave', 70)}</div></div></section>`;
    return `<div class="kbook">${splash}${pages.map((pg, i) => `<section class="kpage">${pg.map(rowHTML).join('')}<div class="kfoot"><span>${i + 1}</span><span>Chapter ${esc(meta.id || '')} · ${esc(meta.chapter || '')}</span></div></section>`).join('')}<div class="kend">To be continued in the next chapter…</div></div>`;
  }
  /* ---------- Story mode: the comic scripts told as prose ---------- */
  const PRON = { rivera: 'she', linh: 'she', amara: 'she', mateo: 'he', santos: 'he' };
  const ACT = {
    think: ['frowned, thinking it over', 'tapped a pencil on the desk', 'looked at the numbers for a long moment'],
    surprised: ['stared at the screen', 'nearly dropped the printout', 'blinked'],
    excited: ['grinned', 'leaned forward', 'could barely sit still'],
    worried: ['frowned', 'bit a lip', 'looked uneasy'],
    angry: ['crossed both arms'],
    happy: ['smiled', 'laughed', 'nodded'],
  };
  const POSE = { point: 'pointed at the whiteboard', clipboard: 'flipped through the clipboard', phone: 'held up a phone', chin: 'rubbed a chin', wave: 'waved everyone over' };
  function story(panels, meta) {
    let n = 0, out = '', lastWho = '', lastAct = -9; const used = {};
    const say = (c, t) => {
      n++;
      const nm = nameOf(c), plain = txt(t).trim(), q = /\?\s*$/.test(plain), ex = /!\s*$/.test(plain);
      if (c.who === 'sigma') return `<aside class="s-tip"><b>Sigma's tip</b> ${t}</aside>`;
      if (c.think) return `<p>${esc(nm)} wondered: <i>${t}</i></p>`;
      t = String(t).split(/(<[^>]*>)/).map(x => x.startsWith('<') ? x : x.replace(/"([^"]*)"/g, '‘$1’')).join('');
      const pool = (c.pose && POSE[c.pose] && !used[POSE[c.pose]] ? [POSE[c.pose]] : []).concat((ACT[c.mood] || []).filter(a => !used[a]));
      const act = (n - lastAct >= 3 && pool.length) ? pool[n % pool.length] : '';
      if (act) { used[act] = true; lastAct = n; }
      const verb = q ? 'asked' : ex ? 'said' : plain.length > 110 ? ['explained', 'said', 'added'][n % 3] : ['said', 'replied', 'said'][n % 3];
      const quote = `“${t}”`;
      const same = lastWho === c.who; lastWho = c.who;
      if (act && !same) return `<p>${esc(nm)} ${act}. ${quote}</p>`;
      if (same) return `<p>${quote}</p>`;
      return `<p>“${/[^.]\.\s*$/.test(String(t)) ? String(t).replace(/\.\s*$/, ',') : t}” ${verb} ${esc(nm)}.</p>`;
    };
    panels.forEach(p => {
      const speakers = (p.chars || []).filter(c => c.say || c.think);
      if (p.board) {
        speakers.forEach(c => { out += say(c, c.say || c.think); });
        out += `<div class="s-board">${p.cap ? `<p class="s-boardh">${p.cap}</p>` : ''}${splitMath(p.board)}</div>`;
        lastWho = '';
        return;
      }
      if (p.svg) { out += `<figure class="s-fig">${p.svg}${p.cap ? `<figcaption>${p.cap}</figcaption>` : ''}</figure>`; speakers.forEach(c => { out += say(c, c.say || c.think); }); return; }
      if (p.cap) { out += `<p class="s-narr">${p.cap}</p>`; lastWho = ''; }
      speakers.forEach(c => { out += say(c, c.say || c.think); });
    });
    return `<div class="s-story">${meta && meta.title ? `<p class="s-ep">${esc(meta.title)}</p>` : ''}${out}<p class="s-end">— End of Chapter ${esc((meta && meta.id) || '')} —</p></div>`;
  }

  window.Cast = { people: P, panel, strip, owl: owlSVG, tip, portrait, page, mpanel, book, story, headIcon };
})();
