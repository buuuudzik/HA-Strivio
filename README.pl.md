# Strivio

Tygodniowy plan treningów, asystent serii i historia osobno dla każdego konta Home Assistant.

[![Zainstaluj w Home Assistant](https://img.shields.io/badge/Zainstaluj%20w%20Home%20Assistant-0079A8?style=for-the-badge&logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHA-Strivio)

Dodaj repozytorium i odśwież sklep z aplikacjami. Wybierz Strivio → Zainstaluj → Uruchom → Otwórz interfejs WWW. HACS i restart Home Assistant nie są wymagane.

`https://github.com/buuuudzik/HA-Strivio`

W Sekcjach utwórz warianty. W Tygodniu wybierz dzień i dodaj je w odpowiedniej kolejności. Edycja wariantu zmienia wszystkie dni, w których go używasz. W Ustawieniach możesz pobrać kopię JSON lub zastąpić plan i historię danymi z pliku.

Wybierz ikony wariantów i dni tygodnia. W trakcie treningu możesz podejrzeć bieżącą sekcję lub cały trening. Przed zamknięciem wybierz Pauzę, aby zapisać jeden trening do końca dnia według czasu urządzenia. Każde pole notatek możesz powiększyć. Dyktowanie wymaga obsługiwanej przeglądarki i dostępu do mikrofonu. Przeglądarka może przesłać nagranie do dostawcy usługi rozpoznawania mowy.

## Opcjonalna integracja HACS i karty pulpitu

Integracja ma osobny magazyn danych. Plan i historię przeniesiesz przez eksport i import JSON w Ustawieniach.

Wymaga [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=buuuudzik&repository=HA-Strivio&category=integration). Pobierz Strivio, uruchom ponownie Home Assistant i [dodaj integrację](https://my.home-assistant.io/redirect/config_flow_start/?domain=strivio).

**Instalacja ręczna**

Skopiuj folder `custom_components/strivio` do `/config/custom_components/`. Uruchom ponownie Home Assistant. Wybierz Ustawienia → Urządzenia i usługi → Dodaj integrację → Strivio.

Opcjonalne karty pulpitu. Dodaj poniższy moduł JavaScript do zasobów pulpitu, a następnie dodaj karty ręcznie. System pokazuje liczbę ukończonych treningów, a Strefa dzisiejsze warianty.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
