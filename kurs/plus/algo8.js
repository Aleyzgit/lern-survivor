'use strict';
// Zusatzfragen Informatik Kl. 8 (Einstieg Algorithmen): etwas anspruchsvoller, neue Frageformen. Inhalt wie kurs/algo8.js und heft/algo8.js.
// Code-Ausgaben mit Python nachgeprüft (tools/pruefe_fragen.js).
(window.KURS && window.KURS.algo8) && window.KURS.algo8.fragen.push(
  {d: 2, t: '2 Sequenz: Schritt für Schritt', typ: 'reihe', q: 'Bringe die Schritte zum Zähneputzen in eine sinnvolle Reihenfolge.',
   a: ['Zahnbürste nass machen', 'Zahnpasta auftragen', 'zwei Minuten putzen', 'Mund ausspülen', 'Zahnbürste abspülen'],
   e: 'Bei einer Sequenz kommt es auf die Reihenfolge an: Jeder Schritt baut auf dem vorherigen auf.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '3 Variablen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`a = 5\nb = 3\na = a + b\nb = a - b\nprint(a, b)`', l: ['8 5'],
   e: 'Erst wird a zu 5 + 3 = 8. Dann rechnet b mit dem neuen a: 8 − 3 = 5.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, m: true, t: '3 Variablen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`x = 4\ny = x * 2\nx = y + x\ny = x - 1\nprint(x, y)`', l: ['12 11'],
   e: 'y = 8, dann x = 8 + 4 = 12, dann y = 12 − 1 = 11. Eine Tabelle mit allen Variablen hilft, den Überblick zu behalten.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '6 Code lesen: Verzweigungen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`punkte = 17\nif punkte >= 20:\n    print("Gold")\nelif punkte >= 15:\n    print("Silber")\nelse:\n    print("Bronze")`', l: ['Silber'],
   e: '17 ≥ 20 ist falsch, 17 ≥ 15 ist wahr → „Silber“. Danach werden die übrigen Zweige nicht mehr geprüft.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, t: '7 Code lesen: Schleifen', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`summe = 0\nfor i in range(1, 6):\n    summe = summe + i\nprint(summe)`', l: ['15'],
   e: '`range(1, 6)` liefert 1, 2, 3, 4, 5 – die 6 gehört nicht dazu. 1 + 2 + 3 + 4 + 5 = 15.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, m: true, t: '7 Code lesen: Schleifen', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`n = 1\nzaehler = 0\nwhile n < 50:\n    n = n * 3\n    zaehler = zaehler + 1\nprint(zaehler)`', l: ['4'],
   e: 'n wird 3, 9, 27, 81. Nach dem 4. Durchlauf ist n = 81 nicht mehr kleiner als 50 – die Schleife endet.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '4 Verzweigung', typ: 'paare', q: 'Ordne jeder Bedingung zu, ob sie für x = 7 wahr oder falsch ist – und wie sie lautet.',
   p: [['x > 7', 'falsch, weil 7 nicht größer als 7 ist'], ['x >= 7', 'wahr, weil 7 gleich 7 ist'], ['x % 2 == 0', 'falsch, weil 7 ungerade ist'], ['x != 5', 'wahr, weil 7 ungleich 5 ist']],
   e: '> heißt „echt größer“, >= schließt die Gleichheit ein. % liefert den Rest der Division: 7 % 2 = 1.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '5 Schleife', typ: 'mehr', k: 2, q: 'Welche Aussagen über Schleifen stimmen?',
   a: ['Eine for-Schleife mit range(4) läuft genau viermal.', 'Eine while-Schleife läuft, solange ihre Bedingung wahr ist.',
       'Eine while-Schleife läuft immer mindestens einmal.', 'range(4) liefert die Zahlen 1, 2, 3, 4.'],
   e: 'range(4) liefert 0, 1, 2, 3 – vier Durchläufe. Ist die Bedingung einer while-Schleife schon am Anfang falsch, läuft sie gar nicht.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, t: '8 Bausteine kombinieren', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`anzahl = 0\nfor i in range(10):\n    if i % 3 == 0:\n        anzahl = anzahl + 1\nprint(anzahl)`', l: ['4'],
   e: 'Durch 3 teilbar sind 0, 3, 6 und 9 – auch die 0 zählt mit, weil range(10) bei 0 beginnt.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
);
