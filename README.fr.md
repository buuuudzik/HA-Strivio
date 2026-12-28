# Strivio

Planning hebdomadaire, séries guidées et historique par compte.

[![Installer dans Home Assistant](https://img.shields.io/badge/Installer%20dans%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Ajoutez le dépôt et actualisez la boutique. Strivio → Installer → Démarrer → Ouvrir l’interface web. Aucune installation de HACS ni redémarrage de Core requis.

`https://github.com/buuuudzik/HA-Strivio`

Créez des variantes et ajoutez-les dans l’ordre à chaque jour. Les modifications concernent tous les jours associés. Les réglages permettent de sauvegarder ou remplacer le plan et l’historique en JSON.

Choisissez des icônes pour les variantes et les jours. Consultez la section ou la séance entière. Avant de fermer, mettez une séance en pause pour la conserver jusqu’à minuit, heure locale. Vous pouvez agrandir les notes et les dicter sur les navigateurs compatibles. Le son peut être transmis au fournisseur du navigateur.

## Intégration HACS facultative et cartes

Les données sont séparées. Utilisez l’export et l’import JSON dans les réglages.

[HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration) requis. Téléchargez Strivio, redémarrez Home Assistant puis [ajoutez l’intégration](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Installation manuelle**

Copiez `custom_components/strivio` dans `/config/custom_components/`, redémarrez Home Assistant et ajoutez Strivio dans Paramètres → Appareils et services.

Cartes facultatives. Ajoutez le module JavaScript aux ressources du tableau de bord puis créez les cartes manuellement.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
