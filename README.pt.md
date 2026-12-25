# Strivio

Plano semanal, séries guiadas e histórico por conta.

[![Instalar no Home Assistant](https://img.shields.io/badge/Instalar%20no%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration)

Requer HACS. Descarrega o Strivio, reinicia o Home Assistant e [adiciona a integração](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Instalação manual**

Copia `custom_components/strivio` para `/config/custom_components/`, reinicia o Home Assistant e adiciona o Strivio em Definições → Dispositivos e serviços.

Cria variantes e adiciona-as por ordem a cada dia. As alterações afetam todos os dias associados. Nas definições podes guardar ou substituir o plano e o histórico em JSON. Termina antes de fechar.

Cartões opcionais. Adiciona o módulo JavaScript aos recursos do painel e cria os cartões manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
