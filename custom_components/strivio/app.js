const words = {
  en: "Week|Sections|Stats|Settings|Rest day|Start|Done|Undo|Add|Exercise|Sets|Reps / time|Variant|Section|Save|Delete|Next|Finish|Notes|Back|Resume|Language|Backup|Import or drop JSON|Replace plan and history?|Completed|This week|Workout|Admin-only widgets|Reload and try again|Invalid file|Duplicate|Today|New|History|Pause|Continue|Remove?|Edit|Pick a section|All|Cancel|Time|Set|No exercises|Next up|End session?|Previous week|Next week",
  pl: "Tydzień|Sekcje|Statystyki|Ustawienia|Odpoczynek|Rozpocznij|Wykonano|Cofnij|Dodaj|Ćwiczenie|Serie|Powtórzenia / czas|Wariant|Sekcja|Zapisz|Usuń|Dalej|Zakończ|Uwagi|Wstecz|Wznów|Język|Kopia zapasowa|Wczytaj lub upuść plik JSON|Zastąpić plan i historię?|Ukończone|Ten tydzień|Trening|Widżety tylko dla administratorów|Odśwież stronę i spróbuj ponownie|Nieprawidłowy plik|Powiel|Dzisiaj|Nowa|Historia|Pauza|Kontynuuj|Usunąć?|Edytuj|Wybierz sekcję|Wszystkie|Anuluj|Czas|Seria|Brak ćwiczeń|Następnie|Przerwać trening?|Poprzedni tydzień|Następny tydzień",
  de: "Woche|Abschnitte|Statistik|Einstellungen|Ruhetag|Start|Erledigt|Rückgängig|Hinzufügen|Übung|Sätze|Wdh. / Zeit|Variante|Abschnitt|Speichern|Löschen|Weiter|Ende|Notizen|Zurück|Fortsetzen|Sprache|Sicherung|JSON laden oder ablegen|Plan und Verlauf ersetzen?|Abgeschlossen|Diese Woche|Training|Widgets nur für Admins|Seite neu laden|Ungültige Datei|Kopieren|Heute|Neu|Verlauf|Pause|Weiter|Entfernen?|Bearbeiten|Abschnitt wählen|Alle|Abbrechen|Zeit|Satz|Keine Übungen|Danach|Training abbrechen?|Vorwoche|Nächste Woche",
  es: "Semana|Secciones|Estadísticas|Ajustes|Descanso|Iniciar|Hecho|Deshacer|Añadir|Ejercicio|Series|Reps / tiempo|Variante|Sección|Guardar|Eliminar|Siguiente|Finalizar|Notas|Atrás|Reanudar|Idioma|Copia|Importar o soltar JSON|¿Reemplazar plan e historial?|Completados|Esta semana|Entrenamiento|Widgets solo para administradores|Recarga la página|Archivo no válido|Duplicar|Hoy|Nueva|Historial|Pausa|Continuar|¿Eliminar?|Editar|Elegir sección|Todas|Cancelar|Tiempo|Serie|Sin ejercicios|Después|¿Salir?|Semana anterior|Semana siguiente",
  fr: "Semaine|Sections|Statistiques|Réglages|Repos|Démarrer|Fait|Annuler|Ajouter|Exercice|Séries|Rép. / durée|Variante|Section|Enregistrer|Supprimer|Suite|Terminer|Notes|Retour|Reprendre|Langue|Sauvegarde|Importer ou déposer JSON|Remplacer le plan et l’historique ?|Terminés|Cette semaine|Séance|Widgets réservés aux admins|Rechargez la page|Fichier invalide|Dupliquer|Aujourd’hui|Nouvelle|Historique|Pause|Continuer|Supprimer ?|Modifier|Choisir une section|Toutes|Annuler|Durée|Série|Aucun exercice|Ensuite|Quitter ?|Semaine précédente|Semaine suivante",
  it: "Settimana|Sezioni|Statistiche|Impostazioni|Riposo|Inizia|Fatto|Annulla|Aggiungi|Esercizio|Serie|Ripetizioni / tempo|Variante|Sezione|Salva|Elimina|Avanti|Fine|Note|Indietro|Riprendi|Lingua|Backup|Importa o trascina JSON|Sostituire piano e cronologia?|Completati|Questa settimana|Allenamento|Widget solo per amministratori|Ricarica la pagina|File non valido|Duplica|Oggi|Nuova|Cronologia|Pausa|Continua|Eliminare?|Modifica|Scegli sezione|Tutte|Annulla|Tempo|Serie|Nessun esercizio|Dopo|Uscire?|Settimana precedente|Settimana successiva",
  pt: "Semana|Secções|Estatísticas|Definições|Descanso|Iniciar|Feito|Desfazer|Adicionar|Exercício|Séries|Repetições / tempo|Variante|Secção|Guardar|Eliminar|Seguinte|Terminar|Notas|Voltar|Retomar|Idioma|Cópia|Importar ou largar JSON|Substituir plano e histórico?|Concluídos|Esta semana|Treino|Widgets só para administradores|Recarregue a página|Ficheiro inválido|Duplicar|Hoje|Nova|Histórico|Pausa|Continuar|Remover?|Editar|Escolher secção|Todas|Cancelar|Tempo|Série|Sem exercícios|Depois|Sair?|Semana anterior|Semana seguinte",
};
const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const list = (a, f) => a.map(f).join("");
const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
const duration = (s) => pad(Math.floor(s / 60)) + ":" + pad(s % 60);
const blank = () => ({
  lang: "",
  items: {},
  days: Array.from({ length: 7 }, () => []),
  log: {},
});
function validate(d) {
  const str = (x) => typeof x === "string";
  if (
    !str(d.lang) ||
    !Array.isArray(d.days) ||
    d.days.length !== 7 ||
    ![d.log, d.items].every(
      (o) => o && Object.getPrototypeOf(o) === Object.prototype,
    ) ||
    !Object.entries(d.items).every(
      ([k, i]) =>
        /^[\da-f-]+$/.test(k) &&
        str(i.section) &&
        str(i.name) &&
        Array.isArray(i.rows) &&
        i.rows.length &&
        i.rows.every(
          ([n, s, r, preset]) =>
            str(n) &&
            Number.isInteger(s) &&
            s > 0 &&
            s <= 100 &&
            str(r) &&
            (preset == null ||
              (typeof preset === "object" &&
                !Array.isArray(preset) &&
                ["kg", "reps"].every(
                  (key) =>
                    preset[key] == null ||
                    (str(preset[key]) &&
                      !Number.isNaN(amount(preset[key], key === "kg"))),
                ))),
        ),
    ) ||
    !d.days.every(
      (day) =>
        Array.isArray(day) &&
        day.every((k) => str(k) && Object.hasOwn(d.items, k)),
    ) ||
    !Object.entries(d.log).every(
      ([k, v]) =>
        /^\d{4}-\d\d-\d\d$/.test(k) &&
        str(v.title) &&
        Number.isFinite(v.seconds) &&
        Array.isArray(v.notes) &&
        v.notes.every(str) &&
        (v.sets === undefined ||
          (Array.isArray(v.sets) &&
            v.sets.every(
              (r) =>
                str(r.name) &&
                str(r.results) &&
                /^[01]{1,100}$/.test(r.results) &&
                (r.values === undefined ||
                  (Array.isArray(r.values) &&
                    r.values.length === r.results.length &&
                    r.values.every(
                      (x) =>
                        x === null ||
                        ((x.kg === null ||
                          (Number.isFinite(x.kg) &&
                            x.kg >= 0 &&
                            x.kg < 1000000)) &&
                          (x.reps === null ||
                            (Number.isInteger(x.reps) &&
                              x.reps > 0 &&
                              x.reps < 1000000))),
                    ))),
            ))),
    )
  )
    throw Error();
  return d;
}
const symbols = [
  "",
  "🏋️",
  "💪",
  "🦵",
  "🔥",
  "🤸",
  "🧘",
  "🏃",
  "🚴",
  "🏊",
  "🥊",
  "⚽",
  "🏀",
  "🎾",
  "🥾",
  "⏱️",
  "⚡",
  "🎯",
  "❤️",
  "🌿",
];
const symbol = (value) => (symbols.includes(value) ? value : "");
const extraLabels = {
  en: [
    "Whole workout",
    "Current section",
    "Back to week",
    "Paused",
    "Exercises",
    "Current",
  ],
  pl: [
    "Cały trening",
    "Bieżąca sekcja",
    "Wróć do tygodnia",
    "Wstrzymano",
    "Ćwiczenia",
    "Teraz",
  ],
  de: [
    "Ganzes Training",
    "Aktueller Abschnitt",
    "Zur Woche",
    "Pausiert",
    "Übungen",
    "Jetzt",
  ],
  es: [
    "Todo el entrenamiento",
    "Sección actual",
    "Volver a la semana",
    "En pausa",
    "Ejercicios",
    "Ahora",
  ],
  fr: [
    "Séance complète",
    "Section actuelle",
    "Retour à la semaine",
    "En pause",
    "Exercices",
    "En cours",
  ],
  it: [
    "Allenamento completo",
    "Sezione attuale",
    "Torna alla settimana",
    "In pausa",
    "Esercizi",
    "Ora",
  ],
  pt: [
    "Treino completo",
    "Secção atual",
    "Voltar à semana",
    "Em pausa",
    "Exercícios",
    "Agora",
  ],
};
function expandWorkout(sections, notes) {
  const steps = [];
  let n = 0;
  sections.forEach((v, p) =>
    v.rows.forEach(([name, count, reps], row) => {
      const note = (notes[n] ??= { name, kg: "", text: "" });
      for (let set = 1; set <= count; set++)
        steps.push({ p, row, set, count, name, reps, note });
      n++;
    }),
  );
  return steps;
}
function validPause(s) {
  if (
    !s ||
    typeof s.summary !== "string" ||
    s.today !== stamp(new Date()) ||
    !/^\d{4}-\d\d-\d\d$/.test(s.id) ||
    !Number.isInteger(s.index) ||
    s.index < 0 ||
    (s.entries !== undefined &&
      (!Array.isArray(s.entries) ||
        !s.entries.every(
          (v) =>
            v === null ||
            (typeof v?.kg === "string" && typeof v?.reps === "string"),
        ))) ||
    (s.results !== undefined &&
      (!Array.isArray(s.results) ||
        s.results.length !== s.index ||
        !s.results.every((n) => n === 0 || n === 1))) ||
    [s.extra, s.firstExtra].some(
      (v) => v !== undefined && !Number.isSafeInteger(v),
    ) ||
    (s.setMs !== undefined && (!Number.isFinite(s.setMs) || s.setMs < 0)) ||
    !Number.isFinite(s.ms) ||
    s.ms < 0 ||
    !Array.isArray(s.sections) ||
    !Array.isArray(s.notes)
  )
    return false;
  try {
    validate({
      ...blank(),
      items: Object.fromEntries(s.sections.map((v, i) => [i.toString(16), v])),
    });
    const rows = s.sections.flatMap((v) => v.rows);
    return (
      s.index < rows.reduce((n, r) => n + r[1], 0) &&
      rows.length === s.notes.length &&
      s.notes.every(
        (v, i) =>
          v.name === rows[i][0] &&
          typeof v.kg === "string" &&
          typeof v.text === "string",
      )
    );
  } catch {
    return false;
  }
}
const speechText = {
  pl: [
    "Powiększ",
    "Zmniejsz",
    "Dyktuj",
    "Zatrzymaj",
    "Dyktowanie niedostępne. Sprawdź dostęp do mikrofonu lub użyj mikrofonu na klawiaturze.",
    "Przeglądarka może przesłać nagranie do usługi rozpoznawania mowy.",
    "Notatka z treningu",
    "Słucham…",
  ],
  en: [
    "Expand",
    "Shrink",
    "Dictate",
    "Stop",
    "Check microphone access or use keyboard dictation.",
    "Your browser may send audio to a speech recognition service.",
    "Workout note",
    "Listening…",
  ],
  de: [
    "Vergrößern",
    "Verkleinern",
    "Diktieren",
    "Stopp",
    "Mikrofon prüfen oder Tastaturdiktat verwenden.",
    "Der Browser kann Audio an einen Spracherkennungsdienst senden.",
    "Trainingsnotiz",
    "Höre zu…",
  ],
  fr: [
    "Agrandir",
    "Réduire",
    "Dicter",
    "Arrêter",
    "Vérifiez le micro ou utilisez la dictée du clavier.",
    "Le navigateur peut transmettre le son à un service de reconnaissance vocale.",
    "Note de séance",
    "Écoute…",
  ],
  es: [
    "Ampliar",
    "Reducir",
    "Dictar",
    "Parar",
    "Comprueba el micrófono o usa el dictado del teclado.",
    "El navegador puede enviar audio a un servicio de reconocimiento de voz.",
    "Nota del entrenamiento",
    "Escuchando…",
  ],
  it: [
    "Espandi",
    "Riduci",
    "Detta",
    "Ferma",
    "Controlla il microfono o usa la dettatura della tastiera.",
    "Il browser può inviare audio a un servizio di riconoscimento vocale.",
    "Nota di allenamento",
    "In ascolto…",
  ],
  pt: [
    "Ampliar",
    "Reduzir",
    "Ditar",
    "Parar",
    "Verifica o microfone ou usa o ditado do teclado.",
    "O navegador pode enviar áudio a um serviço de reconhecimento de voz.",
    "Nota do treino",
    "A ouvir…",
  ],
};
const microphone =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/></svg>';
function noteField(label, value, update, fields) {
  const n = fields.push(update) - 1;
  return `<div class="note-tools"><label for="note-${n}">${esc(label)}</label><button type="button" data-size="${n}"></button><button type="button" data-mic="${n}"></button></div>
    <textarea id="note-${n}" data-f="${n}" rows="4">${esc(value)}</textarea><small role="status" id="speech-${n}"></small>`;
}
function attachNotes(root, lang, voice) {
  const labels = speechText[lang] ?? speechText.en;
  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  let active;
  function reset() {
    if (!active) return;
    const { button, status, engine } = active;
    active = null;
    button.classList.remove("recording");
    button.innerHTML = microphone + labels[2];
    button.setAttribute("aria-pressed", "false");
    status.textContent = "";
    engine.onend = engine.onresult = engine.onerror = null;
    engine.abort();
  }
  for (const button of root.querySelectorAll("[data-size]")) {
    const area = root.querySelector("#note-" + button.dataset.size);
    button.textContent = "⤢ " + labels[0];
    button.onclick = () => {
      const large = area.classList.toggle("large");
      area.style.height = "";
      button.textContent = (large ? "⤡ " : "⤢ ") + labels[large ? 1 : 0];
      if (large) button.parentElement.scrollIntoView({ block: "start" });
    };
  }
  for (const button of root.querySelectorAll("[data-mic]")) {
    if (!voice.enabled) {
      button.remove();
      continue;
    }
    const n = button.dataset.mic,
      area = root.querySelector("#note-" + n),
      status = root.querySelector("#speech-" + n);
    button.innerHTML = microphone + labels[2];
    button.onclick = () => {
      if (active?.button === button) {
        try {
          active.engine.stop();
        } catch {
          reset();
        }
        return;
      }
      reset();
      if (!Recognition) {
        status.textContent = labels[4];
        area.focus();
        return;
      }
      if (!voice.enabled) return;
      try {
        const engine = new Recognition();
        engine.lang =
          {
            pl: "pl-PL",
            en: "en-US",
            de: "de-DE",
            fr: "fr-FR",
            es: "es-ES",
            it: "it-IT",
            pt: "pt-PT",
          }[lang] || "en-US";
        engine.continuous = true;
        engine.interimResults = false;
        active = { button, engine, status };
        button.innerHTML = microphone + labels[3];
        button.classList.add("recording");
        button.setAttribute("aria-pressed", "true");
        status.textContent = labels[7];
        engine.onresult = (e) => {
          if (active?.engine !== engine) return;
          for (let j = e.resultIndex; j < e.results.length; j++) {
            if (!e.results[j].isFinal) continue;
            const text = e.results[j][0].transcript.trim();
            if (text)
              area.value +=
                (area.value && !/\s$/.test(area.value) ? " " : "") + text;
          }
          area.dispatchEvent(new Event("input", { bubbles: true }));
          area.scrollTop = area.scrollHeight;
        };
        engine.onend = () => {
          if (active?.engine === engine) reset();
        };
        engine.onerror = (error) => {
          if (active?.engine === engine) {
            reset();
            if (["not-allowed", "service-not-allowed"].includes(error.error))
              voice.revoke();
            status.textContent = labels[4];
          }
        };
        engine.start();
      } catch {
        reset();
        status.textContent = labels[4];
      }
    };
  }
  return reset;
}
const speechControls = {
  pl: [
    "Dyktowanie na tym urządzeniu",
    "Zezwól i włącz dyktowanie",
    "Wyłącz dyktowanie",
  ],
  en: [
    "Dictation on this device",
    "Allow and enable dictation",
    "Disable dictation",
  ],
  de: [
    "Diktat auf diesem Gerät",
    "Diktat erlauben und aktivieren",
    "Diktat deaktivieren",
  ],
  fr: [
    "Dictée sur cet appareil",
    "Autoriser et activer la dictée",
    "Désactiver la dictée",
  ],
  es: [
    "Dictado en este dispositivo",
    "Permitir y activar el dictado",
    "Desactivar dictado",
  ],
  it: [
    "Dettatura su questo dispositivo",
    "Consenti e attiva la dettatura",
    "Disattiva dettatura",
  ],
  pt: [
    "Ditado neste dispositivo",
    "Permitir e ativar o ditado",
    "Desativar ditado",
  ],
};
function dictationPreferences(uid, changed) {
  const supported = !!(
    (window.SpeechRecognition || window.webkitSpeechRecognition) &&
    navigator.mediaDevices?.getUserMedia
  );
  const key = uid ? "strivio.dictation." + uid : null;
  let permission,
    enabled = false,
    pending = false,
    failed = false,
    connected = false;
  function set(on, error = false) {
    enabled = on;
    failed = error;
    try {
      if (key) {
        if (on) localStorage.setItem(key, "1");
        else localStorage.removeItem(key);
      }
    } catch {}
    changed(on);
  }
  function check() {
    if (enabled && permission && permission.state !== "granted" && !pending)
      set(false);
  }
  function storage(event) {
    if (
      enabled &&
      (event.key === key || event.key === null) &&
      event.newValue !== "1"
    )
      set(false);
  }
  function connect() {
    connected = true;
    permission?.addEventListener("change", check);
    window.addEventListener("storage", storage);
    check();
  }
  function disconnect() {
    connected = false;
    permission?.removeEventListener("change", check);
    window.removeEventListener("storage", storage);
  }
  async function init() {
    if (!supported) return;
    try {
      permission = await navigator.permissions.query({ name: "microphone" });
      if (connected) permission.addEventListener("change", check);
      if (key && permission.state !== "granted") localStorage.removeItem(key);
      if (
        key &&
        permission.state === "granted" &&
        localStorage.getItem(key) === "1"
      )
        enabled = true;
    } catch {}
  }
  async function toggle() {
    if (!supported || pending) return;
    if (enabled) return set(false);
    pending = true;
    failed = false;
    changed(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      if (connected) set(true);
    } catch {
      set(false, true);
    } finally {
      pending = false;
      changed(enabled);
    }
  }
  return {
    get enabled() {
      return enabled;
    },
    init,
    connect,
    disconnect,
    revoke: () => set(false, true),
    settings(locale, btn) {
      const [title, on, off] = speechControls[locale],
        labels = speechText[locale];
      return `<section class="dictation"><h2>${title}</h2><p>${labels[5]}</p>${supported ? btn(pending ? "…" : enabled ? off : on, toggle, enabled ? "wide" : "cta wide", pending) : ""}<small role="status">${!supported || failed ? labels[4] : ""}</small></section>`;
    },
  };
}

