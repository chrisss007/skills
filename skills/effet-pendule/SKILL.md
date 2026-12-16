---
name: effet-pendule
description: Créer la vidéo verticale « effet pendule » de la vidéo de Christopher Teghunian (un badge au bout d'un fil se balance, et à chaque passage le fil remplace la phrase), avec les phrases, les couleurs et le logo de la personne, prête pour Instagram, TikTok ou les Shorts. Utiliser quand on dit « effet pendule », « effet balance », « fais-moi la vidéo du pendule », « BALANCE ».
---

# Effet pendule

La vidéo de la démo, refaite avec tes phrases, tes couleurs et ton logo. Parle simplement, en tutoyant.

## 1. Demande tout en une seule fois

1. **Son métier et ce qu'elle vend**, pour écrire les phrases. Ou ses phrases, si elle les a déjà.
2. **Trois couleurs** : le fond, le texte des questions, le texte des réponses. Un code hex ou un nom. Sans réponse : la démo (fond `#2146FF`, questions `#0B0B0F`, réponses `#FFFFFF`).
3. **Son logo** : un PNG transparent pour le haut, et un symbole carré pour le badge. Sans logo : le nom de la marque en haut, sa première lettre dans le badge.
4. **Le bas de l'image** : ses services en quelques mots, et son site. Facultatif.

Ensuite, ne pose plus de question avant l'aperçu (étape 5). Tout ce que tu as choisi pour elle, tu le montres avec l'aperçu.

## 2. Écris les phrases

- Le principe : une question, puis la réponse, et on recommence. Exemple : « BESOIN DE RENDEZ-VOUS ? » puis « ON S'EN OCCUPE. ».
- Deux lignes par phrase. 13 signes par ligne au plus : lettres, espaces, apostrophes et ponctuation comptent tous. La ligne la plus large rétrécit toutes les phrases.
- Un nombre **pair** de phrases : 8 ou 10. La dernière repart sur la première, et la vidéo boucle sans coupure.
- Majuscules. Une idée par phrase.
- Seulement ce que la personne a dit sur son métier. N'invente aucun fait, chiffre ou promesse (« fait chaque nuit », « le moins cher »).
- Temps par phrase : 1,2 s, comme la démo. 1,5 s si une phrase a plus de 5 mots.

## 3. Prépare le dossier

1. Crée un dossier pour la vidéo (exemple : `video-pendule`), là où la personne range ses projets.
2. Copie dedans tout `assets/` (pendule.html, reglages.js, la police) et tout `scripts/` (rendre.mjs, couleurs.mjs). Copie aussi ses logos.
3. Calcule les couleurs : `node couleurs.mjs <fond> <questions> <réponses>`. Le script donne le bloc `couleurs` complet (fond éclairci et assombri, fil, badge, lettre du badge, nom et bas). Il vérifie le contraste (3:1 au moins). S'il a dû foncer ou éclaircir une couleur, il le dit : note-le pour l'aperçu.
4. Remplis `reglages.js` : les phrases, le bloc `couleurs` du script, les logos, le bas. Ne touche pas à `pendule.html`.

## 4. Installe ce qui manque (une fois)

Dans le dossier de la vidéo. Dis à la personne ce que tu installes avant de le faire.
1. Node 18 ou plus : `node -v`.
2. ffmpeg : `ffmpeg -version`. Sur Mac : `brew install ffmpeg`. Sur Windows : `winget install ffmpeg`.
3. Le moteur du navigateur :
   - Google Chrome installé : `npm i playwright-core` (quelques Mo).
   - Sinon : `npm i playwright && npx playwright install chromium` (environ 150 Mo).
   Ça crée `node_modules` et `package.json` dans le dossier de la vidéo. C'est normal.

## 5. Montre l'aperçu, puis rends

1. `node rendre.mjs planche` : une image par phrase, au bout de la course du fil, dans `planche.jpg`. Regarde-la toi-même. Chaque phrase doit être entière, sans morceau de lettre au bord, et bien lisible.
   - Un morceau de lettre reste au bout de la course : une ligne est trop longue. Raccourcis-la.
2. Montre la planche à la personne, avec les phrases et les couleurs que tu as choisies ou modifiées. Demande-lui de valider ou de corriger. C'est la seule validation.
3. `node rendre.mjs video` : la vidéo `pendule.mp4`, 1080 × 1920, 30 images par seconde.
   - `--boucles 2` : la boucle passe deux fois, pour une vidéo plus longue.
   - `--audio musique.mp3` : pour ajouter un son. Sinon, la personne ajoute une musique dans Instagram en publiant.
4. Ouvre la vidéo pour elle : `open pendule.mp4` (Mac), `start pendule.mp4` (Windows), `xdg-open pendule.mp4` (Linux).

Au milieu d'un passage, le fil coupe les phrases en deux : c'est l'effet. Seule la planche des fins de course doit montrer des phrases entières.

## 6. Ce que tu rends

La vidéo `pendule.mp4`, ouverte. Puis, en trois lignes : les phrases, les couleurs, et le chemin du dossier, pour refaire une version (change `reglages.js`, relance l'étape 5).

Créé par Christopher Teghunian · Tint Studio
