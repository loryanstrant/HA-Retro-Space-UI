(() => {
  const els = []; const roots = new Set();
  const walk = (r) => { if (!r || roots.has(r)) return; roots.add(r); const q = r.querySelectorAll ? r.querySelectorAll('*') : []; for (const e of q) { els.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
  walk(document);
  const up = n => n.parentElement || (n.parentNode && n.parentNode.host) || null;
  const px = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const blend = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = el => { let n = el; while (n) { const c = px(getComputedStyle(n).backgroundColor); if (c && c.a >= 0.5) return c; n = up(n); } return { r: 255, g: 255, b: 255, a: 1 }; };
  const ratio = (f, b) => { const L1 = lum(f), L2 = lum(b); const a = Math.max(L1, L2), z = Math.min(L1, L2); return Math.round(((a + 0.05) / (z + 0.05)) * 100) / 100; };
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const fam = s => String(s).split(',')[0].replace(/["']/g, '').trim();
  const TAGS = ['HUI-MARKDOWN-CARD', 'HUI-TILE-CARD', 'HUI-ENTITIES-CARD', 'HUI-BUTTON-CARD', 'HUI-THERMOSTAT-CARD', 'HUI-GAUGE-CARD', 'HUI-HISTORY-GRAPH-CARD', 'HUI-SENSOR-CARD', 'MUSHROOM-TITLE-CARD', 'MUSHROOM-ENTITY-CARD', 'MUSHROOM-CLIMATE-CARD', 'MUSHROOM-NUMBER-CARD', 'BUTTON-CARD', 'MINI-GRAPH-CARD', 'RETRO-SPACE-CARD', 'HUI-ERROR-CARD'];
  const cards = [];
  for (const el of els) {
    if (TAGS.indexOf(el.tagName) < 0) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const sub = []; const s2 = new Set();
    const w2 = (x) => { if (!x || s2.has(x)) return; s2.add(x); const q = x.querySelectorAll ? x.querySelectorAll('*') : []; for (const e of q) { sub.push(e); if (e.shadowRoot) w2(e.shadowRoot); } };
    w2(el); w2(el.shadowRoot);
    const texts = []; const ks = new Set();
    for (const e of sub) {
      let t = ''; for (const n of e.childNodes) if (n.nodeType === 3) t += n.nodeValue;
      t = t.trim(); if (!t) continue;
      const rr = e.getBoundingClientRect(); if (rr.width < 1 || rr.height < 1) continue;
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) continue;
      const f = px(cs.color); if (!f) continue;
      const b = bgOf(e); const ff = f.a < 1 ? blend(f, b) : f;
      const k = hex(ff) + '|' + hex(b) + '|' + fam(cs.fontFamily) + '|' + cs.fontSize + '|' + cs.fontWeight;
      if (ks.has(k)) continue; ks.add(k);
      texts.push({ t: t.slice(0, 38), fg: hex(ff), bg: hex(b), a: Math.round(f.a * 100) / 100, cr: ratio(ff, b), ff: fam(cs.fontFamily), fs: cs.fontSize, fw: cs.fontWeight });
    }
    const hc = el.shadowRoot ? el.shadowRoot.querySelector('ha-card') : null;
    const su = hc ? getComputedStyle(hc) : null;
    cards.push({
      tag: el.tagName, w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.left),
      bg: hex(bgOf(hc || el)), bd: su ? (su.borderColor + ' ' + su.borderWidth + ' ' + su.borderRadius) : null,
      cf: su ? fam(su.fontFamily) : null, ovx: el.scrollWidth > el.clientWidth + 1,
      paths: sub.filter(e => e.tagName === 'path' && (e.getAttribute('d') || '').length > 20).length,
      canv: sub.filter(e => e.tagName === 'CANVAS').length, svg: sub.filter(e => e.tagName === 'svg').length,
      ctrl: sub.filter(e => /^(HA-SWITCH|HA-ICON-BUTTON|MWC-BUTTON|HA-CONTROL-BUTTON|HA-CONTROL-SLIDER|HA-CONTROL-NUMBER-BUTTONS|HA-OUTLINED-ICON-BUTTON|BUTTON)$/.test(e.tagName)).map(e => { const q = e.getBoundingClientRect(); return { tg: e.tagName, w: Math.round(q.width), h: Math.round(q.height), dis: !!e.disabled }; }).slice(0, 8),
      texts: texts.sort((a, b) => a.cr - b.cr).slice(0, 8)
    });
  }
  const vhost = els.find(e => e.tagName === 'HUI-VIEW') || els.find(e => e.tagName === 'HUI-CARD') || document.documentElement;
  const vs = getComputedStyle(vhost); const rs = getComputedStyle(document.documentElement);
  const vars = {}, rv = {};
  ['--primary-color', '--primary-text-color', '--secondary-text-color', '--card-background-color', '--primary-background-color', '--accent-color', '--state-icon-color', '--disabled-text-color', '--divider-color', '--ha-card-border-color'].forEach(v => { vars[v] = vs.getPropertyValue(v).trim(); rv[v] = rs.getPropertyValue(v).trim(); });
  const errT = [...new Set(els.filter(e => { const t = (e.textContent || ''); return t.length < 220 && /Custom element doesn't exist|Configuration error|Entity not available|is not defined|No entity/i.test(t); }).map(e => e.textContent.trim().slice(0, 110)))].slice(0, 6);
  const sc = els.filter(e => e.scrollHeight > e.clientHeight + 40).map(e => e.scrollHeight);
  const bodyBg = bgOf(document.body);
  return {
    vw: window.innerWidth, vh: window.innerHeight, docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth,
    bodyFont: fam(getComputedStyle(document.body).fontFamily), pageBg: hex(bodyBg), darkBg: lum(bodyBg) < 0.18,
    scheme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    maxScroll: sc.length ? Math.max.apply(null, sc) : 0,
    vars, rootVars: rv, errorCards: cards.filter(c => c.tag === 'HUI-ERROR-CARD').length, errT, cards
  };
})()
