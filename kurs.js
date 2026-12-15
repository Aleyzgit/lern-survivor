'use strict';
// Fächer und Lernbereiche. Die Fragen stehen in kurs/<id>.js, der Hefter in heft/<id>.js.
// Format je Frage: d = Stufe 1–3, q = Frage (`code`, mehrzeilig als Block), a = 4 Antworten (die ERSTE ist richtig), e = Erklärung, src = Quelle.
// Formeln: $F_G = m · g$ (kursiv, _G = Index), Brüche: {{Zähler|Nenner}} – auch in Antworten, Erklärungen und im Hefter.
// Neues Fach: in FAECHER eintragen, Lernbereiche mit fach: '<id>' anhängen, Dateien in index.html einbinden.
// Link nur für ein Fach: index.html?fach=physik
window.FAECHER = [
  // bosse: Endboss von Welt 1, 2, 3 (Symbol, Name mit Artikel); sieg: Meldung nach dem letzten Endboss; aufgaben: was Boss 2 tut;
  // Gegner (Krabbelkäfer, Flackergeist …) sind in allen Fächern gleich: FOES in index.html, Modelle in modelle/
  {id: 'informatik', icon: '💻', name: 'Informatik', stufe: 'Leistungskurs Klasse 11/12',
   bosse: [['📝', 'Die Leistungskontrolle'], ['🧑‍🏫', 'Der Tutor'], ['🎓', 'Das Abitur']], sieg: 'Abitur bestanden', aufgaben: 'verteilt Hausaufgaben'},
  {id: 'informatik8', icon: '💻', name: 'Informatik', stufe: 'Klasse 8',
   bosse: [['🧩', 'Das Rätsel'], ['📝', 'Die Klassenarbeit'], ['👩‍🏫', 'Die Lehrkraft']], sieg: 'Lehrkraft überzeugt', aufgaben: 'teilt Aufgaben aus', adaptiv: true},
  {id: 'physik',     icon: '🧲', name: 'Physik',     stufe: 'Klasse 7',
   bosse: [['🧪', 'Das Experiment'], ['📝', 'Die Leistungskontrolle'], ['👩‍🏫', 'Die Lehrkraft']], sieg: 'Lehrkraft überzeugt', aufgaben: 'teilt Aufgaben aus'},
  {id: 'deutsch',    icon: '📖', name: 'Deutsch',    stufe: 'Klasse 10 und LK 11/12',
   bosse: [['📝', 'Die Klausur'], ['🧑‍🏫', 'Der Tutor'], ['🎓', 'Das Abitur']], sieg: 'Abitur bestanden', aufgaben: 'verteilt Texte zur Analyse',
   // Stufen je Welt [Stufe 1, 2, 3] bei Beginn Welt 1, 2, 3 und am Ende: nur ganz am Anfang Grundlagen, dann schnell schwerer;
   // adaptiv: wer von den letzten 6 Fragen weniger als die Hälfte richtig hat, bekommt wieder mehr Grundlagen
   dmix: {frage: [[1, 0, 0], [.25, .6, .15], [.1, .45, .45], [0, .35, .65]], station: [[.8, .2, 0], [.1, .55, .35], [0, .4, .6], [0, .2, .8]]}, adaptiv: true},
];
// Reihenfolge wie im Kurs: Grundlagen → Algorithmen → Datenstrukturen → Kl. 11 → Kl. 12
window.LERNBEREICHE = [
  {id: 'python',     fach: 'informatik', icon: '🐍', name: 'Python-Grundlagen'},
  {id: 'algo',       fach: 'informatik', icon: '📊', name: 'Algorithmen & Komplexität'},
  {id: 'rekursion',  fach: 'informatik', icon: '🔁', name: 'Rekursion'},
  {id: 'daten',      fach: 'informatik', icon: '🧱', name: 'Datenstrukturen'},
  {id: 'ki',         fach: 'informatik', icon: '🤖', name: 'Künstliche Intelligenz'},
  {id: 'technik',    fach: 'informatik', icon: '🔦', name: 'Technische Informatik'},
  {id: 'oop',        fach: 'informatik', icon: '🔧', name: 'Programmierparadigmen & OOP'},
  {id: 'netze',      fach: 'informatik', icon: '📡', name: 'Rechnernetze'},
  {id: 'automaten',  fach: 'informatik', icon: '⚙️', name: 'Sprachen & Automaten'},
  {id: 'datenbank',  fach: 'informatik', icon: '🗄️', name: 'Datenmanagement'},
  {id: 'sicherheit', fach: 'informatik', icon: '🔐', name: 'Informationssicherheit'},
  {id: 'algo8',      fach: 'informatik8', icon: '🧭', name: 'Algorithmen (Einstieg)'},
  {id: 'weihnachten', fach: 'physik',    icon: '🎄', name: 'Weihnachtsspezial'},   // nur im Dezember 2026 (oder mit ?paket-test=1), siehe weihnachten.js
  {id: 'kraefte',    fach: 'physik',     icon: '⚖️', name: 'Kräfte'},
  {id: 'lyrik',      fach: 'deutsch',    icon: '🪶', name: 'Lyrik'},
  {id: 'epik',       fach: 'deutsch',    icon: '📚', name: 'Epik'},
].filter((b) => window.KURS && window.KURS[b.id])
 .map((b) => Object.assign(b, {stufe: window.KURS[b.id].stufe, fragen: window.KURS[b.id].fragen}));
