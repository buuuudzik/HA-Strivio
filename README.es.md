# Strivio

Plan semanal, series guiadas e historial por cuenta.

[![Instalar en Home Assistant](https://img.shields.io/badge/Instalar%20en%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Añade el repositorio y actualiza la tienda. Strivio → Instalar → Iniciar → Abrir interfaz web. No requiere HACS ni reiniciar Core.

`https://github.com/buuuudzik/HA-Strivio`

Crea variantes y añádelas en orden a cada día. Los cambios afectan a todos los días vinculados. En Ajustes puedes guardar o reemplazar el plan y el historial mediante JSON.

Elige iconos para variantes y días. Consulta la sección o el entrenamiento completo. Pausa antes de cerrar para guardar una sesión hasta el final del día local. Puedes ampliar las notas y dictarlas en navegadores compatibles. El audio puede enviarse al proveedor del navegador.

## Integración HACS opcional y tarjetas

La integración guarda los datos por separado. Usa la exportación e importación JSON en Ajustes.

Requiere [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration). Descarga Strivio, reinicia Home Assistant y [añade la integración](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Instalación manual**

Copia `custom_components/strivio` en `/config/custom_components/`, reinicia Home Assistant y añade Strivio en Ajustes → Dispositivos y servicios.

Tarjetas opcionales. Añade el módulo JavaScript a los recursos del panel y crea las tarjetas manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
