# Les 10 prompts à copier

Un prompt par design. Il marche sans installer le skill, dans Claude, ChatGPT, Lovable, Bolt ou v0. Remplis les lignes entre crochets, puis colle tout.

## 1. Dégradé liquide

```text
Crée une section de tarifs pour mon site, dans le style « Dégradé liquide ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Trois cartes blanches côte à côte sur un fond bleu très clair #F3F5FF. Coins de 22 px, ombre bleutée douce, 28 px de marge intérieure.
Dans chaque carte, de haut en bas : le nom (22 px, gras), le prix en très gros (56 px, gras, « / mois » en petit à côté), un bouton noir #0E1020 sur toute la largeur, puis les 3 avantages avec une coche.

LE MOUVEMENT
La carte active se remplit d'un dégradé liquide : trois grosses taches rondes très floues (blur de 42 px), rose #C2327C, bleu #1D4FE0 et turquoise #0B7C99, qui dérivent lentement (7 à 9 secondes, aller-retour) sur un fond violet #6A3DF0 vers bleu #2146FF. Le remplissage apparaît en fondu en 0,4 s, le texte devient blanc et la carte monte de 10 px. Le bouton reste noir.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les offres passent l'une sous l'autre. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 2. Tickets à détacher

```text
Crée une section de tarifs pour mon site, dans le style « Tickets à détacher ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Une salle de concert. Fond violet presque noir #170826. En haut, deux projecteurs en dégradé, rose #FF4FA0 à gauche et violet #6B4DFF à droite, et devant eux la silhouette sombre d'un public avec quelques bras levés, en SVG.
Trois billets côte à côte : papier crème #FFF4DC, jaune #FFC533 au milieu, crème. Chaque billet a deux parties : le corps (nom, prix en très gros, bouton violet foncé #1B0B2B, 3 avantages avec une étoile ★) et, en dessous, un talon de 92 px avec un code-barres. Entre les deux : une ligne de pointillés et une encoche ronde de 13 px de rayon découpée de chaque côté avec un masque CSS, pour qu'on voie le fond à travers.

LE MOUVEMENT
Le billet actif se déchire : le corps monte de 12 px et tourne de -1,2 degré, le talon descend de 14 px et tourne de 5 degrés autour de son coin en haut à gauche. Durée 0,45 s, courbe cubic-bezier(.2,.8,.2,1). Quand un autre billet devient actif, celui-ci se recolle.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les offres passent l'une sous l'autre. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 3. Dossiers qui s'ouvrent

```text
Crée une section de tarifs pour mon site, dans le style « Dossiers qui s'ouvrent ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Trois dossiers en carton côte à côte sur un fond papier #F6F2E8 : jaune #F2B33D, bleu #6FA0FF, corail #F58A84. Chaque dossier a trois couches :
1. le dos, plus foncé (#C98A17, #2A5FD0, #C2443F), avec un onglet arrondi en haut à gauche ;
2. trois feuilles blanches glissées dedans, avec des lignes grises, qui dépassent à peine ;
3. la face avant, coins de 16 px, qui porte le nom, le prix en très gros, un bouton noir #17130B et les 3 avantages.

LE MOUVEMENT
Le dossier actif s'ouvre : la face avant bascule vers l'avant (rotateX de -14 degrés, charnière en bas, perspective de 1000 px) et les trois feuilles sortent par le haut en éventail, de 46, 32 et 16 px, tournées de -3, 1 et 3 degrés. Durée 0,45 s, courbe cubic-bezier(.2,.8,.2,1).

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les offres passent l'une sous l'autre. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 4. Couches de verre

```text
Crée une section de tarifs pour mon site, dans le style « Couches de verre ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Fond bleu nuit #0B0D1D avec une lueur violette en haut au centre #2A2560. Trois cartes sombres (dégradé #1B1F3F vers #11142B), bord fin #2C3160, coins de 22 px.
En haut de chaque carte, une pile de quatre plaques de verre vues de biais : quatre losanges SVG de 140 × 70 empilés, remplis à 30 % d'une couleur avec un trait net de la même couleur. Une couleur par carte : cyan #3FD0FF, violet #A08FFF, rose #FF7AC8. En dessous : nom, prix en très gros et blanc, bouton de la couleur de la carte avec un texte foncé, 3 avantages en bleu gris clair #C3C8EC.

LE MOUVEMENT
Au repos, les plaques sont serrées, 8 px entre chacune. Sur la carte active, elles s'écartent à la verticale jusqu'à 27 px entre chacune, autour du centre de la pile, et le bord de la carte prend sa couleur. Durée 0,5 s, courbe cubic-bezier(.2,.8,.2,1).

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les offres passent l'une sous l'autre. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 5. Fleurs qui tournent