const choiceIcons = {
  "alarm-sound": '<path d="M4 9h4l5-4v14l-5-4H4zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mode: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2"/>',
  type: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  lang: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  "estimate-mode":
    '<circle cx="12" cy="13" r="8"/><path d="M10 2h4m-2 0v3m6 2 2-2m-8 8 3-4"/>',
  add: '<path d="M3 5h11M3 12h8m-8 7h8m6-8v10m-5-5h10"/>',
  exercise: '<path d="M2 10v4m3-8v12m3-10v8M8 12h8m0-4v8m3-10v12m3-8v4"/>',
};
function choiceSvg(content) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
}
function attachChoices(root) {
  let closeMenu;
  for (const select of root.querySelectorAll("select")) {
    const key = select.id || select.dataset.stat;
    const label =
      select.getAttribute("aria-label") ||
      select.closest("label")?.firstChild?.textContent ||
      select.options[0]?.textContent ||
      "";
    const trigger = document.createElement("button");
    const id = "choices-" + key;
    trigger.type = "button";
    trigger.className = "choice";
    trigger.dataset.choice = key;
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    const text = select.selectedOptions[0]?.textContent || "";
    trigger.setAttribute(
      "aria-label",
      label === text ? text : label + " · " + text,
    );
    trigger.innerHTML =
      choiceSvg(choiceIcons[key] || choiceIcons.exercise) +
      "<span>" +
      esc(text) +
      "</span>" +
      choiceSvg('<path d="m6 9 6 6 6-6"/>');
    select.hidden = true;
    const labelEl = select.closest("label");
    if (labelEl) {
      labelEl.htmlFor = id + "-button";
      trigger.id = labelEl.htmlFor;
      labelEl.after(trigger);
    } else select.after(trigger);
    let menu,
      index,
      search = "",
      last = 0;
    function position() {
      const r = trigger.getBoundingClientRect(),
        vw = document.documentElement.clientWidth,
        vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return closeMenu?.();
      const width = Math.min(vw - 20, Math.max(r.width, 232)),
        below = vh - r.bottom - 16,
        above = r.top - 16;
      const up =
        below < Math.min(320, select.options.length * 44 + 14) && above > below;
      Object.assign(menu.style, {
        width: width + "px",
        maxHeight: Math.max(52, Math.min(320, up ? above : below)) + "px",
        left: Math.max(10, Math.min(vw - width - 10, r.left)) + "px",
        top: up ? "auto" : r.bottom + 6 + "px",
        bottom: up ? vh - r.top + 6 + "px" : "auto",
      });
    }
    function point(i) {
      index = Math.max(0, Math.min(menu.children.length - 1, i));
      const node = menu.children[index];
      menu.querySelector(".point")?.classList.remove("point");
      node.classList.add("point");
      trigger.setAttribute("aria-activedescendant", node.id);
      if (node.offsetTop < menu.scrollTop) menu.scrollTop = node.offsetTop - 5;
      else if (
        node.offsetTop + node.offsetHeight >
        menu.scrollTop + menu.clientHeight
      )
        menu.scrollTop =
          node.offsetTop + node.offsetHeight - menu.clientHeight + 5;
    }
    function choose(i) {
      const changed = i !== select.selectedIndex;
      closeMenu();
      trigger.focus({ preventScroll: true });
      if (changed) {
        select.selectedIndex = i;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    function open() {
      if (menu) return;
      closeMenu?.();
      trigger.focus({ preventScroll: true });
      menu = document.createElement("div");
      menu.className = "choice-menu";
      menu.id = id;
      menu.setAttribute("role", "listbox");
      menu.setAttribute("aria-label", label);
      menu.setAttribute("popover", "manual");
      menu.innerHTML = list(
        [...select.options],
        (o, i) =>
          `<div role="option" aria-selected="${o.selected}" id="${id}-${i}" data-index="${i}"><span>${esc(o.textContent)}</span>${o.selected ? choiceSvg('<path d="m5 12 4 4L19 6"/>') : ""}</div>`,
      );
      root.append(menu);
      menu.showPopover?.();
      trigger.setAttribute("aria-controls", id);
      trigger.setAttribute("aria-expanded", "true");
      position();
      point(select.selectedIndex);
      const controller = new AbortController(),
        opts = { signal: controller.signal };
      closeMenu = () => {
        controller.abort();
        menu.remove();
        menu = null;
        closeMenu = null;
        search = "";
        trigger.setAttribute("aria-expanded", "false");
        trigger.removeAttribute("aria-activedescendant");
        trigger.removeAttribute("aria-controls");
      };
      const outside = (e) => {
        if (
          !e.composedPath().includes(menu) &&
          !e.composedPath().includes(trigger)
        )
          closeMenu?.();
      };
      document.addEventListener("pointerdown", outside, {
        ...opts,
        capture: true,
      });
      document.addEventListener("focusin", outside, opts);
      window.addEventListener("resize", position, opts);
      window.addEventListener("blur", closeMenu, opts);
      root.host.addEventListener("scroll", position, opts);
      menu.onmousedown = (e) => e.preventDefault();
      menu.onclick = (e) => {
        const row = e.target.closest("[data-index]");
        if (row) choose(Number(row.dataset.index));
      };
    }
    trigger.onclick = () => (menu ? closeMenu() : open());
    trigger.onkeydown = (e) => {
      if (e.key === "Tab") {
        if (menu) closeMenu();
        return;
      }
      if (e.key === "Escape") {
        if (menu) {
          e.preventDefault();
          e.stopPropagation();
          closeMenu();
        }
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        if (menu) choose(index);
        else open();
        return;
      }
      if (
        !["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key) &&
        e.key.length !== 1
      )
        return;
      e.preventDefault();
      open();
      if (e.key === "Home") point(0);
      else if (e.key === "End") point(menu.children.length - 1);
      else if (e.key === "ArrowUp" || e.key === "ArrowDown")
        point(index + (e.key === "ArrowUp" ? -1 : 1));
      else {
        const now = Date.now();
        search = (now - last < 750 ? search : "") + e.key.toLocaleLowerCase();
        last = now;
        const i = [...select.options].findIndex((o) =>
          o.textContent.toLocaleLowerCase().includes(search),
        );
        if (i >= 0) point(i);
      }
    };
  }
  return () => closeMenu?.();
}

const css = `
.stats .partial,.incomplete{background:#ffdf9a;color:#723c00;border-radius:12px}.setclock{background:#ffffff16;border-radius:15px;padding:10px 12px;gap:6px}.setclock progress{display:block;appearance:none;border:0;height:5px;border-radius:6px;overflow:hidden;margin-top:7px;background:#ffffff40}.setclock progress::-webkit-progress-bar{background:transparent}.setclock progress::-webkit-progress-value{background:#cefb69}.setclock progress::-moz-progress-bar{background:#cefb69}.setclock.expired progress::-webkit-progress-value{background:#11865d}.setclock.expired progress::-moz-progress-bar{background:#11865d}.setclock strong{display:block;font:750 32px/1.1 system-ui;font-variant-numeric:tabular-nums}.setclock.threshold{background:#087966}.setclock.expired{background:#cefb69;color:#142545}.setclock.expired small{color:#142545}.setclock button{min-width:42px;background:#ffffff33}.work .skip{color:#814009;background:#ffedd2}.setinfo{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between}.setinfo b{display:block;font-size:21px}.owner{display:inline-flex;align-items:center;gap:6px;border-radius:20px;padding:7px 12px;color:#23479e;background:#e2ebff;font-size:14px;font-weight:650;max-width:48%}.owner svg{flex:none}
.stats .sf,.metrics,.charts,.log-grid,.maps{display:grid;gap:14px;align-items:center}
.stats select,.stats input{min-width:0;max-width:100%}.stats .row select{width:auto;max-width:60%}
.stats .sf>* ,.charts>*,.metrics>*{min-width:0}
.sf .row button{min-width:38px}.sf .row{gap:4px;text-align:center}
.metrics{grid-template-columns:repeat(2,minmax(0,1fr));padding:20px}
.metrics strong,.metrics b{display:block}.metrics strong{font-size:clamp(20px,3cqw,30px);letter-spacing:-.7px}
.ring{display:grid;place-items:center;flex:none;width:58px;aspect-ratio:1;border-radius:50%;background:conic-gradient(#cefb69 var(--pct),#ffffff33 0)}
.ring b{background:#1b305a;width:46px;line-height:46px;text-align:center;border-radius:50%;font-size:13px}
.preset .example{background:transparent;padding:0;border-top:1px solid #dbe3f1;box-shadow:none;border-radius:0;margin:8px 0 0}.example summary{color:#254da9;line-height:1.35;padding:12px 0}.example p{margin:0 0 12px;color:#344968}.example strong{display:block;color:#076959;font-size:15px;margin-top:3px}.preset .hint{display:block;line-height:1.5;color:#3e5474}.preset .row:has(input){align-items:end}.exercise-goal{align-items:start}.exercise-goal small{display:block;margin:4px 0;line-height:1.35;font-size:12px}.preset{background:#f1f5fb;border-radius:14px;padding:4px 12px;font-size:13px}.preset input{background:white;font-size:16px}.preset output:not(:empty)::before{content:attr(data-total) " · ";font-weight:500}.preset output{color:#087767;font-weight:750}.volume-editor{width:min(540px,94vw);max-height:88dvh;overflow:auto;color:inherit;border:0;border-radius:20px;padding:0 16px}.volume-editor::backdrop{background:#0b1c42a6}.volume-editor header,.volume-editor footer{position:sticky;z-index:1;background:white;margin:0;padding:12px 0}.volume-editor header{top:0;letter-spacing:normal}.volume-editor footer{bottom:0;border-top:1px solid #e1e6f0;font-weight:750}.volume-editor input{font-size:16px;flex:1}.records>div{border-top:1px solid #e1e6f0;margin-top:12px;padding:5px 0}.subtotal{font-size:13px;color:#087767}.edit-volume{margin-top:8px;font-size:13px}.set-data{background:white;border-radius:16px;padding:10px 14px}.weight-hints{flex:0 0 100%;display:flex;gap:6px;container-type:inline-size}
.weight-hints button{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px 6px;padding:6px 10px;font-size:12px;background:#eaf1ff;color:#194ab6;overflow-wrap:anywhere}
.weight-hints svg{width:15px;height:15px}
.weight-hints b{font-size:14px;font-variant-numeric:tabular-nums}
.weight-hints .weight-1{color:#455675;background:#f1f4fa}
.weight-hints .weight-2{color:#895305;background:#fff3d8}
@container(max-width:480px){.weight-hints button{flex:1;max-width:145px;padding:5px 3px;column-gap:4px}.weight-hints b{width:100%}}
@container(max-width:300px){.weight-hints svg{display:none}}
.set-field{min-width:0;flex:1}
.set-field label{display:block}
.stepper{display:flex;align-items:center;background:#f1f4fa;border-radius:13px}
.stepper:focus-within{box-shadow:0 0 0 2px #c5d6ff}
.stepper input{flex:1;padding:2px;text-align:center;font-size:16px;font-weight:650;font-variant-numeric:tabular-nums;background:transparent}
.stepper button{flex:none;padding:0;width:44px;background:transparent;color:#2154cb;font-size:22px;line-height:1;touch-action:manipulation}
.stepper button:active{background:#dce7ff}
@container(max-width:420px){.stepper button{width:36px}}
@container(max-width:360px){.stepper button{width:32px}.set-data.row{padding-inline:8px;gap:6px}}
.volume .setinfo{padding:10px 0}.volume strong{font-size:clamp(23px,3cqw,32px);display:block}.volume strong,.tonnage{color:#087767}.volume .bars i{background:linear-gradient(#38cca7,#078278)}.volume .bars div{min-width:0}.volume .bars small{white-space:nowrap;letter-spacing:-.4px}.volume .plot{margin-bottom:10px}
.charts,.log-grid{align-items:stretch;margin:14px 0}
.charts section,.log-grid section{margin:0}.plot{overflow:auto}
.bars{display:flex;align-items:end;height:192px;gap:4px;background:repeating-linear-gradient(0deg,#edf1fa 0 1px,transparent 1px 44px);background-position:0 -26px}
.bars em{display:none;font-style:normal}
@container(max-width:560px){.annual{gap:1px}.annual div{min-width:0}.annual small{font-size:clamp(8px,2.4cqw,10px);white-space:nowrap;letter-spacing:-.4px}.bars span{display:none}.bars em{display:inline}}
.bars div{flex:1;text-align:center}.bars small{font-size:11px;display:block;height:24px;padding-top:4px}
.bars i{display:block;max-width:46px;width:78%;margin:auto;border-radius:7px 7px 2px 2px;background:linear-gradient(#638aff,#274ed0)}
.split{margin-top:14px}.split>div:last-child{margin-top:6px;border-radius:10px;background:#eff3fa}.split i{display:block;height:9px;border-radius:10px}
.legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#516381;margin:12px 0}
.maps{grid-template-columns:repeat(auto-fit,minmax(min(115px,100%),1fr));align-items:start;font-size:12px}
.maps>div{max-width:220px}.maps>div>div{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:6px}
.maps i:first-child{grid-column:var(--skip)}.maps i,.legend i{display:inline-block;background:#e8edf5;aspect-ratio:1;border-radius:4px}.legend i{width:12px;vertical-align:middle}
.stats .hit{background:#0bab79}.stats .miss{background:#f48480}.stats .due{background:#658ff7}
@container(min-width:740px){.sf{grid-template-columns:1fr 2fr 1.3fr}.metrics{grid-template-columns:repeat(4,1fr)}.charts{grid-template-columns:1.75fr 1fr}.log-grid{grid-template-columns:repeat(2,1fr)}.maps{grid-template-columns:repeat(6,1fr)}}
@container(max-width:450px){.metrics .row{flex-direction:column;align-items:start}.metrics{padding:16px}.stats .sf{gap:7px}.stats .sf b{font-size:13px}}
:host{display:block;height:100%;overflow:auto;background:#f3f5f9;color:#17233b;font:15px/1.45 system-ui;--accent:#2456da}
*{box-sizing:border-box}main{max-width:780px;margin:auto;padding:16px 14px 120px;overflow-wrap:anywhere}
header,.row,nav,.week{display:flex;align-items:center;gap:8px}header,.spread{justify-content:space-between}header{font-weight:850;font-size:23px;letter-spacing:-1px;margin-bottom:22px}
.logo{background:#cefb69;color:#142642;padding:3px 11px;border-radius:12px;font-style:italic}
button,select,input,.drop{font:inherit;border:0;border-radius:13px;background:#e8edf7;color:#233c70;min-height:44px;padding:10px;max-width:100%;min-width:0}
button,.drop{font-weight:650;cursor:pointer}button:active{transform:scale(.97)}button:disabled{opacity:.35}button:hover{filter:brightness(.95)}
input,select{width:100%;background:#f1f4fa}label,.grow{flex:1;min-width:0}label,small{font-size:13px;color:#586882}h1,h2,h3,p{margin:8px 0}h1{font-size:clamp(25px,6vw,35px);line-height:1.16;letter-spacing:-.7px}h2{font-size:20px}
section,details,.hero{background:white;border-radius:20px;margin:12px 0;padding:16px;box-shadow:0 3px 14px #18346408}
.hero{background:radial-gradient(ellipse at top right,#365ab5,transparent 70%),#142545;color:white;padding:22px}.hero small{color:#c1d5ff}.hero button{background:#ffffff22;color:white}.hero .cta,.selected{background:#cefb69;color:#152743}
.cta{background:var(--accent);color:white}.row{flex-wrap:wrap;margin:8px 0}summary{cursor:pointer;font-weight:700}.line{padding:10px 0;border-top:1px solid #e8edf4}
.week{gap:4px}.week button{flex:1;padding:9px 0;font-size:12px;background:white}.week b{display:block;font-size:18px}.week .active,nav .active{color:white;background:#2355d4}
nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,760px);background:white;box-shadow:0 -4px 24px #17233b12;padding:8px 6px calc(8px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;gap:2px}
nav button{flex:1;font-size:11px;padding:6px 0;background:white}nav strong{display:block;font-size:21px}
progress{width:100%;accent-color:#91ce38;height:12px}.drop{display:block;padding:28px 8px;text-align:center;border:2px dashed #a3b6d6;margin:12px 0}
.big{font-size:26px;font-weight:750;color:#cefb69}.wide{width:100%;margin-top:10px}.danger{color:#b0203c}.muted{opacity:.65}
:host{container-type:inline-size}
main{max-width:820px}
main.narrow.section-editor{display:flex;flex-direction:column;min-height:100%;padding-bottom:0}
.section-editor .edit-content{padding-bottom:16px}
.section-editor .edit-content :is(input,button,summary){scroll-margin-bottom:calc(88px + env(safe-area-inset-bottom))}
.editor-actions{position:sticky;bottom:0;z-index:5;display:flex;gap:10px;margin-top:auto;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:white;border-radius:18px 18px 0 0;box-shadow:0 -4px 20px #14254514}
.editor-actions button{min-height:46px;padding-inline:18px}
.editor-actions .add-exercise{color:#1847bd;background:#e6eeff}
details[data-row]{padding:0 16px;scroll-margin-top:12px}
details[data-row]>summary{display:flex;align-items:center;gap:12px;min-height:64px;padding:10px 0;list-style:none}
details[data-row]>summary::-webkit-details-marker{display:none}
details[data-row]>summary::after{content:"";width:8px;height:8px;flex:none;border:solid #3454a6;border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 4px 4px 0}
details[data-row][open]>summary::after{transform:rotate(225deg);margin-bottom:-4px}
details[data-row][open]>summary{border-bottom:1px solid #e4eaf6;margin-bottom:12px}
details[data-row]>summary b{padding:7px 9px;border-radius:11px;color:#2456da;background:#eaf0ff;font-size:13px}
details[data-row]>summary small{display:block;font-weight:500}
details[data-row]>.row:last-child{padding-bottom:14px}
@container(max-width:500px){.editor-actions{gap:6px;padding-inline:6px}.editor-actions button{font-size:13px;padding-inline:8px}.editor-actions .cta{flex:1 0 auto}.editor-actions .add-exercise{flex:1 1 auto}}

.week{gap:4px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));margin:14px 0 18px}
.week button{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;padding:10px 0;min-height:84px;border:1px solid #dfe6f2}
.week b{font-size:21px;line-height:1.15}
.week .rest,.agenda .rest{background:#e8ecf2;color:#697589}
.week .complete,.agenda .complete{background:#e3f7ed;color:#08633f}
.week .active,.agenda .active{box-shadow:inset 0 0 0 2px var(--accent)}
.week .active:not(.rest,.complete){background:#2456da;color:white}
.week .today{position:relative;border-color:#2355d4}
.week .today .dayname{position:absolute;top:-9px;white-space:nowrap;line-height:16px;box-shadow:0 1px 5px #2045991c}
.week .day-short{font-size:12px}
.week .active.rest{background:#dce4f2;color:#435370}
.week .active.complete{background:#d2f3e1}
.exercise .mark:not(.checked){font-size:14px;min-width:24px}
@container(max-width:355px){.week .today .dayname{font-size:8px}.week .day-short{font-size:10px}}
.week .dayname{font-size:clamp(9px,2.7cqw,13px);line-height:18px}
.today .dayname{background:#d2fa78;color:#203a21;border-radius:8px;padding:0 2px;font-weight:800}
.mark{white-space:nowrap;display:inline-grid;place-items:center;width:20px;height:20px;font-size:12px;line-height:1;flex:none}
.checked{background:#098450;color:white;border-radius:50%;font-weight:900}
.agenda{background:white;border-radius:22px;padding:18px;margin:12px 0}
.agenda button{display:flex;width:100%;margin-top:7px;align-items:center;gap:10px;text-align:left;background:#f0f4ff;min-height:54px}
.agenda .number{font-size:17px;min-width:24px;text-align:center}
.agenda .grow{text-transform:capitalize}
.agenda .label{max-width:45%;text-align:right}
.agenda .dayname{display:inline-block;font-size:10px;margin-left:4px;padding:2px 6px}
.agenda progress{accent-color:#078954}
.range{display:flex;align-items:center;gap:7px}
.range button{padding:7px;min-width:34px}
.range b{flex:1;font-size:14px;text-align:center}
.range .jump{font-size:12px;color:#2456da;background:white}
.resume{background:#dce7ff;color:#133b96;padding:14px;border-radius:16px;margin:12px 0}
.clock{font-size:23px;font-weight:750;font-variant-numeric:tabular-nums}
.eta{display:inline-flex;align-items:center;margin:3px 4px;padding:3px 8px;white-space:nowrap;background:#e6efff;color:#224896;border-radius:10px;font-size:12px;font-weight:650;font-variant-numeric:tabular-nums}.eta.lower{background:#fff1cd;color:#794610}.outline details{background:#f4f6fb;padding:12px;border-radius:14px;box-shadow:none}.outline details.here{box-shadow:inset 3px 0 #315be0;background:#edf3ff}.outline summary>small{display:block;margin-left:17px}.outline details[open] summary{margin-bottom:10px}.outline{padding:14px}
.tabs{display:flex;gap:6px;margin-bottom:12px}
.tabs button{flex:1;font-size:13px}
.outline h3{margin:18px 0 6px;font-size:15px}
.exercise{display:flex;align-items:center;gap:10px;padding:10px 7px;border-radius:10px}
.exercise small{display:block}
.exercise.current{background:#eaf1ff;color:#1646ae;box-shadow:inset 3px 0 #2456da}
.exercise.past{color:#497464}
.columns>*{min-width:0}
@container(min-width:920px){
 main{max-width:1380px;padding:22px 3.4% 50px;position:relative}
 header{height:56px;margin-bottom:24px;font-size:26px}
 nav{position:absolute;top:24px;bottom:auto;width:min(55%,610px);border-radius:16px;padding:5px;box-shadow:0 4px 12px #20386409}
 nav button{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px}
 nav strong{font-size:18px}
 .range{justify-content:flex-end;gap:10px}
 .range b{text-align:left;font-size:22px;order:-1}
 .range button{min-width:44px}
 .range .jump{font-size:14px;padding-inline:18px}
 .week{gap:12px;margin:15px 0 22px}
 .week button{min-height:98px;border-radius:18px}
 .week .dayname{padding:1px 9px}
 .week b{font-size:24px}
 .columns{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(355px,1fr);gap:24px;align-items:start}
 .columns .hero:first-child,.agenda,.outline{margin-top:0}
 .agenda{position:sticky;top:16px;padding:20px}
 .hero{padding:28px}
 .work .hero{padding:34px}
 .work h1{font-size:38px}
 .work .cta{min-height:54px}
 .outline{padding:20px;position:sticky;top:16px}
 .preview-body{max-height:calc(100dvh - 212px);overflow:auto;scrollbar-gutter:stable;min-height:180px;padding-right:6px}
 .library{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:14px}
 .library details{margin:0}
 main.narrow{max-width:1060px}
}
textarea{box-sizing:border-box;display:block;width:100%;min-height:110px;resize:vertical;border:1px solid #d5deef;border-radius:12px;padding:12px;font:16px/1.5 system-ui;background:#f7f9fd;color:#17233b}
textarea.large{height:55dvh}.note-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0}
.note-tools button{display:inline-flex;align-items:center;gap:4px;padding:7px 10px;font-size:13px}
.note-tools .recording{background:#ffe5e7;color:#9e1426}
.note-tools svg{height:18px;width:18px}.note-text{white-space:pre-wrap}
.work .row input{font-size:16px}
.week .dayname{max-width:100%}
@container(max-width:400px){.week .dayname{font-size:9px}.week{gap:2px}.range b{font-size:12px}.range{gap:4px}.agenda{padding:10px}.agenda button{gap:6px;font-size:13px}.work section{padding:12px}}

.symbols{display:flex;flex-wrap:wrap;gap:6px}.symbols button{width:46px;font-size:21px;padding:4px}
.icon-select{padding:10px 16px}.icon-select summary{font-size:14px;color:#425781}.icon-select .symbols{margin-top:12px}
.mark:not(.checked){font-size:16px}
.choice{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;padding:10px 13px;background:#f3f6fc;border:1px solid #dfe6f3;color:#193568;font-weight:600;text-align:left;transition:background .15s,border-color .15s}
.choice span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.choice svg,.choice-menu svg{flex:none;width:19px;height:19px;color:#3865cf}
.choice svg:last-child{width:16px;height:16px;transition:transform .15s}
.choice[aria-expanded=true] svg:last-child{transform:rotate(180deg)}
.choice:hover{background:#edf3ff;filter:none;border-color:#becff3}
.choice:focus-visible,.choice[aria-expanded=true]{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px #2456da1a;background:white}
.choice-menu{position:fixed;inset:auto;z-index:1000;margin:0;padding:5px;border:1px solid #dce5f6;border-radius:16px;box-shadow:0 12px 32px #142b6026,0 2px 6px #142b600d;background:#fff;color:#203457;font:500 15px/1.35 system-ui;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.choice-menu [role=option]{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:9px 12px;border-radius:11px;cursor:pointer;overflow-wrap:anywhere}
.choice-menu [aria-selected=true]{background:#e8efff;color:#1c4ccc;font-weight:700}
.choice-menu .point:not([aria-selected=true]),.choice-menu [role=option]:hover{background:#f1f5fc}
.choice-menu .point{outline:1px solid #aec5fc;outline-offset:-1px}
.stats .row .choice{width:auto;max-width:60%}
@container(max-width:600px){.stats .row .choice{width:100%;max-width:100%}}
.hero .setclock button{display:grid;place-items:center;width:44px;height:44px;padding:0;flex:none;border-radius:13px;background:#fff;color:#132d57;box-shadow:0 2px 6px #07183524}
.hero .setclock.expired button{background:#15294b;color:white}
.hero .setclock button:focus-visible{outline:3px solid #50aaff;outline-offset:2px}
.setclock svg,.alarm svg{height:22px;width:22px}
.hero .setclock .extend{background:#cefb69;color:#12294a}
.hero .setclock.expired .extend{background:#1646be;color:white}
.hero .setclock button:active{transform:scale(.92)}
@container(max-width:365px){.hero .setclock{padding:10px 7px;gap:4px}.setclock strong{font-size:26px}.hero .setclock button{width:42px}}
@container(max-width:330px){.setclock .grow{flex-basis:100%}}
.alarm .sound-switch{background:#dce4f2;border-radius:28px;position:relative;width:54px;height:32px;min-height:32px;flex:none;padding:0}
.sound-switch span{display:block;width:24px;height:24px;margin:4px;border-radius:50%;background:white;box-shadow:0 1px 5px #172f5440;transition:transform .15s}
.sound-switch[aria-checked=true]{background:#2456da}.sound-switch[aria-checked=true] span{transform:translateX(22px)}
.hero button.retry-alarm[hidden]{display:none}
.hero button.retry-alarm:not([hidden]){display:block;width:100%;height:auto;min-height:44px;margin-top:8px;padding:10px 12px;line-height:1.3;white-space:normal;overflow-wrap:anywhere;background:#fff;color:#132d57}
.alarm h2{flex:1}.alarm .listen{display:inline-flex;align-items:center;gap:8px}.alarm .listen svg{width:18px}
.timer-editor{background:white;border:none;border-radius:24px;box-shadow:0 18px 70px #09193a44;width:min(410px,94vw);padding:20px;color:#15294b}
.timer-editor::backdrop{background:#101f47a8;backdrop-filter:blur(4px)}
.time-preview{text-align:center;background:linear-gradient(130deg,#142545,#29488a);border-radius:18px;padding:16px 12px;color:#fff;margin:16px 0}
.time-preview small{color:#dae5ff}.time-preview output{font-size:clamp(23px,7vw,34px);font-weight:800;font-variant-numeric:tabular-nums;color:#cefb69}
.time-preview button{background:white;color:#193568;padding:8px;font-size:14px}.time-preview b{font-variant-numeric:tabular-nums}
.timer-mode{display:flex;gap:4px;padding:4px;border-radius:16px;background:#edf2fa;margin-top:14px}.timer-mode button{flex:1;background:transparent}.timer-mode [aria-pressed=true]{background:white;color:#1746be;box-shadow:0 2px 6px #15294b1a}
.timer-editor .quick{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.quick button{padding:4px;font-size:13px}.quick [aria-pressed=true]{background:#2456da;color:white}
main.session-page{height:100%;display:grid;grid-template-rows:minmax(0,1fr) auto;padding:0;max-width:none}
.training-scroll{min-height:0;overflow:auto;overscroll-behavior:contain;scroll-padding:14px}
.training-content,.work-controls{width:100%;max-width:820px;margin:auto;padding:16px 14px}
.training-content{padding-bottom:24px}
.work-controls{background:white;border-top:1px solid #dfe6f3;box-shadow:0 -6px 24px #1026540a;padding:9px 12px calc(9px + env(safe-area-inset-bottom));display:grid;gap:8px;align-items:center;margin-block:0;z-index:2}
.work-controls>div{display:flex;align-items:stretch;gap:8px;min-width:0}
.work-controls button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 12px;line-height:1.2}
.work-controls .skip{color:#814009;background:#ffedd2}
.work-controls .danger{background:#fff0ee;color:#aa2936}
.work-controls .wide{flex:1;margin:0}
.work-controls .pause-action{background:#e8efff;color:#1846b3}
.work-controls .back-step{min-width:44px;font-size:20px}
.work-controls .mobile-choice,.work-controls .more-action{background:#f1f5fb;color:#213e77}
.work-controls svg{width:18px;height:18px;flex-shrink:0}
.work-tools{position:relative}
.work-controls .more-action{margin-left:auto}
.work-controls .work-end{position:absolute;bottom:calc(100% + 6px);right:0;width:max-content;max-width:100%;max-height:55dvh;overflow:auto;background:white;border:1px solid #e4eaf5;border-radius:16px;padding:6px;box-shadow:0 5px 30px #172f5b2b;z-index:3}
.work-controls .work-end button{width:100%;justify-content:flex-start;text-align:left;background:white;white-space:normal}
.work-controls .work-end button:hover{background:#f5f7fb}
.work-controls .work-end button+button{border-top:1px solid #eef1f7}
@container(max-width:390px){.work-controls .more-action span,.work-controls .mobile-choice svg{display:none}}
.work>.outline{display:none}
.preview-modal{padding:0;border:0;border-radius:22px;width:min(94vw,600px);max-width:100%;max-height:90dvh;color:#17233b;background:white;box-shadow:0 20px 60px #10254d45;overflow:hidden}
.preview-modal::backdrop{background:#0b1c42a3;backdrop-filter:blur(4px)}
.preview-modal .outline{margin:0;padding:14px;box-shadow:none;display:flex;flex-direction:column;max-height:88dvh}
.preview-modal .tabs{flex:none;align-items:center}
.preview-modal .tabs button{padding-inline:6px}
.preview-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:12px}
.preview-heading h2{margin:0}
.close-preview{flex:none;width:44px;height:44px;display:grid;place-items:center;background:#f1f4fa}
.close-preview svg{width:22px;height:22px}
.preview-modal .tabs button{align-self:stretch}
.preview-modal .preview-body{overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin}
.preview-modal .outline h3{margin-top:4px}
.work>.outline .preview-heading{display:none}
@container(max-width:500px){
 .work-controls{padding-inline:8px;gap:6px}
 .work-controls>div{gap:6px}
 .work-controls button{padding:7px 8px;font-size:13px}
 .work-controls .step-actions button{font-size:14px}

 .training-content{padding-top:12px}
 .training-content header{margin-bottom:12px}
 .training-content .hero{padding:18px}
}
@container(min-width:920px){
 .training-content,.work-controls{max-width:1380px;padding-inline:3.4%}
 .training-content{padding-top:22px}
 .work>.outline{display:block}
 .training-scroll{scrollbar-gutter:stable}
 .work-controls{grid-template-columns:minmax(280px,34%) minmax(295px,1fr);padding-block:12px calc(12px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0;gap:14px}
 .work-controls .mobile-choice{display:none}
 .work-controls button{min-height:48px}
 .work-controls .cta{min-width:130px}
 .work .preview-body{min-height:0;max-height:calc(100dvh - 222px)}
}
@media(max-height:500px){
 .work-controls{gap:4px;padding-block:4px}
 .work-controls button{min-height:36px;font-size:12px;padding:5px 7px}
 @container(min-width:590px) and (max-width:919px){.work-controls{grid-template-columns:1fr 1fr}}
}
`;
const setLabels = {
  pl: "Minutnik|Stoper|Pomiń serię|Pomiń pozostałe i zakończ|Częściowe|Pominięte serie|Wykonane serie|Czas minął|Od nowa|Pominięto|Strona",
  en: "Countdown|Stopwatch|Skip set|Skip remaining sets and finish|Partial|Skipped sets|Completed sets|Time up|Reset|Skipped|Side",
  de: "Countdown|Stoppuhr|Satz auslassen|Rest überspringen und beenden|Teilweise|Ausgelassene Sätze|Erledigte Sätze|Zeit abgelaufen|Zurücksetzen|Ausgelassen|Seite",
  es: "Temporizador|Cronómetro|Saltar serie|Saltar el resto y terminar|Parciales|Series omitidas|Series completadas|Tiempo agotado|Reiniciar|Omitido|Lado",
  fr: "Minuteur|Chronomètre|Passer la série|Passer le reste et terminer|Partiel|Séries sautées|Séries réalisées|Temps écoulé|Réinitialiser|Ignoré|Côté",
  it: "Timer|Cronometro|Salta serie|Salta il resto e termina|Parziali|Serie saltate|Serie completate|Tempo scaduto|Azzera|Saltato|Lato",
  pt: "Temporizador|Cronómetro|Saltar série|Saltar restantes e terminar|Parciais|Séries ignoradas|Séries concluídas|Tempo esgotado|Reiniciar|Ignorado|Lado",
};
function targetSeconds(text) {
  const value = text.toLowerCase().trim();
  const clock = value.match(/^(\d{1,3}):([0-5]\d)$/);
  if (clock) return Number(clock[1]) * 60 + Number(clock[2]);
  const m = value.match(
    /^(?:(\d{1,3}(?:[.,]\d+)?)\s*(?:min(?:ut(?:a|y|e|es|en|i|o|os)?)?|m)\.?\s*)?(?:(\d{1,4})\s*(?:s|sek(?:und(?:a|y|e|en)?)?|sec(?:ond(?:s|i|es|e|o)?)?|seg(?:undos?)?)\.?)?$/,
  );
  return m
    ? Math.round(
        Number((m[1] || "0").replace(",", ".")) * 60 + Number(m[2] || 0),
      )
    : 0;
}
function setTiming(text) {
  const side = text.match(
    /^(.+?)\s+(?:na stronę|w każdą stronę|na nogę|per side|each side|pro seite|por lado|par côté|per lato)$/i,
  );
  if (side) {
    const half = targetSeconds(side[1]);
    return { target: half * 2, half };
  }
  const range = text.match(/^(\d+)\s*[-–—]\s*(\d+)\s*([^\d]+)$/);
  if (range) {
    const min = targetSeconds(range[1] + range[3]),
      target = targetSeconds(range[2] + range[3]);
    if (min > 0 && target > min) return { target, min };
  }
  return { target: targetSeconds(text) };
}
const alarmText = {
  pl: "Alarm po zakończeniu minutnika|Odsłuchaj|Zmień czas serii|Skróć/Wydłuż|Tylko w tej serii. Na czas edycji minutnik jest wstrzymany.|Dźwięk niedostępny. Sprawdź ustawienia przeglądarki.",
  en: "Alarm when countdown ends|Preview|Adjust set time|Shorten/Extend|Only for this set. Countdown paused while editing.|Sound unavailable. Check your browser settings.",
  de: "Alarm bei Timerende|Anhören|Satzzeit ändern|Kürzen/Verlängern|Nur für diesen Satz. Timer während der Bearbeitung pausiert.|Ton nicht verfügbar. Browsereinstellungen prüfen.",
  es: "Alarma al terminar|Escuchar|Ajustar duración|Acortar/Ampliar|Solo esta serie. Temporizador en pausa durante la edición.|Audio no disponible. Revisa el navegador.",
  fr: "Alarme de fin du minuteur|Écouter|Durée de la série|Raccourcir/Prolonger|Pour cette série uniquement. Minuteur en pause pendant la modification.|Son indisponible. Vérifiez le navigateur.",
  it: "Allarme a fine timer|Ascolta|Durata della serie|Accorcia/Prolunga|Solo questa serie. Timer in pausa durante la modifica.|Audio non disponibile. Controlla il browser.",
  pt: "Alarme no fim do temporizador|Ouvir|Ajustar duração|Encurtar/Prolongar|Só nesta série. Temporizador em pausa durante a edição.|Som indisponível. Verifica o navegador.",
};
const soundLabels = {
  pl: "Dźwięk alarmu|Trzy sygnały|Dzwonek|Puls|Syrena|Ponów alarm",
  en: "Alarm sound|Three beeps|Chime|Pulse|Siren|Retry alarm",
  de: "Alarmton|Drei Pieptöne|Glocke|Puls|Sirene|Alarm erneut abspielen",
  es: "Sonido de alarma|Tres pitidos|Campana|Pulso|Sirena|Reintentar alarma",
  fr: "Son de l’alarme|Trois bips|Carillon|Pulsation|Sirène|Réessayer l’alarme",
  it: "Suono della sveglia|Tre bip|Campanello|Impulso|Sirena|Riprova allarme",
  pt: "Som do alarme|Três sinais|Campainha|Pulso|Sirene|Repetir alarme",
};
const alarmSounds = {
  beep: { tones: [880, 880, 880], gap: 0.28, length: 0.21 },
  chime: { tones: [660, 1320], gap: 0.24, length: 1.1 },
  pulse: { tones: Array(6).fill(440), gap: 0.15, length: 0.13, wave: "triangle" },
  siren: { tones: [980, 620, 980, 620], gap: 0.32, length: 0.44 },
};
function timerAudio() {
  let ctx;
  async function prepare() {
    let timeout;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!ctx || ctx.state === "closed") ctx = new Audio();
      if (ctx.state !== "running") {
        // Start a source within the tap, before yielding to Safari's resume().
        const source = ctx.createBufferSource();
        source.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        source.connect(ctx.destination);
        source.start();
        await Promise.race([
          ctx.resume(),
          new Promise(resolve => { timeout = setTimeout(resolve, 1500); }),
        ]);
      }
      return ctx.state === "running";
    } catch {
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }
  async function play(key, current = () => true) {
    if (!(await prepare()) || !current()) return false;
    const { tones, gap, length, wave } =
      Object.hasOwn(alarmSounds, key) ? alarmSounds[key] : alarmSounds.beep;
    try {
      const now = ctx.currentTime;
      tones.forEach((frequency, index) => {
        const start = now + index * gap,
          osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.type = wave || "sine";
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.17, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + length + 0.01);
      });
      return true;
    } catch {
      return false;
    }
  }
  return { prepare, play, close: () => ctx?.close().catch(() => {}) };
}
function timerTarget(s) {
  const { target, half, min } = setTiming(s.steps[s.index].reps);
  return {
    target: target ? Math.max(half ? 2 : 1, target + (s.extra || 0)) : 0,
    split: half
      ? Math.max(
          1,
          Math.min(target + (s.extra || 0) - 1, half + (s.firstExtra || 0)),
        )
      : 0,
    min,
  };
}
function adjustSet(s, delta) {
  const { target } = timerTarget(s);
  if (!target || !Number.isInteger(delta) || !delta) return;
  const { side, value } = setTime(s);
  if (delta < 0 && value + delta < 1) return;
  s.setMs = Math.min(s.setMs, target * 1000);
  if (side === 1) s.firstExtra = (s.firstExtra || 0) + delta;
  s.extra = (s.extra || 0) + delta;
  s.sounded = false;
}
function editTimer(root, s, labels, t, render) {
  const dialog = document.createElement("dialog");
  const paused = s.hold;
  if (!paused) s.setMs += Date.now() - s.setStart;
  s.hold = true;
  const { value } = setTime(s);
  let extra = 30,
    sign = 1;
  const [shorter, longer] = labels[3].split("/");
  dialog.className = "timer-editor";
  dialog.setAttribute("aria-label", labels[2]);
  dialog.innerHTML = `<h2>${labels[2]}</h2><small>${esc(s.steps[s.index].name)}</small>
 <div class="timer-mode"><button data-sign="-1" ${value < 2 ? "disabled" : ""}>${shorter}</button><button data-sign="1">${longer}</button></div>
 <div class="time-preview"><div class="row spread"><button type="button" data-plus="-5">−5 s</button><output></output><button type="button" data-plus="5">+5 s</button></div><b></b></div>
 <div class="quick">${list([15, 30, 60, 120], (n) => `<button type="button" data-time="${n}">+${n < 60 ? n + " s" : n / 60 + " min"}</button>`)}</div>
 <p><small>${labels[4]}</small></p><div class="row"><button class="grow" data-cancel>${t[41]}</button><button class="grow cta" data-apply></button></div>`;
  root.append(dialog);
  const update = () => {
    const limit = sign < 0 ? value - 1 : 3600;
    const prefix = sign < 0 ? "−" : "+";
    extra = Math.max(1, Math.min(extra, limit));
    dialog.querySelector("output").textContent = prefix + duration(extra);
    dialog.querySelector("b").textContent =
      duration(value) + " → " + duration(value + sign * extra);
    dialog.querySelector("[data-apply]").textContent =
      (sign < 0 ? shorter : longer) + " " + duration(extra);
    for (const b of dialog.querySelectorAll("[data-sign]"))
      b.setAttribute("aria-pressed", Number(b.dataset.sign) === sign);
    for (const b of dialog.querySelectorAll("[data-time]")) {
      const n = Number(b.dataset.time);
      b.disabled = n > limit;
      b.setAttribute("aria-pressed", n === extra);
      b.textContent = prefix + (n < 60 ? n + " s" : n / 60 + " min");
    }
    for (const button of dialog.querySelectorAll("[data-plus]")) {
      const n = Number(button.dataset.plus);
      const next = Math.max(1, Math.min(limit, extra + n));
      button.disabled = next === extra;
      button.textContent =
        (n < 0 ? "−" : "+") + (Math.abs(next - extra) || 5) + " s";
    }
  };
  function finish(apply) {
    if (apply) adjustSet(s, sign * extra);
    s.hold = paused;
    s.setStart = Date.now();
    dialog.close();
    dialog.remove();
    render();
    root.querySelector(".extend")?.focus({ preventScroll: true });
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    finish(false);
  };
  dialog.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-apply")) return finish(true);
    if (b.hasAttribute("data-cancel")) return finish(false);
    if (b.dataset.sign) {
      sign = Number(b.dataset.sign);
      update();
      return;
    }
    extra = b.dataset.time
      ? Number(b.dataset.time)
      : extra + Number(b.dataset.plus);
    update();
  };
  update();
  dialog.showModal();
}

