// Prüft alle Fragen (kurs/<id>.js und kurs/plus/<id>.js) – braucht Node.js, für Code-Aufgaben zusätzlich Python 3:
//   node tools/pruefe_fragen.js
// • Formfehler je Fragetyp (FT.lint aus fragetypen.js)
// • Eingabe-Aufgaben: Die Musterlösung muss von der eigenen Prüfung akzeptiert werden
// • Eingabe-Aufgaben mit Python-Code und print(…): Der Code wird ausgeführt, die Ausgabe muss zur Musterlösung passen
// • Zusatzfragen: Thema (t) muss im Lernbereich schon vorkommen (sonst fehlt es in der Schwerpunkt-Auswahl)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), {execFileSync} = require('child_process');
const root = path.join(__dirname, '..'), ctx = {window: {}, console};
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, {filename: f});
load('fragetypen.js');
const ids = fs.readdirSync(path.join(root, 'kurs')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
const base = {};
for (const id of ids) { load('kurs/' + id + '.js'); base[id] = ctx.window.KURS[id].fragen.length; }
for (const id of ids) if (fs.existsSync(path.join(root, 'kurs/plus', id + '.js'))) load('kurs/plus/' + id + '.js');
const FT = ctx.window.FT; let bad = 0, py = 0;
const python = (() => { for (const c of ['python3', 'python', 'py']) { try { execFileSync(c, ['-c', 'print(1)'], {stdio: 'pipe'}); return c; } catch (e) {} } return null; })();
for (const id of ids) {
  const F = ctx.window.KURS[id].fragen, neu = F.slice(base[id]), topics = new Set(F.slice(0, base[id]).map(f => f.t));
  const errs = FT.lint(F);
  for (const f of neu) {
    if (!topics.has(f.t)) errs.push(`Thema „${f.t}“ gibt es im Lernbereich noch nicht: ${f.q.slice(0, 50)}`);
    if (FT.typ(f) !== 'eingabe') continue;
    for (const l of f.l) if (!FT.checkInput(f, l)) errs.push(`Musterlösung „${l}“ wird nicht akzeptiert: ${f.q.slice(0, 50)}`);
    const m = f.q.match(/`([^`]*\n[^`]*)`/);
    if (python && m && /print\(/.test(m[1]) && !/input\(/.test(m[1])) {
      py++;
      let out; try { out = execFileSync(python, ['-I', '-c', m[1]], {encoding: 'utf8', timeout: 5000}).trim(); } catch (e) { errs.push('Python-Fehler: ' + (e.stderr || e.message).split('\n').slice(-2).join(' ')); continue; }
      if (!FT.checkInput(f, out)) errs.push(`Python gibt „${out}“ aus, Musterlösung ist „${f.l[0]}“: ${f.q.slice(0, 50)}`);
    }
  }
  const typen = {}; for (const f of neu) typen[FT.typ(f)] = (typen[FT.typ(f)] || 0) + 1;
  console.log(`${id.padEnd(11)} ${String(base[id]).padStart(3)} + ${String(neu.length).padStart(2)} neue (${Object.entries(typen).map(([k, v]) => k + ' ' + v).join(', ') || '–'}), Meisterfragen: ${F.filter(f => f.m).length}`);
  for (const e of errs) console.log('   ✘ ' + e);
  bad += errs.length;
}
console.log(python ? `${py} Code-Ausgaben mit Python geprüft.` : 'Python nicht gefunden – Code-Ausgaben nicht geprüft.');
console.log(bad ? `${bad} Problem(e).` : 'Alles in Ordnung.');
process.exit(bad ? 1 : 0);
