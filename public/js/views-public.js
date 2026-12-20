/**
 * Pages du site institutionnel public (PUB-01 à PUB-08) + FAQ, Accessibilité, À propos.
 * Chaque vue retourne { title, nav, html, after? } ; `after` branche les interactions après affichage.
 */
(function () {
  const { esc, fmtDate, fmtShort, badgeFictif, badgeOfficiel, pageHero, notice, officialLink, D } = UI;
  const V = window.Views = window.Views || {};
  const askBtn = (q, label = 'Poser une question à l’assistant') =>
    `<button type="button" class="btn btn-ghost" data-action="open-ai" ${q ? `data-question="${esc(q)}"` : ''}><span aria-hidden="true">✦</span> ${label}</button>`;

  // ---------------- PUB-01 Accueil ----------------
  V.home = () => {
    const news = [...D.news].filter(n => n.pour.includes('tous')).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
    return {
      title: 'Accueil', nav: 'accueil',
      html: `
      <section class="hero">
        <img class="hero-img" src="img/facade.webp" alt="Entrée principale du Lycée français de Doha Bonaparte, encadrée par les drapeaux français et qatarien">
        <div class="wrap hero-content">
          <span class="eyebrow">Lycée français de Doha · Réseau AEFE</span>
          <h1>Une éducation française, ouverte sur le monde.</h1>
          <p class="lead">De la maternelle à la Terminale, le Lycée Bonaparte accompagne chaque élève avec exigence et bienveillance : « Excellence pour tous, réussite de chacun ».</p>
          <div class="btn-row">
            <a class="btn btn-gold" href="#/decouvrir">Découvrir le lycée</a>
            <a class="btn btn-ghost" href="#/admissions">Admissions</a>
            <button type="button" class="btn btn-ghost" data-action="open-ai"><span aria-hidden="true">✦</span> Poser une question</button>
          </div>
        </div>
      </section>

      <section class="section spaces-section" aria-labelledby="spaces-title">
        <div class="wrap">
          <span class="eyebrow">Nouveautés du prototype</span>
          <h2 id="spaces-title">Trois espaces pour vivre le lycée autrement</h2>
          <div class="grid g3 spaces">
            <a class="card card-link space-card" href="#/vie">
              <div class="card-media"><img src="img/expo-arts.webp" alt="Exposition d'arts plastiques réalisée par des élèves" loading="lazy"></div>
              <span class="space-tag">Bonaparte Life</span>
              <h3>Vie scolaire</h3>
              <p class="muted small">Activités, clubs, projets et événements, avec filtres par catégorie et recherche.</p>
              <div class="card-foot"><span class="card-cta">Explorer la vie du lycée →</span></div>
            </a>
            <a class="card card-link space-card" href="#/compass">
              <div class="card-media"><img src="img/maquette-campus.webp" alt="Maquette du campus du lycée" loading="lazy"></div>
              <span class="space-tag">Bonaparte Compass</span>
              <h3>Orientation</h3>
              <p class="muted small">Un guide interactif en 5 étapes : parcours, spécialités et études possibles.</p>
              <div class="card-foot"><span class="card-cta">Lancer le guide →</span></div>
            </a>
            <div class="card space-card">
              <div class="card-media"><img src="img/entree-campus.webp" alt="Entrée du campus du lycée" loading="lazy"></div>
              <span class="space-tag">Bonaparte Access</span>
              <h3>Accessibilité</h3>
              <p class="muted small">Navigation clavier, contraste renforcé, taille du texte, animations réduites et langage clair.</p>
              <div class="card-foot btn-row mb-0">
                <button type="button" class="btn btn-navy btn-sm" data-action="open-a11y" aria-haspopup="dialog" aria-controls="a11y-panel">Régler l'affichage</button>
                <a class="btn btn-ghost btn-sm" href="#/accessibilite">En savoir plus</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Présentation</span>
            <h2>Plus de 40 ans d'enseignement français au Qatar</h2>
            <p class="lead">Membre du réseau de l'Agence pour l'enseignement français à l'étranger et homologué par le ministère français de l'Éducation nationale, le lycée accueille des élèves de plus de 70 nationalités.</p>
            <ul class="check-list">
              <li>Programmes officiels français, du cycle 1 au baccalauréat</li>
              <li>Cinq langues enseignées : français, arabe, anglais, espagnol, latin</li>
              <li>Un campus complet : laboratoires, Fab'Lab, piscine, auditorium, deux gymnases</li>
            </ul>
            <div class="btn-row"><a class="btn btn-navy" href="#/decouvrir">Découvrir le lycée</a><a class="btn btn-ghost" href="#/enseignement">Notre enseignement</a></div>
          </div>
          <img src="img/cour.webp" alt="Cour intérieure du lycée, bâtiments blancs de style traditionnel et palmiers" loading="lazy">
        </div>
      </section>

      <section class="section section-navy">
        <div class="wrap">
          <span class="eyebrow">Chiffres clés</span>
          <h2 class="mb-2">Le lycée en quelques repères</h2>
          <div class="figures">${D.keyFigures.map(f => `<div class="figure"><strong>${f.value}</strong><span>${f.label}</span></div>`).join('')}</div>
          <p class="source-note">Source : <a href="${D.officialSite}" target="_blank" rel="noopener">site officiel du lycée</a>, consulté le 20 décembre 2026. Valeurs arrondies à l'inférieur lorsque les pages officielles divergent.</p>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <span class="eyebrow">Enseignement</span>
          <h2>Quatre cycles, un parcours continu</h2>
          <p class="lead mb-2">Chaque étape prépare la suivante, du langage en maternelle au baccalauréat.</p>
          <div class="grid g4">
            ${D.cycles.map(c => `
              <article class="card card-link">
                <div class="card-media"><img src="${c.img}" alt="${esc(c.alt)}" loading="lazy"></div>
                <span class="badge">${c.ages}</span>
                <h3><a class="stretched" href="#/enseignement/${c.id}" style="text-decoration:none;color:inherit">${c.titre}</a></h3>
                <p class="muted small">${c.niveaux}</p>
                <div class="card-foot"><span class="card-cta">En savoir plus →</span></div>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="wrap split">
          <img src="img/projet-no-plastic.webp" alt="Installation « No Plastic » : méduses et poisson géants en plastique recyclé suspendus dans un hall" loading="lazy">
          <div>
            <span class="eyebrow">Bonaparte Life</span>
            <h2>Une vie scolaire riche et engagée</h2>
            <p class="lead">Clubs, sport, culture, projets éco-citoyens et grands événements : découvrez tout ce qui fait vivre le lycée, avec des filtres par catégorie.</p>
            <div class="btn-row"><a class="btn btn-navy" href="#/vie">Ouvrir Bonaparte Life</a><a class="btn btn-ghost" href="#/compass">Bonaparte Compass</a></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="toolbar"><div><span class="eyebrow">Actualités</span><h2 class="mb-0">Dernières nouvelles</h2></div><a class="btn btn-ghost" href="#/actualites">Toutes les actualités</a></div>
          <div class="grid g3">${news.map(newsCard).join('')}</div>
        </div>
      </section>

      <section class="section section-navy">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Admissions</span>
            <h2>Rejoindre le Lycée Bonaparte</h2>
            <p class="muted" style="color:#D5DDE6">Découvrez les étapes, les documents nécessaires et simulez une demande en toute sécurité — aucune candidature n'est transmise depuis ce prototype.</p>
            <div class="btn-row"><a class="btn btn-gold" href="#/admissions">Admissions</a><a class="btn btn-ghost" href="#/pratique">Informations pratiques</a></div>
          </div>
          <div class="grid g2">
            <a class="card card-link" href="#/connect"><span class="icon-tile" aria-hidden="true">🔑</span><h3>Bonaparte Connect</h3><p class="muted small">Testez les espaces Parent, Élève, Enseignant et Visiteur.</p></a>
            <button type="button" class="card card-link linklike" data-action="open-ai"><span class="icon-tile" aria-hidden="true">✦</span><h3>Bonaparte AI</h3><p class="muted small">Un assistant local qui répond à partir des documents du lycée.</p></button>
          </div>
        </div>
      </section>`
    };
  };

  function newsCard(n, base = '#/actualites/') {
    return `<article class="card card-link">
      <div class="card-media"><img src="${n.img}" alt="${esc(n.alt)}" loading="lazy"></div>
      <div class="pill-row"><span class="badge">${esc(n.cat)}</span>${badgeFictif()}</div>
      <h3><a class="stretched" href="${base}${n.id}" style="text-decoration:none;color:inherit">${esc(n.titre)}</a></h3>
      <p class="muted small">${esc(n.resume)}</p>
      <div class="card-foot"><time class="small muted" datetime="${n.date}">${fmtShort(n.date)}</time></div>
    </article>`;
  }
  V.newsCard = newsCard;

  // ---------------- PUB-02 Découvrir ----------------
  const DISCOVER = [
    { id: 'presentation', label: 'Présentation' }, { id: 'histoire', label: 'Histoire' }, { id: 'valeurs', label: 'Valeurs' },
    { id: 'projet', label: 'Projet éducatif' }, { id: 'campus', label: 'Campus' }, { id: 'international', label: 'Dimension internationale' }, { id: 'reseau', label: 'Réseau éducatif' }
  ];
  V.decouvrir = (section = 'presentation') => {
    if (!DISCOVER.some(s => s.id === section)) section = 'presentation';
    const content = {
      presentation: `<div class="split"><div><h2>Un établissement français à Doha</h2>
        <p>Le Lycée français Bonaparte est un établissement privé international, membre du réseau de l'AEFE et homologué par le ministère français de l'Éducation nationale. Il accueille plus de 2 100 élèves, de la petite section de maternelle à la Terminale.</p>
        <p>Les élèves suivent les programmes officiels français et préparent le Diplôme national du brevet puis le baccalauréat.</p>
        <p class="pill-row">${badgeOfficiel()}</p></div>
        <img src="img/entree-campus.webp" alt="Entrée du campus avec l'inscription « Lycée Bonaparte » sur la façade" loading="lazy"></div>`,
      histoire: `<div class="split"><div><h2>Une histoire de plus de 40 ans</h2>
        <p>Le lycée indique être en activité depuis plus de quarante ans au Qatar. Au fil des années, il a accompagné l'essor de la communauté francophone et internationale de Doha, jusqu'à son campus actuel.</p>
        ${notice('info', "L'année exacte de fondation n'est pas reprise ici : les pages officielles consultées ne permettaient pas de la vérifier avec certitude. Consultez la rubrique « Historique » du site officiel.")}
        </div><img src="img/vue-aerienne.webp" alt="Vue aérienne de Doha et du campus avec son terrain de football" loading="lazy"></div>`,
      valeurs: `<h2>Nos valeurs</h2>
        <p class="lead">« Excellence pour tous, réussite de chacun. »</p>
        <div class="grid g3 mt-1">
          ${[['🎯', 'Exigence', 'Viser haut pour chaque élève, à son rythme.'], ['🧠', 'Esprit critique', 'Apprendre à raisonner, argumenter et vérifier.'], ['🎨', 'Créativité', 'Arts, sciences et projets pour inventer.'], ['🤝', 'Inclusion', 'Accompagner chaque profil, y compris les élèves à besoins particuliers.'], ['🌍', 'Citoyens du monde', 'Plus de 70 nationalités réunies.'], ['🇫🇷', 'Liberté, égalité, fraternité', 'Les valeurs républicaines inscrites à l’entrée du lycée.']]
            .map(([i, t, d]) => `<div class="card"><span class="icon-tile" aria-hidden="true">${i}</span><h3>${t}</h3><p class="muted small">${d}</p></div>`).join('')}
        </div><p class="mt-1">${badgeOfficiel()}</p>`,
      projet: `<h2>Projet éducatif</h2>
        <p class="lead">Quatre parcours éducatifs structurent la scolarité de chaque élève.</p>
        <div class="grid g4 mt-1">
          ${[['🧭', 'Parcours Avenir', 'Découvrir les métiers et construire son orientation.'], ['🗳️', 'Parcours citoyen', 'Engagement, débat, éco-délégués.'], ['🎭', 'Parcours artistique et culturel', 'Pratiques artistiques, rencontres et expositions.'], ['💚', 'Parcours éducatif de santé', 'Bien-être, prévention et sport.']]
            .map(([i, t, d]) => `<div class="card"><span class="icon-tile" aria-hidden="true">${i}</span><h3>${t}</h3><p class="muted small">${d}</p></div>`).join('')}
        </div>
        <h3 class="mt-2">Accompagnement</h3>
        <ul class="check-list"><li>Tutorat et soutien en français pour les élèves non francophones</li><li>Prise en charge des élèves à besoins éducatifs particuliers (EBEP)</li><li>Infirmiers, psychologue et AESH</li></ul>
        <p>${badgeOfficiel()}</p>`,
      campus: `<div class="split"><div><h2>Le campus</h2>
        <p>Un campus moderne pensé pour apprendre, créer et bouger :</p>
        <ul class="check-list"><li>Laboratoires de sciences et salles de technologie</li><li>Fab'Lab et salle d'exposition</li><li>Auditorium de plus de 200 places</li><li>Terrain de football, piste d'athlétisme, piscine</li><li>Deux gymnases, mur d'escalade, salle de danse</li><li>Bibliothèques et self</li></ul>
        <p>${badgeOfficiel()}</p></div>
        <img src="img/maquette-campus.webp" alt="Maquette du campus : bâtiments blancs, patios arborés, terrain de football et piste d'athlétisme" loading="lazy"></div>`,
      international: `<div class="split"><div><h2>Une dimension internationale</h2>
        <p>Plus de 70 nationalités se côtoient au lycée. L'enseignement des langues y tient une place centrale : arabe dès le primaire, sections européennes anglais et arabe, section britannique internationale, et préparation aux certifications Cambridge et DELE.</p>
        <div class="btn-row"><a class="btn btn-navy" href="#/enseignement/langues">Les langues au lycée</a></div></div>
        <img src="img/galerie-portraits.webp" alt="Galerie de portraits célèbres revisités par des élèves" loading="lazy"></div>`,
      reseau: `<h2>Le réseau éducatif</h2>
        <p class="lead">Le lycée appartient au réseau de l'Agence pour l'enseignement français à l'étranger (AEFE), qui fédère des établissements français dans le monde entier.</p>
        <div class="grid g3 mt-1">
          <div class="card"><h3>Continuité</h3><p class="muted small">Un élève peut poursuivre sa scolarité dans un autre établissement homologué du réseau.</p></div>
          <div class="card"><h3>Programmes</h3><p class="muted small">Les programmes et diplômes sont ceux de l'Éducation nationale française.</p></div>
          <div class="card"><h3>Homologation</h3><p class="muted small">L'homologation atteste de la conformité de l'enseignement aux exigences françaises.</p></div>
        </div>`
    }[section];
    return {
      title: 'Découvrir le lycée', nav: 'decouvrir',
      html: `${pageHero({ eyebrow: 'Découvrir le lycée', title: 'Le Lycée français Bonaparte', lead: 'Identité, histoire, valeurs et campus.', img: 'img/cour.webp', alt: 'Cour du lycée' })}
        <nav class="sub-nav" aria-label="Sections de la page"><ul>${DISCOVER.map(s => `<li><a href="#/decouvrir/${s.id}" ${s.id === section ? 'aria-current="true"' : ''}>${s.label}</a></li>`).join('')}</ul></nav>
        <section class="section"><div class="wrap reveal">${content}
          <div class="btn-row mt-2"><a class="btn btn-ghost" href="#/">← Retour à l'accueil</a>${askBtn('Présente-moi le lycée Bonaparte')}${officialLink(D.officialPages.projet)}</div>
        </div></section>`
    };
  };

  // ---------------- PUB-03 Enseignement ----------------
  V.enseignement = (cycleId) => {
    if (cycleId === 'langues') return V.langues();
    const c = D.cycles.find(x => x.id === cycleId);
    if (c) {
      const others = D.cycles.filter(x => x.id !== c.id);
      return {
        title: c.titre, nav: 'enseignement',
        html: `${pageHero({ eyebrow: 'Enseignement · ' + c.ages, title: c.titre, lead: c.niveaux, img: c.img, alt: c.alt, crumbs: '<a href="#/enseignement">Enseignement</a> › ' + c.titre })}
          <section class="section"><div class="wrap split reveal">
            <div><h2>Le cycle en bref</h2><p class="lead">${c.texte}</p>
              <ul class="check-list">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
              <p>${badgeOfficiel()}</p>
              <div class="btn-row">${c.id === 'lycee' ? '<a class="btn btn-navy" href="#/orientation">Spécialités et orientation</a>' : ''}<a class="btn btn-ghost" href="#/enseignement/langues">Les langues</a>${askBtn('Comment est organisé le cycle ' + c.titre + ' ?')}</div>
            </div>
            <div class="panel"><h3>Autres cycles</h3><ul class="list-plain">${others.map(o => `<li><a href="#/enseignement/${o.id}"><strong>${o.titre}</strong></a> <span class="muted small">${o.ages}</span></li>`).join('')}</ul>
            <a class="back-link mt-1" href="#/enseignement">← Retour aux cycles</a></div>
          </div></section>`
      };
    }
    return {
      title: 'Enseignement', nav: 'enseignement',
      html: `${pageHero({ eyebrow: 'Enseignement', title: 'De la maternelle au baccalauréat', lead: "Les programmes officiels de l'Éducation nationale française, organisés en quatre étapes.", img: 'img/expo-arts.webp', alt: "Travaux d'arts plastiques d'élèves" })}
        <section class="section"><div class="wrap">
          <div class="grid g2">${D.cycles.map(c => `
            <article class="card card-link">
              <div class="card-media"><img src="${c.img}" alt="${esc(c.alt)}" loading="lazy"></div>
              <span class="badge">${c.ages}</span>
              <h3><a class="stretched" href="#/enseignement/${c.id}" style="text-decoration:none;color:inherit">${c.titre}</a></h3>
              <p class="muted">${c.niveaux}</p><p class="small">${c.texte}</p>
              <div class="card-foot"><span class="card-cta">Voir le détail →</span></div>
            </article>`).join('')}</div>
          <div class="card mt-2"><div class="toolbar mb-0"><div><h3>Les langues au cœur de l'enseignement</h3><p class="muted mb-0">Français, arabe, anglais, espagnol et latin.</p></div><a class="btn btn-navy" href="#/enseignement/langues">Découvrir les langues</a></div></div>
          <p class="mt-1">${officialLink(D.officialPages.enseignement)}</p>
        </div></section>`
    };
  };
  V.langues = () => ({
    title: 'Les langues', nav: 'enseignement',
    html: `${pageHero({ eyebrow: 'Enseignement', title: 'Les langues au lycée', lead: 'Cinq langues enseignées et des sections spécifiques.', crumbs: '<a href="#/enseignement">Enseignement</a> › Langues' })}
      <section class="section"><div class="wrap reveal">
        <div class="pill-row mb-2">${D.langues.map(l => `<span class="chip" style="cursor:default">${l}</span>`).join('')}</div>
        <div class="grid g3">
          <div class="card"><h3>Primaire</h3><p class="muted small">Arabe en continuité depuis le primaire, ouvert aussi aux débutants. Anglais.</p></div>
          <div class="card"><h3>Collège</h3><p class="muted small">Arabe en troisième langue vivante de la 5e à la 3e. Section européenne anglais ou arabe à partir de la 4e.</p></div>
          <div class="card"><h3>Lycée</h3><p class="muted small">LVC arabe, LVC espagnol, sections européennes anglais et arabe, section britannique internationale.</p></div>
        </div>
        <div class="card mt-1"><h3>Certifications</h3><p class="muted mb-0">Cambridge (KET, PET, FCE, IELTS) pour l'anglais, DELE pour l'espagnol.</p></div>
        <p class="mt-1">${badgeOfficiel()}</p>
        <div class="btn-row mt-1"><a class="back-link" href="#/enseignement">← Retour à l'enseignement</a>${askBtn('Quelles langues sont enseignées ?')}</div>
      </div></section>`
  });

  // ---------------- PUB-04 Vie du lycée (Bonaparte Life) ----------------
  const lifeState = { cat: 'all', q: '' };
  V.vie = (id) => {
    if (id) {
      const it = D.life.find(x => x.id === id);
      if (!it) return V.notFound();
      const catLabel = D.lifeCategories.find(c => c.id === it.cat)?.label;
      return {
        title: it.titre, nav: 'vie',
        html: `<section class="section"><div class="wrap article reveal">
          <a class="back-link" href="#/vie">← Retour à la liste</a>
          <div class="meta"><span class="badge">${catLabel}</span>${badgeFictif(it.fictif)}<time datetime="${it.date}">${fmtDate(it.date)}</time></div>
          <h1>${esc(it.titre)}</h1>
          <img class="article-img" src="${it.img}" alt="${esc(it.alt)}">
          <p class="lead">${esc(it.resume)}</p><p>${esc(it.texte)}</p>
          <div class="btn-row mt-1">${it.club ? `<a class="btn btn-navy" href="#/espace/clubs/${it.club}">Voir le club dans Bonaparte Connect</a>` : ''}<a class="btn btn-ghost" href="#/vie">Toutes les activités</a>${askBtn('Quels clubs sont disponibles ?')}</div>
        </div></section>`
      };
    }
    return {
      title: 'Vie du lycée', nav: 'vie',
      html: `${pageHero({ eyebrow: 'Bonaparte Life', title: 'Vie du lycée', lead: 'Clubs, sport, culture, événements et projets : filtrez par catégorie ou recherchez une activité.', img: 'img/galerie-portraits.webp', alt: 'Galerie de portraits revisités par des élèves' })}
        <section class="section"><div class="wrap">
          <div class="toolbar">
            <div class="tabs mb-0" role="group" aria-label="Filtrer par catégorie">
              <button type="button" class="chip" data-life-cat="all" aria-pressed="true">Tout</button>
              ${D.lifeCategories.map(c => `<button type="button" class="chip" data-life-cat="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}
            </div>
            <div class="search"><label for="life-q" class="sr-only">Rechercher une activité</label><input type="search" id="life-q" placeholder="Rechercher (ex. théâtre, sport…)"></div>
          </div>
          <p class="result-count" id="life-count" role="status"></p>
          <div class="grid g3" id="life-list"></div>
          <p class="small muted mt-1">Les dates et descriptions marquées « Fictif » sont des exemples de démonstration. Les temps forts cités sont publiés par le lycée.</p>
        </div></section>`,
      after(root) {
        const list = root.querySelector('#life-list'), count = root.querySelector('#life-count'), q = root.querySelector('#life-q');
        q.value = lifeState.q;
        const render = () => {
          const term = lifeState.q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const items = D.life.filter(x => (lifeState.cat === 'all' || x.cat === lifeState.cat) &&
            (!term || (x.titre + ' ' + x.resume + ' ' + x.texte).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(term)));
          root.querySelectorAll('[data-life-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lifeCat === lifeState.cat));
          count.textContent = `${items.length} résultat${items.length > 1 ? 's' : ''}`;
          list.innerHTML = items.length ? items.map(it => `
            <article class="card card-link">
              <div class="card-media"><img src="${it.img}" alt="${esc(it.alt)}" loading="lazy"></div>
              <div class="pill-row"><span class="badge">${D.lifeCategories.find(c => c.id === it.cat).label}</span>${badgeFictif(it.fictif)}</div>
              <h3><a class="stretched" href="#/vie/${it.id}" style="text-decoration:none;color:inherit">${esc(it.titre)}</a></h3>
              <p class="muted small">${esc(it.resume)}</p>
              <div class="card-foot"><time class="small muted" datetime="${it.date}">${fmtShort(it.date)}</time><span class="card-cta" style="margin-left:auto">Voir la fiche →</span></div>
            </article>`).join('') : '<div class="empty" style="grid-column:1/-1">Aucune activité ne correspond à votre recherche. <button type="button" class="btn btn-ghost btn-sm mt-1" data-life-reset>Réinitialiser les filtres</button></div>';
        };
        root.addEventListener('click', e => {
          const b = e.target.closest('[data-life-cat]'); if (b) { lifeState.cat = b.dataset.lifeCat; render(); }
          if (e.target.closest('[data-life-reset]')) { lifeState.cat = 'all'; lifeState.q = ''; q.value = ''; render(); q.focus(); }
        });
        q.addEventListener('input', () => { lifeState.q = q.value; render(); });
        render();
      }
    };
  };

  // ---------------- PUB-05 Orientation ----------------
  V.orientation = () => ({
    title: 'Orientation', nav: 'orientation',
    html: `${pageHero({ eyebrow: 'Orientation', title: 'Construire son parcours', lead: 'Parcours, spécialités, accompagnement et études supérieures.', img: 'img/maquette-campus.webp', alt: 'Maquette du campus' })}
      <section class="section"><div class="wrap">
        <div class="card next-event mb-2"><div class="toolbar mb-0"><div><span class="eyebrow">Bonaparte Compass</span><h2 class="mb-0" style="color:#fff">Explorez les parcours en 5 étapes</h2><p class="mb-0" style="color:#D5DDE6">Un guide interactif, informatif et non décisionnel.</p></div><a class="btn btn-gold" href="#/compass">Explorer les parcours</a></div></div>
        <div class="grid g2">
          <div><h2>Les parcours</h2><p>Après la Seconde générale et technologique, les élèves construisent leur parcours en Première et Terminale : trois spécialités en Première, deux conservées en Terminale, en plus du tronc commun.</p>
            <h3>Accompagnement</h3><p>Le parcours Avenir accompagne la réflexion de la 6e à la Terminale. Les professeurs principaux et les psychologues de l'Éducation nationale conseillent les élèves et leurs familles.</p>
            <h3>Études supérieures</h3><p>Le baccalauréat français ouvre l'accès aux études supérieures en France et à l'international.</p></div>
          <div><h2>Les spécialités proposées</h2><ul class="list-plain">${D.specialites.map(s => `<li><div><strong>${s.titre}</strong><br><span class="muted small">${s.desc}</span></div></li>`).join('')}</ul><p>${badgeOfficiel()}</p></div>
        </div>
        <h2 class="mt-2">Ressources d'orientation</h2>
        <div class="grid g3">
          <a class="card card-link" href="#/compass"><span class="icon-tile" aria-hidden="true">🧭</span><h3>Bonaparte Compass</h3><p class="muted small">Guide interactif en 5 étapes.</p></a>
          <a class="card card-link" href="#/espace/calendrier"><span class="icon-tile" aria-hidden="true">🗓️</span><h3>Forum des études supérieures</h3><p class="muted small">Événement fictif dans le calendrier de démonstration.</p></a>
          <button type="button" class="card card-link linklike" data-action="open-ai" data-question="Comment découvrir les spécialités ?"><span class="icon-tile" aria-hidden="true">✦</span><h3>Demander à Bonaparte AI</h3><p class="muted small">Questions sur les spécialités et les parcours.</p></button>
        </div>
        ${notice('info', 'Ces contenus sont informatifs. Ils ne constituent pas une orientation personnalisée validée par l’établissement.')}
      </div></section>`
  });

  // ---------------- PUB-06 Admissions ----------------
  V.admissions = (sub) => {
    if (sub === 'simulation') return V.admissionSim();
    const steps = [
      ['Formulaire de demande', 'Demande déposée en ligne sur la plateforme officielle du lycée (création de compte si première inscription).'],
      ['Entretien ou tests de placement', 'Maternelle : rencontre avec un enseignant. Primaire, collège et Seconde : tests pour les élèves venant d’établissements non homologués. Première et Terminale : étude des bulletins.'],
      ["Confirmation par le chef d'établissement", 'La famille est informée de la décision.'],
      ['Frais d’inscription', 'Règlement des frais d’inscription ou de réinscription selon les grilles officielles.'],
      ['Arrivée de l’élève', 'Accueil de l’élève dans sa classe.']
    ];
    const docsList = ["Passeport valide de l'élève et des responsables légaux", "Attestation de scolarité de l'école d'origine", "Bulletins de l'année en cours et de l'année précédente", 'Carnet de vaccination', "QID de l'élève et des responsables (recto-verso)", 'Livret de famille, ou acte de naissance et acte de mariage des parents', "Attestation de l'employeur sur la prise en charge des frais, ou déclaration sur l'honneur selon la situation"];
    return {
      title: 'Admissions', nav: 'admissions',
      html: `${pageHero({ eyebrow: 'Admissions', title: 'Rejoindre le Lycée Bonaparte', lead: 'Les étapes, les documents et les liens officiels. Une simulation permet de découvrir le parcours sans rien transmettre.', img: 'img/facade.webp', alt: 'Façade du lycée' })}
        <nav class="sub-nav" aria-label="Sections de la page"><ul>
          <li><a href="#/admissions/etapes" ${sub === 'etapes' ? 'aria-current="true"' : ''}>Étapes</a></li>
          <li><a href="#/admissions/documents" ${sub === 'documents' ? 'aria-current="true"' : ''}>Documents</a></li>
          <li><a href="#/admissions/infos" ${sub === 'infos' ? 'aria-current="true"' : ''}>Informations pratiques</a></li>
          <li><a href="#/admissions/simulation">Simuler une demande</a></li>
        </ul></nav>
        <section class="section"><div class="wrap">
          <div class="btn-row mb-2">
            <a class="btn btn-navy" href="#/admissions/etapes">Découvrir les étapes</a>
            <a class="btn btn-ghost" href="#/admissions/documents">Consulter les documents</a>
            ${askBtn('Comment inscrire mon enfant au lycée ?', 'Poser une question')}
            <a class="btn btn-gold" href="#/admissions/simulation">Simuler une demande</a>
          </div>
          <div class="grid g2">
            <div id="etapes"><h2>Étapes de candidature</h2><ol class="steps">${steps.map(([t, d]) => `<li><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>
            <div>
              <div id="documents" class="panel"><h2>Documents nécessaires</h2><ul class="check-list">${docsList.map(d => `<li>${d}</li>`).join('')}</ul>
                ${notice('warn', 'Un dossier incomplet n’est pas examiné par le lycée.')}</div>
              <div id="infos" class="panel mt-1"><h2>Informations pratiques</h2>
                <p>Le <strong>calendrier des inscriptions</strong> et les <strong>grilles tarifaires</strong> sont publiés par le lycée sous forme de documents officiels. Ce prototype ne reproduit volontairement aucun montant ni aucune date.</p>
                <div class="btn-row">${officialLink(D.officialPages.admissions, 'Procédure officielle d’inscription')}${officialLink(D.officialPages.contact, 'Contacter le lycée')}</div></div>
            </div>
          </div>
          <p class="mt-1">${badgeOfficiel()} <span class="small muted">Informations reprises de la page officielle « Enrolling at the Lycée Bonaparte ».</span></p>
        </div></section>`,
      after(root) { if (sub && sub !== 'simulation') root.querySelector('#' + sub)?.scrollIntoView({ block: 'start' }); }
    };
  };

  V.admissionSim = () => {
    const levels = ['Petite section', 'Moyenne section', 'Grande section', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e', 'Seconde', 'Première', 'Terminale'];
    return {
      title: 'Simuler une demande', nav: 'admissions',
      html: `${pageHero({ eyebrow: 'Admissions · Simulation', title: 'Simuler une demande d’admission', lead: 'Découvrez le parcours d’une demande. Rien n’est transmis au lycée.', crumbs: '<a href="#/admissions">Admissions</a> › Simulation' })}
        <section class="section"><div class="wrap" style="max-width:820px">
          <div id="sim-zone">
          ${notice('warn', '<strong>Simulation uniquement.</strong> Utilisez un nom fictif : ne saisissez aucune donnée personnelle réelle. Pour une vraie demande, utilisez la procédure officielle du lycée.')}
          <form class="form form-card mt-1" id="sim-form" novalidate>
            <div class="field"><label for="sim-name">Prénom de démonstration de l'élève</label><input type="text" id="sim-name" value="Élève Démo" maxlength="40" aria-describedby="sim-name-hint sim-name-err"><span class="hint" id="sim-name-hint">Nom fictif obligatoire, 2 à 40 caractères.</span><span class="error-msg" id="sim-name-err" hidden></span></div>
            <div class="field"><label for="sim-level">Niveau souhaité</label><select id="sim-level" aria-describedby="sim-level-err"><option value="">— Choisir un niveau —</option>${levels.map(l => `<option>${l}</option>`).join('')}</select><span class="error-msg" id="sim-level-err" hidden></span></div>
            <fieldset class="field"><legend>Établissement d'origine</legend>
              <label class="choice"><input type="radio" name="origin" value="homologue" checked> <span>Établissement français homologué</span></label>
              <label class="choice"><input type="radio" name="origin" value="autre"> <span>Autre établissement</span></label>
              <label class="choice"><input type="radio" name="origin" value="aucun"> <span>Première scolarisation</span></label>
            </fieldset>
            <div class="field"><label for="sim-msg">Question pour le lycée (facultatif)</label><textarea id="sim-msg" rows="3" maxlength="300"></textarea></div>
            <label class="choice"><input type="checkbox" id="sim-ack" aria-describedby="sim-ack-err"> <span>Je comprends qu'il s'agit d'une simulation et qu'aucune candidature n'est transmise.</span></label>
            <span class="error-msg" id="sim-ack-err" hidden></span>
            <div class="btn-row"><button type="submit" class="btn btn-navy">Simuler la demande</button><a class="btn btn-ghost" href="#/admissions">Retour aux admissions</a></div>
          </form></div>
        </div></section>`,
      after(root) {
        const f = root.querySelector('#sim-form');
        const setErr = (id, msg) => { const input = root.querySelector('#' + id), err = root.querySelector('#' + id + '-err'); input.setAttribute('aria-invalid', !!msg); err.hidden = !msg; err.textContent = msg || ''; return !msg; };
        f.addEventListener('submit', e => {
          e.preventDefault();
          const name = root.querySelector('#sim-name').value.trim(), level = root.querySelector('#sim-level').value, ack = root.querySelector('#sim-ack').checked;
          const ok = [
            setErr('sim-name', name.length < 2 ? 'Indiquez un prénom de démonstration (au moins 2 caractères).' : /\d{4,}|@/.test(name) ? 'Ce champ ne doit contenir ni numéro ni adresse e-mail.' : ''),
            setErr('sim-level', level ? '' : 'Choisissez le niveau souhaité.'),
            setErr('sim-ack', ack ? '' : 'Cochez cette case pour confirmer que vous avez compris qu’il s’agit d’une simulation.')
          ].every(Boolean);
          if (!ok) { f.querySelector('[aria-invalid="true"]').focus(); return; }
          const origin = f.origin.value;
          const ref = 'DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase();
          Store.addAdmission({ ref, name, level, origin, date: UI.todayISO() });
          const evalStep = ['Petite section', 'Moyenne section', 'Grande section'].includes(level) ? 'Rencontre avec un enseignant de maternelle'
            : ['Première', 'Terminale'].includes(level) ? 'Étude des bulletins et vérification des spécialités suivies'
            : origin === 'homologue' ? 'Étude du dossier (établissement homologué)' : 'Tests de placement';
          root.querySelector('#sim-zone').innerHTML = `
            <div class="form-card reveal" tabindex="-1" id="sim-ok">
              ${notice('ok', `<strong>Simulation enregistrée</strong> — référence fictive <strong>${ref}</strong>. Aucune donnée n'a été transmise au lycée.`)}
              <h2 class="mt-1">Parcours simulé pour ${esc(name)} — ${esc(level)}</h2>
              <ol class="steps mt-1">
                <li><div><h3>Formulaire de demande ✓</h3><p>Étape simulée.</p></div></li>
                <li><div><h3>${evalStep}</h3><p>Étape suivante dans une vraie procédure.</p></div></li>
                <li><div><h3>Confirmation par le chef d'établissement</h3><p>Décision communiquée à la famille.</p></div></li>
                <li><div><h3>Frais d’inscription et arrivée</h3><p>Selon les documents officiels du lycée.</p></div></li>
              </ol>
              <h3 class="mt-1">Documents à préparer</h3>
              <p class="muted">Passeports, attestation de scolarité, bulletins, carnet de vaccination, QID, livret de famille ou actes d'état civil, attestation de l'employeur.</p>
              <div class="btn-row mt-1"><a class="btn btn-navy" href="#/admissions/documents">Voir la liste complète</a>${officialLink(D.officialPages.admissions, 'Procédure officielle')}<a class="btn btn-ghost" href="#/admissions/simulation" data-action="reload">Nouvelle simulation</a></div>
            </div>`;
          root.querySelector('#sim-ok').focus();
          UI.toast('Demande simulée — rien n’a été transmis.');
        });
      }
    };
  };

  // ---------------- PUB-07 Informations pratiques ----------------
  V.pratique = (id) => {
    const cur = D.pratique.find(p => p.id === id);
    return {
      title: 'Informations pratiques', nav: 'pratique',
      html: `${pageHero({ eyebrow: 'Informations pratiques', title: 'Au quotidien', lead: 'Calendrier, restauration, transport, santé, contacts, règlements et services.', img: 'img/entree-campus.webp', alt: 'Entrée du campus' })}
        <section class="section"><div class="wrap">
          <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:1.5rem" id="pratique-grid">
            <div class="grid" role="list" style="align-content:start">${D.pratique.map(p => `
              <a role="listitem" class="card card-link" href="#/pratique/${p.id}" ${p.id === id ? 'aria-current="true" style="border-color:var(--navy);border-width:2px"' : ''}>
                <div style="display:flex;gap:.9rem;align-items:center"><span class="icon-tile" aria-hidden="true">${p.icon}</span><h3 class="mb-0">${p.titre}</h3><span style="margin-left:auto" aria-hidden="true">→</span></div>
              </a>`).join('')}</div>
            <div id="pratique-detail" tabindex="-1">${cur ? `
              <div class="panel reveal" style="position:sticky;top:90px">
                <span class="icon-tile mb-1" aria-hidden="true">${cur.icon}</span>
                <h2>${cur.titre}</h2><p>${cur.texte}</p>
                <div class="btn-row">${(cur.actions || []).map(a => a.ext ? officialLink(a.href, a.label) : `<a class="btn btn-navy" href="${a.href}">${a.label}</a>`).join('')}
                  ${cur.actions?.some(a => a.ext) ? '' : officialLink(D.officialSite, 'Site officiel du lycée')}
                  ${askBtn('Où puis-je trouver les informations sur ' + cur.titre.toLowerCase() + ' ?', 'Demander à l’assistant')}</div>
                <a class="back-link mt-1" href="#/pratique">← Fermer le panneau</a>
              </div>` : `<div class="empty">Sélectionnez une catégorie pour afficher le détail.</div>`}</div>
          </div>
        </div></section>`,
      after(root) {
        const grid = root.querySelector('#pratique-grid');
        if (window.matchMedia('(max-width: 800px)').matches) grid.style.gridTemplateColumns = '1fr';
        if (cur) root.querySelector('#pratique-detail').focus({ preventScroll: window.innerWidth > 800 });
      }
    };
  };

  // ---------------- PUB-08 Actualités ----------------
  const newsState = { cat: 'Toutes', q: '' };
  V.actualites = (id, opts = {}) => {
    const base = opts.base || '#/actualites/';
    const pool = opts.pool || D.news.filter(n => n.pour.includes('tous'));
    if (id) {
      const n = D.news.find(x => x.id === id && pool.includes(x));
      if (!n) return V.notFound();
      return {
        title: n.titre, nav: opts.nav || 'actualites',
        html: `<section class="section"><div class="wrap article reveal">
          <a class="back-link" href="${base.replace(/\/$/, '')}">← ${opts.backLabel || 'Retour à la liste'}</a>
          <div class="meta"><span class="badge">${esc(n.cat)}</span>${badgeFictif()}<time datetime="${n.date}">${fmtDate(n.date)}</time></div>
          <h1>${esc(n.titre)}</h1><img class="article-img" src="${n.img}" alt="${esc(n.alt)}">
          <p class="lead">${esc(n.resume)}</p><p>${esc(n.texte)}</p>
          <a class="btn btn-ghost mt-1" href="${base.replace(/\/$/, '')}">${opts.backLabel || 'Retour à la liste'}</a>
        </div></section>`
      };
    }
    const cats = ['Toutes', ...new Set(pool.map(n => n.cat))];
    if (!cats.includes(newsState.cat)) newsState.cat = 'Toutes';
    return {
      title: opts.title || 'Actualités', nav: opts.nav || 'actualites',
      html: `${opts.hero !== false ? pageHero({ eyebrow: 'Actualités', title: opts.title || 'Actualités', lead: opts.lead || 'Les nouvelles du lycée (articles de démonstration).' }) : ''}
        <section class="section"><div class="wrap">
          ${opts.back || ''}
          <div class="toolbar">
            <div class="tabs mb-0" role="group" aria-label="Filtrer par catégorie">${cats.map(c => `<button type="button" class="chip" data-news-cat="${esc(c)}" aria-pressed="${c === newsState.cat}">${esc(c)}</button>`).join('')}</div>
            <div class="search"><label for="news-q" class="sr-only">Rechercher une actualité</label><input type="search" id="news-q" placeholder="Rechercher une actualité"></div>
          </div>
          <p class="result-count" id="news-count" role="status"></p>
          <div class="grid g3" id="news-list"></div>
        </div></section>`,
      after(root) {
        const list = root.querySelector('#news-list'), q = root.querySelector('#news-q'), count = root.querySelector('#news-count');
        q.value = newsState.q;
        const render = () => {
          const t = newsState.q.toLowerCase();
          const items = pool.filter(n => (newsState.cat === 'Toutes' || n.cat === newsState.cat) && (!t || (n.titre + n.resume + n.texte).toLowerCase().includes(t))).sort((a, b) => b.date.localeCompare(a.date));
          root.querySelectorAll('[data-news-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.newsCat === newsState.cat));
          count.textContent = `${items.length} article${items.length > 1 ? 's' : ''}`;
          list.innerHTML = items.length ? items.map(n => newsCard(n, base)).join('') : '<div class="empty" style="grid-column:1/-1">Aucun article ne correspond.</div>';
        };
        root.addEventListener('click', e => { const b = e.target.closest('[data-news-cat]'); if (b) { newsState.cat = b.dataset.newsCat; render(); } });
        q.addEventListener('input', () => { newsState.q = q.value; render(); });
        render();
      }
    };
  };

  // ---------------- FAQ ----------------
  V.faq = (opts = {}) => ({
    title: 'Questions fréquentes', nav: opts.nav || 'faq',
    html: `${pageHero({ eyebrow: 'FAQ', title: 'Questions fréquentes', lead: 'Les réponses essentielles pour les familles qui découvrent le lycée.' })}
      <section class="section"><div class="wrap" style="max-width:860px">
        ${opts.back || ''}
        ${D.faq.map(f => `<details class="acc"><summary>${esc(f.q)}</summary><div><p>${esc(f.r)}</p><a href="${f.lien}">En savoir plus →</a></div></details>`).join('')}
        <div class="card mt-2"><h3>Vous ne trouvez pas votre réponse ?</h3><div class="btn-row">${askBtn('', 'Demander à Bonaparte AI')}${officialLink(D.officialPages.contact, 'Contacter le lycée')}</div></div>
      </div></section>`
  });

  // ---------------- ACC-01 Accessibilité ----------------
  V.accessibilite = () => ({
    title: 'Accessibilité', nav: 'accessibilite',
    html: `${pageHero({ eyebrow: 'Bonaparte Access', title: 'Un site accessible à tous', lead: 'Navigation au clavier, contrastes adaptés, textes lisibles, alternatives textuelles et langage clair.' })}
      <section class="section"><div class="wrap grid g2" style="align-items:start">
        <div class="panel"><h2>Vos préférences</h2><div data-a11y-controls>${UI.a11yControlsHTML()}</div></div>
        <div>
          <h2>Ce qui est intégré</h2>
          <ul class="check-list">
            <li><strong>Clavier :</strong> toutes les fonctions sont utilisables avec Tab, Maj+Tab, Entrée, Espace et Échap.</li>
            <li><strong>Focus visible :</strong> un contour bleu épais signale l'élément actif.</li>
            <li><strong>Lien d'évitement :</strong> « Aller au contenu » en premier élément de la page.</li>
            <li><strong>Images :</strong> chaque photo possède un texte alternatif descriptif.</li>
            <li><strong>Structure :</strong> titres hiérarchisés, repères de navigation, fil d'Ariane.</li>
            <li><strong>Formulaires :</strong> étiquettes, aide et messages d'erreur explicites reliés aux champs.</li>
            <li><strong>Animations :</strong> réduites automatiquement si votre système le demande.</li>
            <li><strong>Responsive :</strong> utilisable du téléphone au grand écran.</li>
          </ul>
          <h3>Raccourcis utiles</h3>
          <dl class="kv"><dt>Tab</dt><dd>Élément suivant</dd><dt>Maj + Tab</dt><dd>Élément précédent</dd><dt>Échap</dt><dd>Fermer l'assistant, un panneau ou une fenêtre</dd><dt>Entrée</dt><dd>Envoyer un message à l'assistant</dd></dl>
        </div>
      </div></section>`
  });

  // ---------------- À propos du prototype ----------------
  V.apropos = () => {
    const d = Store.demo();
    return {
      title: 'À propos du prototype', nav: '',
      html: `${pageHero({ eyebrow: 'Bonaparte Reboot', title: 'À propos du prototype', lead: 'Un projet d’élèves de Terminale : refonte du site, portail multi-profils et assistant IA local.' })}
        <section class="section"><div class="wrap grid g2" style="align-items:start">
          <div class="panel"><h2>Architecture</h2>
            <ol class="steps">
              <li><div><h3>Site public</h3><p>Application web sans framework (HTML, CSS, JavaScript), navigation par ancres.</p></div></li>
              <li><div><h3>Authentification démo</h3><p>Quatre profils fictifs, session dans le navigateur uniquement.</p></div></li>
              <li><div><h3>Bonaparte Connect</h3><p>Tableaux de bord, calendrier, clubs, Compass.</p></div></li>
              <li><div><h3>Bonaparte AI</h3><p>Serveur Node.js local + recherche documentaire (RAG) + modèle exécuté par Ollama sur la machine.</p></div></li>
              <li><div><h3>Données de démonstration</h3><p>Fichiers JavaScript/JSON locaux, stockage navigateur pour les actions simulées.</p></div></li>
            </ol></div>
          <div>
            <div class="panel"><h2>Données de démonstration</h2>
              <dl class="kv"><dt>Inscriptions aux clubs</dt><dd>${d.inscriptions.length}</dd><dt>Demandes d'admission simulées</dt><dd>${d.admissions.length}</dd><dt>Exploration Compass</dt><dd>${d.compass ? 'enregistrée' : 'aucune'}</dd></dl>
              <p class="small muted mt-1">Ces données restent dans ce navigateur, séparées de la session de profil.</p>
              <button type="button" class="btn btn-ghost" data-action="reset-demo">Réinitialiser les données de démo</button></div>
            <div class="panel mt-1"><h2>Confidentialité</h2>
              <ul class="check-list"><li>Aucune donnée réelle d'élève, de famille ou de personnel</li><li>Aucune connexion à Pronote ou EDUKA</li><li>Aucune question envoyée à une IA distante</li><li>Conversations non enregistrées sur le serveur</li></ul></div>
          </div>
        </div></section>`
    };
  };

  V.notFound = () => ({
    title: 'Page introuvable', nav: '',
    html: `<section class="section"><div class="wrap center"><h1>Page introuvable</h1><p class="lead" style="margin:0 auto 1.5rem">Cette adresse ne correspond à aucune page du prototype.</p><a class="btn btn-navy" href="#/">Retour à l'accueil</a></div></section>`
  });
})();