function setTime(s, now = Date.now()) {
  const ms = s.setMs + (s.start && !s.hold ? now - s.setStart : 0);
  const { target, split, min } = timerTarget(s);
  const sec = Math.max(0, Math.floor(ms / 1000)),
    left = target ? Math.max(0, target - sec) : sec;
  return {
    progress: Math.max(0, Math.min(ms / 1000, target)),
    value: split && sec < split ? split - sec : left,
    expired: !!target && left === 0,
    side: split ? (sec >= split ? 2 : 1) : 0,
    minimum: !!min && sec >= min,
  };
}
const estimateLabels = {
  pl: "Czas sekcji|Minimum|Średnia|Maksimum|Więcej niż|Czas obliczamy z pełnych wykonań sekcji. Gdy dostępne są tylko częściowe, znak > oznacza czas niepełnej sekcji.|Brak pomiarów",
  en: "Section time|Minimum|Average|Maximum|More than|Uses complete sections. If only partial records exist, > marks the time of a partial section.|No measurements",
  de: "Abschnittszeit|Minimum|Durchschnitt|Maximum|Mehr als|Berechnet aus vollständigen Abschnitten. Bei ausschließlich unvollständigen Daten zeigt > die Teilzeit.|Keine Messungen",
  es: "Duración de sección|Mínimo|Promedio|Máximo|Más de|Se usan secciones completas. Si solo hay registros parciales, > indica el tiempo parcial.|Sin mediciones",
  fr: "Durée de la section|Minimum|Moyenne|Maximum|Plus de|Calcul sur les sections complètes. Si toutes sont partielles, > indique la durée partielle.|Aucune mesure",
  it: "Durata sezione|Minimo|Media|Massimo|Più di|Si usano sezioni complete. Se sono tutte parziali, > indica il tempo parziale.|Nessuna misurazione",
  pt: "Duração da secção|Mínimo|Média|Máximo|Mais de|Usa secções completas. Se só existirem registos parciais, > indica o tempo parcial.|Sem medições",
};
const sectionKey = (v) =>
  JSON.stringify([v.section, v.name, v.rows.map((row) => row.slice(0, 3))]);
