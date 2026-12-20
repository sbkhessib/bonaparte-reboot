/** Utilitaires d'interface partagés : échappement, dates, notifications, confirmation, accessibilité. */
(function () {
  const D = window.BR_DATA;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const MONTHS_S = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const parse = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fmtDate = s => { const d = parse(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  const fmtShort = s => { const d = parse(s); return `${d.getDate()} ${MONTHS_S[d.getMonth()]} ${d.getFullYear()}`; };
  const dateBox = s => { const d = parse(s); return `<div class="date-box" aria-hidden="true"><b>${d.getDate()}</b><span>${MONTHS_S[d.getMonth()]}</span></div>`; };
  const todayISO = () => iso(new Date());

  // --- Notifications ---
  function toast(msg, icon = '✓') {
    const zone = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span aria-hidden="true">${icon}</span><span>${esc(msg)}</span>`;
    zone.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  // --- Piège de focus pour les fenêtres modales ---
  const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const items = [...container.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  // --- Boîte de confirmation (retourne une promesse) ---
  function confirmDialog({ title, html, ok = 'Confirmer', danger = false }) {
    return new Promise(resolve => {
      const modal = document.getElementById('modal');
      const okBtn = document.getElementById('modal-ok'), cancel = document.getElementById('modal-cancel');
      const opener = document.activeElement;
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-text').innerHTML = html;
      okBtn.textContent = ok;
      okBtn.className = 'btn ' + (danger ? 'btn-danger' : 'btn-navy');
      modal.hidden = false;
      cancel.focus();
      const close = val => { modal.hidden = true; modal.removeEventListener('keydown', onKey); okBtn.onclick = cancel.onclick = null; opener && opener.focus && opener.focus(); resolve(val); };
      const onKey = e => { if (e.key === 'Escape') close(false); trapFocus(modal, e); };
      modal.addEventListener('keydown', onKey);
      okBtn.onclick = () => close(true);
      cancel.onclick = () => close(false);
    });
  }

  // --- Préférences d'accessibilité (Bonaparte Access) ---
  function applyPrefs(p = Store.prefs()) {
    const root = document.documentElement;
    root.style.setProperty('--text-scale', p.scale);
    root.classList.toggle('hc', !!p.contrast);
    root.classList.toggle('reduce-motion', !!p.motion);
    root.classList.toggle('readable', !!p.readable);
  }
  function a11yControlsHTML() {
    const p = Store.prefs();
    const sw = (key, label, sub) => `
      <div class="a11y-row">
        <span id="lbl-${key}" class="lbl">${label}<span class="sub">${sub}</span></span>
        <button type="button" class="switch" role="switch" aria-checked="${!!p[key]}" aria-labelledby="lbl-${key}" data-action="a11y-toggle" data-key="${key}"></button>
      </div>`;
    return `
      <div class="a11y-row">
        <span class="lbl" id="lbl-size">Taille du texte<span class="sub">De 90 % à 160 %</span></span>
        <div class="size-ctrl" role="group" aria-labelledby="lbl-size">
          <button type="button" class="btn btn-ghost btn-sm" data-action="a11y-size" data-step="-0.1" ${p.scale <= 0.9 ? 'disabled' : ''} aria-label="Diminuer la taille du texte">A−</button>
          <output aria-live="polite">${Math.round(p.scale * 100)} %</output>
          <button type="button" class="btn btn-ghost btn-sm" data-action="a11y-size" data-step="0.1" ${p.scale >= 1.6 ? 'disabled' : ''} aria-label="Augmenter la taille du texte">A+</button>
        </div>
      </div>
      ${sw('contrast', 'Contraste renforcé', 'Couleurs plus marquées, liens soulignés')}
      ${sw('motion', 'Réduire les animations', 'Supprime les effets de mouvement')}
      ${sw('readable', 'Police plus lisible', 'Lettres et mots plus espacés')}
      <div class="btn-row mt-1">
        <button type="button" class="btn btn-ghost btn-sm" data-action="a11y-reset">Réinitialiser les préférences</button>
        <a href="#/accessibilite" class="btn btn-ghost btn-sm" data-action="close-a11y">En savoir plus</a>
      </div>
      <p class="small muted mt-1 mb-0">Préférences enregistrées uniquement dans ce navigateur.</p>`;
  }
  function refreshA11yControls() {
    document.querySelectorAll('[data-a11y-controls], #a11y-controls').forEach(el => {
      const focusedKey = document.activeElement?.dataset?.key || document.activeElement?.dataset?.step;
      el.innerHTML = a11yControlsHTML();
      if (focusedKey) el.querySelector(`[data-key="${focusedKey}"], [data-step="${focusedKey}"]`)?.focus();
    });
  }
  function updatePref(fn) { const p = Store.prefs(); fn(p); p.scale = Math.round(Math.min(1.6, Math.max(0.9, p.scale)) * 10) / 10; Store.savePrefs(p); applyPrefs(p); refreshA11yControls(); }

  // --- Petits composants ---
  const badgeFictif = (fictif = true) => fictif ? '<span class="badge badge-fictif" title="Contenu inventé pour la démonstration">Fictif</span>' : '';
  const badgeOfficiel = () => '<span class="badge badge-officiel" title="Information publiée par le lycée">Source officielle</span>';
  const pageHero = ({ eyebrow, title, lead, img, alt, crumbs }) => `
    <section class="page-hero ${img ? 'has-img' : ''}">
      ${img ? `<img class="hero-img" src="${img}" alt="${esc(alt || '')}">` : ''}
      <div class="wrap">
        ${crumbs ? `<nav class="crumbs" aria-label="Fil d'Ariane">${crumbs}</nav>` : ''}
        ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
        <h1>${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
      </div>
    </section>`;
  const notice = (type, html, icon) => `<div class="notice notice-${type}"><span aria-hidden="true">${icon || { info: 'ℹ', warn: '⚠', ok: '✓', err: '⚠' }[type]}</span><div>${html}</div></div>`;
  const officialLink = (href, label = 'Consulter la page officielle') => `<a class="btn btn-ghost btn-sm" href="${href}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span><span class="sr-only">(nouvel onglet)</span></a>`;

  window.UI = { esc, fmtDate, fmtShort, dateBox, parse, iso, todayISO, MONTHS, DAYS, toast, confirmDialog, trapFocus, applyPrefs, a11yControlsHTML, refreshA11yControls, updatePref, badgeFictif, badgeOfficiel, pageHero, notice, officialLink, D };
})();
