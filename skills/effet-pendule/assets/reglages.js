// Tout ce qui change d'une vidéo à l'autre. Le reste est dans pendule.html (ne pas y toucher).
window.REGLAGES = {
  // Une phrase par balancement. Deux lignes par phrase, 13 signes par ligne au plus (lettres, espaces et ponctuation comptent).
  // Un nombre PAIR de phrases : la dernière repart sur la première et la vidéo boucle.
  // Les questions (1re, 3e, 5e…) prennent texte1, les réponses (2e, 4e, 6e…) prennent texte2.
  phrases: [
    ['BESOIN DE', 'RENDEZ-VOUS ?'],
    ['ON S’EN', 'OCCUPE.'],
    ['BESOIN D’UN', 'SITE ?'],
    ['ON S’EN', 'OCCUPE.'],
    ['BESOIN DE', 'VISIBILITÉ ?'],
    ['ON S’EN', 'OCCUPE.'],
    ['BESOIN DE', 'CLIENTS ?'],
    ['ON S’EN', 'OCCUPE.'],
  ],
  secondesParPhrase: 1.2,      // 1.2 comme la vidéo ; 1.5 si une phrase a plus de 5 mots

  // Ce bloc se calcule avec : node couleurs.mjs <fond> <texte questions> <texte réponses>
  couleurs: {
    fond: '#2146FF',           // couleur principale du fond
    fondClair: '#4D6BFF',      // centre du fond, un peu plus clair
    fondSombre: '#142DBA',     // bords du fond, un peu plus sombres
    texte1: '#0B0B0F',         // les questions
    texte2: '#FFFFFF',         // les réponses
    fil: '#0B0B0F',
    badge: '#0B0B0F',          // le carré au bout du fil
    lettreBadge: '#FFFFFF',    // la lettre dans le badge (quand il n'y a pas de logo)
    details: '#FFFFFF',        // nom en haut et petite ligne du bas
  },

  marque: 'Ta Marque',         // écrit en haut tel quel si pas de logo ; sa 1re lettre va dans le badge
  logoHaut: '',                // ex. 'logo.png' (PNG transparent, dans ce dossier), sinon le nom de la marque
  logoBadge: '',               // ex. 'symbole.png' (carré, transparent), sinon la 1re lettre de la marque
  pied: 'SITES · PUBS · SEO',  // 30 signes au plus, en majuscules, mots séparés par « · » ; '' pour rien
  site: 'tamarque.fr',
};
