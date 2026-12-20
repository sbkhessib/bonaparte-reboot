/**
 * Recherche documentaire locale côté serveur.
 * L'algorithme (BM25, synonymes, garde-fous) est dans public/js/rag-core.js, partagé avec le navigateur
 * pour que la version en ligne (sans serveur) cherche dans la même base de documents.
 */
const fs = require('fs');
const core = require('./public/js/rag-core.js');

function loadDocuments(file) {
  return core.indexDocuments(JSON.parse(fs.readFileSync(file, 'utf8')));
}

module.exports = { ...core, loadDocuments };