function trackSection(s, now = Date.now()) {
  if (!s.start) return;
  const p = s.steps[s.index].p;
  s.sectionMs[p] += Math.max(0, now - s.sectionStart);
  s.sectionStart = now;
}
function recordedSections(s) {
  let offset = 0;
  return s.sections.flatMap((v, p) => {
    const size = v.rows.reduce((sum, row) => sum + row[1], 0);
    const result = s.results.slice(offset, offset + size);
    offset += size;
    const ms = s.sectionMs[p];
    if (!result.includes(1) || !(ms > 0) || p <= s.unmeasuredThrough) return [];
    return [{ key: sectionKey(v), ms, partial: result.includes(0) }];
  });
}
function estimateIndex(data) {
  const table = new Map();
  function add(key, ms, partial) {
    if (
      typeof key !== "string" ||
      !Number.isFinite(ms) ||
      ms <= 0 ||
      typeof partial !== "boolean"
    )
      return;
    let item = table.get(key);
    if (item && !item.partial && partial) return;
    if (!item || item.partial !== partial) {
      item = { partial, count: 0, sum: 0, min: Infinity, max: 0 };
      table.set(key, item);
    }
    item.count++;
    item.sum += ms;
    item.min = Math.min(item.min, ms);
    item.max = Math.max(item.max, ms);
  }
  for (const v of Object.values(data.log)) {
    if (Array.isArray(v.sectionTimes)) {
      for (const row of v.sectionTimes)
        if (row) add(row.key, row.ms, row.partial);
    } else if (
      !v.manualSets &&
      v.seconds > 0 &&
      Array.isArray(v.sets) &&
      activeLog(v)
    ) {
      // A legacy session can be timed as one section only when the entire record matches.
      const candidates = Object.values(data.items).filter(
        (item) =>
          item.name === v.title &&
          item.rows.length === v.sets.length &&
          item.rows.every(
            ([name, n], i) =>
              name === v.sets[i].name && n === v.sets[i].results.length,
          ),
      );
      if (candidates.length === 1)
        add(sectionKey(candidates[0]), v.seconds * 1000, !complete(v));
    }
  }
  return table;
}
function forecast(table, sections, mode) {
  if (!sections.length) return null;
  let ms = 0,
    partial = false;
  for (const v of sections) {
    const item = table.get(sectionKey(v));
    if (!item) return null;
    ms +=
      mode === "min"
        ? item.min
        : mode === "max"
          ? item.max
          : item.sum / item.count;
    partial ||= item.partial;
  }
  return { seconds: Math.ceil(ms / 1000), partial };
}

const volumeText = {
  pl: "Objętość treningowa|Ciężar łącznie (kg)|Powtórzenia łącznie|Wszystkie ćwiczenia|Serie z ciężarem i powtórzeniami|Brak danych o objętości|Objętość to suma iloczynów ciężaru i powtórzeń z wykonanych serii. Wpisz łączny ciężar używany w jednym powtórzeniu i liczbę powtórzeń z obu stron. Masa ciała nie jest doliczana automatycznie.|Wpisz poprawną liczbę lub zostaw puste pole.|Powtórzenia|Największy ciężar",
  en: "Training volume|Total weight (kg)|Total reps|All exercises|Sets with weight and reps|No volume data|Sum of weight × reps for completed sets. Combine both dumbbells and both sides. Body weight is not added automatically.|Enter a valid number or leave blank.|Reps|Heaviest weight",
  de: "Trainingsvolumen|Gesamtgewicht (kg)|Wiederholungen gesamt|Alle Übungen|Sätze mit Gewicht und Wiederholungen|Keine Volumendaten|Summe aus Gewicht × Wiederholungen pro ausgeführtem Satz. Beide Hanteln und Seiten zusammenzählen. Körpergewicht wird nicht automatisch addiert.|Gültige Zahl eingeben oder leer lassen.|Wiederholungen|Höchstgewicht",
  es: "Volumen de entrenamiento|Peso total (kg)|Repeticiones totales|Todos los ejercicios|Series con peso y repeticiones|Sin datos de volumen|Suma de peso × repeticiones de las series realizadas. Suma ambas mancuernas y ambos lados. El peso corporal no se añade automáticamente.|Introduce un número válido o deja en blanco.|Repeticiones|Peso máximo",
  fr: "Volume d’entraînement|Charge totale (kg)|Répétitions totales|Tous les exercices|Séries avec charge et répétitions|Aucune donnée de volume|Somme des charges × répétitions des séries réalisées. Comptez les deux haltères et les deux côtés. Le poids du corps n’est pas ajouté automatiquement.|Entrez un nombre valide ou laissez vide.|Répétitions|Charge maximale",
  it: "Volume di allenamento|Peso totale (kg)|Ripetizioni totali|Tutti gli esercizi|Serie con peso e ripetizioni|Nessun dato sul volume|Somma di peso × ripetizioni per serie completata. Somma entrambi i manubri e i lati. Il peso corporeo non viene aggiunto automaticamente.|Inserisci un numero valido o lascia vuoto.|Ripetizioni|Peso massimo",
  pt: "Volume de treino|Peso total (kg)|Repetições totais|Todos os exercícios|Séries com peso e repetições|Sem dados de volume|Soma de peso × repetições nas séries realizadas. Soma os dois halteres e os dois lados. O peso corporal não é adicionado automaticamente.|Insere um número válido ou deixa em branco.|Repetições|Peso máximo",
};
const exerciseTips = {
  pl: [
    "Ile serii wykonasz, np. 3.",
    "Cel jednej serii, np. 12, 10–12 lub 30 sek.",
    "Ciężar na ruch (kg)",
    "Powtórzenia w serii",
    "Bez obciążenia zostaw ciężar pusty. Nie doliczamy masy ciała.",
    "Jeśli mierzysz tylko czas, zostaw oba pola puste. Minutnik użyje czasu podanego wyżej.",
    "Zostaw pole powtórzeń puste, a Strivio przyjmie # na serię.",
    "Wpisz jedną liczbę, np. 10 dla zakresu 10–12. W trakcie treningu możesz ją zmienić.",
    "Jak wypełnić te pola?",
    "Podaj łączny ciężar podnoszony w jednym ruchu. Przy wyciskaniu dwóch hantli po 5 kg jednocześnie wpisz 10 kg.",
    "Policz wszystkie ruchy w jednej serii. Jeśli ćwiczysz na zmianę hantlami po 5 kg i robisz 10 ruchów każdą ręką, wpisz 5 kg i 20 powtórzeń.",
    "Przykład dla 3 serii po 10 powtórzeń z ciężarem 12,5 kg",
    "Wartości dotyczą jednej serii. Strivio uzupełni je w każdym treningu. Możesz je zmienić dla pojedynczej serii.",
    "Strivio liczy obie strony. Puste pole powtórzeń oznacza # ruchów w serii.",
    "Opcjonalne",
  ],
  en: [
    "Number of sets, e.g. 3.",
    "Per set, e.g. 12, 10–12 or 30 s.",
    "Weight per rep (kg)",
    "Reps per set",
    "Leave weight blank if unloaded. Body weight is not added.",
    "For time only, leave both fields blank. The timer uses the duration above.",
    "Leave reps blank to use # per set.",
    "Enter one number, e.g. 10 for 10–12. Adjust it during training.",
    "What should I enter?",
    "Enter all weight lifted in one rep. Pressing two 5 kg dumbbells together means 10 kg.",
    "Count both sides in one set. Alternating 5 kg curls, 10 per arm, means 5 kg and 20 reps.",
    "Example with 3 sets of 10 at 12.5 kg",
    "These defaults fill each set automatically. You can override any single set.",
    "Both sides count. Leave reps blank to use # per set.",
    "Optional",
  ],
  de: [
    "Anzahl der Sätze, z. B. 3.",
    "Je Satz, z. B. 12, 10–12 oder 30 s.",
    "Last pro Bewegung (kg)",
    "Wiederholungen je Satz",
    "Ohne Zusatzlast Gewicht leer lassen. Körpergewicht wird nicht addiert.",
    "Nur Zeit? Beide Felder leer lassen. Der Timer nutzt die Zeit oben.",
    "Leer lassen für # Wiederholungen pro Satz.",
    "Eine Zahl eingeben, z. B. 10 für 10–12. Im Training anpassbar.",
    "Was trage ich ein?",
    "Gesamtlast pro Bewegung. Zwei Hanteln à 5 kg gleichzeitig ergeben 10 kg.",
    "Beide Seiten zählen. Abwechselnd 5 kg, 10 je Arm ergibt 5 kg und 20 Wiederholungen.",
    "Beispiel mit 3 Sätzen à 10 mit 12,5 kg",
    "Vorgaben gelten für jeden Satz und sind einzeln änderbar.",
    "Beide Seiten zählen. Leer lassen für # Wiederholungen pro Satz.",
    "Optional",
  ],
  fr: [
    "Nombre de séries, par ex. 3.",
    "Par série, par ex. 12, 10–12 ou 30 s.",
    "Charge par mouvement (kg)",
    "Répétitions par série",
    "Sans charge, laissez le poids vide. Le poids du corps est exclu.",
    "Pour une durée seule, laissez les deux champs vides. Le minuteur utilise la durée ci-dessus.",
    "Laissez vide pour # répétitions par série.",
    "Entrez un nombre, par ex. 10 pour 10–12. Modifiable en séance.",
    "Que faut-il saisir ?",
    "Charge totale par mouvement. Deux haltères de 5 kg levés ensemble donnent 10 kg.",
    "Comptez les deux côtés. Avec 5 kg en alternance, 10 fois par bras, indiquez 5 kg et 20 répétitions.",
    "Exemple de 3 séries de 10 à 12,5 kg",
    "Les valeurs sont reprises pour chaque série et modifiables individuellement.",
    "Les deux côtés comptent. Laissez vide pour # répétitions par série.",
    "Facultatif",
  ],
  es: [
    "Número de series, p. ej. 3.",
    "Por serie, p. ej. 12, 10–12 o 30 s.",
    "Peso por repetición (kg)",
    "Repeticiones por serie",
    "Sin carga, deja el peso vacío. No se suma el peso corporal.",
    "Si solo mides tiempo, deja ambos campos vacíos. Se usa el tiempo de arriba.",
    "Deja vacío para usar # repeticiones por serie.",
    "Pon un número, p. ej. 10 para 10–12. Puedes cambiarlo al entrenar.",
    "¿Qué debo introducir?",
    "Carga por movimiento. Dos mancuernas de 5 kg a la vez suman 10 kg.",
    "Cuenta ambos lados. Alternando 5 kg, 10 por brazo, introduce 5 kg y 20 repeticiones.",
    "Ejemplo con 3 series de 10 a 12,5 kg",
    "Estos valores se aplican a cada serie y puedes ajustarlos por separado.",
    "Se cuentan ambos lados. Deja vacío para # repeticiones por serie.",
    "Opcional",
  ],
  it: [
    "Numero di serie, ad es. 3.",
    "Per serie, ad es. 12, 10–12 o 30 s.",
    "Peso per movimento (kg)",
    "Ripetizioni per serie",
    "Senza carico lascia vuoto il peso. Il peso corporeo è escluso.",
    "Se misuri solo il tempo lascia vuoti entrambi i campi. Vale il tempo sopra.",
    "Lascia vuoto per # ripetizioni per serie.",
    "Inserisci un numero, ad es. 10 per 10–12. Modificabile in allenamento.",
    "Cosa inserire?",
    "Carico totale per movimento. Due manubri da 5 kg insieme equivalgono a 10 kg.",
    "Conta entrambi i lati. Alternando 5 kg, 10 per braccio, inserisci 5 kg e 20 ripetizioni.",
    "Esempio con 3 serie da 10 a 12,5 kg",
    "I valori si applicano a ogni serie e sono modificabili singolarmente.",
    "Si contano entrambi i lati. Lascia vuoto per # ripetizioni per serie.",
    "Opzionale",
  ],
  pt: [
    "Número de séries, por ex. 3.",
    "Por série, por ex. 12, 10–12 ou 30 s.",
    "Peso por movimento (kg)",
    "Repetições por série",
    "Sem carga, deixa o peso vazio. O peso corporal fica excluído.",
    "Se medires só o tempo, deixa os dois campos vazios. Usa-se o tempo acima.",
    "Deixa vazio para # repetições por série.",
    "Indica um número, por ex. 10 para 10–12. Podes alterá-lo durante o treino.",
    "O que devo preencher?",
    "Carga total por movimento. Dois halteres de 5 kg juntos somam 10 kg.",
    "Conta ambos os lados. Alternando 5 kg, 10 por braço, indica 5 kg e 20 repetições.",
    "Exemplo com 3 séries de 10 a 12,5 kg",
    "Os valores aplicam-se a cada série e podem ser alterados individualmente.",
    "Contam ambos os lados. Deixa vazio para # repetições por série.",
    "Opcional",
  ],
};
function exerciseHint(text, locale) {
  const h = exerciseTips[locale],
    reps = suggestedReps(text);
  if (setTiming(text).target) return h[5];
  if (!reps) return h[7] + " " + h[4];
  return (
    h[/^\d+/.exec(text.trim())?.[0] === reps ? 6 : 13].replace("#", reps) +
    " " +
    h[4]
  );
}
function exerciseExample(locale) {
  const h = exerciseTips[locale];
  return `<details class="example"><summary>${h[8]}</summary>
 <p><b>${h[2]}</b><br>${h[9]}</p>
 <p><b>${h[3]}</b><br>${h[10]}</p>
 <p>${h[11]}<strong>3 × 10 × ${(12.5).toLocaleString(locale)} kg = 375 kg</strong></p></details>`;
}

