/**
 * Bonaparte Connect : choix du profil (AUTH-01), connexion de démonstration (AUTH-02), déconnexion (AUTH-03),
 * tableaux de bord (CON-01, 02, 07, 08), clubs (CON-03), inscription (CON-04), annonces (CON-09), ressources.
 */
(function () {
  const { esc, fmtDate, fmtShort, dateBox, badgeFictif, pageHero, notice, D } = UI;
  const V = window.Views;
  let selectedProfile = null;

  // Événements visibles pour un profil + activités ajoutées par l'élève.
  V.eventsFor = (profile) => {
    const base = D.events.filter(e => e.pour.includes('tous') || e.pour.includes(profile));
    if (profile !== 'eleve') return base;
    const extra = [];
    const dayIdx = { Dimanche: 0, Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6 };
    for (const ins of Store.demo().inscriptions.filter(i => i.agenda)) {
      const club = D.clubs.find(c => c.id === ins.clubId); if (!club) continue;
      const d = UI.parse(ins.date);
      while (d.getDay() !== dayIdx[club.jour]) d.setDate(d.getDate() + 1);
      for (let k = 0; k < 8; k++) {
        extra.push({ id: `club-${club.id}-${k}`, titre: `Club ${club.nom}`, date: UI.iso(d), heure: club.heure.split(' ')[0].replace('h', ':'), cat: 'activite', lieu: 'Campus', pour: ['eleve'], desc: `Ma participation (inscription simulée) — ${club.jour}, ${club.heure}.`, mine: true });
        d.setDate(d.getDate() + 7);
      }
    }
    return [...base, ...extra];
  };
  const upcoming = (profile, n = 4) => V.eventsFor(profile).filter(e => e.date >= UI.todayISO()).sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure)).slice(0, n);
  const placesLeft = club => club.places - (Store.getInscription(club.id) ? 1 : 0);

  // ---------------- AUTH-01 Choix du profil ----------------
  V.connect = () => {
    const current = Store.getProfile();
    selectedProfile = selectedProfile || current;
    return {
      title: 'Bonaparte Connect', nav: 'connect',
      html: `<section class="section"><div class="wrap auth-wrap">
        <div class="auth-logo"><span class="brand-kicker">Lycée français de Doha</span><br><span class="brand-name">Bonaparte</span></div>
        <h1 class="center">Bienvenue sur Bonaparte Connect</h1>
        <p class="lead center" style="margin:0 auto 1.5rem">Choisissez un profil de démonstration pour découvrir une expérience personnalisée.</p>
        ${current ? notice('info', `Vous êtes actuellement connecté en tant que <strong>${D.profiles[current].label}</strong>. <a href="#/espace">Aller à mon espace</a>`) : ''}
        <div class="profile-grid mt-1" role="radiogroup" aria-label="Profils de démonstration">
          ${Object.values(D.profiles).map(p => `
            <button type="button" class="profile-card" role="radio" aria-checked="${p.id === selectedProfile}" data-profile="${p.id}" tabindex="${(selectedProfile ? p.id === selectedProfile : p.id === 'parent') ? 0 : -1}">
              <span class="p-ico" aria-hidden="true">${p.icon}</span><strong>${p.label}</strong>
              <span class="muted small">${p.desc}</span><code>${p.email}</code>
            </button>`).join('')}
        </div>
        <p class="sr-only" role="status" id="profile-status"></p>
        <div class="btn-row mt-2" style="justify-content:center">
          <button type="button" class="btn btn-navy" id="continue-btn" ${selectedProfile ? '' : 'disabled aria-disabled="true"'}>Continuer</button>
          <a class="btn btn-ghost" href="#/">Retour au site</a>
        </div>
        <p class="center small muted mt-1">Démonstration uniquement : aucun compte réel, aucune donnée personnelle, aucune connexion aux services du lycée.</p>
      </div></section>`,
      after(root) {
        const cards = [...root.querySelectorAll('[data-profile]')], btn = root.querySelector('#continue-btn');
        const select = (id, focus) => {
          selectedProfile = id;
          cards.forEach(c => { const on = c.dataset.profile === id; c.setAttribute('aria-checked', on); c.tabIndex = on ? 0 : -1; if (on && focus) c.focus(); });
          btn.disabled = false; btn.removeAttribute('aria-disabled');
          root.querySelector('#profile-status').textContent = `Profil ${D.profiles[id].label} sélectionné`;
        };
        cards.forEach((c, i) => {
          c.addEventListener('click', () => select(c.dataset.profile));
          c.addEventListener('keydown', e => {
            const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (dir) { e.preventDefault(); select(cards[(i + dir + cards.length) % cards.length].dataset.profile, true); }
          });
        });
        btn.addEventListener('click', () => { if (selectedProfile) location.hash = '#/connect/login'; });
      }
    };
  };

  // ---------------- AUTH-02 Connexion de démonstration ----------------
  V.login = () => {
    if (!selectedProfile) selectedProfile = 'parent';
    const p = D.profiles[selectedProfile];
    return {
      title: 'Connexion de démonstration', nav: 'connect',
      html: `<section class="section"><div class="wrap" style="max-width:560px">
        <a class="back-link" href="#/connect">← Changer de profil</a>
        <div class="form-card">
          <span class="p-ico" style="font-size:2.2rem" aria-hidden="true">${p.icon}</span>
          <h1 style="font-size:1.9rem">Connexion — ${p.label}</h1>
          <p class="muted">Compte fictif préconfiguré. Aucun mot de passe n'est nécessaire.</p>
          <dl class="kv mb-1"><dt>Identifiant</dt><dd><code>${p.email}</code></dd><dt>Nom affiché</dt><dd>${esc(p.name)}</dd><dt>Profil</dt><dd>${p.label}</dd></dl>
          ${notice('info', 'La connexion est simulée dans votre navigateur. Elle n’utilise aucun compte réel du lycée.')}
          <div class="btn-row mt-1">
            <button type="button" class="btn btn-navy" id="login-btn">Accéder à la démonstration</button>
            <a class="btn btn-ghost" href="#/connect">Changer de profil</a>
            <a class="btn btn-ghost" href="#/">Retour à l'accueil</a>
          </div>
        </div>
      </div></section>`,
      after(root) {
        root.querySelector('#login-btn').addEventListener('click', () => {
          Store.login(selectedProfile);
          UI.toast(`Connecté en tant que ${p.label} (démo)`);
          location.hash = '#/espace';
        });
      }
    };
  };

  // ---------------- AUTH-03 Déconnexion ----------------
  V.logout = async () => {
    const ok = await UI.confirmDialog({ title: 'Se déconnecter ?', html: '<p>La session du profil et la conversation avec l’assistant seront effacées. Les données de démonstration (inscriptions simulées) sont conservées séparément.</p>', ok: 'Se déconnecter' });
    if (!ok) return;
    Store.logout(); selectedProfile = null;
    window.AI && AI.reset();
    UI.toast('Vous êtes déconnecté.');
    location.hash = '#/connect';
  };

  // ---------------- Tableaux de bord ----------------
  const dashHead = (p, sub) => `
    <section class="dash-head"><div class="wrap">
      <span class="profile-pill"><span aria-hidden="true">${p.icon}</span> Espace ${p.label} · démonstration</span>
      <h1>Bonjour, ${esc(p.name)}</h1><p class="mb-0">${sub}</p>
      <div class="btn-row mt-1"><a class="btn btn-ghost btn-sm" href="#/connect">Changer de profil</a><button type="button" class="btn btn-ghost btn-sm" data-action="logout">Se déconnecter</button></div>
    </div></section>`;
  const quick = items => `<div class="quick">${items.map(([ico, label, href, action, q]) => action
    ? `<button type="button" data-action="${action}" ${q ? `data-question="${esc(q)}"` : ''}><span class="q-ico" aria-hidden="true">${ico}</span>${label}</button>`
    : `<a href="${href}"><span class="q-ico" aria-hidden="true">${ico}</span>${label}</a>`).join('')}</div>`;
  const eventsCard = (profile, link = '#/espace/calendrier', title = 'Prochains événements') => {
    const ev = upcoming(profile);
    return `<div class="card"><div class="card-title-row"><h2>${title}</h2><a href="${link}">Calendrier →</a></div>
      ${ev.length ? `<ul class="list-plain">${ev.map(e => `<li>${dateBox(e.date)}<div><strong>${esc(e.titre)}</strong> ${e.mine ? '<span class="badge badge-ok">Mon club</span>' : ''}<br><span class="small muted">${e.heure ? e.heure.replace(':', 'h') + ' · ' : ''}${esc(e.lieu || D.eventCategories.find(c => c.id === e.cat).label)}</span></div></li>`).join('')}</ul>` : '<p class="muted">Aucun événement à venir.</p>'}
      <p class="small muted mb-0">${badgeFictif()} Événements de démonstration.</p></div>`;
  };
  const nextEvent = profile => {
    const e = upcoming(profile, 1)[0]; if (!e) return '';
    return `<div class="card next-event"><span class="eyebrow">Prochain événement</span><h3>${esc(e.titre)}</h3><p class="mb-0">${fmtDate(e.date)}${e.heure ? ' · ' + e.heure.replace(':', 'h') : ''}${e.lieu ? ' · ' + esc(e.lieu) : ''}</p><p class="small mb-0" style="color:#C9D3DE">${esc(e.desc)}</p></div>`;
  };
  const newsCard = (profile, link) => {
    const items = D.news.filter(n => n.pour.includes('tous') || n.pour.includes(profile)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
    return `<div class="card"><div class="card-title-row"><h2>Actualités</h2><a href="${link}">Tout voir →</a></div>
      <ul class="list-plain">${items.map(n => `<li><div><a href="${link}/${n.id}"><strong>${esc(n.titre)}</strong></a><br><span class="small muted">${esc(n.cat)} · ${fmtShort(n.date)}</span></div></li>`).join('')}</ul></div>`;
  };
  const aiCard = (q) => `<div class="card"><span class="icon-tile" aria-hidden="true">✦</span><h2 style="font-size:1.25rem">Bonaparte AI</h2><p class="muted small">Assistant local : il répond à partir des documents du lycée et affiche ses sources.</p><button type="button" class="btn btn-navy" data-action="open-ai" data-question="${esc(q)}">${esc(q)}</button><button type="button" class="btn btn-ghost mt-1" data-action="open-ai">Assistant IA</button></div>`;

  V.espace = () => {
    const profile = Store.getProfile();
    const p = D.profiles[profile];
    const builders = {
      // CON-01 Parent
      parent: () => `${dashHead(p, 'Les informations utiles à votre famille, en un coup d’œil.')}
        <div class="wrap dash-body"><div class="dash-grid">
          <div class="grid">
            ${nextEvent('parent')}
            <div class="card"><h2 style="font-size:1.3rem">Accès rapides</h2>${quick([['🗓️', 'Voir le calendrier', '#/espace/calendrier'], ['📰', 'Actualités', '#/espace/annonces'], ['ℹ️', 'Informations pratiques', '#/pratique'], ['📝', 'Admissions', '#/admissions'], ['✦', 'Assistant IA', '', 'open-ai'], ['🔁', 'Changer de profil', '#/connect']])}</div>
            ${eventsCard('parent')}
          </div>
          <div class="grid" style="align-content:start">
            <div class="card"><h2 style="font-size:1.25rem">Informations importantes</h2>
              ${notice('warn', '<strong>Réunion parents-professeurs</strong> : annonce fictive de démonstration. <a href="#/espace/annonces/n8">Lire</a>')}
              <ul class="list-plain mt-1"><li><a href="#/pratique/restauration">🍽️ Restauration</a></li><li><a href="#/pratique/transport">🚌 Transport</a></li><li><a href="#/pratique/sante">🩺 Santé scolaire</a></li></ul>
              <p class="small muted mb-0">Ces informations sont fictives et ne concernent pas un véritable enfant.</p></div>
            ${newsCard('parent', '#/espace/annonces')}
            <div class="card"><h2 style="font-size:1.25rem">Admissions</h2><p class="small muted">Inscrire un frère ou une sœur ? Consultez les étapes ou simulez une demande.</p><div class="btn-row"><a class="btn btn-ghost btn-sm" href="#/admissions">Admissions</a><a class="btn btn-ghost btn-sm" href="#/admissions/simulation">Simuler</a></div></div>
            ${aiCard('Où puis-je trouver les informations sur la restauration ?')}
          </div></div></div>`,

      // CON-02 Élève
      eleve: () => {
        const ins = Store.demo().inscriptions;
        const compass = Store.demo().compass;
        const recos = D.clubs.filter(c => !ins.some(i => i.clubId === c.id)).slice(0, 3);
        return `${dashHead(p, 'Ton agenda, tes clubs et ton orientation.')}
        <div class="wrap dash-body"><div class="dash-grid">
          <div class="grid">
            ${nextEvent('eleve')}
            <div class="card"><h2 style="font-size:1.3rem">Accès rapides</h2>${quick([['🎭', 'Découvrir les clubs', '#/espace/clubs'], ['🗓️', 'Mon agenda', '#/espace/calendrier'], ['🧭', 'Explorer mon orientation', '#/compass'], ['📰', 'Actualités', '#/espace/annonces'], ['✦', 'Assistant IA', '', 'open-ai'], ['🔁', 'Changer de profil', '#/connect']])}</div>
            ${eventsCard('eleve', '#/espace/calendrier', 'Prochains événements')}
          </div>
          <div class="grid" style="align-content:start">
            <div class="card"><div class="card-title-row"><h2>Mes activités</h2><a href="#/espace/clubs">Clubs →</a></div>
              ${ins.length ? `<ul class="list-plain">${ins.map(i => { const c = D.clubs.find(x => x.id === i.clubId); return c ? `<li><div><a href="#/espace/clubs/${c.id}"><strong>${esc(c.nom)}</strong></a><br><span class="small muted">${c.jour} · ${c.heure}</span></div><span class="badge badge-ok" style="margin-left:auto">Inscrit·e</span></li>` : ''; }).join('')}</ul>` : '<p class="muted small">Aucune inscription pour le moment.</p>'}</div>
            <div class="card"><div class="card-title-row"><h2>Clubs recommandés</h2></div>
              <ul class="list-plain">${recos.map(c => `<li><div><a href="#/espace/clubs/${c.id}"><strong>${esc(c.nom)}</strong></a><br><span class="small muted">${c.cat} · ${c.jour}</span></div></li>`).join('')}</ul></div>
            <div class="card"><h2 style="font-size:1.25rem">Orientation</h2>
              ${compass ? `<p class="small">Dernière exploration : <strong>${esc(compass.niveau)}</strong> — ${compass.specialites.length} spécialité(s) explorée(s).</p>` : '<p class="small muted">Découvre les spécialités et les études possibles avec Bonaparte Compass.</p>'}
              <a class="btn btn-navy btn-sm" href="#/compass">Explorer mon orientation</a></div>
            ${newsCard('eleve', '#/espace/annonces')}
            ${aiCard('Quels clubs puis-je rejoindre ?')}
          </div></div></div>`;
      },

      // CON-07 Enseignant
      enseignant: () => `${dashHead(p, 'Annonces, agenda et ressources — interface de démonstration.')}
        <div class="wrap dash-body"><div class="dash-grid">
          <div class="grid">
            ${nextEvent('enseignant')}
            <div class="card"><h2 style="font-size:1.3rem">Accès rapides</h2>${quick([['📢', 'Annonces', '#/espace/annonces'], ['🗓️', 'Agenda', '#/espace/calendrier'], ['📚', 'Ressources pédagogiques', '#/espace/ressources'], ['ℹ️', 'Informations pratiques', '#/pratique'], ['✦', 'Assistant IA', '', 'open-ai'], ['🔁', 'Changer de profil', '#/connect']])}</div>
            ${eventsCard('enseignant', '#/espace/calendrier', 'Événements')}
          </div>
          <div class="grid" style="align-content:start">
            ${newsCard('enseignant', '#/espace/annonces').replace('<h2>Actualités</h2>', '<h2>Actualités institutionnelles</h2>')}
            <div class="card"><div class="card-title-row"><h2>Ressources</h2><a href="#/espace/ressources">Tout voir →</a></div>
              <ul class="list-plain">${D.resources.slice(0, 3).map(r => `<li><div><a href="#/espace/ressources/${r.id}"><strong>${esc(r.titre)}</strong></a><br><span class="small muted">${r.type}</span></div></li>`).join('')}</ul>
              <p class="small muted mb-0">${badgeFictif()} Ressources fictives.</p></div>
            ${notice('info', 'Aucun espace de notes, de dossiers d’élèves ou de données professionnelles réelles n’est prévu dans ce prototype.')}
            ${aiCard('Où consulter le calendrier des événements ?')}
          </div></div></div>`,

      // CON-08 Visiteur
      visiteur: () => `${dashHead(p, 'Découvrez le lycée et préparez votre projet d’admission.')}
        <div class="wrap dash-body"><div class="dash-grid">
          <div class="grid">
            <div class="card"><h2 style="font-size:1.3rem">Découvrir le lycée</h2>
              <div class="split" style="gap:1.25rem"><div><p>Établissement du réseau AEFE, homologué, plus de 2 100 élèves de plus de 70 nationalités.</p><a class="btn btn-navy btn-sm" href="#/decouvrir">Découvrir le lycée</a></div><img src="img/facade.webp" alt="Façade du lycée" style="aspect-ratio:16/10"></div></div>
            <div class="card"><h2 style="font-size:1.3rem">Les cycles</h2>
              <div class="quick">${D.cycles.map(c => `<a href="#/enseignement/${c.id}"><span class="q-ico" aria-hidden="true">🎓</span>${c.titre}<span class="small muted" style="font-weight:400">${c.ages}</span></a>`).join('')}</div>
              <a class="btn btn-ghost btn-sm mt-1" href="#/enseignement">Découvrir l'enseignement</a></div>
            <div class="card"><h2 style="font-size:1.3rem">Projet éducatif</h2><p class="muted">« Excellence pour tous, réussite de chacun » : exigence, esprit critique, créativité, inclusion.</p><a class="btn btn-ghost btn-sm" href="#/decouvrir/projet">Le projet éducatif</a></div>
          </div>
          <div class="grid" style="align-content:start">
            <div class="card"><h2 style="font-size:1.25rem">Admissions</h2><ol class="small" style="padding-left:1.1rem"><li>Demande en ligne</li><li>Entretien ou tests</li><li>Confirmation</li><li>Inscription et arrivée</li></ol>
              <div class="btn-row"><a class="btn btn-navy btn-sm" href="#/admissions">Préparer une admission</a><a class="btn btn-ghost btn-sm" href="#/admissions/simulation">Simuler une demande</a></div></div>
            <div class="card"><h2 style="font-size:1.25rem">Questions fréquentes</h2><ul class="list-plain">${D.faq.slice(0, 3).map(f => `<li><a href="#/espace/faq">${esc(f.q)}</a></li>`).join('')}</ul><a class="btn btn-ghost btn-sm" href="#/espace/faq">Consulter les questions fréquentes</a></div>
            <div class="card"><h2 style="font-size:1.25rem">Contacter le lycée</h2><p class="small muted">Via les coordonnées officielles publiées par l'établissement.</p>${UI.officialLink(D.officialPages.contact, 'Page Contact officielle')}</div>
            ${aiCard('Comment fonctionne le système éducatif du lycée ?')}
          </div></div></div>`
    };
    return { title: 'Espace ' + p.label, nav: 'connect', html: builders[profile]() };
  };

  // ---------------- CON-03 Clubs & CON-04 Inscription ----------------
  const clubState = { cat: 'Tous' };
  V.clubs = (id, action) => {
    const profile = Store.getProfile();
    const back = `<a class="back-link" href="#/espace">← Retour au tableau de bord</a>`;
    if (id) {
      const c = D.clubs.find(x => x.id === id);
      if (!c) return V.notFound();
      if (action === 'inscription') return V.inscription(c);
      const ins = Store.getInscription(c.id);
      const left = placesLeft(c);
      const life = D.life.find(l => l.club === c.id);
      return {
        title: c.nom, nav: 'connect',
        html: `<section class="section"><div class="wrap" style="max-width:860px">
          <a class="back-link" href="#/espace/clubs">← Retour à la liste des clubs</a>
          <div class="form-card reveal">
            <div class="pill-row mb-1"><span class="badge">${c.cat}</span>${badgeFictif()}${ins ? '<span class="badge badge-ok">Inscrit·e</span>' : ''}</div>
            <h1 style="font-size:2rem">Club ${esc(c.nom)}</h1>
            ${life ? `<img class="article-img" src="${life.img}" alt="${esc(life.alt)}" style="aspect-ratio:21/9">` : ''}
            <p class="lead">${esc(c.desc)}</p>
            <dl class="kv mb-1"><dt>Jour</dt><dd>${c.jour}</dd><dt>Horaire</dt><dd>${c.heure}</dd><dt>Niveaux</dt><dd>${c.niveaux}</dd><dt>Places</dt><dd>${left} restantes sur ${c.places}</dd></dl>
            <div class="progress-bar mb-1" role="img" aria-label="${c.places - left} places occupées sur ${c.places}"><span style="width:${((c.places - left) / c.places) * 100}%"></span></div>
            <div class="btn-row">
              ${profile === 'eleve'
                ? (ins ? `<a class="btn btn-ghost" href="#/espace/calendrier">Voir dans mon agenda</a><button type="button" class="btn btn-danger" data-action="unsubscribe" data-club="${c.id}">Annuler mon inscription</button>`
                       : `<a class="btn btn-navy" href="#/espace/clubs/${c.id}/inscription">Participer</a>`)
                : `<span class="small muted">L'inscription simulée est réservée au profil Élève.</span> <a class="btn btn-ghost btn-sm" href="#/connect">Changer de profil</a>`}
              <a class="btn btn-ghost" href="#/espace/clubs">Retour</a>
            </div>
          </div></div></section>`
      };
    }
    const cats = ['Tous', ...new Set(D.clubs.map(c => c.cat))];
    return {
      title: 'Clubs et activités', nav: 'connect',
      html: `${pageHero({ eyebrow: 'Bonaparte Life · Connect', title: 'Clubs et activités', lead: 'Jours, horaires et places sont fictifs. Inscription simulée réservée au profil Élève.' })}
        <section class="section"><div class="wrap">${back}
          <div class="tabs" role="group" aria-label="Filtrer les clubs par catégorie">${cats.map(c => `<button type="button" class="chip" data-club-cat="${c}" aria-pressed="${c === clubState.cat}">${c}</button>`).join('')}</div>
          <p class="result-count" id="club-count" role="status"></p>
          <div class="grid g3" id="club-list"></div>
        </div></section>`,
      after(root) {
        const render = () => {
          const items = D.clubs.filter(c => clubState.cat === 'Tous' || c.cat === clubState.cat);
          root.querySelectorAll('[data-club-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.clubCat === clubState.cat));
          root.querySelector('#club-count').textContent = `${items.length} club${items.length > 1 ? 's' : ''}`;
          root.querySelector('#club-list').innerHTML = items.map(c => {
            const ins = Store.getInscription(c.id);
            return `<article class="card">
              <div class="pill-row"><span class="badge">${c.cat}</span>${ins ? '<span class="badge badge-ok">Inscrit·e</span>' : ''}</div>
              <h3>${esc(c.nom)}</h3><p class="muted small">${esc(c.desc)}</p>
              <dl class="kv small"><dt>Quand</dt><dd>${c.jour}, ${c.heure}</dd><dt>Places</dt><dd>${placesLeft(c)} / ${c.places}</dd></dl>
              <div class="card-foot"><a class="btn btn-ghost btn-sm" href="#/espace/clubs/${c.id}">En savoir plus</a>
                ${profile === 'eleve' && !ins ? `<a class="btn btn-navy btn-sm" href="#/espace/clubs/${c.id}/inscription">Participer</a>` : ''}</div>
            </article>`;
          }).join('');
        };
        root.addEventListener('click', e => { const b = e.target.closest('[data-club-cat]'); if (b) { clubState.cat = b.dataset.clubCat; render(); } });
        render();
      }
    };
  };

  V.inscription = (c) => {
    if (Store.getProfile() !== 'eleve') return V.restricted('eleve');
    const p = D.profiles.eleve;
    return {
      title: 'Inscription — ' + c.nom, nav: 'connect',
      html: `<section class="section"><div class="wrap" style="max-width:720px">
        <a class="back-link" href="#/espace/clubs/${c.id}">← Retour à la fiche du club</a>
        <div id="ins-zone">
        <form class="form form-card" id="ins-form" novalidate>
          <h1 style="font-size:1.9rem">Inscription à une activité</h1>
          ${notice('warn', 'Inscription <strong>simulée</strong> : rien n’est transmis au lycée.')}
          <div class="field"><label for="ins-name">Nom de démonstration</label><input type="text" id="ins-name" value="${esc(p.name)}" maxlength="40" aria-describedby="ins-name-err"><span class="error-msg" id="ins-name-err" hidden></span></div>
          <div class="field"><label for="ins-club">Club choisi</label><select id="ins-club">${D.clubs.filter(x => !Store.getInscription(x.id) || x.id === c.id).map(x => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.nom)} — ${x.jour}, ${x.heure}</option>`).join('')}</select></div>
          <fieldset class="field" aria-describedby="ins-dispo-err"><legend>Disponibilité</legend>
            <label class="choice"><input type="radio" name="dispo" value="toutes"> <span>Je suis disponible à toutes les séances</span></label>
            <label class="choice"><input type="radio" name="dispo" value="partielle"> <span>Je serai absent·e à certaines séances</span></label>
            <span class="error-msg" id="ins-dispo-err" hidden></span>
          </fieldset>
          <label class="choice"><input type="checkbox" id="ins-agenda" checked> <span>Ajouter l'activité à mon agenda de démonstration</span></label>
          <div class="btn-row"><button type="submit" class="btn btn-navy">Confirmer l'inscription</button><a class="btn btn-ghost" href="#/espace/clubs">Retour</a></div>
        </form></div>
      </div></section>`,
      after(root) {
        const f = root.querySelector('#ins-form');
        f.addEventListener('submit', e => {
          e.preventDefault();
          const name = root.querySelector('#ins-name'), nErr = root.querySelector('#ins-name-err'), dErr = root.querySelector('#ins-dispo-err');
          const dispo = f.dispo.value;
          const nameBad = name.value.trim().length < 2;
          name.setAttribute('aria-invalid', nameBad); nErr.hidden = !nameBad; nErr.textContent = nameBad ? 'Indiquez un nom de démonstration (au moins 2 caractères).' : '';
          dErr.hidden = !!dispo; dErr.textContent = dispo ? '' : 'Choisissez votre disponibilité.';
          if (nameBad) return name.focus();
          if (!dispo) return f.querySelector('input[name=dispo]').focus();
          const club = D.clubs.find(x => x.id === root.querySelector('#ins-club').value);
          const agenda = root.querySelector('#ins-agenda').checked;
          Store.addInscription({ clubId: club.id, name: name.value.trim(), dispo, agenda, date: UI.todayISO() });
          root.querySelector('#ins-zone').innerHTML = `
            <div class="form-card reveal" tabindex="-1" id="ins-ok">
              ${notice('ok', '<strong>Inscription confirmée (simulation).</strong>')}
              <h2 class="mt-1">Club ${esc(club.nom)}</h2>
              <dl class="kv"><dt>Participant·e</dt><dd>${esc(name.value.trim())}</dd><dt>Quand</dt><dd>${club.jour}, ${club.heure}</dd><dt>Disponibilité</dt><dd>${dispo === 'toutes' ? 'Toutes les séances' : 'Partielle'}</dd><dt>Agenda</dt><dd>${agenda ? 'Ajouté à votre agenda de démonstration' : 'Non ajouté'}</dd></dl>
              <div class="btn-row mt-1">${agenda ? '<a class="btn btn-navy" href="#/espace/calendrier">Voir mon agenda</a>' : ''}<a class="btn btn-ghost" href="#/espace/clubs">Autres clubs</a><a class="btn btn-ghost" href="#/espace">Tableau de bord</a></div>
            </div>`;
          root.querySelector('#ins-ok').focus();
          UI.toast(`Inscription simulée au club ${club.nom}`);
        });
      }
    };
  };

  // ---------------- CON-09 Annonces ----------------
  V.annonces = (id) => {
    const profile = Store.getProfile();
    return V.actualites(id, {
      base: '#/espace/annonces/', nav: 'connect', title: 'Actualités et annonces', hero: !id,
      lead: `Les annonces visibles pour le profil ${D.profiles[profile].label}.`,
      pool: D.news.filter(n => n.pour.includes('tous') || n.pour.includes(profile)),
      backLabel: 'Retour aux annonces',
      back: '<a class="back-link" href="#/espace">← Retour au tableau de bord</a>'
    });
  };

  // ---------------- Ressources (Enseignant) ----------------
  V.ressources = (id) => {
    if (Store.getProfile() !== 'enseignant') return V.restricted('enseignant');
    const r = id && D.resources.find(x => x.id === id);
    return {
      title: 'Ressources pédagogiques', nav: 'connect',
      html: `${pageHero({ eyebrow: 'Espace Enseignant', title: 'Ressources pédagogiques', lead: 'Ressources fictives de démonstration.' })}
        <section class="section"><div class="wrap">
          <a class="back-link" href="#/espace">← Retour au tableau de bord</a>
          <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));align-items:start">
            <div class="grid">${D.resources.map(x => `<a class="card card-link" href="#/espace/ressources/${x.id}" ${r && r.id === x.id ? 'aria-current="true" style="border:2px solid var(--navy)"' : ''}><div class="pill-row"><span class="badge">${x.type}</span>${badgeFictif()}</div><h3>${esc(x.titre)}</h3><p class="muted small mb-0">${esc(x.desc)}</p></a>`).join('')}</div>
            <div id="res-detail" tabindex="-1">${r ? `<div class="panel reveal" style="position:sticky;top:90px"><div class="pill-row mb-1"><span class="badge">${r.type}</span>${badgeFictif()}</div><h2>${esc(r.titre)}</h2><p class="muted">${esc(r.desc)}</p><div class="pre">${esc(r.contenu)}</div>
              <div class="btn-row mt-1"><button type="button" class="btn btn-navy" data-action="copy" data-text="${esc(r.titre + '\n\n' + r.contenu)}">Copier le contenu</button><a class="btn btn-ghost" href="#/espace/ressources">Fermer</a></div></div>` : '<div class="empty">Sélectionnez une ressource pour l’afficher.</div>'}</div>
          </div>
        </div></section>`,
      after(root) { if (r && window.innerWidth < 700) root.querySelector('#res-detail').scrollIntoView(); }
    };
  };

  V.espaceFaq = () => V.faq({ nav: 'connect', back: '<a class="back-link" href="#/espace">← Retour au tableau de bord</a>' });

  V.restricted = (needed) => ({
    title: 'Accès réservé', nav: 'connect',
    html: `<section class="section"><div class="wrap" style="max-width:640px"><div class="form-card center">
      <span style="font-size:2.5rem" aria-hidden="true">🔒</span><h1 style="font-size:1.8rem">Accès réservé</h1>
      <p class="muted">Cette fonction est prévue pour le profil <strong>${D.profiles[needed].label}</strong>. Chaque profil n'accède qu'aux fonctions qui le concernent.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn-navy" href="#/connect">Changer de profil</a><a class="btn btn-ghost" href="#/espace">Mon tableau de bord</a></div>
    </div></div></section>`
  });
})();
