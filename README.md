# Strivio

Personal weekly workouts, guided sets and history per Home Assistant account.

[![Install in Home Assistant](https://img.shields.io/badge/Install%20in%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration)

Requires HACS. Download Strivio, restart Home Assistant, then [add the integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Manual installation**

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
