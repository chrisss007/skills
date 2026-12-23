# Les 5 prompts à copier

Un prompt par transition. Il marche sans installer le skill, dans l'IA de ton choix. Remplis les lignes entre crochets, puis colle tout.

## 1. L'objet qui balaie

```text
Ajoute une transition entre les pages de mon site, dans le style « L'objet qui balaie ».

MES INFORMATIONS (à remplir)
- Mon site : [HTML SIMPLE, WORDPRESS, NEXT, AUTRE]
- L'image de mon produit, détourée (PNG ou SVG) : [FICHIER]
- La couleur derrière : [COULEUR]

L'EFFET
Mon produit recouvre tout l'écran, puis il s'écarte et on voit la page suivante.
Au clic, des dizaines de copies de l'image arrivent des bords en tournant et se posent en quinconce, serrées, jusqu'à cacher toute la page : 0,9 s, départ rapide et arrivée douce, les bords d'abord et le centre en dernier. Un aplat de ma couleur bouche les petits trous à la fin.
Sur la page d'arrivée, les copies repartent vers les bords en tournant, le centre d'abord : 0,85 s.

RÈGLES
- La transition a deux moitiés : la page de départ se couvre au clic, puis la page d'arrivée se découvre. La page d'arrivée ne doit jamais s'afficher un instant avant d'être couverte.
- JavaScript et CSS simples, sans bibliothèque. Site à plusieurs pages : garde la vraie navigation et retiens le passage avec sessionStorage, dans un script du <head>. Site en React, Next ou Vue : couvre, change de page avec le routeur, puis découvre.
- Seulement sur les liens internes. Ne touche pas aux ancres, aux liens externes, aux téléchargements, ni aux clics avec Cmd, Ctrl ou Maj.
- Le bouton Retour marche, et aucune couche ne reste bloquée à l'écran. Si le script échoue, le lien ouvre quand même la page.
- Avec « prefers-reduced-motion », aucune animation : la page change normalement.
- Même effet sur ordinateur et à 375 px de large.
- Ne change rien d'autre sur mon site. S'il manque une information, demande-la-moi.
```

## 2. Le lever de rideau

```text
Ajoute une transition entre les pages de mon site, dans le style « Le lever de rideau ».

MES INFORMATIONS (à remplir)
- Mon site : [HTML SIMPLE, WORDPRESS, NEXT, AUTRE]
- La couleur du rideau : [COULEUR, ou noir #0A0A0A]
- Le nom à afficher : le texte du lien cliqué

L'EFFET
Le nom du projet reste seul sur fond noir, puis l'image monte derrière.
Au clic, un rideau uni monte du bas et couvre l'écran en 0,75 s. Le nom de la page suivante sort d'une ligne invisible, au centre, dans la police de mes titres. Il reste seul 0,65 s.
Sur la page d'arrivée, le rideau se retire par le haut en 0,9 s : la page se découvre en commençant par le bas, et le nom monte en s'effaçant.

RÈGLES
- La transition a deux moitiés : la page de départ se couvre au clic, puis la page d'arrivée se découvre. La page d'arrivée ne doit jamais s'afficher un instant avant d'être couverte.
- JavaScript et CSS simples, sans bibliothèque. Site à plusieurs pages : garde la vraie navigation et retiens le passage avec sessionStorage, dans un script du <head>. Site en React, Next ou Vue : couvre, change de page avec le routeur, puis découvre.
- Seulement sur les liens internes. Ne touche pas aux ancres, aux liens externes, aux téléchargements, ni aux clics avec Cmd, Ctrl ou Maj.
- Le bouton Retour marche, et aucune couche ne reste bloquée à l'écran. Si le script échoue, le lien ouvre quand même la page.
- Avec « prefers-reduced-motion », aucune animation : la page change normalement.
- Même effet sur ordinateur et à 375 px de large.
- Ne change rien d'autre sur mon site. S'il manque une information, demande-la-moi.
```

## 3. La mosaïque de pixels

