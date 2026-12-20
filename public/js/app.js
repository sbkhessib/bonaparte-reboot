/**
 * Routeur et actions globales de Bonaparte Reboot.
 * Les adresses sont de la forme #/rubrique/sous-rubrique : le site fonctionne sans rechargement de page.
 */
(function () {
  const app = document.getElementById('app');
  const V = window.Views;

  // Table des routes : [motif, fonction de vue, profil requis ?]
  const routes = [
    [/^\/?$/, () => V.home()],
    [/^\/decouvrir(?:\/(\w+))?$/, m => V.decouvrir(m[1])],
    [/^\/enseignement(?:\/(\w+))?$/, m => V.enseignement(m[1])],
    [/^\/vie(?:\/([\w-]+))?$/, m => V.vie(m[1])],
    [/^\/orientation$/, () => V.orientation()],
    [/^\/compass$/, () => V.compass()],
    [/^\/admissions(?:\/(\w+))?$/, m => V.admissions(m[1])],
    [/^\/pratique(?:\/(\w+))?$/, m => V.pratique(m[1])],
    [/^\/actualites(?:\/(\w+))?$/, m => V.actualites(m[1])],
    [/^\/faq$/, () => V.faq()],
    [/^\/accessibilite$/, () => V.accessibilite()],
    [/^\/a-propos$/, () => V.apropos()],
    [/^\/connect$/, () => V.connect()],
    [/^\/connect\/login$/, () => V.login()],
    [/^\/espace$/, () => V.espace(), true],
    [/^\/espace\/calendrier$/, () => V.calendrier(), true],
    [/^\/espace\/clubs(?:\/([\w-]+))?(?:\/(inscription))?$/, m => V.clubs(m[1], m[2]), true],
    [/^\/espace\/annonces(?:\/(\w+))?$/, m => V.annonces(m[1]), true],
    [/^\/espace\/ressources(?:\/(\w+))?$/, m => V.ressources(m[1]), true],
    [/^\/espace\/faq$/, () => V.espaceFaq(), true]
  ];

  let lastPath = null;
  function router() {
    let path = (location.hash || '#/').slice(1) || '/';
    if (path === '/assistant') { history.replaceState(null, '', lastPath ? '#' + lastPath : '#/'); if (!lastPath) router(); AI.open(); return; }
    let view = null;
    for (const [re, fn, needsProfile] of routes) {
      const m = path.match(re);
      if (!m) continue;
      if (needsProfile && !Store.getProfile()) {
        UI.toast('Choisissez d’abord un profil de démonstration.', 'ℹ');
        location.replace('#/connect'); return;
      }
      view = fn(m); break;
    }
    view = view || V.notFound();
    const samePage = lastPath && lastPath.split('/')[1] === path.split('/')[1] && lastPath.split('/').length === path.split('/').length && path.split('/')[1] === 'pratique';
    // Conteneur neuf à chaque page : les écouteurs de l'ancienne page disparaissent avec elle.
    const page = document.createElement('div');
    page.innerHTML = view.html;
    app.replaceChildren(page);
    document.title = `${view.title} — Lycée français Bonaparte`;
    document.querySelectorAll('.main-nav [data-nav]').forEach(a => { if (a.dataset.nav === view.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (view.after) view.after(page);
    closeMenu();
    // Changement de page : on remonte en haut et on place le focus sur le contenu (lecteurs d'écran).
    if (!samePage && !(view.after && /\/admissions\/(etapes|documents|infos)$/.test(path))) {
      window.scrollTo(0, 0);
      // Pas au premier chargement : le lien « Aller au contenu » doit rester le premier arrêt du clavier.
      if (lastPath !== null) document.getElementById('main').focus({ preventScroll: true });
    }
    lastPath = path;
    updateConnectBtn();
  }

  function updateConnectBtn() {
    const p = Store.getProfile(), btn = document.getElementById('connect-btn');
    btn.innerHTML = p ? `<span class="hide-sm">Mon espace · </span>${UI.D.profiles[p].label}` : '<span class="hide-sm">Bonaparte </span>Connect';
    btn.setAttribute('href', p ? '#/espace' : '#/connect');
  }

  // ---------- Menu mobile ----------
  const nav = document.getElementById('main-nav'), toggle = document.querySelector('.menu-toggle');
  function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  function setHeaderHeight() { document.documentElement.style.setProperty('--header-h', document.querySelector('.site-header').offsetHeight + 'px'); }

  // ---------- Panneau d'accessibilité ----------
  const a11yPanel = document.getElementById('a11y-panel');
  let a11yOpener = null;
  function openA11y() { a11yOpener = document.activeElement; document.getElementById('a11y-controls').innerHTML = UI.a11yControlsHTML(); a11yPanel.hidden = false; a11yPanel.querySelector('button').focus(); }
  function closeA11y() { a11yPanel.hidden = true; a11yOpener && a11yOpener.focus(); }
  a11yPanel.addEventListener('keydown', e => { if (e.key === 'Escape') closeA11y(); UI.trapFocus(a11yPanel, e); });

  // ---------- Actions globales (délégation) ----------
  document.addEventListener('click', async e => {
    if (!a11yPanel.hidden && !a11yPanel.contains(e.target) && !e.target.closest('[data-action="open-a11y"]')) closeA11y();
    const t = e.target.closest('[data-action]'); if (!t) return;
    const a = t.dataset.action;
    switch (a) {
      case 'open-ai': e.preventDefault(); closeMenu(); AI.open(t.dataset.question); break;
      case 'close-ai': AI.close(); break;
      case 'ai-new': AI.newConversation(); break;
      case 'ai-clear': AI.clear(); break;
      case 'toggle-menu': { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); if (open) nav.querySelector('a').focus(); break; }
      case 'open-a11y': a11yPanel.hidden ? openA11y() : closeA11y(); break;
      case 'close-a11y': closeA11y(); break;
      case 'a11y-size': UI.updatePref(p => { p.scale += Number(t.dataset.step); }); UI.toast(`Taille du texte : ${Math.round(Store.prefs().scale * 100)} %`, 'Aa'); break;
      case 'a11y-toggle': UI.updatePref(p => { p[t.dataset.key] = !p[t.dataset.key]; }); break;
      case 'a11y-reset': Store.savePrefs({}); UI.applyPrefs(); UI.refreshA11yControls(); UI.toast('Préférences réinitialisées'); break;
      case 'logout': V.logout(); break;
      case 'reload': e.preventDefault(); router(); break;
      case 'unsubscribe': {
        const club = UI.D.clubs.find(c => c.id === t.dataset.club);
        if (await UI.confirmDialog({ title: 'Annuler l’inscription ?', html: `<p>Votre inscription simulée au club <strong>${UI.esc(club.nom)}</strong> sera retirée, ainsi que les séances de votre agenda.</p>`, ok: 'Annuler l’inscription', danger: true })) {
          Store.removeInscription(club.id); UI.toast('Inscription annulée'); router();
        }
        break;
      }
      case 'reset-demo':
        if (await UI.confirmDialog({ title: 'Réinitialiser les données de démo ?', html: '<p>Les inscriptions simulées, demandes d’admission simulées et l’exploration Compass seront effacées de ce navigateur.</p>', ok: 'Réinitialiser', danger: true })) {
          Store.resetDemo(); UI.toast('Données de démonstration réinitialisées'); router();
        }
        break;
      case 'copy': {
        try { await navigator.clipboard.writeText(t.dataset.text); UI.toast('Contenu copié'); } catch { UI.toast('Copie impossible dans ce navigateur', '⚠'); }
        break;
      }
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); toggle.focus(); } });

  // Logo officiel : si le fichier img/logo-officiel.png est fourni, il est affiché tel quel (sans modification).
  const logo = new Image();
  logo.onload = () => { logo.alt = ''; document.getElementById('brand-logo').appendChild(logo); };
  logo.src = 'img/logo-officiel.png';

  // Bouton flottant de l'assistant (visible sur toutes les pages).
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'btn btn-navy fab-ai'; fab.dataset.action = 'open-ai';
  fab.innerHTML = '<span aria-hidden="true">✦</span> Bonaparte AI';
  document.body.appendChild(fab);

  UI.applyPrefs();
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);
  window.addEventListener('hashchange', router);
  router();
})();
