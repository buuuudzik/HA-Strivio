# Strivio

Personal weekly workouts, guided sets and history per Home Assistant account.

[![Install in Home Assistant](https://img.shields.io/badge/Install%20in%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Add the repository, refresh the app store, then open Strivio → Install → Start → Open web UI. No HACS or Core restart required.

`https://github.com/buuuudzik/HA-Strivio`

Create section variants, then select a weekday and add them in order. Editing a variant changes every day using it. Settings can export or replace your plan and history with JSON.

Choose icons for variants and weekdays. During training, preview the current section or the whole workout. Before closing, pause to save one session until the end of the local day. Expand any note or dictate it in a supported browser. Speech recognition may send audio to the browser provider.

## Optional HACS integration and dashboard cards

The integration stores plans separately. Transfer them using JSON export and import in Settings.

Requires [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration). Download Strivio, restart Home Assistant, then [add the integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Manual installation**

Copy `custom_components/strivio` into `/config/custom_components/`, restart Home Assistant and add Strivio under Settings → Devices & services → Add integration.

Optional dashboard cards. Add the JavaScript module below as a dashboard resource, then create manual cards.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
