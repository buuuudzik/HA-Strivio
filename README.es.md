# Strivio

Plan semanal, series guiadas e historial por cuenta.

Copia `custom_components/strivio` en `/config/custom_components/`, reinicia Home Assistant y añade Strivio en Ajustes → Dispositivos y servicios.

Crea variantes y añádelas en orden a cada día. Los cambios afectan a todos los días vinculados. En Ajustes puedes guardar o reemplazar el plan y el historial mediante JSON. Finaliza antes de cerrar.

Tarjetas opcionales. Añade el módulo JavaScript a los recursos del panel y crea las tarjetas manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
