---
name: dix-designs-tarifs
description: Poser sur un site une des 10 sections de tarifs animées de la vidéo de Christopher Teghunian (dégradé liquide, tickets à détacher, dossiers qui s'ouvrent, couches de verre, fleurs qui tournent, vinyles, cartes bancaires, escalier de prix, compteur de voiture de course, onde audio), avec les vrais prix, les couleurs et les polices du site. Utiliser quand on dit « BEAUTÉ », « les 10 designs de tarifs », « refais ma page de prix », « une section de tarifs qui sort du lot », qu'on cite un de ces designs, ou qu'on demande le prompt d'un design.
---

# Les 10 designs de tarifs

Les 10 sections de la vidéo, prêtes à poser. Parle simplement, en tutoyant.

Chaque design est un fichier du dossier `designs/`, à côté de ce SKILL.md. Tout est dans le fichier : HTML, CSS et un peu de JavaScript, sans bibliothèque ni image.

| N° | Design | Fichier | Va bien à | Ce qui bouge |
|---|---|---|---|---|
| 1 | Dégradé liquide | `01-degrade-liquide.html` | logiciel, agence, service en ligne | la carte se remplit de couleur |
| 2 | Tickets à détacher | `02-tickets.html` | concert, salle, événement, festival | le talon se détache |
| 3 | Dossiers qui s'ouvrent | `03-dossiers.html` | comptable, conseil, organisation | le dossier s'ouvre, les feuilles sortent |
| 4 | Couches de verre | `04-couches-de-verre.html` | outil technique, hébergement, IA | les couches s'écartent |
| 5 | Fleurs qui tournent | `05-fleurs.html` | fleuriste, bien-être, jardin, cadeau | la ligne se remplit, la fleur tourne |
| 6 | Vinyles qui sortent | `06-vinyles.html` | musique, studio, bar, boutique | le disque sort et tourne |
| 7 | Cartes bancaires | `07-cartes-bancaires.html` | abonnement, fidélité, finance | la carte passe derrière la pile |
| 8 | Escalier de prix | `08-escalier.html` | coach, formation, sport, montagne | la marche monte, le drapeau se lève |
| 9 | Compteur de course | `09-compteur.html` | garage, auto, sport, livraison | l'aiguille monte, le prix défile |
| 10 | Onde audio | `10-onde-audio.html` | prix au volume : heures, places, crédits | l'onde et le prix suivent le curseur |

## 1. Choisir

1. Un site est dans le dossier : lis son code. Trouve ses formules, ses prix, ses couleurs, ses polices, ses arrondis et sa façon d'écrire (tu ou vous) : le titre et les boutons du design se réécrivent dans ce ton.
2. La personne a cité un design : prends celui-là. Sinon, propose les 2 qui vont le mieux à son métier, avec une raison courte, et demande lequel. Elle peut tous les voir en ouvrant `designs/index.html` dans son navigateur.
3. Prix qui dépend d'une quantité (heures, places, crédits) : le n° 10. Formules fixes : les autres.
4. La personne veut seulement le prompt d'un design, pour une autre IA : donne-lui celui de `prompts.md`, en remplissant les crochets que tu connais.
5. Pas de site : demande le métier, les formules et les prix, puis rends une page HTML seule.

## 2. Les vraies informations

Les noms, les prix et les lignes des fichiers sont des exemples. Remplace-les tous.

- N'invente jamais un prix, une formule, une remise ou une promesse. Ce qui manque s'écrit entre crochets, par exemple `[PRIX DE LA FORMULE 2]`, et tu le demandes.
- Prix à l'année : `data-mois` et `data-an` contiennent tous les deux un prix **par mois**. Pas de paiement à l'année : retire le bloc `.duree`, mais garde `data-duree="mois"` sur la section et `data-mois` sur les prix. Un prix payé une seule fois : retire aussi « / mois ».
- Prix sans chiffre (« Sur devis », ou un prix encore entre crochets) : écris le texte à la place du prix et retire `data-mois`, `data-an` et « / mois » de cette offre.
- Une autre monnaie que l'euro : change le signe dans le HTML **et** dans le script.
- Le bouton mène vers la vraie action du site : réserver, appeler, commander, prendre rendez-vous. Remplace chaque `href="#"`. Designs 7 et 9 : un seul bouton pour les trois formules, son lien vient du `data-lien` de la formule choisie, remplis les trois.
- Design 10 : mets la vraie règle de calcul dans `REGLE` (prix de départ, prix par unité, remise, paliers) et adapte `min`, `max` et `value` du curseur.
- Titre et noms des formules : garde l'image du design seulement si elle va au métier. Un nom clair vaut mieux qu'un jeu de mots.

## 3. Poser la section

1. Copie la balise `<section class="tarifs …">` et le CSS. Ne copie ni la règle `body` ni les balises `html` et `head`. Range le CSS dans la feuille de style du site et laisse le script à la fin de la section.
2. Mets les couleurs et les polices du site dans les variables en haut du CSS (`--fond`, `--texte`, `--accent`, `--sur-accent`, `--creux`, `--bouton`, `--sur-bouton`, `--police`, `--police-titre`). Les teintes propres au dessin sont plus bas, dans le CSS et dans les SVG (`--teinte`, `--papier`, `--devant`, ou un code couleur écrit directement) : accorde-les aussi.
3. Regarde les règles générales du site (`h2`, `p`, `section`, `main > *`, `button`, et des classes comme `.prix` ou `.nom`) : la section doit prendre toute la largeur, et rien ne doit déteindre sur elle.
4. **React, Next, Vue, Svelte** : fais un composant et garde les noms de classes. Le script utilise `document.currentScript`, qui ne marche pas dans un composant : réécris-le avec l'état du composant (offre active, durée) et les événements du framework.
5. Remplace l'ancienne section de tarifs, ne laisse pas les deux. Garde son `id`, un lien du menu y mène peut-être. Ne touche pas au reste de la page.
6. Deux ou quatre formules : change `repeat(3, …)`. Les designs 7, 8 et 9 sont faits pour trois formules, il faut aussi adapter leur script ou leurs marches.
7. Une seule section de ce type par page.

## 4. Vérifier

- À l'ordinateur et à 375 px de large : rien ne déborde, aucun prix n'est coupé.
- Au clavier (touche Tab) : chaque offre s'active et le contour se voit.
- Contraste : le texte reste lisible avec les nouvelles couleurs, 4,5 pour 1 au moins (3 pour 1 pour les gros prix).
- Mouvement réduit : `prefers-reduced-motion` est déjà géré, ne le retire pas.
- Il ne reste aucun exemple : cherche `"#"`, `data-mois="29"`, `29&nbsp;€`, `59&nbsp;€`, `99&nbsp;€`, « Support par mail », et les noms d'exemple des formules.

## 5. Ce que tu rends

Le fichier modifié, le design choisi et pourquoi, puis la liste de ce qui manque entre crochets. Dis à la personne d'ouvrir la page sur son téléphone et de toucher chaque offre.

Créé par Christopher Teghunian · Tint Studio
