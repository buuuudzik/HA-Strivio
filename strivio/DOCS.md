# Strivio

Start the app and open its web UI. Enable “Show in sidebar” for quick access.
Each Home Assistant account has its own weekly schedule and training history.
Create variants in Sections, then assign them to weekdays in Week.

Plans are stored in /data/plans. To migrate from the separate HACS integration,
export JSON in its Settings and import it in the app. Import replaces the current
account’s plan and history. Dashboard cards read only the HACS integration.

Choose icons for variants and weekdays. During training, preview the current section or the whole workout. Before closing, pause to save one session until the end of the local day. Expand any note or dictate it in a supported browser. Speech recognition may send audio to the browser provider.

Statistics and Settings show the current account name. Filter by period and workout type. Counts include manually checked days. Average time uses timed workouts only. Schedule changes are recorded on save. Dates before the first recorded schedule do not count as missed. Weight charts use exercise names and recorded kg values.

### Sets and timing

Each account has its own section library. Check the name in Sections before editing or importing a plan. The set clock starts automatically. Enter 2 min, 30 s or 01:30 for a countdown. Rep counts get a stopwatch. Pause or reset the set clock independently. Workout pause saves both clocks and the set results. The timer never marks a set complete automatically.

Next confirms the current set. Skip set records a missed set. Skip remaining sets and finish includes the current set. A partial workout contributes to activity and time but does not count as fully completed. History shows each recorded set in order. Manual checks and older entries without set data are excluded from set totals.

Dictation is off by default. In Settings, choose Allow and enable dictation and grant microphone access. This choice is local to your account and browser. It is not part of a plan backup. The set timer shows progress only for exercises with a time target.

### Section estimates

Whole workout starts with all sections collapsed. Expand any headings to see their exercises. Current section stays expanded. Choose minimum, average (default) or maximum in Settings. Estimates use your own completed sections with the same variant and exercise definitions, excluding workout pauses. If you have only partial runs, > marks the recorded partial time. The daily total appears when all sections have data. Old multi-section workouts cannot provide reliable individual times.

### Training volume

In Sections, edit an exercise and set its optional weight in kg and total reps per set. The preview sums all planned sets. During a workout you can override each set without changing the plan. Statistics sum weight times reps for completed sets with both values. Filter by exercise or correct values in History. Enter the combined load lifted in one repetition and total repetitions across both sides. Body weight is not added automatically.

### Timer alarm and extra time

In Settings, preview the sound and opt into the timer alarm. The sound plays once when the full countdown finishes. Keep the app open and your device audible. Background or locked devices may suspend audio. Press ± on a countdown to shorten or extend the current set or side. At least one second must remain. The set timer pauses while you choose. This does not edit your plan.

Workout controls stay at the bottom while notes scroll. Below 920 px, Preview opens a dialog with Current section and Whole workout tabs. Closing it returns to the same position. Wider panels keep the preview beside the exercise. Opening the preview does not pause the timer.

## Polski

Uruchom aplikację i otwórz interfejs WWW. Możesz włączyć widoczność na pasku bocznym.
Każde konto ma własny plan i historię. W Sekcjach utwórz warianty, a w Tygodniu
przypisz je do dni. Aby przenieść dane z integracji HACS, pobierz kopię JSON
w jej Ustawieniach i wczytaj ją w aplikacji. Import zastępuje plan i historię
bieżącego konta. Karty pulpitu korzystają wyłącznie z danych integracji HACS.

Wybierz ikony wariantów i dni tygodnia. W trakcie treningu możesz podejrzeć bieżącą sekcję lub cały trening. Przed zamknięciem wybierz Pauzę, aby zapisać jeden trening do końca dnia według czasu urządzenia. Każde pole notatek możesz powiększyć. Dyktowanie wymaga obsługiwanej przeglądarki i dostępu do mikrofonu. Przeglądarka może przesłać nagranie do dostawcy usługi rozpoznawania mowy.

Statystyki i Ustawienia pokazują nazwę bieżącego konta. Wybierz okres i rodzaj treningu. Dotknij przycisku na wykresie aktywności, aby przełączyć liczbę treningów na minuty. Ręczne odhaczenie liczy się do ukończonych treningów. Średni czas obejmuje wyłącznie treningi z pomiarem. Realizacja planu obejmuje zaplanowane dni do dziś od pierwszego zapisu harmonogramu. Wcześniejsze dni nie są oznaczane jako pominięte. Wykres ciężaru grupuje wpisy według nazwy ćwiczenia i korzysta z zapisanych wartości w kg.

### Serie i czas

Każde konto HA ma osobną bibliotekę sekcji. Przed edycją lub importem sprawdź nazwę konta. Zegar startuje z każdą serią. Wpisz 2 min, 30 sek. lub 01:30, aby włączyć minutnik. Przy powtórzeniach działa stoper. Dla „30 sek. na stronę” minutnik odlicza dwukrotnie i wskazuje zmianę strony. Dla „30–45 sek.” odlicza 45 sekund i zaznacza osiągnięcie minimum po 30 sekundach. Pauza zegara serii nie zatrzymuje czasu całego treningu. Pauza treningu zapisuje oba zegary i wyniki serii.

