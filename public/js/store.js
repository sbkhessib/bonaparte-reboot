/**
 * Gestion de l'état local — trois espaces bien séparés :
 *  1. SESSION (sessionStorage 'br.session') : profil de démonstration connecté. Effacée à la déconnexion.
 *  2. DONNÉES DE DÉMO (localStorage 'br.demo') : inscriptions simulées aux clubs, demandes d'admission simulées,
 *     dernière exploration Compass. Persistantes, réinitialisables depuis « À propos du prototype ».
 *  3. PRÉFÉRENCES (localStorage 'br.a11y') : réglages d'accessibilité.
 * Rien n'est envoyé à un serveur.
 */
(function () {
  const read = (storage, key, fallback) => { try { return JSON.parse(storage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (storage, key, value) => { try { storage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ } };

  const listeners = new Set();
  const emit = () => listeners.forEach(fn => fn());

  window.Store = {
    onChange(fn) { listeners.add(fn); },

    // --- Session ---
    getProfile() { return read(sessionStorage, 'br.session', null)?.profile || null; },
    login(profile) { write(sessionStorage, 'br.session', { profile, since: Date.now() }); emit(); },
    logout() { sessionStorage.removeItem('br.session'); sessionStorage.removeItem('br.chat'); emit(); },

    // --- Données de démonstration ---
    demo() { return read(localStorage, 'br.demo', { inscriptions: [], admissions: [], compass: null }); },
    saveDemo(d) { write(localStorage, 'br.demo', d); emit(); },
    addInscription(insc) { const d = this.demo(); d.inscriptions = d.inscriptions.filter(i => i.clubId !== insc.clubId); d.inscriptions.push(insc); this.saveDemo(d); },
    removeInscription(clubId) { const d = this.demo(); d.inscriptions = d.inscriptions.filter(i => i.clubId !== clubId); this.saveDemo(d); },
    getInscription(clubId) { return this.demo().inscriptions.find(i => i.clubId === clubId) || null; },
    addAdmission(a) { const d = this.demo(); d.admissions.push(a); this.saveDemo(d); },
    saveCompass(c) { const d = this.demo(); d.compass = c; this.saveDemo(d); },
    resetDemo() { localStorage.removeItem('br.demo'); emit(); },

    // --- Préférences d'accessibilité ---
    prefs() { return Object.assign({ scale: 1, contrast: false, motion: false, readable: false }, read(localStorage, 'br.a11y', {})); },
    savePrefs(p) { write(localStorage, 'br.a11y', p); },

    // --- Historique de conversation (navigateur uniquement, effaçable) ---
    chat() { return read(sessionStorage, 'br.chat', []); },
    saveChat(c) { write(sessionStorage, 'br.chat', c.slice(-30)); },
    clearChat() { sessionStorage.removeItem('br.chat'); }
  };
})();
