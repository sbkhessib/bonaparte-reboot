/** CON-05 — Calendrier interactif : vue mensuelle / liste, filtres réels, navigation entre les mois, détail d'un événement. */
(function () {
  const { esc, fmtDate, dateBox, badgeFictif, pageHero, D, MONTHS } = UI;
  const today = new Date();
  const state = { y: today.getFullYear(), m: today.getMonth(), view: 'mois', filters: new Set(D.eventCategories.map(c => c.id)) };

  Views.calendrier = () => {
    const profile = Store.getProfile();
    return {
      title: 'Calendrier', nav: 'connect',
      html: `${pageHero({ eyebrow: 'Bonaparte Connect · ' + D.profiles[profile].label, title: profile === 'eleve' ? 'Mon agenda' : 'Calendrier', lead: 'Événements de démonstration : consultez le calendrier officiel du lycée pour les vraies dates.' })}
        <section class="section"><div class="wrap">
          <a class="back-link" href="#/espace">← Retour au tableau de bord</a>
          <div class="cal-toolbar">
            <div class="cal-nav">
              <button type="button" class="btn btn-ghost btn-sm" data-cal="prev" aria-label="Mois précédent">‹ <span class="hide-sm">Mois précédent</span></button>
              <h2 class="cal-title" id="cal-title" aria-live="polite"></h2>
              <button type="button" class="btn btn-ghost btn-sm" data-cal="next" aria-label="Mois suivant"><span class="hide-sm">Mois suivant</span> ›</button>
              <button type="button" class="btn btn-ghost btn-sm" data-cal="today">Aujourd'hui</button>
            </div>
            <div class="tabs mb-0" role="group" aria-label="Type d'affichage">
              <button type="button" class="chip" data-view="mois">Vue mensuelle</button>
              <button type="button" class="chip" data-view="liste">Vue liste</button>
            </div>
          </div>
          <div class="toolbar">
            <div class="legend" role="group" aria-label="Filtrer par type d'événement">
              <span class="small muted" style="align-self:center;margin-right:.25rem">Filtrer :</span>
              ${D.eventCategories.map(c => `<button type="button" class="chip" data-filter="${c.id}"><span class="dot" style="background:${c.color}" aria-hidden="true"></span>${c.label}</button>`).join('')}
            </div>
            <p class="result-count mb-0" id="cal-count" role="status"></p>
          </div>
          <div id="cal-body"></div>
          <div id="cal-detail" class="mt-1" tabindex="-1"></div>
          <p class="small muted mt-1">${badgeFictif()} Toutes les dates de ce calendrier sont des exemples de démonstration.</p>
        </div></section>`,
      after(root) {
        const events = Views.eventsFor(profile);
        const color = id => D.eventCategories.find(c => c.id === id).color;
        const label = id => D.eventCategories.find(c => c.id === id).label;
        const visible = () => events.filter(e => state.filters.has(e.cat));
        const body = root.querySelector('#cal-body'), detail = root.querySelector('#cal-detail');

        const showDetail = id => {
          const e = events.find(x => x.id === id); if (!e) return;
          detail.innerHTML = `<div class="panel reveal" style="border-left:5px solid ${color(e.cat)}">
            <div class="pill-row mb-1"><span class="badge" style="color:${color(e.cat)}">${label(e.cat)}</span>${e.mine ? '<span class="badge badge-ok">Mon inscription</span>' : badgeFictif()}</div>
            <h3>${esc(e.titre)}</h3>
            <dl class="kv"><dt>Date</dt><dd>${fmtDate(e.date)}</dd>${e.heure ? `<dt>Heure</dt><dd>${e.heure.replace(':', 'h')}</dd>` : ''}${e.lieu ? `<dt>Lieu</dt><dd>${esc(e.lieu)}</dd>` : ''}</dl>
            <p class="mt-1">${esc(e.desc)}</p>
            <button type="button" class="btn btn-ghost btn-sm" data-cal="close-detail">Fermer le détail</button></div>`;
          detail.focus();
        };

        const render = () => {
          root.querySelector('#cal-title').textContent = `${MONTHS[state.m]} ${state.y}`;
          root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === state.view));
          root.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', state.filters.has(b.dataset.filter)));
          const monthKey = `${state.y}-${String(state.m + 1).padStart(2, '0')}`;
          const inMonth = visible().filter(e => e.date.startsWith(monthKey)).sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure));
          root.querySelector('#cal-count').textContent = `${inMonth.length} événement${inMonth.length > 1 ? 's' : ''} ce mois-ci`;

          if (state.view === 'liste') {
            body.innerHTML = inMonth.length ? `<ul class="list-plain panel ev-list">${inMonth.map(e => `
              <li>${dateBox(e.date)}<div style="flex:1"><span class="ev-cat" style="color:${color(e.cat)}">${label(e.cat)}</span>${e.mine ? ' <span class="badge badge-ok">Mon club</span>' : ''}<br><strong>${esc(e.titre)}</strong><br><span class="small muted">${fmtDate(e.date)}${e.heure ? ' · ' + e.heure.replace(':', 'h') : ''}${e.lieu ? ' · ' + esc(e.lieu) : ''}</span></div>
              <button type="button" class="btn btn-ghost btn-sm" data-ev="${e.id}">Voir les détails<span class="sr-only"> : ${esc(e.titre)}</span></button></li>`).join('')}</ul>`
              : '<div class="empty">Aucun événement ce mois-ci avec les filtres choisis.</div>';
            return;
          }
          // Vue mensuelle : semaines du lundi au dimanche.
          const first = new Date(state.y, state.m, 1);
          const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
          const todayIso = UI.todayISO();
          let cells = '';
          for (let i = 0; i < 42; i++) {
            const d = new Date(start); d.setDate(start.getDate() + i);
            const iso = UI.iso(d);
            if (i >= 35 && d.getMonth() !== state.m) break;
            const evs = visible().filter(e => e.date === iso);
            cells += `<div class="cal-cell ${d.getMonth() !== state.m ? 'out' : ''} ${iso === todayIso ? 'today' : ''}" role="gridcell" aria-label="${fmtDate(iso)}${evs.length ? ', ' + evs.length + ' événement(s)' : ''}">
              <span class="cal-day">${d.getDate()}</span>
              ${evs.map(e => `<button type="button" class="cal-ev ${e.mine ? 'mine' : ''}" style="border-color:${color(e.cat)};${window.innerWidth <= 720 ? 'background:' + color(e.cat) : ''}" data-ev="${e.id}" title="${esc(e.titre)}">${esc(e.titre)}<span class="sr-only"> — ${label(e.cat)}, voir les détails</span></button>`).join('')}
            </div>`;
          }
          body.innerHTML = `<div class="cal-grid" role="grid" aria-label="Calendrier de ${MONTHS[state.m]} ${state.y}">${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => `<div class="cal-dow" role="columnheader">${d}</div>`).join('')}${cells}</div>`;
        };

        root.addEventListener('click', e => {
          const t = e.target.closest('[data-cal],[data-view],[data-filter],[data-ev]'); if (!t) return;
          if (t.dataset.cal === 'prev') { state.m--; if (state.m < 0) { state.m = 11; state.y--; } }
          else if (t.dataset.cal === 'next') { state.m++; if (state.m > 11) { state.m = 0; state.y++; } }
          else if (t.dataset.cal === 'today') { state.y = today.getFullYear(); state.m = today.getMonth(); }
          else if (t.dataset.cal === 'close-detail') { detail.innerHTML = ''; return; }
          else if (t.dataset.view) state.view = t.dataset.view;
          else if (t.dataset.filter) {
            const f = t.dataset.filter;
            if (state.filters.has(f)) { if (state.filters.size > 1) state.filters.delete(f); else return UI.toast('Gardez au moins un filtre actif.', 'ℹ'); }
            else state.filters.add(f);
          }
          else if (t.dataset.ev) return showDetail(t.dataset.ev);
          render();
        });
        render();
      }
    };
  };
})();