Upływ czasu nie zalicza serii. Dalej lub Zakończ potwierdza jej wykonanie. Pomiń serię zapisuje ją jako niewykonaną. Pomiń pozostałe i zakończ obejmuje także bieżącą serię. Strzałka wstecz pozwala poprawić poprzednią serię i uruchamia jej zegar od początku.

Trening częściowy wlicza się do aktywności i czasu, a do realizacji planu liczą się tylko pełne treningi. W historii rozwiń Wykonane serie, aby zobaczyć wyniki w kolejności wykonania. Treningi odhaczone ręcznie i starsze wpisy bez danych o seriach nie zwiększają liczników serii.

Dyktowanie jest domyślnie wyłączone. W Ustawieniach wybierz „Zezwól i włącz dyktowanie” i udziel dostępu do mikrofonu. Wybór dotyczy bieżącego konta i przeglądarki. Nie jest częścią kopii planu. Jeśli przeglądarka nie potrafi potwierdzić uprawnienia po ponownym otwarciu, włącz funkcję ponownie. Wyłączenie dyktowania ukrywa przyciski w notatkach. Uprawnieniami samej przeglądarki zarządzasz w jej ustawieniach.

Pasek pod minutnikiem pokazuje postęp całej serii, w tym obu stron ćwiczenia. Stoper bez określonego czasu nie wyświetla paska.

### Czas sekcji

W podglądzie „Cały trening” rozwiń wybrane sekcje. „Bieżąca sekcja” pokazuje ćwiczenia od razu. W Ustawieniach w polu „Czas sekcji” wybierz minimum, średnią (domyślnie) lub maksimum.

Szacunek obejmuje Twoje pełne wykonania tej samej sekcji, wariantu i zestawu ćwiczeń. Czas obejmuje przerwy między seriami, z wyłączeniem pauzy całego treningu. Przy samych częściowych wykonaniach znak > wskazuje, że na całą sekcję warto zarezerwować więcej czasu. Całkowicie pominięte sekcje nie wpływają na wynik. Suma w planie dnia pojawia się po zebraniu pomiarów dla wszystkich sekcji. Starszy trening można wykorzystać, jeśli zapisane serie odpowiadają jednoznacznie jednej sekcji.

### Objętość treningowa

W Sekcjach wybierz Edytuj. W każdym ćwiczeniu możesz raz ustawić ciężar i liczbę powtórzeń w polach „Domyślnie na serię”. Suma dotyczy wszystkich zaplanowanych serii ćwiczenia. Przy jednoznacznej liczbie powtórzeń możesz zostawić drugie pole puste. Przy zakresie 10–12 podaj własną wartość domyślną.

Wpisz ciężar podnoszony w jednym powtórzeniu. Przy jednoczesnym wyciskaniu dwóch hantli po 5 kg wpisz 10 kg. Przy uginaniu naprzemiennym po 10 razy każdą ręką z hantlem 5 kg wpisz 5 kg i 20 powtórzeń. Masa ciała nie jest dodawana automatycznie.

W treningu możesz zmienić wynik pojedynczej serii. Statystyki sumują ciężar × powtórzenia w wykonanych seriach z obiema wartościami. Serie pominięte nie są wliczane. W historii wybierz „Objętość treningowa”, aby uzupełnić dane. Nowe ustawienia ćwiczenia nie zmieniają poprzednich wyników.

### Alarm i zmiana czasu serii

W Ustawieniach możesz odsłuchać i włączyć alarm po zakończeniu minutnika. Domyślnie jest wyłączony. Sygnał rozlega się raz po zakończeniu całej serii. Pozostaw aplikację otwartą i sprawdź głośność. Po zablokowaniu telefonu lub w tle przeglądarka może wstrzymać odtwarzanie.

Przyciskiem „±” przy minutniku skrócisz lub wydłużysz bieżącą serię albo stronę ćwiczenia. Po skróceniu zostaje co najmniej sekunda. Po zakończeniu odliczania możesz dodać czas. Podczas wyboru czasu minutnik serii jest wstrzymany. Czas całego treningu nadal biegnie. Zmiana nie modyfikuje planu.

Podczas przewijania notatek przyciski treningu pozostają na dole. W panelu węższym niż 920 px przycisk „Podgląd” otwiera okno z zakładkami „Bieżąca sekcja” i „Cały trening”. Zamknij je krzyżykiem w prawym górnym rogu. Po jego zamknięciu wrócisz do tego samego miejsca. W szerszym panelu podgląd jest obok ćwiczenia. Samo otwarcie podglądu nie zatrzymuje minutnika.
