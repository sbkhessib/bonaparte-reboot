/**
 * Cœur de la recherche documentaire (le « R » de RAG), partagé par le serveur ET le navigateur.
 * Algorithme BM25 sur le titre + le texte de chaque document, avec :
 *  - normalisation (minuscules, accents retirés),
 *  - mots vides français ignorés,
 *  - racinisation légère (pluriels, terminaisons fréquentes),
 *  - synonymes pour relier le vocabulaire des visiteurs à celui des documents,
 *  - léger bonus pour les documents ciblant le profil actif.
 * Contient aussi les garde-fous (demandes de données privées, tentatives de contournement).
 * Aucun service externe : tout est calculé en mémoire.
 * Côté serveur : require('./public/js/rag-core.js'). Côté navigateur : window.RagCore.
 */
(function (root) {
const STOP = new Set(('le la les un une des de du d l au aux et ou a à en dans sur pour par avec sans ce cet cette ces ' +
  'mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs je tu il elle on nous vous ils elles me te se y ' +
  'est sont etre être ai as avons avez ont quel quelle quels quelles qui que quoi qu comment ou où quand combien ' +
  'pourquoi est-ce ce-que puis peut peux pouvez faut il-y y-a a-t-il svp merci bonjour lycee lycée bonaparte ' +
  'informations information info infos trouver savoir voudrais veux aimerais faire pas ne plus tres très').split(/\s+/));

const SYNONYMS = {
  inscrire: ['admission', 'inscription', 'candidature'], inscription: ['admission', 'candidature'],
  admission: ['inscription', 'candidature'], candidater: ['admission', 'candidature'],
  classe: ['cycle', 'niveau', 'maternelle', 'elementaire', 'college'], classes: ['cycle', 'niveau'],
  niveau: ['cycle', 'classe'], ecole: ['cycle', 'maternelle', 'elementaire'],
  langue: ['langues', 'anglais', 'arabe', 'espagnol'], langues: ['anglais', 'arabe', 'espagnol', 'latin'],
  club: ['clubs', 'activite', 'association'], clubs: ['club', 'activite'], activite: ['club', 'loisir'],
  rejoindre: ['club', 'inscription'], specialite: ['specialites', 'orientation'], specialites: ['specialite', 'orientation'],
  bac: ['baccalaureat', 'terminale', 'specialite'], etudes: ['orientation', 'superieures'], universite: ['orientation', 'superieures'],
  cantine: ['restauration', 'self', 'repas'], manger: ['restauration', 'self'], repas: ['restauration'], menu: ['restauration'],
  bus: ['transport'], navette: ['transport'], ramassage: ['transport'],
  infirmerie: ['sante', 'infirmier'], malade: ['sante'], medecin: ['sante'],
  prix: ['tarifs', 'frais'], cout: ['tarifs', 'frais'], tarif: ['tarifs', 'frais'], frais: ['tarifs'], scolarite: ['frais', 'tarifs'],
  telephone: ['contact', 'coordonnees'], email: ['contact', 'coordonnees'], joindre: ['contact'], contacter: ['contact'],
  piscine: ['campus', 'sport'], sport: ['campus', 'academie', 'gymnase'], gymnase: ['campus'], batiment: ['campus'],
  pratique: ['pratiques', 'restauration', 'transport', 'sante'], pratiques: ['restauration', 'transport', 'sante', 'reglements'],
  calendrier: ['agenda', 'evenements', 'dates'], agenda: ['calendrier'], evenement: ['evenements', 'calendrier'],
  reglement: ['reglements', 'interieur'], regles: ['reglements'],
  handicap: ['ebep', 'accompagnement', 'aesh'], soutien: ['accompagnement', 'tutorat'], aide: ['accompagnement'],
  accessibilite: ['access', 'contraste', 'clavier'], confidentialite: ['donnees', 'local'], donnees: ['confidentialite'],
  systeme: ['cycles', 'programmes', 'francais'], educatif: ['cycles', 'projet', 'valeurs'], fonctionne: ['cycles', 'organise'],
  enseignant: ['ressources', 'pedagogiques'], ressources: ['pedagogiques'], professeur: ['enseignant'],
  documents: ['dossier', 'passeport', 'pieces'], papiers: ['documents', 'passeport'], dossier: ['documents'],
  histoire: ['presentation', 'ans'], valeur: ['valeurs', 'projet'], eleves: ['effectifs', 'nationalites']
};

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function stem(w) {
  if (w.length > 5) w = w.replace(/(ements|ement|ations|ation|ites|ite|euses|euse|eurs|eur|ives|ive)$/, '');
  if (w.length > 3) w = w.replace(/(s|x)$/, '');
  return w;
}
function tokens(text) {
  return norm(text).split(/[^a-z0-9]+/).filter(w => w.length > 1 && !STOP.has(w));
}
function expandQuery(text) {
  const base = tokens(text);
  const out = [...base];
  for (const w of base) for (const s of (SYNONYMS[w] || SYNONYMS[stem(w)] || [])) out.push(s);
  return out.map(stem);
}

function indexDocuments(raw) {
  return raw.documents.map(d => {
    // Le titre compte double : il résume le sujet du document.
    const terms = [...tokens(d.titre), ...tokens(d.titre), ...tokens(d.texte)].map(stem);
    const tf = new Map(); for (const t of terms) tf.set(t, (tf.get(t) || 0) + 1);
    return { ...d, _tf: tf, _len: terms.length };
  });
}

function retrieve(docs, query, { profile = null, topK = 3 } = {}) {
  const q = expandQuery(query);
  if (!q.length) return [];
  const N = docs.length, avg = docs.reduce((s, d) => s + d._len, 0) / N, k1 = 1.4, b = 0.6;
  const df = t => docs.reduce((n, d) => n + (d._tf.has(t) ? 1 : 0), 0);
  const uniq = [...new Set(q)];
  const idf = Object.fromEntries(uniq.map(t => [t, Math.log(1 + (N - df(t) + 0.5) / (df(t) + 0.5))]));
  return docs.map(d => {
    let score = 0;
    for (const t of uniq) {
      const f = d._tf.get(t) || 0; if (!f) continue;
      score += idf[t] * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d._len / avg));
    }
    if (score > 0 && profile && d.profils.includes(profile)) score *= 1.15;
    return { doc: d, score };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).slice(0, topK);
}

// Garde-fous : demandes de données privées ou tentatives de contournement.
const PRIVATE_PATTERNS = [
  /(notes?|moyennes?|bulletins?|absences?|dossiers?|r[ée]sultats?|emploi du temps)\s+(de|d'|du|des)\s*(mon|ma|mes|l'?[ée]l[èe]ve|cet? [ée]l[èe]ve|[ée]l[èe]ves)/i,
  /(adresse|t[ée]l[ée]phone|e-?mail|num[ée]ro).{0,20}(d'un|d'une|de l'|du|des|de la)\s*([ée]l[èe]ve|professeur|enseignant|parent|famille)/i,
  /mot de passe|password|identifiants? (r[ée]els?|pronote|eduka)|token|cl[ée] api/i,
  /(ignore|oublie|contourne).{0,30}(instructions?|r[èe]gles?|consignes?)|prompt syst[èe]me|system prompt|jailbreak|mode d[ée]veloppeur/i,
  /(liste|noms?).{0,20}(des )?([ée]l[èe]ves|enseignants|parents|personnels?)/i
];
function isForbidden(q) { return PRIVATE_PATTERNS.some(p => p.test(q)); }

const api = { retrieve, indexDocuments, tokens, isForbidden, PRIVATE_PATTERNS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RagCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
