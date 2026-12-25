# Strivio

Planning hebdomadaire, séries guidées et historique par compte.

[![Installer dans Home Assistant](https://img.shields.io/badge/Installer%20dans%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration)

HACS requis. Téléchargez Strivio, redémarrez Home Assistant puis [ajoutez l’intégration](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Installation manuelle**

Copiez `custom_components/strivio` dans `/config/custom_components/`, redémarrez Home Assistant et ajoutez Strivio dans Paramètres → Appareils et services.

Créez des variantes et ajoutez-les dans l’ordre à chaque jour. Les modifications concernent tous les jours associés. Les réglages permettent de sauvegarder ou remplacer le plan et l’historique en JSON. Terminez avant de fermer.

Cartes facultatives. Ajoutez le module JavaScript aux ressources du tableau de bord puis créez les cartes manuellement.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
