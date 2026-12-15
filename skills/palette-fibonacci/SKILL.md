---
name: palette-fibonacci
description: Créer les 4 couleurs d'un site (principale, texte, fond, accent) avec la suite de Fibonacci, exactement comme dans la vidéo de Christopher Teghunian, puis les poser sur le site en 60, 30, 10. Utiliser quand on dit « palette Fibonacci », « fais les couleurs de mon site », « règle 60 30 10 ».
---

# Palette Fibonacci

La méthode de la vidéo, étape par étape. Parle simplement, en tutoyant, et montre chaque couleur avec son code hex.

## 1. La suite

On part de 1 et 1, et on additionne toujours les deux derniers :
1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144.

## 2. Les 4 couleurs (sélecteur de couleur en HSB)

Demande d'abord : « Quelle teinte veux-tu ? » (un nom, un code hex, ou un nombre de 0 à 360). Un nom ou un hex : le traduire en teinte H et dire laquelle tu prends.

| Couleur | Réglage |
|---|---|
| Principale | ta teinte, saturation 55, luminosité 89 |
| Texte | on inverse les deux : saturation 89, luminosité 55 |
| Fond | on redescend dans la suite : saturation 5, luminosité 100 |
| Accent | nombre suivant, 144 : teinte + 144 (au-delà de 360, retirer 360), saturation 55, luminosité 89 |

Exemple de la vidéo, un bleu (teinte 215) : principale #669AE3, texte #0F438C, fond #F2F8FF, accent #E36668 (un rouge corail).

Calcule les codes hex avec un petit script plutôt que de tête, et vérifie qu'il retrouve l'exemple ci-dessus.

## 3. Les poser en 60, 30, 10

- 60 % : le fond.
- 30 % : la principale et le texte (titres, textes, blocs).
- 10 % : l'accent, seulement sur le bouton qui fait prendre rendez-vous (et le prix s'il y en a un). Nulle part ailleurs.

Un site est dans le dossier : mets les 4 couleurs en variables (`--couleur-principale`, `--couleur-texte`, `--couleur-fond`, `--couleur-accent`) là où le site range ses couleurs, remplace les anciennes, et montre avant et après.
Pas de site : donne le bloc CSS prêt à coller.

Le bouton : texte blanc, en gras, assez gros (18 px ou plus). Un seul contrôle : contraste du blanc sur l'accent d'au moins 3 (l'exemple de la vidéo fait 3,3 : c'est bon). En dessous, fonce un peu l'accent (luminosité 80, puis 70) et dis-le.

## 4. Ce que tu rends

Les 4 couleurs (réglage et hex), où elles sont posées, et le bouton de rendez-vous, seul en accent.

Créé par Christopher Teghunian · Tint Studio