```text
Crée une section de tarifs pour mon site, dans le style « Fleurs qui tournent ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Un ciel en dégradé #7CC4F5 vers #DDF1FB. En bas de la section, deux collines vertes (#6DB85A et #4E9E48) couvertes d'environ 70 fleurs en SVG avec leur tige, roses, blanches, orange, violettes et corail, plus grandes quand elles sont plus près du bas.
Trois lignes blanc cassé #FFFDF3 l'une sous l'autre, coins de 20 px. Dans chaque ligne, de gauche à droite : une fleur vert foncé #16331B de 84 px posée sur un carré de couleur (jaune #FFE46B, rose #FFA9D6, vert clair #BFEF8A), le nom avec les avantages en petit dessous, le prix en très gros, un bouton vert foncé en pilule. Chaque fleur a un nombre de pétales différent : 6, 10, 8.

LE MOUVEMENT
Les fleurs tournent sur elles-mêmes sans s'arrêter, un tour en 14 s. Sur la ligne active, le carré de couleur s'étire vers la droite et remplit toute la ligne en 0,6 s, et la fleur accélère : un tour en 5 s.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : dans chaque ligne, la fleur et le nom en haut, le prix dessous, puis le bouton sur toute la largeur. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 6. Vinyles qui sortent

```text
Crée une section de tarifs pour mon site, dans le style « Vinyles qui sortent ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Trois pochettes de disque côte à côte sur un fond crème #F4EEE1. Chaque pochette est un rectangle de proportion 5 sur 3 avec un motif graphique simple en SVG : cercles concentriques crème sur rouge #E4452B, bandes obliques bleu clair sur bleu #1F3FD6, vagues noires sur jaune #F0B51E. Ombre portée douce.
Derrière chaque pochette, un vinyle noir (sillons gris fins, reflet clair, étiquette ronde de la couleur de la pochette) qui dépasse un peu par le haut. Sous la pochette : le nom à gauche et le prix à droite sur la même ligne, un bouton noir, les 3 avantages.

LE MOUVEMENT
Sur l'offre active, le vinyle sort de la pochette vers le haut de 58 px en 0,55 s et tourne, un tour en 3 s. La pochette penche de -1,6 degré. Quand une autre offre devient active, le disque s'arrête et rentre.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les offres passent l'une sous l'autre. 380 px de large au plus. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 7. Cartes bancaires empilées

```text
Crée une section de tarifs pour mon site, dans le style « Cartes bancaires empilées ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Fond vert d'eau #DDF1E6 avec un grand panneau blanc, coins de 26 px, en deux colonnes.
À gauche, une pile de trois cartes bancaires de proportion 1,62 : vert clair (dégradé #CFEBDD vers #86C9AC), vert foncé (#0C6B4A vers #0A3F2E, texte blanc), noir (#23312C vers #0A100E, texte blanc). Sur chaque carte : le nom de la formule, une puce dorée, « •••• 2027 » et le prix en bas à droite. Celle de devant est entière, les deux autres dépassent en bas de 25 px environ chacune, chacune plus petite de 6 % que celle de devant elle.
À droite : trois onglets avec les noms des formules, puis le nom, le prix en très gros, les 3 avantages et un bouton vert foncé #0C6B4A.

LE MOUVEMENT
Quand on choisit un onglet, la carte de devant part vers la gauche de 55 % de sa largeur en tournant de -10 degrés, puis repasse derrière la pile, et la carte choisie vient devant. Durée 0,5 s en tout. Le nom, le prix et les avantages changent en même temps.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- Les formules sont de vrais boutons : la première est choisie au départ, on choisit au clic, le survol ne change pas le choix. Le bouton d'action suit la formule choisie.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : la pile de cartes en haut, les onglets et le détail dessous. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 8. Escalier de prix

```text
Crée une section de tarifs pour mon site, dans le style « Escalier de prix ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Un paysage de montagne : ciel en dégradé du bleu #1C3F8F à l'orange pâle #F6B58E, grandes montagnes bleues en SVG au fond, avec des sommets enneigés qui dépassent bien au-dessus des deux premières marches.
Trois offres collées les unes aux autres comme les marches d'un escalier, posées sur le bas de la section : la première blanc bleuté #F2F6FF, la deuxième bleu clair #A9CBFF, 76 px plus haute, la troisième bleu vif #2146FF avec texte blanc, 152 px plus haute. Dans chaque marche : sur la première ligne, le nom à gauche et, tout à droite, sept petites barres de signal de plus en plus hautes (2, 4 puis 7 barres pleines selon la marche, les autres à 22 % d'opacité), le prix en très gros, un bouton, les 3 avantages.

