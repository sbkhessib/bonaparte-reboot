# Bonaparte Reboot

Prototype de refonte numérique du **Lycée français Bonaparte de Doha**, réalisé par deux élèves de Terminale.

- **Bonaparte Website** — le site institutionnel public.
- **Bonaparte Connect** — un portail de démonstration avec 4 profils (Parent, Élève, Enseignant, Visiteur).
- **Bonaparte AI** — un assistant conversationnel **exécuté localement** (Ollama), qui répond à partir d'une base documentaire locale et cite ses sources.
- Trois axes mis en avant : **Bonaparte Life** (vie scolaire filtrable), **Bonaparte Compass** (orientation interactive), **Bonaparte Access** (accessibilité).

> Prototype de démonstration : aucune donnée réelle, aucun service du lycée connecté (ni Pronote, ni EDUKA). Les informations officielles font foi sur [lycee-bonaparte.fr](https://lycee-bonaparte.fr/).

## Démo en ligne (pour le jury)

- **Site :** https://sbkhessib.github.io/bonaparte-reboot/
- **Dossier de présentation (PDF) :** https://sbkhessib.github.io/bonaparte-reboot/dossier.pdf
- **Comptes de démonstration :** sur la page de connexion, choisir un profil (Parent, Élève, Enseignant ou Visiteur). Aucun mot de passe réel.

La version en ligne contient tout le site, Bonaparte Connect, Life, Compass et Access. **L'IA locale ne tourne pas en ligne** (elle a besoin d'Ollama sur l'ordinateur de démonstration) : l'assistant l'indique clairement et passe en **mode secours** : il cherche dans la même base de 24 fiches et affiche la fiche trouvée avec sa source, sans rédiger de réponse. Pour voir la vraie IA locale, lancer le projet sur l'ordinateur avec `demarrer.bat`.

---

## 1. Installation

| Outil | Rôle | Obligatoire ? |
|---|---|---|
| [Node.js](https://nodejs.org) 18 ou plus | Serveur local du site et de l'API | Oui |
| [Ollama](https://ollama.com) | Moteur d'IA locale | Non (sans lui : mode de secours FAQ) |

Aucun `npm install` n'est nécessaire : le projet n'a **aucune dépendance**.

Installer le modèle d'IA (une seule fois, ~1,9 Go) :

```powershell
ollama pull qwen2.5:3b
```

## 2. Démarrage et arrêt

**Le plus simple :** double-cliquer sur `demarrer.bat`. Il lance Ollama, le serveur, puis ouvre http://localhost:3000.

**En ligne de commande :**

```powershell
node server.js
```

**Arrêter :** `Ctrl + C` dans la fenêtre du serveur (ou fermer la fenêtre).

**Tester sur un téléphone** (même Wi-Fi que l'ordinateur) :

```powershell
node server.js --lan
```

puis ouvrir `http://<adresse-IP-de-l'ordinateur>:3000` sur le téléphone (l'adresse IP s'obtient avec `ipconfig`).

**Tests automatisés du backend :**

```powershell
node tests/run-tests.js
```

## 3. Comptes de démonstration

Aucun mot de passe, aucune donnée personnelle : on choisit un profil puis « Accéder à la démonstration ».

| Profil | Identifiant | Ce qu'il permet |
|---|---|---|
| Parent | `parent@demo.bonaparte` | Calendrier, infos pratiques, admissions, actualités |
| Élève | `eleve@demo.bonaparte` | Agenda, clubs + inscription simulée, Compass |
| Enseignant | `enseignant@demo.bonaparte` | Annonces internes, calendrier, ressources fictives |
| Visiteur | `visiteur@demo.bonaparte` | Découverte, cycles, admissions, FAQ |

## 4. Architecture

```
bonaparte-reboot/
├── server.js              Serveur Node.js : fichiers du site + API de l'IA (aucune dépendance)
├── rag.js                 Recherche documentaire locale (BM25, synonymes, racinisation)
├── config.json            Modèle, adresse d'Ollama, limites (taille des messages, débit…)
├── knowledge/
│   └── documents.json     Base documentaire de l'IA (24 passages, source indiquée pour chacun)
├── public/                Le site (HTML, CSS, JavaScript sans framework)
│   ├── index.html
│   ├── css/style.css      Charte : Navy, Slate, Champagne, Ivory ; Playfair Display + Inter
│   ├── img/               Photos du lycée
│   └── js/
│       ├── data.js        Données de démonstration (événements, clubs, actualités, FAQ…)
│       ├── store.js       État local : session / données de démo / préférences (séparés)
│       ├── ui.js          Utilitaires : dates, notifications, confirmation, accessibilité
│       ├── views-public.js  Pages publiques PUB-01 à PUB-08, FAQ, Accessibilité
│       ├── views-connect.js Profils, connexion, tableaux de bord, clubs, annonces, ressources
│       ├── calendar.js    Calendrier interactif (CON-05)
│       ├── compass.js     Bonaparte Compass (CON-06)
│       ├── ai.js          Fenêtre de Bonaparte AI (AI-01)
│       └── app.js         Routeur (#/page) et actions globales
├── tests/run-tests.js     Tests automatisés du backend
├── demarrer.bat           Démarrage en un clic (Windows)
└── RAPPORT_TESTS.md       Rapport de tests
```

### Comment fonctionne Bonaparte AI

```
Question ──► Navigateur ──► Serveur local (/api/chat)
                                 │
                 1. Garde-fous : données privées ? contournement ? → refus
                 2. Recherche documentaire (rag.js) dans knowledge/documents.json
                 3. Rien de pertinent ? → « Je ne dispose pas d'une information vérifiée… »
                 4. Ollama (127.0.0.1:11434) disponible ?
                      oui → le modèle local rédige la réponse À PARTIR DES PASSAGES trouvés
                      non → mode secours : le passage documentaire est affiché tel quel
                 5. La réponse revient en flux continu avec ses sources
```

**Pourquoi c'est vraiment local :**

- `server.js` refuse de démarrer si `ollamaUrl` ne pointe pas vers `127.0.0.1` / `localhost`.
- La politique de sécurité du site (`connect-src 'self'`) empêche le navigateur d'envoyer quoi que ce soit ailleurs qu'au serveur local.
- Démonstration au jury : couper le Wi-Fi → l'assistant continue de répondre avec le badge « IA locale active ».

**Les trois états affichés** (jamais de faux « IA locale active ») :

| Badge | Signification |
|---|---|
| 🟢 IA locale active | Ollama répond et le modèle est installé |
| 🟠 Moteur local indisponible | Serveur OK mais Ollama arrêté ou modèle absent → réponses documentaires prédéfinies |
| 🔴 Serveur local non démarré | Page ouverte sans serveur → FAQ intégrée uniquement |

**Changer de modèle :** modifier `"model"` dans `config.json` (ex. `llama3.2:3b`, `mistral`), faire `ollama pull <modèle>`, relancer. L'interface ne change pas.

**Modifier les connaissances de l'IA :** éditer `knowledge/documents.json`. Chaque passage a un `titre`, une `rubrique` (lien interne), une `source` (`officiel` ou `demo`) et un `url`.

### Sécurité et confidentialité

- Aucune donnée réelle d'élève, aucune information médicale, aucun compte réel.
- Conversations : stockées uniquement dans l'onglet du navigateur (effaçables), **jamais** enregistrées ni journalisées par le serveur.
- Aucune clé d'API, aucun service IA distant.
- API protégée : même origine uniquement, 20 requêtes/minute, messages de 500 caractères maximum, corps limités à 16 Ko.
- Garde-fous contre les demandes de données privées et les tentatives de contournement ; les documents sont présentés au modèle comme des données, pas comme des instructions.

### Où sont stockées les données côté navigateur

| Espace | Stockage | Contenu | Effacé par |
|---|---|---|---|
| Session | `sessionStorage` `br.session` | Profil connecté | Déconnexion |
| Conversation | `sessionStorage` `br.chat` | Historique de l'assistant | « Effacer » ou déconnexion |
| Données de démo | `localStorage` `br.demo` | Inscriptions et demandes simulées, Compass | « À propos du prototype » → Réinitialiser |
| Préférences | `localStorage` `br.a11y` | Taille du texte, contraste… | « Réinitialiser les préférences » |

## 5. Contenus et sources

- Les informations institutionnelles (statut AEFE, cycles, langues, spécialités, étapes et documents d'admission, campus) proviennent du site officiel **lycee-bonaparte.fr**, consulté le 20/12/2026. Badge « Source officielle ».
- Tout le reste (événements, clubs, horaires, actualités, ressources) est **fictif** et porte le badge « Fictif ».
- Aucun tarif, aucune date d'inscription, aucun numéro de téléphone ni e-mail n'est reproduit : le site renvoie vers les pages officielles.

### Logo officiel

Le logo officiel n'était pas fourni : l'en-tête affiche le nom en texte. Pour afficher le logo **sans le modifier**, déposer le fichier officiel sous `public/img/logo-officiel.png` : il est chargé automatiquement.

### Photos

Les 8 photos du dossier du projet sont utilisées (façade, cour, entrée, vue aérienne, maquette du campus, expositions d'élèves). Aucune ne montre d'élève identifiable. Chaque photo a un texte alternatif.

## 6. Solution de secours pour la présentation

1. **Sans Ollama** : le site entier fonctionne, l'assistant passe en mode FAQ et l'indique clairement (badge orange).
2. **Sans internet** : tout fonctionne (seules les polices web sont remplacées par des polices système équivalentes).
3. **Panne de l'ordinateur** : présenter les captures d'écran du dossier `captures/`.

## 7. Scénarios de démonstration

Voir `RAPPORT_TESTS.md` (SC-01 à SC-07) pour le déroulé pas à pas et les résultats.
