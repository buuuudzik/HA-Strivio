# Strivio

Start the app and open its web UI. Enable “Show in sidebar” for quick access.
Each Home Assistant account has its own weekly schedule and training history.
Create variants in Sections, then assign them to weekdays in Week.

Plans are stored in /data/plans. To migrate from the separate HACS integration,
export JSON in its Settings and import it in the app. Import replaces the current
account’s plan and history. Dashboard cards read only the HACS integration.

Choose icons for variants and weekdays. During training, preview the current section or the whole workout. Before closing, pause to save one session until the end of the local day. Expand any note or dictate it in a supported browser. Speech recognition may send audio to the browser provider.

Statistics and Settings show the current account name. Filter by period and workout type. Counts include manually checked days. Average time uses timed workouts only. Schedule changes are recorded on save. Dates before the first recorded schedule do not count as missed. Weight charts use exercise names and recorded kg values.

## Polski

Uruchom aplikację i otwórz interfejs WWW. Możesz włączyć widoczność na pasku bocznym.
Każde konto ma własny plan i historię. W Sekcjach utwórz warianty, a w Tygodniu
przypisz je do dni. Aby przenieść dane z integracji HACS, pobierz kopię JSON
w jej Ustawieniach i wczytaj ją w aplikacji. Import zastępuje plan i historię
bieżącego konta. Karty pulpitu korzystają wyłącznie z danych integracji HACS.

Wybierz ikony wariantów i dni tygodnia. W trakcie treningu możesz podejrzeć bieżącą sekcję lub cały trening. Przed zamknięciem wybierz Pauzę, aby zapisać jeden trening do końca dnia według czasu urządzenia. Każde pole notatek możesz powiększyć. Dyktowanie wymaga obsługiwanej przeglądarki i dostępu do mikrofonu. Przeglądarka może przesłać nagranie do dostawcy usługi rozpoznawania mowy.

Statystyki i Ustawienia pokazują nazwę bieżącego konta. Wybierz okres i rodzaj treningu. Dotknij przycisku na wykresie aktywności, aby przełączyć liczbę treningów na minuty. Ręczne odhaczenie liczy się do ukończonych treningów. Średni czas obejmuje wyłącznie treningi z pomiarem. Realizacja planu obejmuje zaplanowane dni do dziś od pierwszego zapisu harmonogramu. Wcześniejsze dni nie są oznaczane jako pominięte. Wykres ciężaru grupuje wpisy według nazwy ćwiczenia i korzysta z zapisanych wartości w kg.
