# Amdrix Website

Professionelle, responsive Mehrseiten-Website für Amdrix Hauswartung & Reinigung.

## Seiten

- Startseite
- Hauswartung
- Reinigung
- Projekte / Galerie
- Über uns
- Kontakt & Offertanfrage
- Impressum, Datenschutz und AGB

## Entwicklung

```bash
npm install
npm run dev
```

Produktionsprüfung:

```bash
npm run build
```

## Vor dem finalen Domain-Launch

1. Die offiziellen Social-Media-Links werden zentral in `lib/company.ts` gepflegt und vor Änderungen gegen die Amdrix-Profile geprüft.
2. Das Kontaktformular öffnet derzeit das E-Mail-Programm des Besuchers mit einer vorbereiteten Nachricht an `info@amdrix.ch`. Für direkten Versand im Hintergrund kann später ein E-Mail-Dienst angebunden werden.
3. Geschäftsadresse, UID, AGB und Datenschutzerklärung durch den Inhaber rechtlich prüfen lassen.
4. Die bestehende Domain `amdrix.ch` erst nach Freigabe auf das neue Hosting umstellen.

Alle produktiven Bilder und Videos befinden sich unter `public/assets/`.
