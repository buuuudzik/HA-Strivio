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
          ([n, s, r]) =>
            str(n) && Number.isInteger(s) && s > 0 && s <= 100 && str(r),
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
        v.notes.every(str),
    )
  )
    throw Error();
  return d;
}
const css = `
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
`;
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
    let { data, revision, private: restricted } = await call({});
    let d = data || blank(),
      page = 0,
      date = new Date(),
      draft,
      key,
      session,
      filter = "",
      busy = false,
      t;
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
    async function save(extra = {}) {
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
        if (confirm(t[24])) {
          d = x;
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
    this.tick = () => {
      let clock = root.querySelector("time");
      if (clock && session) clock.textContent = duration(elapsed());
    };
    function render() {
      let actions = [],
        fields = [];
      const btn = (label, fn, cls = "", disabled = false, title = "") =>
        `<button type="button" class="${cls}" data-a="${actions.push(fn) - 1}" ${disabled ? "disabled" : ""} title="${esc(title)}">${label}</button>`;
      const field = (label, value, fn, type = "text") =>
        `<label>${label}<input data-f="${fields.push(fn) - 1}" type="${type}" value="${esc(value)}" ${type === "number" ? 'min="1" max="100"' : ""}></label>`;
      const lang = d.lang || panel.h.language?.slice(0, 2) || "en";
      t = (Object.hasOwn(words, lang) ? words[lang] : words.en).split("|");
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
          ([name, s, r], i) =>
            `<div class="row line"><small>${pad(i + 1)}</small><div class="grow">${esc(name)}</div><b>${s} × ${esc(r)}</b></div>`,
        );
      const finish = (s) => {
        d.log[id] = {
          title: title(plan),
          seconds: s ? elapsed() : 0,
          notes: s
            ? s.notes
                .filter((n) => n.kg || n.text)
                .map(
                  (n) => n.name + " · " + (n.kg ? n.kg + " kg " : "") + n.text,
                )
            : [],
        };
        session = null;
        page = 0;
        commit();
      };
      const start = () => {
        let steps = [],
          notes = [];
        plan.forEach((k, p) =>
          d.items[k].rows.forEach(([name, count, reps]) => {
            let note = { name, kg: "", text: "" };
            notes.push(note);
            for (let set = 1; set <= count; set++)
              steps.push({ name, count, reps, set, p, note });
          }),
        );
        session = { steps, notes, index: 0, start: Date.now(), ms: 0 };
        go(5);
      };
      let html = `<header><div>${panel.h.demo ? "" : "<ha-menu-button></ha-menu-button>"} <span class="logo">ϟ</span> Strivio</div><small>${fmt(new Date(), { day: "numeric", month: "long" })}</small></header>`;
      if (page === 0) {
        html += `<div class="row spread">${btn(
          "‹",
          () => {
            date = shift(date, -7);
            render();
          },
          "",
          false,
          t[47],
        )}<b>${fmt(week[0], { day: "numeric", month: "short" })} – ${fmt(week[6], { day: "numeric", month: "short", year: "numeric" })}</b>${btn(
          "›",
          () => {
            date = shift(date, 7);
            render();
          },
          "",
          false,
          t[48],
        )}</div>
<div class="week">${list(week, (x, i) =>
          btn(
            fmt(x, { weekday: "short" }) +
              "<b>" +
              x.getDate() +
              "</b>" +
              (d.log[stamp(x)] ? "✓" : d.days[i].length ? "●" : "–"),
            () => {
              date = x;
              render();
            },
            i === day ? "active" : "",
          ),
        )}</div>
<div class="hero"><small>${fmt(date, { weekday: "long", day: "numeric", month: "long" })} ${id === stamp(new Date()) ? " · " + t[32] : ""}</small><h1>${esc(done?.title || title(plan) || t[4])}</h1>
${done ? "✓ " + t[6] : plan.length ? t[1] + " · " + plan.length + " &nbsp; / &nbsp; " + ({en:"Exercises",pl:"Ćwiczenia",de:"Übungen",es:"Ejercicios",fr:"Exercices",it:"Esercizi",pt:"Exercícios"}[lang]||"Exercises") + " · " + plan.reduce((a, k) => a + d.items[k].rows.length, 0) : ""}
<div class="row">${
          done
            ? btn(t[7], () => {
                if (confirm(t[37])) {
                  delete d.log[id];
                  commit();
                }
              })
            : plan.length
              ? btn("▶ " + t[5], start, "cta grow") +
                btn("✓ " + t[6], () => finish())
              : btn("+ " + t[13], () => go(1), "cta")
        }</div></div>
<div class="row spread"><h2>${t[1]}</h2>${btn(t[32], () => {
          date = new Date();
          render();
        })}</div>
${list(plan, (k, i) => {
  let item = d.items[k];
  return `<details ${i === 0 ? "open" : ""}><summary>${pad(i + 1)} · ${esc(item.section)} <small> / ${esc(item.name)} (${item.rows.length})</small></summary>${rows(item)}<div class="row">${btn("✎ " + t[38], () => edit(k), "grow")}${controls(plan, i, true)}</div></details>`;
})}
<section><small>↻ ${fmt(date, { weekday: "long" })}</small><select id="add"><option value="">+ ${t[39]}</option>${list(entries, ([k, v]) => `<option value="${k}">${esc(v.section)} / ${esc(v.name)}</option>`)}</select>${btn("+ " + t[33] + " · " + t[13], () => edit(), "wide")}</section>
<h2>${t[0]}</h2>${list(week, (x, i) =>
          btn(
            '<div class="row spread"><span>' +
              fmt(x, { weekday: "long" }) +
              "</span><b>" +
              esc(title(d.days[i]) || t[4]) +
              "</b></div>",
            () => {
              date = x;
              go(0);
            },
            "wide",
          ),
        )}`;
      }
      if (page === 1) {
        html += `<div class="row spread"><h1>${t[1]}</h1>${btn("+ " + t[33], () => edit(), "cta")}</div><div class="row">${list(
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
        html += list(
          entries.filter(([, v]) => !filter || v.section === filter),
          ([k, v]) =>
            `<details><summary>${esc(v.section)} / ${esc(v.name)} · ${v.rows.length}</summary>${rows(v)}<div class="row">${btn(t[38], () => edit(k))}${btn(t[31], () => edit(k, true))}${btn(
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
        );
      }
      if (page === 4) {
        html += `<h1>${t[13]}</h1><section>${field(t[13], draft.section, (v) => (draft.section = v))}${field(t[12], draft.name, (v) => (draft.name = v))}</section>${list(draft.rows, (r, i) => `<section>${field(i + 1 + ". " + t[9], r[0], (v) => (r[0] = v))}<div class="row">${field(t[10], r[1], (v) => (r[1] = Number(v)), "number")}${field(t[11], r[2], (v) => (r[2] = v))}</div><div class="row">${controls(draft.rows, i)}</div></section>`)}
${btn(
  "+ " + t[9],
  () => {
    draft.rows.push(["", 1, ""]);
    render();
  },
  "wide",
)}
<div class="row">${btn(t[41], () => go(1))}${btn(
          t[14],
          () => {
            for (let input of root.querySelectorAll("input")) {
              input.required = true;
              if (!input.reportValidity() || !input.value.trim()) {
                input.focus();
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
        let { steps, index: i, start: running } = session,
          x = steps[i],
          v = d.items[plan[x.p]];
        html += `<div class="row spread"><b>${t[13]} ${x.p + 1}/${plan.length}</b><time>${duration(elapsed())}</time>${btn(
          running ? t[35] : t[36],
          () => {
            if (running) session.ms += Date.now() - running;
            session.start = running ? 0 : Date.now();
            render();
          },
        )}</div>
<div class="hero"><small>${esc(v.section)} / ${esc(v.name)} · ${i + 1}/${steps.length}</small><progress max="${steps.length}" value="${i + 1}"></progress><h1>${esc(x.name)}</h1><div class="big">${esc(x.reps)}</div><p>${t[43]} ${x.set} / ${x.count}</p></div>
<section><div class="row">${field("kg", x.note.kg, (v) => (x.note.kg = v))}${field(t[18], x.note.text, (v) => (x.note.text = v))}</div></section>
<div class="row">${btn(
          "←",
          () => {
            session.index--;
            render();
          },
          "",
          !i,
          t[19],
        )}${btn(
          "✓ " + (steps[i + 1] ? t[16] : t[17]),
          () => {
            if (steps[i + 1]) {
              session.index++;
              render();
            } else finish(session);
          },
          "cta grow",
          !running,
        )}</div>
<p>${steps[i + 1] ? t[45] + " · " + esc(steps[i + 1].name) : ""}</p>${btn(
          t[41],
          () => {
            if (confirm(t[46])) {
              session = null;
              go(0);
            }
          },
          "danger",
        )}`;
      }
      if (page === 2) {
        let logs = Object.entries(d.log).sort().reverse(),
          now = new Date(),
          days = Array.from({ length: 7 }, (_, i) =>
            shift(now, i - weekday(now)),
          );
        let planned = days.filter((x, i) => d.days[i].length),
          count = planned.filter((x) => d.log[stamp(x)]).length;
        html += `<h1>${t[2]}</h1><div class="hero">${t[26]}<h1>${count} / ${planned.length}</h1><progress max="${planned.length || 1}" value="${count}"></progress><div class="row spread"><span>${t[25]} · ${logs.length}</span><span>${t[42]} · ${duration(logs.reduce((a, [, v]) => a + v.seconds, 0))}</span></div></div><h2>${t[34]}</h2>${list(logs, ([k, v]) => `<section><small>${k} · ${duration(v.seconds)}</small><h3>✓ ${esc(v.title)}</h3>${list(v.notes, (n) => "<p>" + esc(n) + "</p>")}</section>`)}`;
      }
      if (page === 3) {
        html += `<h1>${t[3]}</h1><section><label>${t[21]}<select id="lang">${list(["", ...Object.keys(words)], (k, i) => `<option value="${k}" ${k === d.lang ? "selected" : ""}>${["Home Assistant", "English", "Polski", "Deutsch", "Español", "Français", "Italiano", "Português"][i]}</option>`)}</select></label></section>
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
      root.innerHTML = "<style>" + css + "</style><main>" + html + "</main>";
      const menu = root.querySelector("ha-menu-button");
      if (menu) menu.hass = panel.h;
      root.querySelector("main").onclick = (e) => {
        let b = e.target.closest("button");
        if (b && !busy) actions[b.dataset.a]();
      };
      root.querySelector("main").oninput = (e) => {
        if (e.target.hasAttribute("data-f"))
          fields[e.target.dataset.f](e.target.value);
      };
      root.querySelector("main").onchange = (e) => {
        let el = e.target;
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
    const panel = this;
    render();
  }
  connectedCallback() {
    this.timer = setInterval(() => this.tick?.(), 500);
  }
  disconnectedCallback() {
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