LE MOUVEMENT
La marche active monte de 14 px, un petit drapeau orange #FF5A3C se lève sur son bord du haut, au milieu, et ses barres de signal pulsent. Durée 0,4 s, courbe cubic-bezier(.2,.8,.2,1). Aucun vide ne doit apparaître sous la marche qui monte.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- L'effet se joue au survol à l'ordinateur, au toucher sur téléphone et avec la touche Tab. Une seule offre active à la fois, celle du milieu au départ. La dernière offre touchée reste active quand la souris s'en va.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : les marches passent l'une sous l'autre, décalées de 0, 5 puis 10 % vers la droite, sans différence de hauteur ni montée ; le drapeau se lève à l'intérieur de la marche, à droite, sans cacher le texte. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 9. Compteur de course

```text
Crée une section de tarifs pour mon site, dans le style « Compteur de course ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Formule 1 : [NOM, PRIX, 3 AVANTAGES]
- Formule 2 : [NOM, PRIX, 3 AVANTAGES]
- Formule 3 : [NOM, PRIX, 3 AVANTAGES]
- Prix par an, si j'en ai : [PRIX PAR MOIS QUAND ON PAIE À L'ANNÉE]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Fond noir #0B0B0C avec une lueur brune derrière le cadran. Titre en italique gras et en capitales, un mot en orange #FF5A33.
À gauche, un grand compteur de vitesse en SVG : cadran noir, bord chromé en dégradé gris, traits tous les 10 et chiffres tous les 40, de 0 à 280, sur un arc de 240 degrés qui commence en bas à gauche. Les traits sont rouges #FF3B1F à partir de 220. Une aiguille rouge, et un petit écran en bas du cadran avec le prix en orange.
À droite, les trois formules en lignes sombres #1C1E22 l'une sous l'autre : nom et avantages à gauche, prix à droite. Un bouton rouge #D42C0E dessous.

LE MOUVEMENT
Quand on choisit une formule, l'aiguille part vers 55, 140 ou 250 en 0,7 s, avec un léger dépassement (courbe cubic-bezier(.3,1.2,.5,1)), et le prix défile dans l'écran jusqu'au bon chiffre en 0,5 s. La ligne choisie prend un bord orange. Un prix sans chiffre, comme « Sur devis », s'affiche tel quel.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- Les formules sont de vrais boutons : la première est choisie au départ, on choisit au clic, le survol ne change pas le choix. Le bouton d'action suit la formule choisie.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : le compteur en haut, 230 px de large, pour qu'on voie l'aiguille bouger en touchant les formules dessous. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```

## 10. Onde audio

```text
Crée une section de tarifs pour mon site, dans le style « Onde audio ».

MES INFORMATIONS (à remplir)
- Mon métier : [MON MÉTIER]
- Ce que je vends à la quantité : [HEURES, PLACES, CRÉDITS…], de [MINIMUM] à [MAXIMUM]
- Prix de départ : [PRIX], puis [PRIX] par unité
- Remise à l'année, si j'en ai une : [POURCENTAGE]
- 3 avantages : [AVANTAGE 1, 2, 3]
- Titre de la section : [TITRE, ou « propose-m'en un »]
- Bouton : [TEXTE DU BOUTON], vers [LIEN]

LE DESIGN
Fond noir #0D0F0B avec un grand panneau #161913, bord fin, coins de 26 px, en deux colonnes. Une seule couleur vive : le vert citron #C6FF3D.
À gauche : le nom de la quantité, le nombre choisi en très gros, une onde audio faite de 52 barres verticales arrondies de hauteurs variées, et un curseur dessous.
À droite : le nom du palier, le prix en énorme vert citron, les 3 avantages, un bouton vert citron avec un texte noir.

LE MOUVEMENT
Quand on fait glisser le curseur : le nombre, le prix et le nom du palier changent en direct, les barres deviennent vert citron de gauche à droite jusqu'à la position du curseur (les autres restent gris #3B4232), et toute l'onde grandit avec la quantité. Les barres vibrent en continu, chacune avec un petit décalage.

RÈGLES
- HTML, CSS et JavaScript simples, sans bibliothèque ni image : tous les dessins sont en SVG ou en CSS. Pas de site existant : rends une page HTML seule. Site en React ou autre framework : fais-en un composant.
- Le curseur est un vrai champ « range », utilisable au doigt et aux flèches du clavier. Trois paliers : petite, moyenne et grande quantité. Garde la règle de prix dans une variable en haut du script.
- Seulement si j'ai donné des prix à l'année : un interrupteur « Par mois » / « Par an » à droite du titre, qui change tous les prix.
- Garde les polices de mon site, ou la police du système sans empattement (system-ui) si je n'ai pas de site. Texte toujours lisible, contraste de 4,5 pour 1 au moins.
- Sur téléphone (375 px de large) : l'onde et le curseur en haut, le prix dessous. Rien ne dépasse, aucun prix n'est coupé.
- Avec « prefers-reduced-motion », aucune animation.
- N'invente aucun prix ni aucune promesse. S'il manque une information, laisse les crochets et dis-le-moi.
```
