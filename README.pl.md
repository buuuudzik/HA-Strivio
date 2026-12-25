# Strivio

Tygodniowy plan treningów, asystent serii i historia osobno dla każdego konta Home Assistant.

Skopiuj folder `custom_components/strivio` do `/config/custom_components/`. Uruchom ponownie Home Assistant. Wybierz Ustawienia → Urządzenia i usługi → Dodaj integrację → Strivio.

W Sekcjach utwórz warianty. W Tygodniu wybierz dzień i dodaj je w odpowiedniej kolejności. Edycja wariantu zmienia wszystkie dni, w których go używasz. W Ustawieniach możesz pobrać kopię JSON lub zastąpić plan i historię danymi z pliku. Zakończ trening przed zamknięciem panelu.

Opcjonalne karty pulpitu. Dodaj poniższy moduł JavaScript do zasobów pulpitu, a następnie dodaj karty ręcznie. System pokazuje liczbę ukończonych treningów, a Strefa dzisiejsze warianty.

`/strivio-assets/app.js`

```yaml
type: custom:strivio-system
```

```yaml
type: custom:strivio-zone
```
