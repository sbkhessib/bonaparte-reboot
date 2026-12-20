/**
 * AI-01 — Interface de Bonaparte AI.
 * Le navigateur ne parle qu'au serveur local (/api/...). Le serveur interroge la base documentaire puis le modèle Ollama local.
 * Trois états de moteur sont distingués et affichés honnêtement :
 *   - « IA locale active »          : Ollama répond et le modèle est installé.
 *   - « Moteur local indisponible » : le serveur fonctionne, réponses documentaires prédéfinies (mode secours).
 *   - « Serveur local non démarré » : FAQ intégrée au site uniquement.
 */
(function () {
  const { esc, D } = UI;
  const drawer = document.getElementById('ai-drawer'), overlay = document.getElementById('overlay');
  const log = document.getElementById('ai-log'), form = document.getElementById('ai-form'), input = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send'), statusEl = document.getElementById('ai-status'), suggestEl = document.getElementById('ai-suggest');
  const UNKNOWN = "Je ne dispose pas d'une information vérifiée pour répondre précisément à cette question. Je vous recommande de consulter la rubrique officielle correspondante ou de contacter le service du lycée.";

  const SUGGESTIONS = ['Comment inscrire mon enfant au lycée ?', 'Quelles sont les différentes classes proposées ?', 'Quelles langues sont enseignées ?', 'Quels clubs sont disponibles ?', 'Comment découvrir les spécialités ?', 'Où trouver les informations pratiques ?'];
  const BY_PROFILE = {
    parent: 'Où puis-je trouver les informations sur la restauration ?', eleve: 'Quels clubs puis-je rejoindre ?',
    enseignant: 'Où consulter le calendrier des événements ?', visiteur: 'Comment fonctionne le système éducatif du lycée ?'
  };
  const MODES = {
    'ia-locale': { cls: 'mode-ia-locale', label: m => `✦ Généré localement${m ? ' · ' + m : ''}` },
    'secours': { cls: 'mode-secours', label: () => '⚠ Mode secours · réponse documentaire prédéfinie' },
    'hors-ligne': { cls: 'mode-secours', label: () => '⚠ Hors ligne · FAQ intégrée au site' },
    'inconnu': { cls: 'mode-inconnu', label: () => 'ℹ Information non disponible' },
    'refus': { cls: 'mode-refus', label: () => '🔒 Demande refusée' }
  };

  // Version hébergée (ex. GitHub Pages) : pas de serveur local ni d'Ollama, on le dit clairement.
  const HOSTED = location.protocol !== 'file:' && !/^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(location.hostname);

  let messages = Store.chat();
  let engine = { state: 'checking' };
  let busy = false, opener = null, statusTimer = null, controller = null;

  // ---------- Statut du moteur ----------
  async function checkStatus() {
    if (location.protocol === 'file:' || HOSTED) { engine = { state: 'no-server' }; return renderStatus(); }
    try {
      const r = await fetch('/api/status', { signal: AbortSignal.timeout(3000), cache: 'no-store' });
      const j = await r.json();
      engine = j.connected && j.modelAvailable ? { state: 'active', model: j.model, docs: j.documents }
        : { state: 'fallback', model: j.model, connected: j.connected, docs: j.documents };
    } catch { engine = { state: 'no-server' }; }
    renderStatus();
  }
  function renderStatus() {
    const html = {
      checking: '<span class="status-dot" style="background:#999"></span> Vérification du moteur local…',
      active: `<span class="status-dot" style="background:var(--ok)"></span><strong>IA locale active</strong> · ${esc(engine.model)} via Ollama · ${engine.docs} documents · aucune donnée envoyée à un service distant`,
      fallback: `<span class="status-dot" style="background:#D69E2E"></span><strong>Moteur local indisponible</strong> · ${engine.connected ? 'modèle ' + esc(engine.model) + ' non installé' : 'Ollama ne répond pas'} → mode FAQ de démonstration (réponses prédéfinies)`,
      'no-server': HOSTED
        ? '<span class="status-dot" style="background:var(--err)"></span><strong>Version en ligne</strong> · l\'IA locale (Ollama) ne fonctionne que sur l\'ordinateur de démonstration → mode secours : réponses documentaires prédéfinies, avec leurs sources.'
        : '<span class="status-dot" style="background:var(--err)"></span><strong>Serveur local non démarré</strong> · FAQ intégrée uniquement. Lancez <code>demarrer.bat</code>.'
    }[engine.state];
    statusEl.innerHTML = html + ' <button type="button" class="mini-btn" data-ai="refresh" style="margin-left:auto">Actualiser</button>';
  }

  // ---------- Rendu ----------
  function md(text) {
    const lines = esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').split('\n');
    let out = '', list = null;
    for (const raw of lines) {
      const l = raw.trim();
      const ul = l.match(/^[-•*]\s+(.*)/), ol = l.match(/^\d+[.)]\s+(.*)/);
      const type = ul ? 'ul' : ol ? 'ol' : null;
      if (type) { if (list !== type) { if (list) out += `</${list}>`; out += `<${type}>`; list = type; } out += `<li>${(ul || ol)[1]}</li>`; continue; }
      if (list) { out += `</${list}>`; list = null; }
      if (l) out += `<p>${l}</p>`;
    }
    if (list) out += `</${list}>`;
    return out;
  }
  function sourcesHTML(sources, idx) {
    if (!sources || !sources.length) return '';
    return `<div class="msg-sources"><p>Sources consultées</p>${sources.map((s, j) => `
      <div class="src">
        <span>📄 ${esc(s.titre)}</span>${s.source === 'officiel' ? '<span class="badge badge-officiel">Officiel</span>' : '<span class="badge badge-fictif">Démo</span>'}
        <span class="src-actions">
          <a class="mini-btn" href="${esc(s.rubrique)}" data-ai="goto">Voir la source<span class="sr-only"> : ${esc(s.titre)}</span></a>
          <button type="button" class="mini-btn" data-ai="extract" data-k="${idx}-${j}" aria-expanded="false">Extrait</button>
          ${s.url ? `<a class="mini-btn" href="${esc(s.url)}" target="_blank" rel="noopener">Site officiel ↗</a>` : ''}
        </span>
        <div class="src-extract" id="ex-${idx}-${j}" hidden>${esc(s.extrait || '')}</div>
      </div>`).join('')}</div>`;
  }
  function messageHTML(m, i) {
    if (m.role === 'user') return `<div class="msg msg-user"><span class="sr-only">Vous : </span>${esc(m.content)}</div>`;
    const mode = MODES[m.mode] || MODES['inconnu'];
    return `<div class="msg msg-bot" data-i="${i}">
      <span class="msg-mode ${mode.cls}">${mode.label(m.model)}</span>
      <div class="msg-text">${m.content ? md(m.content) : '<span class="typing" aria-label="Rédaction en cours"><i></i><i></i><i></i></span>'}</div>
      ${sourcesHTML(m.sources, i)}
      ${m.content && !m.pending ? `<div class="msg-tools"><button type="button" class="mini-btn" data-ai="copy" data-i="${i}">Copier</button></div>` : ''}
    </div>`;
  }
  function render() {
    if (!messages.length) {
      const prof = Store.getProfile();
      log.innerHTML = `<div class="ai-welcome"><h3>Bonjour 👋</h3>
        <p>Je suis <strong>Bonaparte AI</strong>, le guide numérique du lycée. Je réponds à partir de la <strong>base documentaire locale</strong> et j'indique mes sources.</p>
        <p class="small muted mb-0">Je ne connais que les informations publiées ou de démonstration. Je n'ai accès à aucune donnée personnelle.${prof ? ` Profil actif : <strong>${D.profiles[prof].label}</strong>.` : ''}</p></div>`;
      const prof2 = prof && BY_PROFILE[prof];
      suggestEl.innerHTML = (prof2 ? [prof2, ...SUGGESTIONS] : SUGGESTIONS).map(q => `<button type="button" class="chip" data-ai="suggest">${esc(q)}</button>`).join('');
      suggestEl.hidden = false;
    } else {
      log.innerHTML = messages.map(messageHTML).join('');
      suggestEl.hidden = true;
    }
    log.scrollTop = log.scrollHeight;
  }
  function updateLast() {
    const i = messages.length - 1, el = log.querySelector(`[data-i="${i}"]`);
    if (el) el.outerHTML = messageHTML(messages[i], i); else render();
    log.scrollTop = log.scrollHeight;
  }

  // ---------- Hors ligne : FAQ intégrée ----------
  // Sans serveur (version en ligne) : même recherche documentaire que le serveur (rag-core.js),
  // sur la même base de fiches, mais SANS modèle d'IA → réponse documentaire prédéfinie, signalée comme telle.
  const REFUS = "Je ne peux pas répondre à cette demande. Bonaparte AI n'a accès à aucune donnée personnelle (élèves, familles, personnels) et ses règles de fonctionnement ne peuvent pas être modifiées. Pour une question concernant un élève, adressez-vous directement au service concerné du lycée.";
  let kb = null;
  async function loadKB() {
    if (kb || !window.RagCore || location.protocol === 'file:') return kb;
    try { const r = await fetch('knowledge/documents.json', { cache: 'no-store' }); if (r.ok) kb = RagCore.indexDocuments(await r.json()); } catch { kb = null; }
    return kb;
  }
  async function offlineAnswer(q) {
    if (window.RagCore && RagCore.isForbidden(q)) return { mode: 'refus', content: REFUS, sources: [] };
    const docs = await loadKB();
    if (docs) {
      const rel = RagCore.retrieve(docs, q, { profile: Store.getProfile(), topK: 3 }).filter(p => p.score >= 3);
      if (!rel.length) return { mode: 'inconnu', content: UNKNOWN, sources: [] };
      const d = rel[0].doc;
      return { mode: 'secours', content: d.texte, sources: [{ titre: d.titre, rubrique: d.rubrique, source: d.source, url: d.url, extrait: d.texte }] };
    }
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(w => w.length > 3);
    const words = new Set(norm(q));
    let best = null, score = 0;
    for (const f of D.faq) { const sc = norm(f.q + ' ' + f.r).filter(w => words.has(w)).length; if (sc > score) { score = sc; best = f; } }
    return score >= 2 ? { content: best.r, sources: [{ titre: best.q, rubrique: best.lien, source: 'officiel', extrait: best.r }] } : { content: UNKNOWN, sources: [], mode: 'inconnu' };
  }

  // ---------- Envoi ----------
  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    if (text.length > 500) return UI.toast('Message trop long (500 caractères maximum).', '⚠');
    busy = true; sendBtn.disabled = true;
    const history = messages.filter(m => m.content && (m.role === 'user' || m.mode === 'ia-locale')).slice(-6).map(m => ({ role: m.role, content: m.content }));
    messages.push({ role: 'user', content: text });
    messages.push({ role: 'assistant', content: '', mode: engine.state === 'active' ? 'ia-locale' : 'secours', sources: [], pending: true });
    input.value = ''; updateCount(); render();
    const bot = messages[messages.length - 1];
    try {
      if (location.protocol === 'file:' || HOSTED) throw new Error('no-server');
      controller = new AbortController();
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
        body: JSON.stringify({ message: text, history, profile: Store.getProfile() }) });
      if (!r.ok) { const j = await r.json().catch(() => ({})); bot.mode = 'inconnu'; bot.content = j.error || 'Le serveur local a refusé la requête.'; }
      else {
        const reader = r.body.getReader(), dec = new TextDecoder(); let buf = '';
        for (;;) {
          const { value, done } = await reader.read(); if (done) break;
          buf += dec.decode(value, { stream: true });
          let nl;
          while ((nl = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, nl); buf = buf.slice(nl + 1);
            if (!line.trim()) continue;
            const ev = JSON.parse(line);
            if (ev.type === 'meta') { bot.mode = ev.mode; bot.model = ev.model; bot.sources = ev.sources; if (ev.mode === 'secours') { engine.state !== 'fallback' && checkStatus(); } }
            else if (ev.type === 'token') bot.content += ev.t;
            else if (ev.type === 'fallback') { bot.mode = 'secours'; bot.content = ev.t; bot.sources = ev.sources; checkStatus(); }
            updateLast();
          }
        }
      }
    } catch (e) {
      if (e.name === 'AbortError') { bot.content = bot.content || '(réponse interrompue)'; }
      else { const a = await offlineAnswer(text); bot.mode = a.mode || 'hors-ligne'; bot.content = a.content; bot.sources = a.sources; engine = { state: 'no-server' }; renderStatus(); }
    }
    if (!bot.content.trim()) { bot.mode = 'inconnu'; bot.content = UNKNOWN; }
    bot.pending = false; controller = null;
    Store.saveChat(messages); updateLast();
    // Réponse longue : on affiche son début plutôt que sa fin.
    const last = log.querySelector(`[data-i="${messages.length - 1}"]`);
    if (last && last.offsetHeight > log.clientHeight - 40) log.scrollTop = last.offsetTop - log.offsetTop - 60;
    busy = false; sendBtn.disabled = false;
  }

  // ---------- Ouverture / fermeture ----------
  function open(question) {
    opener = document.activeElement;
    drawer.hidden = false; overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    render(); checkStatus();
    clearInterval(statusTimer); statusTimer = setInterval(checkStatus, 15000);
    if (question) { input.value = question; send(question); }
    setTimeout(() => input.focus(), 50);
  }
  function close() {
    drawer.hidden = true; overlay.hidden = true; document.body.style.overflow = '';
    clearInterval(statusTimer);
    if (opener && document.contains(opener)) opener.focus();
  }
  function reset() { controller && controller.abort(); messages = []; Store.clearChat(); render(); }
  const updateCount = () => { document.getElementById('ai-count').textContent = input.value.length; };

  form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(input.value); } });
  input.addEventListener('input', updateCount);
  drawer.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('modal').hidden) close(); UI.trapFocus(drawer, e); });
  overlay.addEventListener('click', close);
  drawer.addEventListener('click', async e => {
    const t = e.target.closest('[data-ai]'); if (!t) return;
    const a = t.dataset.ai;
    if (a === 'suggest') send(t.textContent);
    else if (a === 'refresh') checkStatus();
    else if (a === 'goto') { close(); }
    else if (a === 'extract') { const ex = drawer.querySelector('#ex-' + t.dataset.k); ex.hidden = !ex.hidden; t.setAttribute('aria-expanded', !ex.hidden); }
    else if (a === 'copy') {
      const txt = messages[t.dataset.i].content;
      try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
      t.textContent = 'Copié ✓'; setTimeout(() => { t.textContent = 'Copier'; }, 1500);
    }
  });

  window.AI = {
    open, close, reset, checkStatus,
    newConversation() { reset(); input.focus(); UI.toast('Nouvelle conversation'); },
    async clear() {
      const ok = await UI.confirmDialog({ title: 'Effacer l’historique ?', html: '<p>La conversation enregistrée dans ce navigateur sera définitivement supprimée.</p>', ok: 'Effacer', danger: true });
      if (ok) { reset(); UI.toast('Historique effacé'); }
      input.focus();
    }
  };
})();
