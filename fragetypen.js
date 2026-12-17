'use strict';
// Lern-Survivor – Fragetypen. Neben der klassischen Auswahl (4 Antworten, die erste ist richtig) gibt es vier Arten,
// bei denen man nicht einfach raten oder die längste Antwort nehmen kann:
//
//   typ: 'eingabe'  Antwort selbst eintippen.   l: ['45', '45,0']   (erste = Musterlösung; Groß/klein, Leerzeichen, Komma/Punkt egal)
//                   optional: ph: 'Zahl' (Platzhalter), num: true (Zahlenvergleich mit Toleranz tol, Standard 1e-9)
//   typ: 'reihe'    Reihenfolge herstellen.     a: ['erster Schritt', 'zweiter', …]   (in der RICHTIGEN Reihenfolge, 3–6 Einträge)
//   typ: 'paare'    Zuordnen.                   p: [['links', 'rechts'], …]           (3–5 Paare; rechts werden gemischt angeboten)
//   typ: 'mehr'     Mehrfachauswahl.            a: [richtig…, falsch…], k: Anzahl der richtigen (die ersten k sind richtig)
//
// Alle Typen nutzen q, e, d, t, src wie gewohnt und dürfen Code, Formeln und Bilder in der Frage enthalten.
// m: true markiert eine besonders schwere Frage als Kandidat für die 👑 Meisterfrage (einmal je Runde).
window.FT = (() => {
  let fmt = s => s, ansHtml = s => s;
  const init = o => { fmt = o.fmt; ansHtml = o.ansHtml; };
  const typ = f => f.typ || 'mc';
  const LABEL = {mc: '', eingabe: '⌨️ Eingabe', reihe: '↕️ Reihenfolge', paare: '🔗 Zuordnen', mehr: '☑️ Mehrfachauswahl'};
  const HOW = {eingabe: 'Tippe die Antwort ein und drücke Enter.', reihe: 'Bringe die Schritte mit ▲ ▼ in die richtige Reihenfolge, dann prüfen.',
    paare: 'Ordne jedem Begriff links das Passende rechts zu.', mehr: 'Mehrere Antworten können richtig sein – wähle alle richtigen aus, dann prüfen.'};
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Text, den man zum Lösen lesen muss (für Lesezeit und Zeitbonus)
  function textLen(f) {
    const t = typ(f), s = x => typeof x === 'string' ? x.length : 40;
    if (t === 'paare') return f.q.length + f.p.reduce((n, [a, b]) => n + s(a) + s(b), 0);
    if (t === 'eingabe') return f.q.length + 60;
    return f.q.length + (f.a || []).reduce((n, x) => n + s(x), 0);
  }
  // Mehr Zeit für den Glücksbonus: Eintippen, Sortieren und Zuordnen dauern länger als ein Klick
  const extraMs = f => ({eingabe: 6000, reihe: 8000, paare: 9000, mehr: 6000})[typ(f)] || 0;

  // ---------- Prüfen ----------
  const norm = s => String(s).toLowerCase().normalize('NFKC').replace(/[„“”"'`´]/g, '').replace(/\s+/g, ' ').replace(/\s*([,;:()=+\-*/<>])\s*/g, '$1').trim().replace(/\.$/, '');
  const asNum = s => { const m = String(s).trim().replace(/\s/g, '').replace(/^(-?\d+),(\d+)$/, '$1.$2'); return /^-?\d+(\.\d+)?(e-?\d+)?$/i.test(m) ? parseFloat(m) : NaN; };
  function checkInput(f, v) {
    if (!String(v).trim()) return false;
    for (const l of f.l) {
      if (norm(l) === norm(v)) return true;
      const a = asNum(l), b = asNum(v); if (!isNaN(a) && !isNaN(b) && Math.abs(a - b) <= (f.tol ?? 1e-9) * Math.max(1, Math.abs(a))) return true;
    }
    return false;
  }

  // ---------- Musterlösung (für Rückblick und Fehlerliste) ----------
  function solutionHtml(f) {
    switch (typ(f)) {
      case 'eingabe': return `<code>${fmt(f.l[0]).replace(/^<code>|<\/code>$/g, '')}</code>`;
      case 'reihe': return '<ol style="margin:4px 0 0;padding-left:22px">' + f.a.map(x => `<li>${ansHtml(x)}</li>`).join('') + '</ol>';
      case 'paare': return f.p.map(([a, b]) => `${ansHtml(a)} → <b>${ansHtml(b)}</b>`).join('<br>');
      case 'mehr': return f.a.slice(0, f.k).map(ansHtml).join(' · ');
      default: return ansHtml(f.a[0]);
    }
  }

  // ---------- Darstellung ----------
  // render(f, el, done): baut die Bedienung in el; done(ok) wird genau einmal nach dem Prüfen aufgerufen.
  // Rückgabe: {key(e)} für Tastaturbedienung (true = Taste verbraucht)
  function render(f, el, done, opt = {}) {
    const t = typ(f); let fin = false; const finish = ok => { if (fin) return; fin = true; done(ok); };
    const head = LABEL[t] ? `<div class="qtyp">${LABEL[t]}</div><p class="hint" style="margin:4px 0 0">${HOW[t]}</p>` : '';
    if (t === 'eingabe') {
      el.innerHTML = head + `<form class="qin" autocomplete="off"><input type="text" inputmode="${f.num ? 'decimal' : 'text'}" placeholder="${f.ph || 'Antwort'}" aria-label="Antwort" spellcheck="false" autocapitalize="off"><button class="btn" type="submit">Prüfen</button></form><div class="qsol"></div>`;
      const form = el.querySelector('form'), inp = form.querySelector('input');
      inp.addEventListener('keydown', e => e.stopPropagation());
      form.onsubmit = e => { e.preventDefault(); if (fin || !inp.value.trim()) return; const ok = checkInput(f, inp.value);
        inp.classList.add(ok ? 'ok' : 'bad'); inp.readOnly = true; form.querySelector('button').disabled = true;
        if (!ok) el.querySelector('.qsol').innerHTML = '✔ Richtig wäre: ' + solutionHtml(f); finish(ok); };
      if (opt.focus !== false) setTimeout(() => inp.focus(), 30);
      return {key: () => false};
    }
    if (t === 'reihe') {
      let order = shuffle(f.a.map((x, i) => i)); while (f.a.length > 2 && order.every((v, i) => v === i)) order = shuffle(order);
      let sel = -1;
      const draw = (show) => {
        el.innerHTML = head + '<ol class="ord">' + order.map((v, i) => `<li data-i="${i}" class="${show ? (v === i ? 'ok' : 'bad') : sel === i ? 'pick' : ''}"><span class="kn">${i + 1}</span><span class="tx">${ansHtml(f.a[v])}</span>` +
          (show ? '' : `<button data-m="-1" aria-label="nach oben" ${i ? '' : 'disabled'}>▲</button><button data-m="1" aria-label="nach unten" ${i < order.length - 1 ? '' : 'disabled'}>▼</button>`) + '</li>').join('') + '</ol>' +
          (show ? (order.every((v, i) => v === i) ? '' : '<div class="qsol">✔ Richtig wäre:' + solutionHtml(f) + '</div>') : '<button class="btn" data-go="1">Reihenfolge prüfen</button>');
      };
      const move = (i, d) => { const j = i + d; if (j < 0 || j >= order.length) return; [order[i], order[j]] = [order[j], order[i]]; sel = j; draw(false); };
      draw(false);
      el.onclick = e => { if (fin) return; const b = e.target.closest('button');
        if (b && b.dataset.go) { const ok = order.every((v, i) => v === i); draw(true); finish(ok); return; }
        if (b && b.dataset.m) { move(+b.closest('li').dataset.i, +b.dataset.m); return; }
        const li = e.target.closest('li'); if (li) { sel = +li.dataset.i; draw(false); } };
      // Tastatur: Ziffer wählt Zeile, Pfeile verschieben, Enter prüft
      return {key: e => { if (fin) return false; const n = '123456'.indexOf(e.key);
        if (n >= 0 && n < order.length) { sel = n; draw(false); return true; }
        if (sel >= 0 && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { move(sel, e.key === 'ArrowUp' ? -1 : 1); return true; }
        if (e.key === 'Enter') { el.querySelector('[data-go]').click(); return true; } return false; }};
    }
    if (t === 'paare') {
      const right = shuffle(f.p.map((x, i) => i));
      el.innerHTML = head + '<div class="pairs">' + f.p.map(([a], i) => `<label class="pr"><span>${ansHtml(a)}</span><select data-i="${i}"><option value="">– wählen –</option>` +
        right.map(j => `<option value="${j}">${typeof f.p[j][1] === 'string' ? f.p[j][1].replace(/[<>&]/g, c => ({'<': '&lt;', '>': '&gt;', '&': '&amp;'}[c])).replace(/`/g, '') : '(Bild)'}</option>`).join('') + '</select></label>').join('') +
        '</div><button class="btn" data-go="1" disabled>Zuordnung prüfen</button>';
      const sels = [...el.querySelectorAll('select')], go = el.querySelector('[data-go]');
      sels.forEach(s => { s.addEventListener('keydown', e => e.stopPropagation()); s.onchange = () => { go.disabled = sels.some(x => x.value === ''); }; });
      go.onclick = () => { if (fin) return; let ok = true;
        sels.forEach((s, i) => { const good = +s.value === i; ok = ok && good; s.disabled = true; const row = s.closest('.pr'); row.classList.add(good ? 'ok' : 'bad');
          if (!good) row.insertAdjacentHTML('beforeend', `<small>✔ ${ansHtml(f.p[i][1])}</small>`); });
        go.disabled = true; finish(ok); };
      return {key: e => { if (e.key === 'Enter' && !go.disabled) { go.click(); return true; } return false; }};
    }
    if (t === 'mehr') {
      const opts = shuffle(f.a.map((x, i) => ({x, ok: i < f.k}))), on = new Set();
      el.innerHTML = head + `<div class="${opts.some(o => typeof o.x === 'object') ? 'grid2' : ''}">` + opts.map((o, i) => `<button class="ans chk" data-i="${i}" aria-pressed="false"><span class="kn">${i + 1}</span><span>${ansHtml(o.x)}</span></button>`).join('') + '</div><button class="btn" data-go="1" disabled>Auswahl prüfen</button>';
      const go = el.querySelector('[data-go]'), btns = [...el.querySelectorAll('.ans')];
      const toggle = i => { if (fin) return; on.has(i) ? on.delete(i) : on.add(i); btns[i].classList.toggle('on', on.has(i)); btns[i].setAttribute('aria-pressed', on.has(i)); go.disabled = !on.size; };
      btns.forEach((b, i) => b.onclick = () => toggle(i));
      go.onclick = () => { if (fin || !on.size) return; let ok = true;
        opts.forEach((o, i) => { const s = on.has(i); if (o.ok && s) btns[i].classList.add('ok'); else if (o.ok) { btns[i].classList.add('miss'); ok = false; } else if (s) { btns[i].classList.add('bad'); ok = false; } btns[i].disabled = true; });
        go.disabled = true; finish(ok); };
      return {key: e => { const n = '123456789'.indexOf(e.key); if (n >= 0 && n < btns.length) { toggle(n); return true; } if (e.key === 'Enter' && !go.disabled) { go.click(); return true; } return false; }};
    }
    // klassisch: 4 Antworten, die erste ist richtig
    const opts = shuffle(f.a.map((x, i) => ({x, ok: i === 0})));
    el.innerHTML = `<div class="${opts.some(o => typeof o.x === 'object') ? 'grid2' : ''}">` + opts.map((o, i) => `<button class="ans ${typeof o.x === 'object' ? 'media' : ''}" data-i="${i}"><span class="kn">${i + 1}</span><span>${ansHtml(o.x)}</span></button>`).join('') + '</div>';
    const btns = [...el.querySelectorAll('.ans')];
    btns.forEach((b, i) => b.onclick = () => { if (fin) return; btns.forEach((x, j) => { if (opts[j].ok) x.classList.add('ok'); x.disabled = true; }); if (!opts[i].ok) b.classList.add('bad'); finish(opts[i].ok); });
    return {key: e => { const n = '1234'.indexOf(e.key); if (n >= 0 && btns[n]) { btns[n].click(); return true; } return false; }};
  }

  // Prüft die Fragen eines Lernbereichs auf Formfehler (für tools/pruefe_fragen.js und die Konsole)
  function lint(F) {
    const out = [];
    F.forEach((f, i) => { const t = typ(f), w = m => out.push(`#${i} (${t}) ${m}: ${String(f.q).slice(0, 60)}`);
      if (!f.q || !f.e || !f.d || !f.t) w('Feld fehlt (q, e, d oder t)');
      if (t === 'mc' && (!f.a || f.a.length !== 4)) w('braucht 4 Antworten');
      if (t === 'eingabe' && !(f.l && f.l.length)) w('braucht l: [Lösungen]');
      if (t === 'reihe' && !(f.a && f.a.length >= 3 && f.a.length <= 6)) w('braucht 3–6 Einträge in a');
      if (t === 'paare' && !(f.p && f.p.length >= 3 && f.p.length <= 5 && f.p.every(x => x.length === 2))) w('braucht 3–5 Paare in p');
      if (t === 'paare' && f.p && new Set(f.p.map(x => String(x[1]))).size !== f.p.length) w('rechte Seiten müssen verschieden sein');
      if (t === 'mehr' && !(f.a && f.k >= 1 && f.k < f.a.length && f.a.length >= 4 && f.a.length <= 7)) w('braucht 4–7 Antworten und 1 ≤ k < Anzahl');
      if (f.a && new Set(f.a.map(x => typeof x === 'string' ? x : JSON.stringify(x))).size !== f.a.length) w('doppelte Einträge in a');
    });
    return out;
  }
  return {init, typ, LABEL, textLen, extraMs, render, solutionHtml, checkInput, lint};
})();