const presetLabels = {
  pl: "Domyślnie na serię|Uzupełnij",
  en: "Defaults per set|Fill in",
  de: "Vorgaben pro Satz|Ergänzen",
  es: "Valores por serie|Completar",
  fr: "Valeurs par série|Compléter",
  it: "Valori per serie|Completa",
  pt: "Valores por série|Preencher",
};
function defaultSet(row, legacy = "") {
  return {
    kg: row[3]?.kg?.trim() || legacy,
    reps: row[3]?.reps?.trim() || suggestedReps(row[2]),
  };
}
const weightLabels = {
  pl: ["Ostatnio", "Standard", "Rekord"],
  en: ["Last", "Default", "Best"],
  de: ["Zuletzt", "Standard", "Rekord"],
  es: ["Anterior", "Por defecto", "Récord"],
  fr: ["Dernier", "Par défaut", "Record"],
  it: ["Ultimo", "Predefinito", "Record"],
  pt: ["Anterior", "Padrão", "Recorde"],
};
const weightIcons = [
  '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2"/>',
  '<path d="M6 4h12v17l-6-4-6 4z"/>',
  '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 2v5m-4 0h8"/>',
];
function weightHints(log, date, row, set) {
  let latest = "", last = null, best = null;
  for (const [day, entry] of Object.entries(log)) {
    if (day >= date) continue;
    let sameSet = null, fallback = null;
    for (const exercise of entry.sets || []) {
      if (exercise.name !== row[0]) continue;
      exercise.values?.forEach((value, index) => {
        if (exercise.results[index] !== "1" || !Number.isFinite(value?.kg)) return;
        fallback = value.kg;
        if (index + 1 === set) sameSet = value.kg;
        if (best === null || value.kg > best) best = value.kg;
      });
    }
    if (fallback !== null && day > latest) {
      latest = day;
      last = sameSet ?? fallback;
    }
  }
  return [last, amount(row[3]?.kg, true), best];
}
function plannedLoad(row, locale) {
  const preset = defaultSet(row),
    kg = amount(preset.kg, true),
    reps = amount(preset.reps, false);
  if (
    !Number.isFinite(kg) ||
    !Number.isFinite(reps) ||
    !Number.isInteger(row[1]) ||
    row[1] < 1
  )
    return "";
  return (
    new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(
      kg * reps * row[1],
    ) + " kg"
  );
}
function suggestedReps(text) {
  const m = text
    .trim()
    .match(
      /^(\d{1,5})(?:\s*(?:powt\.?|powtórzeni[ae]|powtórzeń|reps?))?(?:\s+(na nogę|na stronę|na rękę|per side|per leg|each side|pro seite|par côté|por lado|per lato))?$/i,
    );
  return m && Number(m[1]) ? String(Number(m[1]) * (m[2] ? 2 : 1)) : "";
}
function amount(text, kg) {
  const raw = String(text ?? "").trim();
  if (!raw) return null;
  if (!(kg ? /^\d{1,6}(?:[.,]\d{1,3})?$/ : /^[1-9]\d{0,5}$/).test(raw))
    return NaN;
  return Number(raw.replace(",", "."));
}
function setVolume(entry, exercise = "") {
  const out = { grams: 0, reps: 0, measured: 0, done: 0 };
  for (const row of entry?.sets || []) {
    if (exercise && row.name !== exercise) continue;
    for (let i = 0; i < row.results.length; i++) {
      if (row.results[i] !== "1") continue;
      out.done++;
      const data = row.values?.[i];
      if (!data || !Number.isInteger(data.reps) || data.reps <= 0) continue;
      out.reps += data.reps;
      if (!Number.isFinite(data.kg) || data.kg < 0) continue;
      out.measured++;
      out.grams += Math.round(data.kg * 1000) * data.reps;
    }
  }
  return out;
}
function volumeTotal(entries, exercise) {
  const total = { grams: 0, reps: 0, measured: 0, done: 0 };
  for (const [, v] of entries) {
    const values = setVolume(v, exercise);
    for (const key of Object.keys(total)) total[key] += values[key];
  }
  return total;
}

function setRecord(s) {
  let start = 0;
  return s.notes.map((note) => {
    const n = s.steps[start].count;
    const results = s.results.slice(start, start + n).join("");
    const values = Array.from(results, (bit, j) => {
      const draft = s.entries?.[start + j];
      if (!draft || bit !== "1") return null;
      return { kg: amount(draft.kg, true), reps: amount(draft.reps, false) };
    });
    start += n;
    return { name: note.name, results, values };
  });
}
function counts(v) {
  const bits = Array.isArray(v?.sets)
    ? v.sets.map((r) => r?.results).join("")
    : "";
  return { done: bits.split("1").length - 1, skip: bits.split("0").length - 1 };
}
const complete = (v) => !!v && !counts(v).skip;
const activeLog = (v) => complete(v) || counts(v).done > 0;
function badge(v, z) {
  const { done, skip } = counts(v);
  return skip
    ? `<span class="mark incomplete" title="${done ? z[4] : z[9]}">${done ? "◐" : "×"}</span>`
    : '<span class="mark checked">✓</span>';
}

const statWords = {
  pl: "Tydzień|Miesiąc|Kwartał|Rok|Cała historia|Własny zakres|Wszystkie treningi|Od|Do|Średni czas|Realizacja planu|Aktywność|Rodzaje treningów|Mapa aktywności|Bez wpisu|Pominięte|Zaplanowane|Brak treningów w tym okresie|Poprzedni okres|Ciężar|Historia planu od|Z pomiarem czasu|Wybierz prawidłowy zakres dat",
  en: "Week|Month|Quarter|Year|All time|Custom|All workouts|From|To|Average time|Plan completion|Activity|Workout types|Activity map|No entry|Missed|Planned|No workouts in this period|Previous period|Weight|Schedule tracked since|Timed|Choose a valid date range",
  de: "Woche|Monat|Quartal|Jahr|Gesamt|Zeitraum|Alle Trainings|Von|Bis|Ø Zeit|Planerfüllung|Aktivität|Trainingsarten|Aktivitätskarte|Kein Eintrag|Verpasst|Geplant|Keine Trainings im Zeitraum|Vorheriger Zeitraum|Gewicht|Plan erfasst seit|Mit Zeit|Gültigen Zeitraum wählen",
  es: "Semana|Mes|Trimestre|Año|Todo|Personalizado|Todos los entrenamientos|Desde|Hasta|Tiempo medio|Cumplimiento|Actividad|Tipos|Mapa de actividad|Sin registro|Omitido|Programado|Sin entrenamientos|Periodo anterior|Peso|Plan desde|Con tiempo|Elige fechas válidas",
  fr: "Semaine|Mois|Trimestre|Année|Tout|Personnalisé|Toutes les séances|Du|Au|Durée moyenne|Objectif|Activité|Types de séance|Carte d’activité|Sans entrée|Manqué|Prévu|Aucune séance|Période précédente|Charge|Plan suivi depuis le|Chronométrées|Choisissez des dates valides",
  it: "Settimana|Mese|Trimestre|Anno|Tutto|Intervallo|Tutti gli allenamenti|Da|A|Tempo medio|Completamento|Attività|Tipi|Mappa attività|Nessuna voce|Saltato|Previsto|Nessun allenamento|Periodo precedente|Peso|Piano dal|Con durata|Scegli date valide",
  pt: "Semana|Mês|Trimestre|Ano|Tudo|Intervalo|Todos os treinos|De|Até|Tempo médio|Cumprimento|Atividade|Tipos|Mapa de atividade|Sem registo|Perdido|Planeado|Sem treinos|Período anterior|Peso|Plano desde|Com duração|Escolhe datas válidas",
};
const localDay = (k) => new Date(k + "T12:00:00");
function scheduleHistory(data) {
  return Object.entries(data.schedules || {})
    .filter(
      ([k, v]) =>
        /^\d{4}-\d\d-\d\d$/.test(k) &&
        Array.isArray(v) &&
        v.length === 7 &&
        v.every((x) => typeof x === "string"),
    )
    .sort(([a], [b]) => a.localeCompare(b));
}
function recordSchedule(data, today) {
  const days = data.days.map((ids) =>
    [...new Set(ids.map((k) => data.items[k].name))].join(" · "),
  );
  const history = scheduleHistory(data);
  const prev = history.filter(([k]) => k <= today).at(-1);
  if (JSON.stringify(prev?.[1]) !== JSON.stringify(days))
    history.push([today, days]);
  data.schedules = Object.fromEntries(history);
}
function statBounds(mode, x, offset = 0) {
  const y = x.getFullYear(),
    m = x.getMonth();
  if (mode === 0) {
    const start = new Date(
      y,
      m,
      x.getDate() - ((x.getDay() + 6) % 7) + 7 * offset,
      12,
    );
    return [
      start,
      new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 12),
    ];
  }
  const n = [0, 1, 3, 12][mode],
    first = (Math.floor(m / n) + offset) * n;
  return [new Date(y, first, 1, 12), new Date(y, first + n, 0, 12)];
}
function editVolume({ root, entry, key, t, locale, save, render }) {
  const vt = volumeText[locale].split("|"),
    manual = !entry.sets?.length || entry.manualSets === true;
  const rows = structuredClone(entry.sets || []);
  const dialog = document.createElement("dialog");
  dialog.className = "volume-editor";
  dialog.setAttribute("aria-label", vt[0]);
  dialog.innerHTML = `<form><header><div><h2>${vt[0]}</h2><small>${key} · ${esc(entry.title)}</small></div><button type="button" aria-label="${t[41]}">×</button></header>
 <small>${vt[6]}</small><div class="records"></div>
 ${manual ? `<button type="button" class="add-set">+ ${t[43]}</button>` : ""}
 <footer class="row spread"><output></output><button class="cta" type="submit">${t[14]}</button></footer></form>`;
  root.append(dialog);
  const form = dialog.querySelector("form"),
    records = form.querySelector(".records");
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  const update = () => {
    let total = 0,
      known = false;
    for (const el of records.children) {
      const weight = amount(el.querySelector("[data-kg]").value, true),
        reps = amount(el.querySelector("[data-reps]").value, false);
      const valid = Number.isFinite(weight) && Number.isFinite(reps);
      el.querySelector(".subtotal").textContent = valid
        ? fmt.format(weight * reps) + " kg"
        : "–";
      if (valid) {
        known = true;
        total += weight * reps;
      }
    }
    form.querySelector("output").textContent = known
      ? fmt.format(total) + " kg"
      : "–";
  };
  function add(name, row, index, data) {
    const el = document.createElement("div");
    el.dataset.row = row;
    el.dataset.index = index;
    el.innerHTML = `<div class="row spread">${manual ? `<input required aria-label="${t[9]}" placeholder="${t[9]}" value="${esc(name)}" data-name><button type="button" class="danger" aria-label="${t[15]}">×</button>` : `<b>${esc(name)} · ${t[43]} ${index + 1}</b>`}<span class="subtotal"></span></div>
 <div class="row"><label>${vt[1]}<input inputmode="decimal" data-kg value="${esc(data?.kg ?? "")}"></label><label>${vt[2]}<input inputmode="numeric" data-reps value="${esc(data?.reps ?? "")}"></label></div>`;
    if (manual)
      el.querySelector("button").onclick = () => {
        el.remove();
        update();
      };
    records.append(el);
  }
  rows.forEach((r, j) => {
    const prefix = r.name + " · ";
    const oldWeight = !r.values
      ? entry.notes
          .find((n) => n.startsWith(prefix))
          ?.slice(prefix.length)
          .match(/^(\d+(?:[.,]\d+)?) kg(?: |$)/)?.[1]
      : null;
    r.values ??= Array(r.results.length).fill(null);
    Array.from(r.results).forEach((bit, i) => {
      if (bit === "1") add(r.name, j, i, r.values[i] ?? { kg: oldWeight });
    });
  });
  if (manual) {
    if (!records.children.length) add("", 0, 0);
    form.querySelector(".add-set").onclick = () => {
      add(records.lastChild?.querySelector("[data-name]").value || "", 0, 0);
      records.lastChild.querySelector("[data-kg]").focus();
      update();
    };
  }
  const close = () => {
    dialog.close();
    dialog.remove();
  };
  dialog.onclose = () => dialog.remove();
  form.querySelector("header button").onclick = close;
  form.oninput = (e) => {
    e.target.setCustomValidity("");
    update();
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const manualRows = [];
    for (const el of records.children) {
      const values = {};
      for (const prop of ["kg", "reps"]) {
        const input = el.querySelector("[data-" + prop + "]");
        values[prop] = amount(input.value, prop === "kg");
        if (Number.isNaN(values[prop])) {
          input.setCustomValidity(vt[7]);
          input.reportValidity();
          return;
        }
      }
      if (manual) {
        const name = el.querySelector("[data-name]");
        if (!name.value.trim()) {
          name.setCustomValidity(t[9]);
          name.reportValidity();
          return;
        }
        manualRows.push({
          name: name.value.trim(),
          results: "1",
          values: [values],
        });
      } else rows[el.dataset.row].values[el.dataset.index] = values;
    }
    const old = entry.sets,
      oldManual = entry.manualSets;
    if (manual) {
      entry.manualSets = true;
      entry.sets = manualRows.length ? manualRows : undefined;
    } else entry.sets = rows;
    form.inert = true;
    if (await save()) {
      close();
      render();
    } else {
      entry.sets = old;
      entry.manualSets = oldManual;
      form.inert = false;
    }
  };
  update();
  dialog.showModal();
}

