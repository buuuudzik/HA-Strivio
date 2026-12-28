# Strivio

Wochenplan, Satzassistent und Verlauf pro Konto.

[![In Home Assistant installieren](https://img.shields.io/badge/In%20Home%20Assistant%20installieren-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Repository hinzufügen und App-Store aktualisieren. Strivio → Installieren → Starten → Weboberfläche öffnen. Kein HACS oder Core-Neustart erforderlich.

`https://github.com/buuuudzik/HA-Strivio`

Erstelle Varianten und ordne sie den Wochentagen zu. Änderungen gelten für alle zugeordneten Tage. In den Einstellungen kannst du Plan und Verlauf als JSON sichern oder ersetzen.

Wähle Symbole für Varianten und Wochentage. Die Vorschau zeigt den Abschnitt oder das ganze Training. Pausiere vor dem Schließen, um eine Einheit bis zum lokalen Tagesende zu speichern. Notizen lassen sich vergrößern und in unterstützten Browsern diktieren. Audio kann an den Browseranbieter gesendet werden.

## Optionale HACS-Integration und Dashboard-Karten

Die Integration speichert Daten separat. Übertrage sie in den Einstellungen per JSON-Export und -Import.

[HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration) erforderlich. Lade Strivio herunter, starte Home Assistant neu und [füge die Integration hinzu](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Manuelle Installation**

Kopiere `custom_components/strivio` nach `/config/custom_components/`. Starte Home Assistant neu und füge Strivio unter Einstellungen → Geräte & Dienste hinzu.

Optionale Karten. Füge das JavaScript-Modul als Dashboard-Ressource und die Karten manuell hinzu.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
