# SCALE SYLLABUS

Jazz-Skalen systematisch nachschlagen und hören – in allen 12 Tonarten, direkt im Browser, auf iPad, iPhone, Mac und PC.

**Öffnen:** https://mrbelieveme.github.io/scale-syllabus-webapp/
Auf dem iPad/iPhone in Safari: Teilen → „Zum Home-Bildschirm“.

## Funktionen
- 35 Skalen: Dur-, Harmonisch-Moll- und Melodisch-Moll-System (je 7 Modi), Pentatoniken & Blues, symmetrische Skalen (HTGT, GTHT, Ganzton, übermäßig), Harmonisch Dur, Spanische Achtton-Skala, Sus-Skala
- Transposition in alle Tonarten mit korrekter (deutscher) Schreibweise, mit Bb statt B, enharmonische Umschaltung
- Klaviatur über zwei Oktaven: Akkordtöne, übrige Skalentöne, Charaktertöne und Avoid-Töne farbig, Intervalle in jedem Punkt
- Formel, Schrittfolge, Funktion, Charakter- und Avoid-Ton, typischer Einsatz
- Alle Modi derselben Muttertonleiter in einer Tabelle, anklickbar
- Abspielen: Grundton (Bordun), Akkord, Skala – einzeln oder kombiniert; Klang Klavier, Rhodes oder Sinus
- Akkord → Skala: Akkordtyp und Kontext wählen (z. B. G7 nach Moll), passende Skalen als Rangliste mit Begründung; in jeder Skala „Passt über“
- Quintenzirkel mit Unterkapiteln: Tonart (leitereigene Akkorde), Quintfall (Dominantkette, ii–V–I, Tritonus-Substitut), Moll (drei Moll-Formen, Parallele und Variante), Negative Harmonie (Akkordpaare), Modi von hell nach dunkel, Großterzzirkel, Kleinterzachsen, Modal Interchange, Pentatonik und Skalen; jedes Feld anklickbar, mit Hörbeispielen
- Leadsheet: eigene Stücke eingeben (4 Takte pro Zeile, Tastatur oder Dropdown), Skalenvorschläge für jeden Akkord, Formteile, Wiederholungen, Transposition und Wiedergabe
- Bibliothek: 14 Jazz-Standards als Akkordfolgen (ohne Melodie und Text) und eigene Stücke, gespeichert im Browser
- Läuft nach dem ersten Laden auch offline

## Technik
- `index.html` – die ganze App (Daten, Theorie, Klaviatur, Audio mit Web Audio API)
- `sounds/` – Klavier- und Rhodes-Samples (MIDI 48–84, MP3)
- `sw.js` – Offline-Speicher
- `manifest.webmanifest`, `icon-*.png` – Installation als Web-App

## Lizenzen und Quellen
- Klavier- und Rhodes-Samples: FluidR3 GM Soundfont – Frank Wen, CC BY 3.0, über https://github.com/gleitz/midi-js-soundfonts
- Space Grotesk und Inter – SIL Open Font License 1.1 (über Google Fonts)