function statView({
  root,
  save,
  owner,
  d,
  s,
  t,
  locale,
  btn,
  render,
  fmt,
  shift,
  weekday,
}) {
  const vt = volumeText[locale].split("|"),
    number = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }),
    kg = (grams) => number.format(grams / 1000) + " kg";
  const z = setLabels[locale].split("|");
  const w = statWords[locale].split("|"),
    today = stamp(new Date()),
    all = Object.entries(d.log).sort(([a], [b]) => a.localeCompare(b)),
    history = scheduleHistory(d);
  const types = [
    ...new Set([
      ...all.map(([, v]) => v.title),
      ...history.flatMap(([, v]) => v),
    ]),
  ]
    .filter(Boolean)
    .sort();
  const select = (key, values, value, label) =>
    `<select aria-label="${esc(label)}" data-stat="${key}">${list(values, ([k, name]) => `<option value="${esc(k)}" ${k === value ? "selected" : ""}>${esc(name)}</option>`)}</select>`;
  const mode = s.mode,
    anchor = localDay(s.anchor),
    range =
      mode < 4
        ? statBounds(mode, anchor).map(stamp)
        : mode === 4
          ? [
              [today, all[0]?.[0], history[0]?.[0]].filter(Boolean).sort()[0],
              [today, all.at(-1)?.[0]].sort().at(-1) || today,
            ]
          : [s.from, s.to];
  const [a, b] = range,
    start = localDay(a),
    end = localDay(b);
  const short = (x) => fmt(x, { day: "numeric", month: "short" }),
    month = (x) => fmt(x, { month: "short" });
  const move = (n) => {
    s.anchor = stamp(statBounds(mode, anchor, n)[0]);
    render();
  };
  let html = `<div class="stats"><div class="row spread"><h1>${t[2]}</h1>${owner}</div><section class="sf">${select(
    "mode",
    w.slice(0, 6).map((x, i) => [i, x]),
    mode,
    t[2],
  )}
 ${
   mode < 4
     ? `<div class="row spread">${btn("‹", () => move(-1), "", start.getFullYear() <= 1000, w[18])}<b>${mode === 3 ? a.slice(0, 4) : mode === 1 ? fmt(start, { month: "long", year: "numeric" }) : short(start) + " – " + short(end) + " " + b.slice(0, 4)}</b>${btn("›", () => move(1), "", b >= today)}${btn(
         "↺",
         () => {
           s.anchor = today;
           render();
         },
         "",
         false,
         t[32],
       )}</div>`
     : mode === 5
       ? `<div class="row">${list(["from", "to"], (key, i) => `<label>${w[7 + i]}<input type="date" data-stat="${key}" value="${esc(s[key])}"></label>`)}</div>`
       : `<b>${a} – ${b}</b>`
 }
 ${select("type", [["", w[6]], ...types.map((x) => [x, x])], s.type, w[6])}</section>`;
  if (
    end.getFullYear() - start.getFullYear() > 100 ||
    !(start <= end) ||
    a.length !== 10 ||
    b.length !== 10
  )
    return html + "<section>" + w[22] + "</section></div>";
  const matches = ([k, v]) => !s.type || v.title === s.type;
  const logs = all.filter((x) => matches(x) && x[0] >= a && x[0] <= b),
    byDay = new Map(logs);
  const active = logs.filter(([, v]) => activeLog(v)),
    full = active.filter(([, v]) => complete(v)).length;
  const totals = logs.reduce(
    (acc, [, v]) => {
      const c = counts(v);
      acc.done += c.done;
      acc.skip += c.skip;
      return acc;
    },
    { done: 0, skip: 0 },
  );
  const exercises = [
    ...new Set(
      active.flatMap(([, v]) =>
        (v.sets || [])
          .filter((r) => r.results.includes("1"))
          .map((r) => r.name),
      ),
    ),
  ].sort();
  const exercise = exercises.includes(s.volumeExercise) ? s.volumeExercise : "";
  const volume = volumeTotal(active, exercise);
  const timed = active.filter(([, v]) => v.seconds > 0),
    seconds = timed.reduce((n, [, v]) => n + v.seconds, 0);
  const time = (n) =>
    n >= 3600
      ? Math.floor(n / 3600) + " h " + pad(Math.floor(n / 60) % 60) + " min"
      : duration(n);
  const days = Math.round((end - start) / 86400000) + 1;
  const [pa, pb] =
    mode < 4
      ? statBounds(mode, anchor, -1).map(stamp)
      : [stamp(shift(start, -days)), stamp(shift(start, -1))];
  const prev = all.filter(
    (x) => matches(x) && complete(x[1]) && x[0] >= pa && x[0] <= pb,
  ).length;
  const previousVolume = volumeTotal(
    all.filter((x) => matches(x) && x[0] >= pa && x[0] <= pb),
    exercise,
  );
  let total = 0,
    done = 0,
    idx = -1;
  const months = new Map(),
    groups = new Map(),
    loads = new Map();
  const bucket = (x) =>
    days <= 31
      ? stamp(x)
      : days <= 100
        ? stamp(shift(x, -weekday(x)))
        : days <= 730
          ? stamp(x).slice(0, 7)
          : stamp(x).slice(0, 4);
  // Aggregate long ranges by year, keeping the calendar bounded.
  const first = history[0]?.[0];
  for (let x = start; x <= end; x = shift(x, 1)) {
    const k = stamp(x),
      entry = byDay.get(k),
      group = bucket(x);
    if (!groups.has(group))
      groups.set(group, { x, count: 0, seconds: 0, grams: 0, measured: 0 });
    const g = groups.get(group);
    if (activeLog(entry)) {
      g.count++;
      g.seconds += entry.seconds;
      const sample = setVolume(entry, exercise);
      g.grams += sample.grams;
      g.measured += sample.measured;
    }
    while (history[idx + 1]?.[0] <= k) idx++;
    const plan = history[idx]?.[1][weekday(x)],
      required = plan && (!s.type || plan === s.type);
    if (required && k <= today) {
      total++;
      if (complete(entry)) done++;
    }
    if (days <= 731) {
      const m = k.slice(0, 7);
      if (!months.has(m)) months.set(m, { x, cells: [] });
      const state = entry
        ? complete(entry)
          ? "hit"
          : activeLog(entry)
            ? "partial"
            : "miss"
        : required
          ? k < today
            ? "miss"
            : "due"
          : "";
      months
        .get(m)
        .cells.push(
          `<i class="${state}" title="${k} · ${esc(entry?.title || (required ? plan : w[14]))}"></i>`,
        );
    }
  }
  const pct = total ? Math.round((done / total) * 100) : 0;
  html += `<div class="hero metrics"><div><small>${t[25]}</small><strong>${full}</strong>${mode !== 4 ? `<small>${w[18]} · ${prev}</small>` : ""}</div><div><small>${t[42]}</small><strong>${time(seconds)}</strong><small>${w[21]} · ${timed.length}</small></div><div><small>${w[9]}</small><strong>${timed.length ? time(Math.round(seconds / timed.length)) : "–"}</strong></div><div class="row"><div class="ring" style="--pct:${pct}%"><b>${total ? pct + "%" : "–"}</b></div><div><small>${w[10]}</small><b>${done} / ${total}</b></div></div></div>
 ${first && first > a ? `<small>${w[20]} ${first}</small>` : ""}`;
  html += `<section class="setinfo"><div>${z[4]}<b>${active.length - full}</b></div><div>${z[9]}<b>${logs.length - active.length}</b></div><div>${z[6]}<b>${totals.done + totals.skip ? totals.done + " / " + (totals.done + totals.skip) : "–"}</b></div><div>${z[5]}<b>${totals.done + totals.skip ? totals.skip : "–"}</b></div></section>`;
  const rows = [...groups.values()],
    max = Math.max(1, ...rows.map((g) => (s.time ? g.seconds : g.count)));
  const maxGrams = Math.max(1, ...rows.map((g) => g.grams));
  const compact = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const axis = (x) =>
    days <= 31
      ? x.getDate()
      : days <= 100
        ? short(x)
        : days <= 730
          ? `<span>${month(x)}</span><em>${x.getMonth() + 1}</em>`
          : x.getFullYear();
  html += `<section class="volume"><div class="row spread"><h2>${vt[0]}</h2>${select("volumeExercise", [["", vt[3]], ...exercises.map((name) => [name, name])], exercise, vt[3])}</div>
 <div class="setinfo"><div><strong>${volume.measured ? kg(volume.grams) : "–"}</strong>${mode !== 4 && previousVolume.measured ? `<small>${w[18]} · ${kg(previousVolume.grams)}</small>` : ""}</div>
 <div>${vt[8]}<b>${volume.reps ? number.format(volume.reps) : "–"}</b></div><div>${vt[4]}<b>${volume.measured} / ${volume.done}</b></div></div>
 ${volume.measured ? `<div class="plot"><div class="bars ${mode === 3 ? "annual" : ""}" style="min-width:${mode === 3 ? 0 : rows.length * 35}px">${list(rows, (g) => `<div title="${short(g.x)} · ${g.measured ? kg(g.grams) : "–"}"><small>${g.measured ? compact.format(g.grams / 1000) : ""}</small><i style="height:${g.grams ? Math.max(3, (132 * g.grams) / maxGrams) : 3}px"></i><small>${axis(g.x)}</small></div>`)}</div></div>` : `<p>${vt[5]}</p>`}
 <small>${vt[6]}</small></section>`;
  const ordered = new Map();
  for (const [k, v] of active) {
    const item = ordered.get(v.title) || { count: 0 };
    item.count++;
    item.icon = symbol(v.icon);
    ordered.set(v.title, item);
    if (v.sets?.some((r) => r.values)) {
      const peaks = new Map();
      for (const row of v.sets)
        row.values?.forEach((value, i) => {
          if (row.results[i] === "1" && Number.isFinite(value?.kg))
            peaks.set(row.name, Math.max(value.kg, peaks.get(row.name) || 0));
        });
      for (const [name, value] of peaks) {
        if (!loads.has(name)) loads.set(name, []);
        loads.get(name).push([k, value]);
      }
      continue;
    }
    for (const note of v.notes) {
      const match = note.match(/^(.+) · (\d+(?:[.,]\d+)?) kg(?: |$)/);
      if (!match) continue;
      const kg = Number(match[2].replace(",", "."));
      if (!Number.isFinite(kg)) continue;
      if (!loads.has(match[1])) loads.set(match[1], []);
      loads.get(match[1]).push([k, kg]);
    }
  }
  html += `<div class="charts"><section><div class="row spread"><h2>${w[11]}</h2>${btn(
    s.time ? t[42] + " · min" : t[27],
    () => {
      s.time = !s.time;
      render();
    },
    "metric-toggle",
  )}</div>
 <div class="plot"><div class="bars ${mode === 3 ? "annual" : ""}" style="min-width:${mode === 3 ? 0 : rows.length * 35}px">${list(
   rows,
   (g) => {
     const n = s.time ? g.seconds : g.count;
     return `<div title="${short(g.x)} · ${s.time ? time(n) : n}"><small>${n ? (s.time ? Math.round(n / 60) || "<1" : n) : ""}</small><i style="height:${n ? Math.max(3, (132 * n) / max) : 3}px"></i><small>${axis(g.x)}</small></div>`;
   },
 )}</div></div></section><section><h2>${w[12]}</h2>${
   list(
     [...ordered].sort((a, b) => b[1].count - a[1].count),
     ([name, v], i) =>
       `<div class="split"><div class="row spread"><b>${v.icon} ${esc(name)}</b><b>${v.count}</b></div><div><i style="width:${(100 * v.count) / active.length}%;background:${["#315be0", "#078a79", "#8a62ce", "#ee9847"][i % 4]}"></i></div></div>`,
   ) || w[17]
 }</section></div>`;
  if (months.size)
    html += `<section><h2>${w[13]}</h2><div class="legend">${list(["hit", "miss", "due", "", "partial"], (c, i) => `<span><i class="${c}"></i> ${[t[25], w[15], w[16], w[14], z[4]][i]}</span>`)}</div><div class="maps">${list([...months.values()], ({ x, cells }) => `<div><b>${month(x)} ${x.getFullYear()}</b><div style="--skip:${weekday(x) + 1}">${cells.join("")}</div></div>`)}</div></section>`;
  if (loads.size) {
    const key = loads.has(s.exercise) ? s.exercise : loads.keys().next().value,
      points = loads.get(key),
      values = points.map((p) => p[1]),
      low = Math.min(...values),
      high = Math.max(...values);
    const coords = points.map(([, v], i) => [
      points.length === 1 ? 300 : 10 + (580 * i) / (points.length - 1),
      high === low ? 70 : 130 - (120 * (v - low)) / (high - low),
    ]);
    html += `<section><div class="row spread"><h2>${vt[9]}</h2>${select(
      "exercise",
      [...loads.keys()].map((x) => [x, x]),
      key,
      w[19],
    )}</div><svg viewBox="0 0 600 145" width="100%"><polyline points="${coords.join(" ")}" fill="none" stroke="#2456da" stroke-width="3"/>${list(coords, ([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="#078a79"><title>${points[i].join(" · ")} kg</title></circle>`)}</svg><div class="row spread"><small>${points[0].join(" · ")} kg</small><b>Max ${high} kg</b><small>${points.at(-1).join(" · ")} kg</small></div></section>`;
  }
  return (
    html +
    `<h2>${t[34]}</h2><div class="log-grid">${
      list(
        logs.reverse(),
        ([k, v]) =>
          `<section><small>${k} · ${v.seconds ? time(v.seconds) : "–"}</small><h3>${badge(v, z)} ${symbol(v.icon)} ${esc(v.title)}</h3>${setVolume(v).measured ? `<b class="tonnage">${vt[0]} · ${kg(setVolume(v).grams)}</b>` : ""}${
            v.sets
              ? `<details><summary>${z[6]} · ${counts(v).done}/${counts(v).done + counts(v).skip}</summary>${list(
                  v.sets,
                  (r) =>
                    `<p>${esc(r.name)} · ${list([...r.results], (n, i) => {
                      if (n === "0") return "× ";
                      const data = r.values?.[i];
                      return (
                        "✓ " +
                        [
                          data?.reps != null ? number.format(data.reps) : "",
                          data?.kg != null ? kg(data.kg * 1000) : "",
                        ]
                          .filter(Boolean)
                          .join(" × ") +
                        " "
                      );
                    })}</p>`,
                )}</details>`
              : ""
          }${!v.sets?.length || counts(v).done ? btn("✎ " + (setVolume(v).measured < counts(v).done || !v.sets?.length ? presetLabels[locale].split("|")[1] + " · " : "") + vt[0], () => editVolume({ root, entry: v, key: k, t, locale, save, render }), "edit-volume") : ""}${list(v.notes, (n) => '<p class="note-text">' + esc(n) + "</p>")}</section>`,
      ) || w[17]
    }</div></div>`
  );
}
class Panel extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
  }
  set hass(h) {
    this.h = h;
    if (!this.started) {
      this.started = true;
      this.init().catch((e) => {
        this.root.textContent = e.message || String(e);
      });
    }
  }
  async init() {
    const root = this.root,
      call = (args) => this.h.callWS({ type: "strivio/plan", ...args });
    let {
      data,
      revision,
      displayName,
      accountId,
      private: restricted,
    } = await call({});
    let estimates;
    const opened = new Set();
    function rememberSections() {
      const items = root.querySelectorAll(".preview-body details[data-part]");
      if (!items.length) return;
      opened.clear();
      for (const el of items) if (el.open) opened.add(Number(el.dataset.part));
    }
    let d = data || blank(),
      page = 0,
      date = new Date(),
      draft,
      revealRow,
      key,
      session,
      preview = 1,
      filter = "",
      busy = false,
      t;
    const panel = this;
    const audio = (this.audio = timerAudio());
    const voice = (this.voice = dictationPreferences(
      accountId || this.h.user?.id,
      (enabled) => {
        if (!enabled) {
          panel.stopSpeech?.();
          root.querySelectorAll("[data-mic]").forEach((b) => b.remove());
        }
        if (page === 3 && panel.isConnected) render();
      },
    ));
    await voice.init();
    if (this.isConnected) voice.connect();
    const userName = displayName || this.h.user?.name;
    const owner = userName
      ? `<span class="owner"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>${esc(userName)}</span>`
      : "";
    if (!scheduleHistory(d).length) recordSchedule(d, stamp(new Date()));
    date.setHours(12, 0, 0, 0);
    const shift = (day, n) => {
      let x = new Date(day);
      x.setDate(x.getDate() + n);
      return x;
    };
    const weekday = (x) => (x.getDay() + 6) % 7;
    const move = (a, i, n) => {
      if (n === 0) a.splice(i, 1);
      else a.splice(i + n, 0, a.splice(i, 1)[0]);
    };
    const stats = {
      mode: 3,
      anchor: stamp(new Date()),
      from: stamp(statBounds(3, new Date())[0]),
      to: stamp(new Date()),
      type: "",
      time: false,
      exercise: "",
      volumeExercise: "",
    };
    async function save(extra = {}) {
      estimates = null;
      recordSchedule(d, stamp(new Date()));
      busy = true;
      root.querySelector("main").inert = true;
      try {
        revision = (await call({ data: d, revision, ...extra })).revision;
      } catch {
        root.querySelector("main").inert = false;
        alert(t[29]);
        return false;
      } finally {
        busy = false;
      }
      return true;
    }
    const commit = async (extra) => {
      if (await save(extra)) render();
    };
    const restore = async (file) => {
      if (!file || busy) return;
      try {
        let x = validate(JSON.parse(await file.text()));
        if (confirm(t[24] + (userName ? " · " + userName : ""))) {
          d = x;
          stats.type = "";
          stats.exercise = "";
          stats.volumeExercise = "";
          filter = "";
          session = null;
          await commit();
        }
      } catch {
        alert(t[30]);
      }
    };
    this.ondragover = (e) => e.preventDefault();
    this.ondrop = (e) => {
      e.preventDefault();
      if (page === 3) restore(e.dataTransfer.files[0]);
    };
    const elapsed = () =>
      Math.floor(
        (session.ms + (session.start ? Date.now() - session.start : 0)) / 1000,
      );
    let calendarDay = stamp(new Date());
    this.onHidden = () => {
      if (document.hidden) this.stopSpeech?.();
      else if (session?.start && d.timerAlarm === true) {
        audio.prepare();
        this.tick();
      }
    };
    this.tick = () => {
      if (calendarDay !== stamp(new Date()) && !busy) {
        const previous = calendarDay;
        calendarDay = stamp(new Date());
        if (page === 0) {
          if (stamp(date) === previous) date = new Date();
          render();
        }
      }
      let clock = root.querySelector("time");
      if (clock && session) clock.textContent = duration(elapsed());
      const display = root.querySelector(".setclock");
      if (display && session) {
        const { value, expired, side, minimum, progress } = setTime(session);
        const retry = root.querySelector(".retry-alarm");
        if (!expired && retry) retry.hidden = true;
        if (expired && !session.sounded && session.start && d.timerAlarm === true &&
            !document.hidden && !display.dataset.playing && retry?.hidden) {
          display.dataset.playing = "1";
          const current = () => display.isConnected && !document.hidden &&
            session?.start && setTime(session).expired;
          audio.play(d.alarmSound, current).then(ok => {
            delete display.dataset.playing;
            if (!current()) return;
            if (ok) session.sounded = true;
            else retry.hidden = false;
          });
        }
        const bar = display.querySelector("progress");
        if (bar) bar.value = progress;
        display.querySelector("strong").textContent = duration(value);
        display.classList.toggle("expired", expired);
        display.classList.toggle(
          "threshold",
          !expired && (side === 2 || minimum),
        );
        const label = display.querySelector("small");
        const message = expired
          ? display.dataset.end
          : side
            ? display.dataset.side + " " + side + "/2"
            : minimum
              ? "✓ min"
              : display.dataset.label;
        if (label.textContent !== message) label.textContent = message;
      }
    };
    function focusExercise() {
      const area = root.querySelector(".preview-body"),
        current = area?.querySelector(".current");
      if (preview === 0 || !current || area.scrollHeight <= area.clientHeight)
        return;
      const offset =
        current.getBoundingClientRect().top - area.getBoundingClientRect().top;
      area.scrollTop += offset - area.clientHeight / 3;
    }
    function render() {
      if (page === 5) rememberSections();
      const lastScroll = root.querySelector(".training-scroll");
      const scrollY =
        lastScroll?.dataset.step === String(session?.index)
          ? lastScroll.scrollTop
          : 0;
      panel.stopSpeech?.();
      if (d.paused && (!validPause(d.paused) || d.log[d.paused.id]))
        delete d.paused;
      let actions = [],
        fields = [];
      const btn = (label, fn, cls = "", disabled = false, title = "") =>
        `<button type="button" class="${cls}" data-a="${actions.push(fn) - 1}" ${disabled ? "disabled" : ""} title="${esc(title)}">${label}</button>`;
      const field = (label, value, fn, type = "text", tip = "") =>
        `<label>${label}<input data-f="${fields.push(fn) - 1}" type="${type}" value="${esc(value)}" ${type === "number" ? 'min="1" max="100"' : ""}>${tip ? `<small>${tip}</small>` : ""}</label>`;
      const lang = d.lang || panel.h.language?.slice(0, 2) || "en";
      t = (Object.hasOwn(words, lang) ? words[lang] : words.en).split("|");
      const locale = Object.hasOwn(words, lang) ? lang : "en",
        l = extraLabels[locale],
        z = setLabels[locale].split("|");
      const fmt = (x, options) =>
        x.toLocaleDateString(Object.hasOwn(words, lang) ? lang : "en", options);
      const day = weekday(date),
        id = stamp(date),
        week = Array.from({ length: 7 }, (_, i) => shift(date, i - day)),
        plan = d.days[day],
        done = d.log[id];
      const title = (ids) =>
        [...new Set(ids.map((k) => d.items[k].name))].join(" · ");
      const entries = Object.entries(d.items);
      const go = (p) => {
        page = p;
        render();
        panel.scrollTop = 0;
      };
      const edit = (k, copy = false) => {
        draft = k
          ? structuredClone(d.items[k])
          : { section: filter, name: "", rows: [["", 1, ""]] };
        revealRow = k ? null : draft.rows[0];
        key = copy ? null : k;
        go(4);
      };
      const controls = (a, i, persist) =>
        list([-1, 1, 0], (n) =>
          btn(
            n === 0 ? "×" : n < 0 ? "↑" : "↓",
            () => {
              move(a, i, n);
              persist ? commit() : render();
            },
            n ? "" : "danger",
            i + n < 0 || i + n >= a.length,
            n ? "" : t[15],
          ),
        );
      const rows = (item) =>
        list(
          item.rows,
          ([name, s, r, preset], i) =>
            `<div class="row line"><small>${pad(i + 1)}</small><div class="grow">${esc(name)}${preset?.kg ? `<br><small>${esc(preset.kg)} kg${plannedLoad(item.rows[i], locale) ? " · Σ " + plannedLoad(item.rows[i], locale) : ""}</small>` : ""}</div><b>${s} × ${esc(r)}</b></div>`,
        );
      const iconLabel = {
        pl: "Ikona",
        en: "Icon",
        de: "Symbol",
        es: "Icono",
        it: "Icona",
        fr: "Icône",
        pt: "Ícone",
      }[locale];
      const et = estimateLabels[locale].split("|"),
        modes = ["min", "avg", "max"],
        mode = modes.includes(d.estimateMode) ? d.estimateMode : "avg";
      const eta = (sections, placeholder = false) => {
        const value = forecast(
          (estimates ??= estimateIndex(d)),
          sections,
          mode,
        );
        if (!value) return placeholder ? `<small> · ${et[6]}</small>` : "";
        const label = et[modes.indexOf(mode) + 1];
        return `<span class="eta ${value.partial ? "lower" : ""}" title="${value.partial ? et[4] + " · " : ""}${label}">◷ ${label} ${value.partial ? "&gt; " : ""}${duration(value.seconds)}</span>`;
      };
      const dayIcon = (i) =>
        symbol(d.icons?.[i]) ||
        d.days[i].map((k) => symbol(d.items[k].icon)).find(Boolean) ||
        "";
      const picker = (value, select) =>
        `<div class="symbols">${list(symbols, (choice) => btn(choice || "×", () => select(choice), choice === value ? "selected" : "", false, choice || t[15]))}</div>`;
      const workoutTitle = (sections) =>
        [...new Set(sections.map((v) => v.name))].join(" · ");
      const finish = async (s) => {
        if (s) trackSection(s);
        const sets = s ? setRecord(s) : null;
        d.log[id] = {
          icon: s ? symbol(s.icon) : dayIcon(day),
          title: s ? workoutTitle(s.sections) : title(plan),
          ...(s ? { sets, sectionTimes: recordedSections(s) } : {}),
          seconds: s && s.results.includes(1) ? elapsed() : 0,
          notes: s
            ? s.notes.filter((n) => n.text).map((n) => n.name + " · " + n.text)
            : [],
        };
        if (s?.summary?.trim())
          d.log[id].notes.push(speechText[locale][6] + " · " + s.summary);
        const oldPause = d.paused;
        if (s) delete d.paused;
        if (!(await save())) {
          delete d.log[id];
          d.paused = oldPause;
          return;
        }
        session = null;
        go(0);
      };
      const resume = (s) => {
        if (d.timerAlarm === true) audio.prepare();
        if (!validPause(s)) {
          render();
          return;
        }
        date = new Date(s.id + "T12:00:00");
        const copy = structuredClone(s);
        const measured =
          Array.isArray(copy.sectionMs) &&
          copy.sectionMs.length === copy.sections.length &&
          copy.sectionMs.every((n) => Number.isFinite(n) && n >= 0);
        const resumedSteps = expandWorkout(copy.sections, copy.notes);
        const now = Date.now();
        session = {
          ...copy,
          entries: Array.isArray(copy.entries) ? copy.entries : [],
          results: Array.isArray(copy.results)
            ? copy.results.slice(0, copy.index).map((n) => (n === 0 ? 0 : 1))
            : Array(copy.index).fill(1),
          setMs: Number.isFinite(copy.setMs) ? copy.setMs : 0,
          hold: !!copy.hold,
          setStart: Date.now(),
          steps: resumedSteps,
          sectionMs: measured ? copy.sectionMs : copy.sections.map(() => 0),
          unmeasuredThrough: measured
            ? copy.unmeasuredThrough
            : resumedSteps[copy.index].p,
          sectionStart: now,
          start: now,
        };
        preview = 1;
        opened.clear();
        go(5);
      };
      const start = () => {
        if (d.timerAlarm === true) audio.prepare();
        const sections = structuredClone(plan.map((k) => d.items[k])),
          notes = [];
        session = {
          sections,
          icon: dayIcon(day),
          steps: expandWorkout(sections, notes),
          sectionMs: sections.map(() => 0),
          sectionStart: Date.now(),
          unmeasuredThrough: -1,
          notes,
          index: 0,
          results: [],
          entries: [],
          setMs: 0,
          setStart: Date.now(),
          hold: false,
          start: Date.now(),
          ms: 0,
          summary: "",
        };
        preview = 1;
        opened.clear();
        go(5);
      };
      let html = `<header><div>${panel.h.demo ? "" : "<ha-menu-button></ha-menu-button>"} <span class="logo">ϟ</span> Strivio</div><small>${fmt(new Date(), { day: "numeric", month: "long" })}</small></header>`;
      if (page === 0) {
        const today = stamp(new Date());
        const paused = d.paused;
        const choose = (x) => {
          date = x;
          go(0);
        };
        const classes = (x, i) =>
          [
            stamp(x) === today ? "today" : "",
            complete(d.log[stamp(x)])
              ? "complete"
              : !d.days[i].length
                ? "rest"
                : "",
            day === i ? "active" : "",
          ].join(" ");
        const mark = (x, i) =>
          d.log[stamp(x)]
            ? badge(d.log[stamp(x)], z)
            : `<span class="mark">${paused?.id === stamp(x) ? "Ⅱ" : d.days[i].length ? dayIcon(i) || "●" : "–"}</span>`;
        const caption = (x, i) =>
          fmt(x, { weekday: "long", day: "numeric", month: "long" }) +
          " · " +
          (d.log[stamp(x)]?.title || title(d.days[i]) || t[4]);
        const planned = week.filter((x, i) => d.days[i].length);
        const completed = planned.filter((x) =>
          complete(d.log[stamp(x)]),
        ).length;
        html += `<div class="range">${btn("‹", () => choose(shift(date, -7)), "", false, t[47])}<b>${fmt(week[0], { day: "numeric", month: "short" })} – ${fmt(week[6], { day: "numeric", month: "short", year: "numeric" })}</b>${btn("›", () => choose(shift(date, 7)), "", false, t[48])}${btn(t[32], () => choose(new Date()), "jump")}</div>
        <div class="week">${list(week, (x, i) =>
          btn(
            (stamp(x) === today
              ? '<span class="dayname">' + t[32] + "</span>"
              : "") +
              '<span class="day-short">' +
              fmt(x, { weekday: "short" }) +
              "</span><b>" +
              x.getDate() +
              "</b>" +
              mark(x, i),
            () => choose(x),
            classes(x, i),
            false,
            caption(x, i),
          ),
        )}</div>
        ${paused ? `<div class="row resume"><div class="grow"><b>Ⅱ ${l[3]} · ${symbol(paused.icon)} ${esc(workoutTitle(paused.sections))}</b><br><small>${duration(Math.floor(paused.ms / 1000))} · ${esc(expandWorkout(paused.sections, paused.notes)[paused.index].name)}</small></div>${btn("▶ " + t[20], () => resume(paused), "cta")}</div>` : ""}
        <div class="columns"><div>
        <div class="hero"><small>${fmt(date, { weekday: "long", day: "numeric", month: "long" })} ${id === today ? " · " + t[32] : ""}</small><h1>${symbol(done?.icon) || (plan.length ? dayIcon(day) : "")} ${esc(done?.title || title(plan) || t[4])}</h1>
        ${done ? badge(done, z) + " " + (complete(done) ? t[6] : counts(done).done ? z[4] : z[9]) + (done.sets ? " · " + t[10] + " " + counts(done).done + "/" + (counts(done).done + counts(done).skip) : "") : plan.length ? t[1] + " · " + plan.length + " &nbsp; / &nbsp; " + l[4] + " · " + plan.reduce((a, k) => a + d.items[k].rows.length, 0) : ""}
        <div class="row">${
          done
            ? btn(t[7], () => {
                if (confirm(t[37])) {
                  delete d.log[id];
                  commit();
                }
              })
            : paused?.id === id
              ? ""
              : plan.length
                ? (paused ? "" : btn("▶ " + t[5], start, "cta grow")) +
                  btn("✓ " + t[6], () => finish())
                : btn(
                    "+ " + t[13],
                    () =>
                      entries.length
                        ? root.querySelector('[data-choice="add"]').focus()
                        : edit(),
                    "cta",
                  )
        }</div></div>
        ${
          plan.length
            ? `<details class="icon-select"><summary>${dayIcon(day) || "＋"} ${iconLabel} · ${fmt(date, { weekday: "long" })}</summary>
        ${picker(symbol(d.icons?.[day]), (choice) => {
          d.icons = Array.from({ length: 7 }, (_, i) =>
            i === day ? choice : symbol(d.icons?.[i]),
          );
          commit();
        })}</details>`
            : ""
        }
        <h2>${t[1]} ${eta(plan.map((k) => d.items[k]))}</h2>
${list(plan, (k, i) => {
  let item = d.items[k];
  return `<details ${i === 0 ? "open" : ""}><summary>${pad(i + 1)} · ${symbol(item.icon)} ${esc(item.section)} <small> / ${esc(item.name)} (${item.rows.length})</small> ${eta([item])}</summary>${rows(item)}<div class="row">${btn("✎ " + t[38], () => edit(k), "grow")}${controls(plan, i, true)}</div></details>`;
})}
<section><small>↻ ${fmt(date, { weekday: "long" })}</small><select id="add"><option value="">+ ${t[39]}</option>${list(entries, ([k, v]) => `<option value="${k}">${symbol(v.icon)} ${esc(v.section)} / ${esc(v.name)}</option>`)}</select>${btn("+ " + t[33] + " · " + t[13], () => edit(), "wide")}</section>
</div><aside class="agenda"><div class="row spread"><h2>${t[0]}</h2><b>${t[25]} · ${completed}/${planned.length}</b></div>
        <progress value="${completed}" max="${planned.length || 1}"></progress>
        ${list(week, (x, i) =>
          btn(
            '<span class="number">' +
              pad(x.getDate()) +
              '</span><span class="grow">' +
              fmt(x, { weekday: "long" }) +
              (stamp(x) === today
                ? '<span class="dayname">' + t[32] + "</span>"
                : "") +
              '</span><span class="label">' +
              esc(d.log[stamp(x)]?.title || title(d.days[i]) || t[4]) +
              "</span>" +
              mark(x, i),
            () => choose(x),
            classes(x, i),
          ),
        )}</aside></div>`;
      }
      if (page === 1) {
        html += `<div class="row spread"><h1>${t[1]}</h1>${owner}${btn("+ " + t[33], () => edit(), "cta")}</div><div class="row">${list(
          ["", ...new Set(entries.map(([, v]) => v.section))],
          (s) =>
            btn(
              esc(s) || t[40],
              () => {
                filter = s;
                render();
              },
              filter === s ? "selected" : "",
            ),
        )}</div>`;
        html +=
          '<div class="library">' +
          list(
            entries.filter(([, v]) => !filter || v.section === filter),
            ([k, v]) =>
              `<details><summary>${symbol(v.icon)} ${esc(v.section)} / ${esc(v.name)} · ${v.rows.length} ${eta([v])}</summary>${rows(v)}<div class="row">${btn(t[38], () => edit(k))}${btn(t[31], () => edit(k, true))}${btn(
                t[15],
                () => {
                  if (confirm(t[37])) {
                    delete d.items[k];
                    d.days = d.days.map((a) => a.filter((x) => x !== k));
                    filter = "";
                    commit();
                  }
                },
                "danger",
              )}</div></details>`,
          ) +
          "</div>";
      }
      const describeRow = (r) =>
        r[2].trim()
          ? [r[1] + " × " + r[2], r[3]?.kg ? r[3].kg + " kg" : ""]
              .filter(Boolean)
              .join(" · ")
          : "";
      if (page === 4) {
        const expanded = new Set(
          [...root.querySelectorAll("details[data-row][open]")].map(
            (el) => el.exerciseRow,
          ),
        );
        const vt = volumeText[locale].split("|");
        const h = exerciseTips[locale];
        const presetField = (r, key, label, i) =>
          `<label>${label}<input aria-describedby="hint-${i}" data-default="${key}" inputmode="${key === "kg" ? "decimal" : "numeric"}" placeholder="${key === "reps" ? suggestedReps(r[2]) || h[14] : h[14]}" value="${esc(r[3]?.[key])}" data-f="${
            fields.push((value) => {
              r[3] ??= {};
              r[3][key] = value.trim();
            }) - 1
          }"></label>`;
        html += `<div class="row spread"><h1>${t[13]}</h1>${owner}</div><section>${field(t[13], draft.section, (v) => (draft.section = v))}${field(t[12], draft.name, (v) => (draft.name = v))}<h3>${iconLabel}</h3>${picker(
          symbol(draft.icon),
          (choice) => {
            draft.icon = choice;
            render();
          },
        )}<p><small>${h[12]}</small></p></section>${list(draft.rows, (r, i) => `<details data-row="${i}" ${expanded.has(r) || r === revealRow ? "open" : ""}><summary><b>${pad(i + 1)}</b><span class="grow"><span class="row-title">${esc(r[0].trim() || t[9])}</span><small>${esc(describeRow(r))}</small></span></summary>${field(i + 1 + ". " + t[9], r[0], (v) => (r[0] = v))}<div class="row exercise-goal">${field(t[10], r[1], (v) => (r[1] = Number(v)), "number", h[0])}${field(t[11], r[2], (v) => (r[2] = v), "text", h[1])}</div><div class="preset"><div class="row spread"><b>${presetLabels[locale].split("|")[0]}</b><output data-total="${{ pl: "Suma", en: "Total", fr: "Total", it: "Totale", de: "Summe", es: "Total", pt: "Total" }[locale]}" title="${vt[0]}">${plannedLoad(r, locale)}</output></div><div class="row">${presetField(r, "kg", h[2], i)}${presetField(r, "reps", h[3], i)}</div><small class="hint" id="hint-${i}">${exerciseHint(r[2], locale)}</small>${exerciseExample(locale)}</div><div class="row">${controls(draft.rows, i)}</div></details>`)}
</div><div class="editor-actions">${btn(t[41], () => go(1))}${btn(
          "+ " + t[9],
          () => {
            revealRow = ["", 1, ""];
            draft.rows.push(revealRow);
            render();
            const card = root.querySelector("details[data-row]:last-child");
            card.querySelector("input").focus({ preventScroll: true });
            card.scrollIntoView({ block: "start", behavior: "instant" });
          },
          "add-exercise",
        )}${btn(
          t[14],
          () => {
            for (let input of root.querySelectorAll("input")) {
              const optional = !!input.dataset.default;
              input.required = !optional;
              input.setCustomValidity(
                optional &&
                  Number.isNaN(
                    amount(input.value, input.dataset.default === "kg"),
                  )
                  ? vt[7]
                  : "",
              );
              if (!input.validity.valid || (!optional && !input.value.trim())) {
                const card = input.closest("details[data-row]");
                if (card) card.open = true;
                input.focus({ preventScroll: true });
                input.scrollIntoView({ block: "center" });
                input.reportValidity();
                return;
              }
            }
            if (!draft.rows.length) return alert(t[44]);
            d.items[
              key || crypto.getRandomValues(new Uint32Array(4)).join("-")
            ] = draft;
            filter = "";
            page = 1;
            commit();
          },
          "cta grow",
        )}</div>`;
      }
      if (page === 5) {
        const { steps, index: i, start: running, sections } = session,
          x = steps[i],
          v = sections[x.p];
        const { target } = timerTarget(session);
        const vt = volumeText[locale].split("|");
        const draftSet = (session.entries[i] ??= defaultSet(
          v.rows[x.row],
          x.note.kg,
        ));
        const setValue = (key, value) => {
          const field = root.querySelector(`[data-set="${key}"]`);
          field.value = value;
          field.setCustomValidity("");
          draftSet[key] = value;
        };
        const input = (key, label) => {
          const kg = key === "kg";
          const adjust = (direction) => {
            const step = kg ? 0.5 : 1;
            const sign = direction > 0 ? "+" : "−";
            const title = sign + step.toLocaleString(locale) + " · " + label;
            const action = actions.push(() => {
              const current = amount(draftSet[key], kg);
              if (Number.isNaN(current)) {
                checkInputs();
                return;
              }
              const next = (current ?? 0) + step * direction;
              if (next < (kg ? 0 : 1) || next >= 1000000) return;
              setValue(key, next.toLocaleString(locale, { useGrouping: false }));
            }) - 1;
            return `<button type="button" aria-label="${esc(title)}" data-a="${action}">${sign}</button>`;
          };
          return `<div class="set-field"><label for="set-${key}">${label}</label>
            <div class="stepper">${adjust(-1)}
            <input id="set-${key}" data-set="${key}" inputmode="${key === "kg" ? "decimal" : "numeric"}" data-f="${
            fields.push((value) => {
              draftSet[key] = value;
            }) - 1
          }" value="${esc(draftSet[key])}">${adjust(1)}</div></div>`;
        };
        const weightButtons = () => {
          const hints = weightHints(d.log, id, v.rows[x.row], x.set);
          const buttons = hints.map((kg, index) => {
            if (!Number.isFinite(kg)) return "";
            const value = kg.toLocaleString(locale, { useGrouping: false });
            return btn(
              choiceSvg(weightIcons[index]) +
                `<span>${weightLabels[locale][index]}</span><b>${value} kg</b>`,
              () => setValue("kg", value),
              "weight-" + index,
            );
          }).join("");
          return buttons ? `<div class="weight-hints">${buttons}</div>` : "";
        };
        const checkInputs = () => {
          for (const el of root.querySelectorAll("[data-set]")) {
            const invalid = Number.isNaN(
              amount(el.value, el.dataset.set === "kg"),
            );
            el.setCustomValidity(invalid ? vt[7] : "");
            if (invalid) {
              el.reportValidity();
              return false;
            }
          }
          return true;
        };
        const jump = (index) => {
          trackSection(session);
          session.index = index;
          session.extra = 0;
          session.firstExtra = 0;
          session.sounded = false;
          session.results.length = index;
          session.setStart = Date.now();
          session.setMs = 0;
          session.hold = false;
          render();
        };
        const advance = async (ok, rest = false) => {
          if (rest && !confirm(z[3] + "?")) return;
          if (ok && !checkInputs()) return;
          session.results[i] = ok;
          if (!rest && steps[i + 1]) return jump(i + 1);
          while (session.results.length < steps.length) session.results.push(0);
          await finish(session);
          if (session) session.results.length = i;
        };
        const pause = async () => {
          if (running) {
            panel.stopSpeech?.();
            if (session.hold && d.timerAlarm === true) audio.prepare();
     if (!session.hold) session.setMs += Date.now() - session.setStart;
            trackSection(session);
            session.ms += Date.now() - running;
            session.start = 0;
            const { sections, index, notes, ms, summary } = session;
            const savedPause = d.paused;
            d.paused = {
              icon: session.icon,
              results: [...session.results],
              entries: structuredClone(session.entries),
              sectionMs: [...session.sectionMs],
              unmeasuredThrough: session.unmeasuredThrough,
              setMs: session.setMs,
              hold: session.hold,
              extra: session.extra,
              firstExtra: session.firstExtra,
              sounded: !!session.sounded,
              today: stamp(new Date()),
              id,
              sections,
              index,
              notes,
              ms,
              summary,
            };
            if (!(await save())) {
              d.paused = savedPause;
              session.sectionStart =
                session.setStart =
                session.start =
                  Date.now();
              render();
              return;
            }
          } else
            session.sectionStart =
              session.setStart =
              session.start =
                Date.now();
          render();
        };
        const toggle = (mode) => {
          rememberSections();
          preview = mode;
          const el = root.querySelector(".preview-body");
          el.innerHTML = overview();
          el.scrollTop = 0;
          focusExercise();
          for (const b of root.querySelectorAll(".tabs [data-mode]")) {
            const selected = Number(b.dataset.mode) === preview;
            b.classList.toggle("cta", selected);
            b.setAttribute("aria-pressed", selected);
          }
        };
        const overview = () =>
          list(sections, (part, p) => {
            if (preview === 1 && p !== x.p) return "";
            const heading = `${pad(p + 1)} · ${symbol(part.icon)} ${esc(part.section)} / ${esc(part.name)}`;
            const timing = eta([part], true);
            const content = list(part.rows, ([name, count, reps], row) => {
              const past = p < x.p || (p === x.p && row < x.row);
              const current = p === x.p && row === x.row;
              const first = steps.findIndex(
                (step) => step.p === p && step.row === row,
              );
              const results = session.results.slice(first, first + count);
              const missed = results.filter((n) => !n).length;
              return `<div class="exercise ${past ? "past" : current ? "current" : ""}" ${current ? 'aria-current="step"' : ""}>
              ${past ? badge({ sets: [{ results: results.join("") }] }, z) : '<b class="mark">' + (current ? "▶" : pad(row + 1)) + "</b>"}
              <div class="grow">${esc(name)}<small>${current ? l[5] + " · " + t[43] + " " + x.set + "/" + count + " · " : ""}${count} × ${esc(reps)}${missed ? " · " + z[5] + " " + missed : ""}</small></div></div>`;
            });
            if (preview === 1) return `<h3>${heading} ${timing}</h3>${content}`;
            const partSteps = steps.filter((step) => step.p === p);
            const offset = steps.indexOf(partSteps[0]);
            const completed = session.results
              .slice(offset, offset + partSteps.length)
              .filter(Boolean).length;
            return `<details data-part="${p}" class="${p === x.p ? "here" : ""}" ${opened.has(p) ? "open" : ""}><summary>${heading}<small>${p === x.p ? l[5] + " · " : ""}${t[10]} ${completed}/${partSteps.length} ${timing}</small></summary>${content}</details>`;
          });
        const [previewLabel, closeLabel, moreLabel, cancelLabel] = {
          pl: ["Podgląd", "Zamknij", "Więcej", "Anuluj trening"],
          en: ["Preview", "Close", "More", "Cancel workout"],
          de: ["Vorschau", "Schließen", "Mehr", "Training abbrechen"],
          fr: ["Aperçu", "Fermer", "Plus", "Annuler la séance"],
          es: ["Vista previa", "Cerrar", "Más", "Cancelar entrenamiento"],
          it: ["Anteprima", "Chiudi", "Altro", "Annulla allenamento"],
          pt: ["Pré-visualização", "Fechar", "Mais", "Cancelar treino"],
        }[locale];
        const openPreview = (mode) => {
          const modal = root.querySelector(".preview-modal"),
            outline = root.querySelector(".work>.outline");
          if (!outline || modal.open) return;
          panel.stopSpeech?.();
          modal.append(outline);
          modal.showModal();
          toggle(mode);
          const observer = new ResizeObserver(() => {
            if (
              modal.open &&
              !root.querySelector(".mobile-choice").getClientRects().length
            )
              modal.close();
          });
          panel.previewObserver = observer;
          observer.observe(panel);
          modal.onclose = () => {
            observer.disconnect();
            if (!modal.isConnected) return;
            root.querySelector(".work")?.append(outline);
            focusExercise();
          };
          modal.onclick = (e) => {
            if (e.target === modal || e.target.closest(".close-preview"))
              modal.close();
          };
        };
        html += `<div class="columns work"><div class="focus">
          <div class="row spread"><b>${symbol(session.icon)} ${t[13]} ${x.p + 1}/${sections.length}</b><time class="clock">${duration(elapsed())}</time>
          ${running ? "" : `<b>${l[3]}</b>`}</div>
          <div class="hero"><small>${symbol(v.icon)} ${esc(v.section)} / ${esc(v.name)} · ${i + 1}/${steps.length}</small>
          <progress max="${steps.length}" value="${i + 1}"></progress><h1>${esc(x.name)}</h1><div class="big">${esc(x.reps)}</div><p>${t[43]} ${x.set} / ${x.count}</p>
 <div class="row setclock" data-end="${z[7]}" data-side="${z[10]}" data-label="${target ? z[0] : z[1]}"><div class="grow"><small aria-live="polite">${target ? z[0] : z[1]}</small><strong>${duration(setTime(session).value)}</strong>${target ? `<progress aria-label="${z[0]}" max="${target}" value="${setTime(session).progress}"></progress>` : ""}</div>
 ${btn(
   choiceSvg(
     session.hold
       ? '<path d="M7 4v16l13-8z" fill="currentColor"/>'
       : '<path d="M8 5v14m8-14v14" stroke-width="3"/>',
   ),
   () => {
     if (session.hold && d.timerAlarm === true) audio.prepare();
     if (!session.hold) session.setMs += Date.now() - session.setStart;
     session.setStart = Date.now();
     session.hold = !session.hold;
     render();
   },
   "",
   !running,
   session.hold ? t[36] : t[35],
 )}
 ${btn(
   choiceSvg('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="2.4"/>'),
   () => {
     session.sounded = false;
     session.setMs = 0;
     session.setStart = Date.now();
     session.hold = false;
     render();
   },
   "",
   !running,
   z[8],
 )}${
   target
     ? btn(
         choiceSvg('<path d="M12 3v12M6 9h12M6 20h12" stroke-width="2.5"/>'),
         () => {
           panel.stopSpeech?.();
           editTimer(root, session, alarmText[locale].split("|"), t, render);
         },
         "extend",
         !running,
         alarmText[locale].split("|")[2],
       )
     : ""
 }</div>
 <button hidden class="retry-alarm" data-a="${actions.push(() => {
   root.querySelector(".retry-alarm").hidden = true;
   panel.tick();
 }) - 1}">🔊 ${soundLabels[locale].split("|")[5]}</button></div>
          ${running ? `<div class="row set-data">${input("kg", vt[1])}${input("reps", vt[2])}${weightButtons()}</div>` : ""}
          ${steps[i + 1] ? "<small>" + t[45] + " · " + esc(steps[i + 1].name) + "</small>" : ""}
          ${
            running
              ? `<section>
          ${noteField(t[18], x.note.text, (val) => (x.note.text = val), fields)}
          </section>`
              : ""
          }
          </div>
          <section class="outline"><div class="preview-heading"><h2>${previewLabel}</h2><button class="close-preview" autofocus aria-label="${closeLabel}" type="button">${choiceSvg('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div><div class="tabs">${list([1, 0], (m) => `<button type="button" data-mode="${m}" aria-pressed="${preview === m}" class="${preview === m ? "cta" : ""}">${l[m]}</button>`)}</div>
          <div class="preview-body">${overview()}</div></section></div></div></div>
          <footer class="work-controls">
          <div class="work-tools">${btn(choiceSvg('<path d="M8 6h13M8 12h13M8 18h13M3 6h1m-1 6h1m-1 6h1"/>') + previewLabel, () => openPreview(preview), "mobile-choice")}
          ${btn(running ? "Ⅱ " + t[35] : "▶ " + t[36], pause, running ? "pause-action" : "cta")}
          <button type="button" class="more-action" aria-controls="work-end" aria-expanded="false"><span aria-hidden="true">•••</span>${moreLabel}</button>
          <div class="work-end" id="work-end" hidden>${running && steps[i + 1] ? btn(z[3], () => advance(0, true), "wide") : ""}
          ${btn(
            cancelLabel,
            async () => {
              if (confirm(t[46])) {
                const previous = d.paused;
                delete d.paused;
                if (await save()) {
                  session = null;
                  go(0);
                } else d.paused = previous;
              }
            },
            "danger",
          )}
          </div></div>
          ${
            running
              ? `          <div class="step-actions">${btn(
                  "←",
                  () => {
                    jump(i - 1);
                  },
                  "back-step",
                  !i || !running,
                  t[19],
                )}
          ${btn(z[2], () => advance(0), "skip", !running)}
          ${btn(
            "✓ " + (steps[i + 1] ? t[16] : t[17]),
            () => advance(1),
            "cta grow",
            !running,
          )}</div>
`
              : `<div class="step-actions">${btn(
                  l[2],
                  () => {
                    session = null;
                    go(0);
                  },
                  "grow",
                )}</div>`
          }
          </footer><dialog aria-label="${previewLabel}" class="preview-modal"></dialog>`;
        panel.togglePreview = toggle;
      }
      if (page === 2)
        html += statView({
          root,
          save,
          owner,
          d,
          s: stats,
          t,
          locale,
          btn,
          render,
          fmt,
          shift,
          weekday,
        });
      if (page === 3) {
        const alarm = alarmText[locale].split("|"),
          sounds = soundLabels[locale].split("|");
        html += `<div class="row spread"><h1>${t[3]}</h1>${owner}</div><section><label>${t[21]}<select id="lang">${list(["", ...Object.keys(words)], (k, i) => `<option value="${k}" ${k === d.lang ? "selected" : ""}>${["Home Assistant", "English", "Polski", "Deutsch", "Español", "Français", "Italiano", "Português"][i]}</option>`)}</select></label></section>
<section><label>${et[0]}<select id="estimate-mode">${list(modes, (m, i) => `<option value="${m}" ${m === mode ? "selected" : ""}>${et[i + 1]}</option>`)}</select></label><p><small>${et[5]}</small></p></section>
<section class="alarm"><div class="row spread"><h2>${alarm[0]}</h2><button type="button" class="sound-switch" role="switch" aria-label="${alarm[0]}" aria-checked="${d.timerAlarm === true}" data-a="${
          actions.push(async () => {
            const old = d.timerAlarm === true;
            d.timerAlarm = !old;
            if (!old) audio.prepare();
            if (await save()) render();
            else d.timerAlarm = old;
          }) - 1
        }"><span></span></button></div>
 <label>${sounds[0]}<select id="alarm-sound">${list(Object.keys(alarmSounds), (key, i) => `<option value="${key}" ${key === d.alarmSound ? "selected" : ""}>${sounds[i + 1]}</option>`)}</select></label>
 ${btn(
   choiceSvg('<path d="M4 9h4l5-4v14l-5-4H4zM16 8q4 4 0 8m3-11q7 7 0 14"/>') +
     alarm[1],
   async () => {
     const status = root.querySelector(".alarm small");
     status.textContent = (await audio.play(d.alarmSound)) ? "" : alarm[5];
   },
   "listen",
 )} <small role="status"></small></section>
${voice.settings(locale, btn)}
<section><h2>${t[22]}</h2>${btn(
          "↓ JSON",
          () => {
            let a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob([JSON.stringify(d, null, 2)], {
                type: "application/json",
              }),
            );
            a.download = "strivio-" + stamp(new Date()) + ".json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 5000);
          },
          "wide cta",
        )}
<label class="drop">↑ ${t[23]}<input type="file" hidden accept=".json" id="file"></label></section>
${
  panel.h.user?.is_admin
    ? btn(
        (restricted ? "☑ " : "☐ ") + t[28],
        () => {
          restricted = !restricted;
          commit({ private: restricted });
        },
        "wide",
      )
    : ""
}`;
      }
      if (page < 4)
        html +=
          "<nav>" +
          list([0, 1, 2, 3], (i) =>
            btn(
              "<strong>" + ["▦", "☷", "▥", "⚙"][i] + "</strong>" + t[i],
              () => go(i),
              page === i ? "active" : "",
            ),
          ) +
          "</nav>";
      const focusedChoice = root.activeElement?.dataset.choice;
      panel.previewObserver?.disconnect();
      panel.closeChoice?.();
      root.innerHTML =
        "<style>" +
        css +
        "</style>" +
        (page === 5
          ? '<main class="session-page"><div class="training-scroll"><div class="training-content">'
          : page === 4
            ? '<main class="narrow section-editor"><div class="edit-content">'
            : page === 3
              ? '<main class="narrow">'
              : "<main>") +
        html +
        "</main>";
      if (page === 4) {
        for (const el of root.querySelectorAll("details[data-row]"))
          el.exerciseRow = draft.rows[el.dataset.row];
        revealRow = null;
      }
      for (const trigger of root.querySelectorAll(".mobile-choice"))
        trigger.setAttribute("aria-haspopup", "dialog");
      if (page === 5) {
        const scroller = root.querySelector(".training-scroll");
        const more = root.querySelector(".more-action");
        const endActions = root.querySelector(".work-end");
        const showEndActions = (open) => {
          endActions.hidden = !open;
          more.setAttribute("aria-expanded", String(open));
        };
        more.onclick = () => showEndActions(endActions.hidden);
        const main = root.querySelector("main");
        main.addEventListener("click", (event) => {
          if (!more.contains(event.target)) showEndActions(false);
        }, true);
        main.onkeydown = (event) => {
          if (event.key === "Escape" && !endActions.hidden) {
            showEndActions(false);
            more.focus();
          }
        };
        scroller.dataset.step = session.index;
        scroller.scrollTop = scrollY;
        focusExercise();
        panel.tick();
      }
      panel.closeChoice = attachChoices(root);
      if (focusedChoice)
        root
          .querySelector(`[data-choice="${focusedChoice}"]`)
          ?.focus({ preventScroll: true });
      panel.stopSpeech = attachNotes(root, locale, voice);
      for (const tab of root.querySelectorAll("[data-mode]"))
        tab.onclick = () => panel.togglePreview(Number(tab.dataset.mode));
      const menu = root.querySelector("ha-menu-button");
      if (menu) menu.hass = panel.h;
      root.querySelector("main").onclick = (e) => {
        let b = e.target.closest("button");
        if (b?.hasAttribute("data-a") && !busy) actions[b.dataset.a]();
      };
      root.querySelector("main").oninput = (e) => {
        if (e.target.hasAttribute("data-f"))
          fields[e.target.dataset.f](e.target.value);
        const card = e.target.closest("[data-row]");
        if (page === 4 && card) {
          const row = draft.rows[card.dataset.row];
          card.querySelector(".row-title").textContent = row[0].trim() || t[9];
          card.querySelector("summary small").textContent = describeRow(row);
          card.querySelector("output").textContent = plannedLoad(row, locale);
          card.querySelector('[data-default="reps"]').placeholder =
            suggestedReps(row[2]) || exerciseTips[locale][14];
          card.querySelector(".hint").textContent = exerciseHint(
            row[2],
            locale,
          );
          e.target.setCustomValidity("");
        }
        if (e.target.dataset.set) e.target.setCustomValidity("");
      };
      root.querySelector("main").onchange = (e) => {
        let el = e.target;
        if (el.dataset.stat) {
          const key = el.dataset.stat;
          stats[key] = key === "mode" ? Number(el.value) : el.value;
          if (key !== "volumeExercise" && key !== "exercise")
            stats.volumeExercise = "";
          if (key === "mode") stats.anchor = stamp(new Date());
          render();
          return;
        }
        if (el.id === "alarm-sound") {
          d.alarmSound = el.value;
          commit();
        }
        if (el.id === "estimate-mode") {
          d.estimateMode = el.value;
          commit();
        }
        if (el.id === "file") restore(el.files[0]);
        if (el.id === "lang") {
          d.lang = el.value;
          commit();
        }
        if (el.id === "add" && el.value) {
          plan.push(el.value);
          commit();
        }
      };
    }
    render();
  }
  connectedCallback() {
    this.voice?.connect();
    this.handleVisibility = () => this.onHidden?.();
    document.addEventListener("visibilitychange", this.handleVisibility);
    this.timer = setInterval(() => this.tick?.(), 500);
  }
  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this.handleVisibility);
    this.previewObserver?.disconnect();
    this.root.querySelector(".preview-modal[open]")?.close();
    this.audio?.close();
    this.closeChoice?.();
    this.voice?.disconnect();
    this.stopSpeech?.();
    clearInterval(this.timer);
  }
}
if (!customElements.get("strivio-panel"))
  customElements.define("strivio-panel", Panel);
