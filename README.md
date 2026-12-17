# 🧙 Lern-Survivor

Ein kleines Survivor-Spiel für den Informatikunterricht: Gegnerwellen überleben, Kristalle sammeln, aufsteigen – und an **📦 Kisten** und **🏛️ Lernstationen Fragen beantworten**. Richtige und schnelle Antworten sowie Streaks bringen 🍀 Glück auf seltene Karten. Falsch beantwortete Fragen kommen später wieder – auch in der nächsten Runde. Eine Runde hat **3 Welten** (🌳 Wiese, 🏜️ Wüste, ❄️ Eisland, je etwa 3 Minuten) mit je einem Endboss: **📝 Leistungskontrolle**, **🧑‍🏫 Der Tutor** und zum Schluss **🎓 Das Abitur** – wer es besteht, hat die Runde gewonnen. Danach kann man in der **♾️ Nachspielzeit** weiterspielen: Es wird schnell schwerer, jede überlebte Sekunde bringt Punkte für die Bestenliste.

**📓 Hefter:** Mit richtigen Antworten schaltet man Hefterseiten frei (Merke + Beispiel, je Lernbereich 14–18 Seiten, Ordner `heft/`). Klassen werden über Lernziele freigeschaltet.

**Spielen:** [lern-survivor.de](https://lern-survivor.de) öffnen – läuft im Browser auf PC, Tablet und Handy, ohne Anmeldung.

**Fächer:** Informatik (Kl. 8: Algorithmen-Einstieg, Link [?fach=informatik8](https://lern-survivor.de/?fach=informatik8); LK 11/12), Physik (Kl. 7, Kräfte) und Deutsch (LK 11/12, Lyrik). Link nur für ein Fach: [lern-survivor.de/?fach=physik](https://lern-survivor.de/?fach=physik) bzw. [lern-survivor.de/?fach=deutsch](https://lern-survivor.de/?fach=deutsch) – dann gibt es keine Fachauswahl. Neues Fach: in `kurs.js` eintragen, Fragen in `kurs/<id>.js`, Hefter in `heft/<id>.js`. Formeln schreibt man als `$F_G = m · g$`, Brüche als `{{Zähler|Nenner}}`, Gedichtverse als `~~Vers 1\nVers 2~~`.

## 🎄 Weihnachtsspezial (Physik Kl. 7, Dezember 2026)

Escape-Spiel: Im Lernbereich **Weihnachtsspezial** (Physik) ist in jeder Welt ein 🎁 Geschenkpaket versteckt. Es erscheint etwa 30 s nach Weltstart weit weg vom Spieler; nach 3 Minuten ohne Fund zeigt ein Pfeil am Bildschirmrand den Weg. Hineinlaufen → Spiel hält an → Frage. Richtig = Zahl der Welt, falsch = das Paket fliegt woanders hin, beim nächsten Fund kommt eine andere Frage. Die Startwelt ist wählbar, der Endboss wartet, bis das Paket der Welt gefunden ist. Gefundene Zahlen stehen im Menü (nur dieses Gerät).

- sichtbar vom 15.12.2026 bis 6.1.2027, sonst ändert sich nichts; Link: `?bereich=weihnachten`
- Test jederzeit: `?paket-test=1` (kurze Zeiten, eigener Speicher, Knopf „Pakete zurücksetzen“)
- Zahlen auf einem Gerät löschen: `?paket-reset=1`
- alles in [`weihnachten.js`](weihnachten.js) (Fragen, Zahlen, Zeiten)

## Lernbereiche

Die zehn Lernbereiche folgen dem **Lehrplan Informatik Sachsen (Gymnasium, Leistungskurs, 2022)** und den OPAL-Kursen des LK (Begriffe, Notation und Beispiele wie dort): Python-Grundlagen, Algorithmen & Komplexität, Datenstrukturen, Künstliche Intelligenz, Technische Informatik, Programmierparadigmen & OOP, Rechnernetze, Sprachen & Automaten, Datenmanagement, Informationssicherheit – je etwa 70 Fragen und ein Hefter mit Merksätzen.

## Eigene Fragen

Je Lernbereich eine Datei `kurs/<id>.js`, die Liste der Bereiche steht in [`kurs.js`](kurs.js), der Hefter in `heft/<id>.js`.

```js
{d: 1, q: 'Was ergibt `7 % 3`?', a: ['1', '2', '2.33', '0'], e: '`%` liefert den Rest.', src: 'OPAL LB2 2.1.3'}
```

- `d` Schwierigkeit 1–3: am Anfang nur Stufe 1 (Grundlagen), mit der Spielzeit kommen Stufe 2 und 3 fließend dazu; Lernstationen fragen etwas schwerer (Mischung in `DMIX`)
- `a` vier Antworten – **die erste ist die richtige**, das Spiel mischt sie
- `e` kurze Erklärung, die nach der Antwort erscheint; `src` Quelle (OPAL-Seite oder Lehrplan)
- **Bilder:** `plot: {x: [0, 10], y: [0, 100], curves: [{f: function(n) { return n * n; }, label: 'A'}]}` zeichnet ein Diagramm aus Funktionen (auch `points`, `xl`, `yl`), `svg: '<svg …>'` ein selbst gezeichnetes SVG, `img: 'img/x.svg'` eine Datei; dazu `alt` als Beschreibung. Auch Antworten dürfen Bilder sein: `{plot: {…, mini: true}, alt: 'Parabel'}` statt Text (die erste Antwort bleibt die richtige).
- **Themen:** Jede Frage trägt `t:` (Kapitel/Thema im Kurs). Daraus entsteht die Schwerpunkt-Auswahl; ein Link wie `?bereich=algo&themen=2.2.2,2.2.5&modus=nur` wählt Bereich und Themen vor.
- Mehrzeiliger Code: `'
`zeile 1
zeile 2`'`

### Weitere Frageformen

Neben Multiple Choice gibt es vier weitere Formen (Engine: [`fragetypen.js`](fragetypen.js)). Die Zusatzfragen dafür stehen je Lernbereich in `kurs/plus/<id>.js` und werden nach `kurs/<id>.js` geladen; der Inhalt der Lernbereiche bleibt gleich.

```js
{d: 3, t: '…', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt … aus?', l: ['12'], e: '…'}   // eintippen; l = erlaubte Lösungen, num = Zahl (Komma oder Punkt), tol = Toleranz
{d: 2, t: '…', typ: 'reihe', q: 'Bringe … in die richtige Reihenfolge.', a: ['erst', 'dann', 'zuletzt'], e: '…'}   // a in richtiger Reihenfolge, 3–6 Teile
{d: 2, t: '…', typ: 'paare', q: 'Ordne zu.', p: [['links', 'rechts'], ['…', '…']], e: '…'}                   // 3–5 Paare, rechte Seiten verschieden
{d: 3, t: '…', typ: 'mehr', k: 2, q: 'Welche stimmen?', a: ['richtig', 'richtig', 'falsch', 'falsch'], e: '…'} // die ersten k sind richtig, 4–7 Antworten
```

- **👑 Meisterfrage:** einmal pro Runde (zwischen Minute 1 und 4, an der nächsten Kiste oder Lernstation) kommt die schwerste Frage des Lernbereichs – Fragen mit `m: true`, sonst die längsten der Stufe 3. Richtig gelöst bringt sie ein Teil deiner Wahl sofort auf MAX.
- **Prüfen:** `node tools/pruefe_fragen.js` prüft alle Fragen (Form je Typ, Musterlösungen, Themen) und führt die Python-Code-Aufgaben mit `print(…)` aus, um die Lösung zu vergleichen.

## Technik

Reine statische Seite (HTML/JS), kein Build-Schritt, keine Daten verlassen den Browser. Bestenliste und Spitzname liegen nur im `localStorage` des jeweiligen Geräts.
3D-Darstellung mit [three.js](https://threejs.org) (MIT-Lizenz, liegt in `vendor/`).

Lokal starten: `python -m http.server` im Ordner, dann `http://localhost:8000`.

## Über das Spiel

Entstanden für meine Schülerinnen und Schüler am Gymnasium Dresden-Pieschen. Über Feedback und Hinweise freue ich mich sehr. – René Richter, richter (at) gdpie.lernsax.de
