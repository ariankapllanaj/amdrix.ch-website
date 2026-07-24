# Formspree-Einrichtung für das Anfrageformular

Das Formular wird per AJAX gesendet. Besucher bleiben deshalb auf der Amdrix-Website und sehen nach erfolgreichem Versand die integrierte Bestätigung.

## 1. Endpoint verbinden

1. Im Formspree-Dashboard ein Formular erstellen.
2. Die Datei `.env.local` im Projektstamm anlegen.
3. Den echten Endpoint eintragen:

   `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/DEINE_FORM_ID`

4. Die Website danach neu bauen und veröffentlichen. Bei GitHub Actions kann derselbe Wert als Repository Variable `NEXT_PUBLIC_FORMSPREE_ENDPOINT` hinterlegt werden.

## 2. Benachrichtigungen

- Als Zieladresse des Formulars `info@amdrix.ch` einrichten und bestätigen. So erhält Amdrix jede Anfrage sofort.
- Unter **Workflow → Actions → Auto Response** eine Bestätigung an das Feld `email` aktivieren.
- Empfohlener Betreff: `Bestätigung Ihrer Anfrage bei Amdrix`
- Empfohlener Text: `Vielen Dank für Ihre Anfrage. Wir haben Ihre Angaben erhalten und melden uns so schnell wie möglich persönlich bei Ihnen.`

Die Auto-Response-Funktion ist laut Formspree im Professional- oder Business-Tarif verfügbar.

## 3. Spam- und Sicherheitskonfiguration

- In den Projekteinstellungen **Restrict to Domain** für `amdrix.ch` aktivieren.
- Formshield/Spam Filtering aktiv lassen.
- Das Formular enthält zusätzlich das Honeypot-Feld `_gotcha`.
- Datei-Uploads müssen im gewählten Formspree-Tarif unterstützt werden. Das Frontend akzeptiert ein Bild bis 10 MB.

## 4. Abnahmetest

Je ein echtes Testformular senden mit:

- iPhone/Safari inklusive HEIC-Foto
- Android/Chrome inklusive Foto
- macOS/Safari und Chrome
- Windows/Edge und Chrome

Dabei Erfolgsmeldung, Eingang bei Amdrix, Bestätigungsmail, Pflichtfelder, ungültige E-Mail, zu grosse Datei und Spam-Filter kontrollieren.
