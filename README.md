# Strivio

Personal weekly workouts, guided sets and history per Home Assistant account.

Copy `custom_components/strivio` into `/config/custom_components/`, restart Home Assistant and add Strivio under Settings → Devices & services → Add integration.

Create section variants, then select a weekday and add them in order. Editing a variant changes every day using it. Settings can export or replace your plan and history with JSON. Finish the session before closing the panel.

Optional dashboard cards. Add the JavaScript module below as a dashboard resource, then create manual cards.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
