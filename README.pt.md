# Strivio

Plano semanal, séries guiadas e histórico por conta.

[![Instalar no Home Assistant](https://img.shields.io/badge/Instalar%20no%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Adiciona o repositório e atualiza a loja. Strivio → Instalar → Iniciar → Abrir interface web. Não requer HACS nem reiniciar o Core.

`https://github.com/buuuudzik/HA-Strivio`

Cria variantes e adiciona-as por ordem a cada dia. As alterações afetam todos os dias associados. Nas definições podes guardar ou substituir o plano e o histórico em JSON.

Escolhe ícones para variantes e dias. Consulta a secção ou o treino completo. Antes de fechar, pausa uma sessão para a guardar até à meia-noite local. Podes ampliar as notas e ditá-las em navegadores compatíveis. O áudio pode ser enviado ao fornecedor do navegador.

## Integração HACS opcional e cartões

Os dados são separados. Usa a exportação e importação JSON nas definições.

Requer [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration). Descarrega o Strivio, reinicia o Home Assistant e [adiciona a integração](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Instalação manual**

Copia `custom_components/strivio` para `/config/custom_components/`, reinicia o Home Assistant e adiciona o Strivio em Definições → Dispositivos e serviços.

Cartões opcionais. Adiciona o módulo JavaScript aos recursos do painel e cria os cartões manualmente.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
