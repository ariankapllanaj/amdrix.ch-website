# Medienstruktur Amdrix

Neue freigegebene Medien kommen unter `public/media/`. Dateinamen werden klein, ohne Leerzeichen und mit Bindestrichen geschrieben.

| Inhalt | Zielpfad | Empfehlung |
|---|---|---|
| Startseitenbild Desktop | `public/media/homepage/startseite-desktop.webp` | 1920×1200 px, WebP, Motiv mit Freiraum für Text |
| Startseitenbild Mobile | `public/media/homepage/startseite-mobile.webp` | 900×1200 px, WebP, Hochformat |
| Grosses Teamfoto | `public/media/team/teamfoto.webp` | mindestens 1800×1000 px |
| Drilon und Amir gemeinsam | `public/media/team/drilon-und-amir.webp` | mindestens 1600×1000 px |
| Einzelporträt Drilon | `public/media/team/drilon-limani.webp` | 1200×1500 px, Hochformat |
| Einzelporträt Amir | `public/media/team/amir-ameti.webp` | 1200×1500 px, Hochformat |
| Mitarbeitende bei der Arbeit | `public/media/work/` | beschreibende Namen, z. B. `mitarbeitende-bodenreinigung-01.webp` |
| Hauswartungsbilder | `public/media/hauswartung/` | z. B. `kontrollgang-01.webp` |
| Reinigungsbilder | `public/media/reinigung/` | z. B. `fensterreinigung-01.webp` |
| Fahrzeugbilder | `public/media/fahrzeuge/` | z. B. `amdrix-fahrzeug-01.webp` |
| Vorher/Nachher | `public/media/vorher-nachher/` | gleiche Perspektive; Namen als Paar `projekt-01-vorher.webp` / `projekt-01-nachher.webp` |
| Projektbilder | `public/media/projekte/projekt-01/` usw. | je Projekt eigener Ordner |
| Kurze Videos | `public/media/videos/` | MP4/H.264, ohne Ton verständlich, zusätzlich Posterbild |

## Freigabe vor Veröffentlichung

- Einwilligung abgebildeter Personen und Kundschaft dokumentieren.
- Adressen, Nummernschilder, Namensschilder und vertrauliche Informationen prüfen.
- Bilder vor Upload auf Webgrösse optimieren und Alt-Texte ergänzen.
- Vorher-/Nachher-Aufnahmen nur bei gleicher Perspektive und ohne irreführende Bearbeitung verwenden.
- Videos möglichst unter 15 Sekunden halten, komprimieren und ein Posterbild bereitstellen.

Die kanonischen Pfade sind zusätzlich in `lib/media-slots.ts` hinterlegt.
