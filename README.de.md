# Strivio

Wochenplan, Satzassistent und Verlauf pro Konto.

[![In Home Assistant installieren](https://img.shields.io/badge/In%20Home%20Assistant%20installieren-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration)

HACS erforderlich. Lade Strivio herunter, starte Home Assistant neu und [füge die Integration hinzu](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Manuelle Installation**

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
