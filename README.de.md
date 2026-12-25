# Strivio

Wochenplan, Satzassistent und Verlauf pro Konto.

Kopiere `custom_components/strivio` nach `/config/custom_components/`. Starte Home Assistant neu und füge Strivio unter Einstellungen → Geräte & Dienste hinzu.

Erstelle Varianten und ordne sie den Wochentagen zu. Änderungen gelten für alle zugeordneten Tage. In den Einstellungen kannst du Plan und Verlauf als JSON sichern oder ersetzen. Beende das Training vor dem Schließen.

Optionale Karten. Füge das JavaScript-Modul als Dashboard-Ressource und die Karten manuell hinzu.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