```text
Ajoute une transition entre les pages de mon site, dans le style « La mosaïque de pixels ».

MES INFORMATIONS (à remplir)
- Mon site : [HTML SIMPLE, WORDPRESS, NEXT, AUTRE]
- Mes couleurs, 3 à 5 : [COULEURS]

L'EFFET
La page se casse en pixels, et ils se remettent en place pour former la suivante.
Un canvas couvre l'écran avec des carrés d'environ 24 px, chacun d'une de mes couleurs, au hasard. Au clic, ils apparaissent de la droite vers la gauche en 0,85 s, avec un bord irrégulier : quelques carrés partent en avance, d'autres en retard, chacun en fondu court.
Sur la page d'arrivée, ils disparaissent dans le même sens, en 0,85 s.

RÈGLES
- La transition a deux moitiés : la page de départ se couvre au clic, puis la page d'arrivée se découvre. La page d'arrivée ne doit jamais s'afficher un instant avant d'être couverte.
- JavaScript et CSS simples, sans bibliothèque. Site à plusieurs pages : garde la vraie navigation et retiens le passage avec sessionStorage, dans un script du <head>. Site en React, Next ou Vue : couvre, change de page avec le routeur, puis découvre.
- Seulement sur les liens internes. Ne touche pas aux ancres, aux liens externes, aux téléchargements, ni aux clics avec Cmd, Ctrl ou Maj.
- Le bouton Retour marche, et aucune couche ne reste bloquée à l'écran. Si le script échoue, le lien ouvre quand même la page.
- Avec « prefers-reduced-motion », aucune animation : la page change normalement.
- Même effet sur ordinateur et à 375 px de large.
- Ne change rien d'autre sur mon site. S'il manque une information, demande-la-moi.
```

## 4. Le bloc de couleur

```text
Ajoute une transition entre les pages de mon site, dans le style « Le bloc de couleur ».

MES INFORMATIONS (à remplir)
- Mon site : [HTML SIMPLE, WORDPRESS, NEXT, AUTRE]
- La couleur de ma marque : [COULEUR]

L'EFFET
La couleur de ma marque traverse l'écran, et chaque clic paraît rapide.
Au clic, un grand bloc uni, penché de 18 degrés, traverse de gauche à droite en 0,7 s. Deux bandes fines de la même couleur courent devant lui.
Sur la page d'arrivée, le bloc continue dans le même sens et sort par la droite en 0,75 s, avec deux bandes fines derrière lui. La direction ne s'inverse jamais.

RÈGLES
- La transition a deux moitiés : la page de départ se couvre au clic, puis la page d'arrivée se découvre. La page d'arrivée ne doit jamais s'afficher un instant avant d'être couverte.
- JavaScript et CSS simples, sans bibliothèque. Site à plusieurs pages : garde la vraie navigation et retiens le passage avec sessionStorage, dans un script du <head>. Site en React, Next ou Vue : couvre, change de page avec le routeur, puis découvre.
- Seulement sur les liens internes. Ne touche pas aux ancres, aux liens externes, aux téléchargements, ni aux clics avec Cmd, Ctrl ou Maj.
- Le bouton Retour marche, et aucune couche ne reste bloquée à l'écran. Si le script échoue, le lien ouvre quand même la page.
- Avec « prefers-reduced-motion », aucune animation : la page change normalement.
- Même effet sur ordinateur et à 375 px de large.
- Ne change rien d'autre sur mon site. S'il manque une information, demande-la-moi.
```

## 5. La fenêtre

```text
Ajoute une transition entre les pages de mon site, dans le style « La fenêtre ».

MES INFORMATIONS (à remplir)
- Mon site : [HTML SIMPLE, WORDPRESS, NEXT, AUTRE]
- La couleur autour de la fenêtre : [COULEUR, ou presque noir #0D0E12]

L'EFFET
La page suivante arrive dans une petite fenêtre, qui grandit jusqu'à prendre tout l'écran.
Au clic, l'ancienne page glisse vers le haut de 14 % et s'éteint dans la couleur choisie, en 0,5 s.
Sur la page d'arrivée, une petite fenêtre aux coins arrondis s'ouvre au centre (42 % de la largeur, 24 % de la hauteur). On voit la nouvelle page à travers. Elle reste un court instant, puis grandit jusqu'à remplir l'écran, 1,35 s en tout, et ses coins deviennent droits.

RÈGLES
- La transition a deux moitiés : la page de départ se couvre au clic, puis la page d'arrivée se découvre. La page d'arrivée ne doit jamais s'afficher un instant avant d'être couverte.
- JavaScript et CSS simples, sans bibliothèque. Site à plusieurs pages : garde la vraie navigation et retiens le passage avec sessionStorage, dans un script du <head>. Site en React, Next ou Vue : couvre, change de page avec le routeur, puis découvre.
- Seulement sur les liens internes. Ne touche pas aux ancres, aux liens externes, aux téléchargements, ni aux clics avec Cmd, Ctrl ou Maj.
- Le bouton Retour marche, et aucune couche ne reste bloquée à l'écran. Si le script échoue, le lien ouvre quand même la page.
- Avec « prefers-reduced-motion », aucune animation : la page change normalement.
- Même effet sur ordinateur et à 375 px de large.
- Ne change rien d'autre sur mon site. S'il manque une information, demande-la-moi.
```

Créé par Christopher Teghunian · Tint Studio
