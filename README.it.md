# Strivio

Piano settimanale, serie guidate e cronologia per account.

[![Installa in Home Assistant](https://img.shields.io/badge/Installa%20in%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration)

Richiede HACS. Scarica Strivio, riavvia Home Assistant e [aggiungi l’integrazione](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Installazione manuale**

Copia `custom_components/strivio` in `/config/custom_components/`, riavvia Home Assistant e aggiungi Strivio in Impostazioni → Dispositivi e servizi.

Crea varianti e aggiungile in ordine ai giorni. Le modifiche valgono per tutti i giorni associati. In Impostazioni puoi salvare o sostituire piano e cronologia tramite JSON. Termina prima di chiudere.

Schede opzionali. Aggiungi il modulo JavaScript alle risorse della dashboard e crea le schede manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
