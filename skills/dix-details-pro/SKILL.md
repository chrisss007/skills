---
name: dix-details-pro
description: Passer un site fait avec l'IA sur les 10 détails de la vidéo de Christopher Teghunian qui font la différence entre un site amateur et un site pro (arrondis emboîtés, dégradé en OKLCH, fond blanc des photos, 100dvh, relief en mode sombre, couleurs de même force, bordures transparentes, épaisseur des icônes, bords du carrousel en fondu, flou quand une icône change), puis corriger ce qui manque. Utiliser quand on dit « mon site fait amateur », « les 10 détails », « PHRASE », « passe mon site en pro », ou qu'on demande les 10 phrases à copier.
---

# Les 10 détails d'un site pro

La méthode de la vidéo. Parle simplement, en tutoyant.

## 1. Le site

- Un site est dans le dossier : lis d'abord le code (CSS, composants, Tailwind) et repère où il range ses couleurs, ses arrondis et ses icônes.
- Pas de site : donne directement les 10 phrases de l'étape 3, prêtes à copier dans l'IA qui a fait le site.

## 2. Les 10 détails, un par un

Pour chaque détail : regarde s'il est déjà bon, sinon corrige-le. Ne touche qu'aux endroits concernés. Ne change ni les textes ni la mise en page.

| N° | Ce qui fait amateur | Ce qu'on corrige |
|---|---|---|
| 1 | **Arrondis emboîtés** : une image arrondie dans une carte arrondie, avec le même arrondi. Les coins flottent. | Arrondi intérieur = arrondi extérieur moins la marge. Carte à 24 px avec 16 px de marge : l'image prend 8 px. Jamais en dessous de 0. |
| 2 | **Dégradé qui devient gris au milieu** (bleu vers orange, par exemple). | Interpoler en OKLCH : `linear-gradient(90deg in oklch, #3d5bf0, #e7a21a)`. Garder l'ancien dégradé juste avant, pour les vieux navigateurs. |
| 3 | **Photos produit sur fond blanc** : un carré blanc sur une carte qui n'est pas blanche. | `mix-blend-mode: multiply` sur l'image : le blanc disparaît dans la couleur de la carte. Seulement pour des photos sur fond blanc uni, et seulement sur un fond clair. |
| 4 | **Bouton caché par la barre de Safari** sur iPhone, dans un écran en pleine hauteur. | `height: 100dvh` au lieu de `100vh` (et `min-height` pareil). Garder `100vh` sur la ligne d'avant comme secours. |
| 5 | **Mode sombre sans relief** : tout est du même noir. | Plus un élément est haut, plus il est clair : le fond le plus sombre, les cartes un peu plus claires, les menus et fenêtres encore plus clairs. Trois niveaux suffisent (environ +4 % de luminosité par niveau). |
| 6 | **Couleurs qui n'ont pas la même force** : le jaune crie, le bleu s'éteint. | Écrire les couleurs d'une même série (étiquettes, graphiques, catégories) en OKLCH avec la **même luminosité** (le L), et seulement la teinte qui change. Ex. `oklch(72% 0.14 <teinte>)`. |
| 7 | **Bordure grise qui fait sale** sur un fond de couleur. | Noir transparent : `rgba(0, 0, 0, 0.12)` (blanc transparent sur fond sombre). La bordure prend la teinte du fond. |
| 8 | **Icônes trop fines** à côté d'un texte gras. | Même épaisseur de trait que le texte. Texte normal : trait de 1,5 à 2 px ; texte en gras : 2 à 2,5 px (`stroke-width` des icônes SVG, Lucide, Heroicons…). |
| 9 | **Carrousel coupé net** sur les côtés. | Bords en fondu avec un masque : `mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)` sur le conteneur qui défile. |
| 10 | **Icône qui change d'un coup** (copier → copié, menu → croix). | Fondu croisé avec un léger flou de 4 px pendant la transition : l'ancienne icône passe à `opacity: 0; filter: blur(4px); transform: scale(.8)`, la nouvelle fait l'inverse, en 0,2 s environ. Respecter `prefers-reduced-motion` (pas de flou). |

## 3. Les 10 phrases à copier

Pour une personne qui veut les donner elle-même à son IA (Lovable, Bolt, v0, Claude, ChatGPT…) :

```
1. Arrondis emboîtés : l'arrondi intérieur égale l'arrondi extérieur moins la marge.
2. Dégradés : interpole-les en OKLCH pour qu'ils ne deviennent pas gris au milieu.
3. Photos produit sur fond blanc : mets mix-blend-mode: multiply pour que le blanc disparaisse.
4. Écrans en pleine hauteur : utilise 100dvh au lieu de 100vh, pour que la barre de Safari ne cache pas le bouton.
5. Mode sombre : plus un élément est haut, plus il est clair (fond, cartes, menus).
6. Couleurs d'une même série : écris-les en OKLCH avec la même luminosité.
7. Bordures : noir transparent à 12 % au lieu du gris.
8. Icônes : même épaisseur de trait que le texte à côté.
9. Carrousels : bords en fondu avec un masque.
10. Icône qui change : ajoute un léger flou de 4 px pendant la transition.
```

## 4. Ce que tu rends

Les 10 détails dans l'ordre, avec pour chacun : déjà bon, corrigé (le fichier et la ligne), ou pas concerné (le site n'a pas de carrousel, pas de mode sombre…). Puis dis-lui d'ouvrir le site sur son téléphone pour vérifier le détail 4.

Créé par Christopher Teghunian · Tint Studio
