# Strivio

Piano settimanale, serie guidate e cronologia per account.

[![Installa in Home Assistant](https://img.shields.io/badge/Installa%20in%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Aggiungi il repository e aggiorna lo store. Strivio → Installa → Avvia → Apri interfaccia web. Non servono HACS o il riavvio di Core.

`https://github.com/buuuudzik/HA-Strivio`

Crea varianti e aggiungile in ordine ai giorni. Le modifiche valgono per tutti i giorni associati. In Impostazioni puoi salvare o sostituire piano e cronologia tramite JSON.

Scegli icone per varianti e giorni. Visualizza la sezione o tutto l’allenamento. Prima di chiudere, metti in pausa una sessione per salvarla fino alla mezzanotte locale. Puoi ingrandire le note e dettarle nei browser compatibili. Il browser può inviare l’audio al proprio fornitore.

## Integrazione HACS opzionale e schede

I dati sono separati. Usa esportazione e importazione JSON nelle impostazioni.

Richiede [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration). Scarica Strivio, riavvia Home Assistant e [aggiungi l’integrazione](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Installazione manuale**

Copia `custom_components/strivio` in `/config/custom_components/`, riavvia Home Assistant e aggiungi Strivio in Impostazioni → Dispositivi e servizi.

Schede opzionali. Aggiungi il modulo JavaScript alle risorse della dashboard e crea le schede manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