for (const card of ["system", "zone"]) {
  let tag = "strivio-" + card;
  if (customElements.get(tag)) continue;
  customElements.define(
    tag,
    class extends HTMLElement {
      setConfig() {}
      set hass(h) {
        this.h = h;
        if (!this.loaded) {
          this.loaded = true;
          this.refresh();
        }
      }
      connectedCallback() {
        this.timer = setInterval(() => this.refresh(), 30000);
        this.refresh();
      }
      disconnectedCallback() {
        clearInterval(this.timer);
        this.timer = null;
      }
      getCardSize() {
        return 2;
      }
      async refresh() {
        if (!this.h) return;
        let t = (words[this.h.language?.slice(0, 2)] || words.en).split("|");
        try {
          let r = await this.h.callWS({ type: "strivio/plan", card });
          let value =
            card === "system"
              ? t[25] + " · " + r.total
              : [
                  ...new Set(
                    r.days?.[(new Date().getDay() + 6) % 7]?.map(
                      (id) => r.names[id],
                    ),
                  ),
                ].join(" · ") || t[4];
          this.innerHTML =
            '<ha-card><div class="card-content">ϟ Strivio · ' +
            (card === "zone" ? t[32] + " · " : "") +
            esc(value) +
            "</div></ha-card>";
        } catch (e) {
          this.textContent = e.code === "unauthorized" ? t[28] : t[29];
        }
      }
    },
  );
}
