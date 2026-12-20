/**
 * CON-06 — Bonaparte Compass : guide d'orientation interactif en 5 étapes.
 * Les résultats sont informatifs et non décisionnels.
 */
(function () {
  const { esc, pageHero, notice, D } = UI;
  const STEPS = ['Niveau', 'Enseignements', 'Spécialités', 'Études', 'Synthèse'];
  const LEVELS = [
    { id: '3e', label: 'Troisième', desc: 'Préparer le passage au lycée' },
    { id: '2nde', label: 'Seconde', desc: 'Choisir ses spécialités de Première' },
    { id: '1re', label: 'Première', desc: 'Choisir les deux spécialités de Terminale' },
    { id: 'tle', label: 'Terminale', desc: "Préparer les études supérieures" }
  ];
  // Enseignements communs nationaux (programmes de l'Éducation nationale).
  const TRONC = {
    '3e': ['Français', 'Mathématiques', 'Histoire-géographie et EMC', 'Langues vivantes A et B', 'Sciences (SVT, physique-chimie, technologie)', 'Arts plastiques et éducation musicale', 'EPS'],
    '2nde': ['Français', 'Histoire-géographie', 'Langues vivantes A et B', 'Sciences économiques et sociales', 'Mathématiques', 'Physique-chimie', 'SVT', 'Sciences numériques et technologie', 'EPS', 'EMC'],
    '1re': ['Français', 'Histoire-géographie', 'Langues vivantes A et B', 'Enseignement scientifique', 'EPS', 'EMC', '+ 3 enseignements de spécialité'],
    'tle': ['Philosophie', 'Histoire-géographie', 'Langues vivantes A et B', 'Enseignement scientifique', 'EPS', 'EMC', '+ 2 enseignements de spécialité']
  };
  const fresh = () => ({ step: 0, niveau: null, interets: [], specialites: [], open: null });
  let s = fresh();

  Views.compass = () => ({
    title: 'Bonaparte Compass', nav: 'orientation',
    html: `${pageHero({ eyebrow: 'Bonaparte Compass', title: 'Explorer les parcours', lead: 'Un guide interactif pour découvrir les enseignements, les spécialités et les études possibles.' })}
      <section class="section"><div class="wrap" style="max-width:960px">
        <a class="back-link" href="${Store.getProfile() === 'eleve' ? '#/espace' : '#/orientation'}">← ${Store.getProfile() === 'eleve' ? 'Retour au tableau de bord' : "Retour à l'orientation"}</a>
        <ol class="progress" id="cp-progress" aria-label="Progression"></ol>
        <div class="form-card" id="cp-body" tabindex="-1"></div>
        <p class="small muted mt-1">Résultats informatifs et non décisionnels : ils ne remplacent ni les conseils des professeurs principaux et des psychologues de l'Éducation nationale, ni les décisions du conseil de classe.</p>
      </div></section>`,
    after(root) {
      const body = root.querySelector('#cp-body'), prog = root.querySelector('#cp-progress');
      const nav = (canNext, nextLabel = 'Continuer') => `<div class="btn-row mt-2">
        ${s.step > 0 ? '<button type="button" class="btn btn-ghost" data-cp="back">← Retour</button>' : ''}
        ${s.step < 4 ? `<button type="button" class="btn btn-navy" data-cp="next" ${canNext ? '' : 'disabled aria-disabled="true"'}>${nextLabel} →</button>` : ''}
        <button type="button" class="btn btn-ghost" data-cp="restart" style="margin-left:auto">Recommencer</button></div>`;
      const specFor = () => D.specialites.filter(sp => !s.interets.length || sp.famille.some(f => s.interets.includes(f)));

      const render = (focus) => {
        prog.innerHTML = STEPS.map((t, i) => `<li class="${i < s.step ? 'done' : ''} ${i === s.step ? 'current' : ''}" ${i === s.step ? 'aria-current="step"' : ''}>${i + 1}<span>. ${t}</span></li>`).join('');
        let html = '';
        if (s.step === 0) {
          html = `<h2>1. Choisis ton niveau scolaire</h2><p class="muted">Le guide adapte les informations à ton niveau.</p>
            <div class="option-grid" role="radiogroup" aria-label="Niveau scolaire">${LEVELS.map(l => `<button type="button" class="option" role="radio" aria-checked="${s.niveau === l.id}" data-niveau="${l.id}"><strong>${l.label}</strong><span class="small muted">${l.desc}</span></button>`).join('')}</div>${nav(!!s.niveau)}`;
        } else if (s.step === 1) {
          const lvl = LEVELS.find(l => l.id === s.niveau);
          html = `<h2>2. Découvre les enseignements</h2><p class="muted">Enseignements communs en <strong>${lvl.label}</strong> :</p>
            <ul class="check-list" style="columns:2;column-gap:2rem">${TRONC[s.niveau].map(t => `<li>${t}</li>`).join('')}</ul>
            <h3 class="mt-1">Quels domaines t'intéressent ?</h3><p class="small muted">Choisis un ou plusieurs domaines (facultatif) pour mettre en avant les spécialités liées.</p>
            <div class="option-grid">${D.familles.map(f => `<button type="button" class="option" aria-pressed="${s.interets.includes(f.id)}" data-interet="${f.id}"><span aria-hidden="true" style="font-size:1.4rem">${f.icon}</span><strong>${f.titre}</strong></button>`).join('')}</div>${nav(true)}`;
        } else if (s.step === 2) {
          const list = specFor();
          html = `<h2>3. Explore les spécialités</h2><p class="muted">${s.interets.length ? 'Spécialités liées à tes centres d’intérêt.' : 'Les six spécialités listées par le lycée.'} Sélectionne celles que tu veux explorer.</p>
            ${s.interets.length ? '<button type="button" class="btn btn-ghost btn-sm mb-1" data-cp="all-spec">Afficher toutes les spécialités</button>' : ''}
            <div class="grid g2">${list.map(sp => `<div class="card">
              <div class="toolbar mb-0"><h3 class="mb-0" style="font-size:1.08rem">${sp.titre}</h3>
                <button type="button" class="switch" role="switch" aria-checked="${s.specialites.includes(sp.id)}" data-spec="${sp.id}" aria-label="Explorer ${esc(sp.titre)}"></button></div>
              <p class="small muted mb-0">${sp.desc}</p>
              <button type="button" class="linklike small card-cta" data-open="${sp.id}" aria-expanded="${s.open === sp.id}">Voir les informations détaillées</button>
              ${s.open === sp.id ? `<div class="pre small">Domaines : ${sp.famille.map(f => D.familles.find(x => x.id === f).titre).join(', ')}\nExemples de poursuites d'études :\n• ${sp.etudes.join('\n• ')}</div>` : ''}
            </div>`).join('')}</div>
            <p class="small muted mt-1" role="status">${s.specialites.length} spécialité(s) sélectionnée(s)${s.niveau === '2nde' ? ' — en Première, on en choisit trois' : s.niveau === '1re' ? ' — en Terminale, on en conserve deux' : ''}.</p>
            ${nav(s.specialites.length > 0)}`;
        } else if (s.step === 3) {
          const chosen = D.specialites.filter(sp => s.specialites.includes(sp.id));
          html = `<h2>4. Découvre les possibilités d'études</h2><p class="muted">Exemples de poursuites d'études associées aux spécialités explorées (liste indicative, non exhaustive).</p>
            <div class="grid g2">${chosen.map(sp => `<div class="card"><h3 style="font-size:1.08rem">${sp.titre}</h3><ul class="check-list mb-0">${sp.etudes.map(e => `<li>${e}</li>`).join('')}</ul></div>`).join('')}</div>${nav(true, 'Voir la synthèse')}`;
        } else {
          const chosen = D.specialites.filter(sp => s.specialites.includes(sp.id));
          const lvl = LEVELS.find(l => l.id === s.niveau);
          Store.saveCompass({ niveau: lvl.label, interets: s.interets, specialites: s.specialites, date: UI.todayISO() });
          html = `<h2>5. Synthèse de ton exploration</h2>
            ${notice('info', 'Synthèse des informations consultées — <strong>informative, non décisionnelle</strong>.')}
            <dl class="kv mt-1"><dt>Niveau</dt><dd>${lvl.label}</dd>
              <dt>Centres d'intérêt</dt><dd>${s.interets.length ? s.interets.map(i => D.familles.find(f => f.id === i).titre).join(', ') : 'Non précisés'}</dd>
              <dt>Spécialités explorées</dt><dd>${chosen.map(c => c.titre).join(', ')}</dd>
              <dt>Pistes d'études</dt><dd>${[...new Set(chosen.flatMap(c => c.etudes))].join(' · ')}</dd></dl>
            <h3 class="mt-1">Et maintenant ?</h3>
            <ul class="check-list"><li>En parler avec ton professeur principal et ta famille</li><li>Rencontrer un psychologue de l'Éducation nationale</li><li>Participer au forum des études supérieures</li></ul>
            <div class="btn-row mt-1"><button type="button" class="btn btn-ghost" data-cp="back">← Retour</button><button type="button" class="btn btn-navy" data-action="open-ai" data-question="Comment découvrir les spécialités ?">Poser une question à l'assistant</button><a class="btn btn-ghost" href="#/orientation">Voir les informations détaillées</a><button type="button" class="btn btn-ghost" data-cp="restart">Recommencer</button></div>`;
        }
        body.innerHTML = html;
        if (focus) body.focus();
      };

      body.addEventListener('click', e => {
        const t = e.target.closest('button'); if (!t) return;
        const d = t.dataset;
        if (d.niveau) { s.niveau = d.niveau; render(); body.querySelector(`[data-niveau="${d.niveau}"]`).focus(); return; }
        if (d.interet) { s.interets = s.interets.includes(d.interet) ? s.interets.filter(x => x !== d.interet) : [...s.interets, d.interet]; render(); body.querySelector(`[data-interet="${d.interet}"]`).focus(); return; }
        if (d.spec) { s.specialites = s.specialites.includes(d.spec) ? s.specialites.filter(x => x !== d.spec) : [...s.specialites, d.spec]; render(); body.querySelector(`[data-spec="${d.spec}"]`).focus(); return; }
        if (d.open) { s.open = s.open === d.open ? null : d.open; render(); body.querySelector(`[data-open="${d.open}"]`).focus(); return; }
        if (d.cp === 'next') { s.step++; render(true); }
        else if (d.cp === 'back') { s.step--; render(true); }
        else if (d.cp === 'restart') { s = fresh(); render(true); }
        else if (d.cp === 'all-spec') { s.interets = []; render(); }
      });
      render();
    }
  });
})();
