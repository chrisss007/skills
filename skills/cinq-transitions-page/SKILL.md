---
name: cinq-transitions-page
description: Poser entre les pages d'un site une des 5 transitions de la vidéo de Christopher Teghunian (l'objet qui balaie, le lever de rideau, la mosaïque de pixels, le bloc de couleur, la fenêtre), avec les couleurs, la police et le produit du site. Utiliser quand on dit « TRANSITION », « les 5 transitions », « une transition entre mes pages », « mes pages changent d'un coup sec », qu'on cite une de ces transitions, ou qu'on demande le prompt d'une transition.
---

# Les 5 transitions de page

Les 5 effets de la vidéo, prêts à poser. Parle simplement, en tutoyant.

Tout tient dans `transitions.js`, à côté de ce SKILL.md : un seul fichier, sans bibliothèque. Les effets sont réécrits par nos soins. Ils reprennent l'idée des sites montrés dans la vidéo, pas leur code ni leurs images.

| N° | Transition | `data-effet` | Va bien à | Ce qu'on voit |
|---|---|---|---|---|
| 1 | L'objet qui balaie | `objet` | un produit qu'on reconnaît : alimentation, boutique, cosmétique | le produit couvre l'écran, puis s'écarte |
| 2 | Le lever de rideau | `rideau` | architecte, hôtel, photographe, portfolio | le nom de la page seul sur fond uni, puis la page se découvre |
| 3 | La mosaïque de pixels | `mosaique` | studio, développeur, jeu, école | la page se casse en pixels et se reforme |
| 4 | Le bloc de couleur | `couleur` | sport, auto, marque avec une couleur forte | la couleur de la marque traverse l'écran |
| 5 | La fenêtre | `fenetre` | café, restaurant, artisan, belles photos | la page suivante grandit depuis une petite fenêtre |

## 1. Choisir

1. Un site est dans le dossier : lis son code. Trouve comment il change de page, ses couleurs et la police de ses titres.
2. La personne a cité une transition : prends celle-là. Sinon, propose les 2 qui vont le mieux à son métier, avec une raison courte, et demande laquelle. Elle peut toutes les voir en ouvrant `demo/index.html` dans son navigateur.
3. Une seule transition pour tout le site. Cinq effets différents fatiguent.
4. Elle veut seulement le prompt, pour une autre IA : donne celui de `prompts.md`, en remplissant les crochets que tu connais.
5. Site d'une seule page : il n'y a pas de transition à poser. Dis-le, et montre la démo.

## 2. Poser, sur un site à plusieurs pages

HTML simple, WordPress, Shopify, Webflow, Astro : chaque lien recharge la page.

1. Copie `transitions.js` dans les fichiers publics du site.
2. Mets cette ligne dans le `<head>` de **toutes** les pages, page 404 comprise. Place-la juste après les balises `charset` et `viewport`, avant le CSS, **sans `defer` ni `async`**. Sinon la nouvelle page s'affiche un instant avant l'effet, ou les images changent de taille sur téléphone.

```html
<script src="/transitions.js" data-effet="rideau" data-couleur="#0A0A0A"></script>
```

   Adapte le chemin : `transitions.js` ou `../transitions.js` pour un site rangé dans un sous-dossier.
3. Règle les attributs :

| Attribut | Sert à | Effets |
|---|---|---|
| `data-couleur` | la couleur qui couvre l'écran : celle de la marque, ou la plus foncée du site | tous sauf la mosaïque |
| `data-texte` | la couleur du nom | rideau |
| `data-police` | la police du nom ; sans lui, celle du premier titre de la page | rideau |
| `data-palette` | 3 à 5 couleurs séparées par des virgules, en `#RRVVBB` | mosaïque |
| `data-objet` | l'image du produit détourée, carrée, PNG, WebP ou SVG, moins de 100 Ko | objet |
| `data-vitesse` | `1` par défaut, `1.3` plus rapide, `0.8` plus lent | tous |

4. Rideau : le nom affiché est le texte du lien. Un lien qui dit « Voir plus », ou qui entoure toute une carte, reçoit `data-titre="Le vrai nom de la page"`.
5. Un lien ou un menu à laisser tranquille : `data-sans-transition` dessus ou sur son parent.

Les liens externes, les ancres, les clics avec Cmd ou Ctrl et les fichiers courants (PDF, image, CSV, archive) sont déjà ignorés. Un lien qui télécharge sans que son adresse le dise, comme `/telecharger?id=3`, reçoit l'attribut `download` ou `data-sans-transition`. Sinon l'écran reste couvert 8 secondes.

## 3. Poser, sur un site React, Next, Vue ou Svelte

Le routeur change la page sans la recharger. Charge le fichier avec `data-mode="manuel"`, puis passe par `TransitionPage.aller` :

```js
// change : la fonction qui change la page. Le nom sert au rideau.
window.TransitionPage.aller(() => router.push("/projet"), "La maison du lac");
```

1. Fais un composant de lien qui garde un vrai `href`. Au clic simple : `preventDefault()`, puis `aller`. Laisse passer Cmd, Ctrl, Maj et le clic du milieu.
2. `router.push` de Next ne dit pas quand la page est prête. Rends une promesse qui se termine quand le chemin a changé (`usePathname` dans un effet), avec 3 secondes d'attente au plus.
3. Vue Router : `router.push` rend déjà une promesse. SvelteKit : `goto` aussi.
4. Le site a déjà une transition de page : retire l'ancienne, ne superpose pas les deux.

## 4. Vérifier

Fais-le pour de vrai, dans un navigateur, avec un petit serveur local.

- Aller, puis revenir avec un lien : la nouvelle page n'apparaît jamais avant d'être couverte.
- Bouton Retour du navigateur : la page revient, rien ne reste collé à l'écran.
- Une ancre, un lien externe, un PDF, un Cmd + clic : ils marchent comme avant.
- Au clavier, Tab puis Entrée : la transition se joue comme au clic.
- Une page lente et une page qui n'existe pas (404) : rien ne reste bloqué.
- À 375 px de large : l'écran est couvert en entier, le nom du rideau tient.
- Mouvement réduit activé dans le système : la page change normalement, sans effet.
- Le rideau : le nom se lit bien sur la couleur, 4,5 pour 1 au moins.
- La console du navigateur n'affiche aucune erreur. Une règle de sécurité (CSP) peut bloquer le script : ajoute-le à la liste autorisée, ne retire pas la règle.

## 5. Ce que tu rends

Les fichiers modifiés, la transition choisie et pourquoi, et ce que tu n'as pas pu vérifier. Dis à la personne d'essayer sur son téléphone. Préviens-la : du clic à la page libre, compte 1,5 seconde pour le bloc de couleur, 1,8 pour l'objet et la mosaïque, 1,9 pour la fenêtre, 2,4 pour le rideau. Sur un site où l'on clique beaucoup (boutique, réservation), mets `data-vitesse="1.5"` ou garde l'effet pour les pages projets.

Créé par Christopher Teghunian · Tint Studio
