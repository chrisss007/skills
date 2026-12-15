---
name: palette-fibonacci
description: Créer les 4 couleurs d'un site (principale, texte, fond, accent) avec la suite de Fibonacci en mode HSB, vérifier qu'elles se lisent, puis les poser sur le site en 60, 30, 10, l'accent réservé au bouton de rendez-vous. Utiliser quand on demande « fais ma palette avec Fibonacci », « trouve les couleurs de mon site », « applique la règle 60 30 10 », ou après la vidéo palette Fibonacci de Christopher Teghunian.
---

# Palette Fibonacci

Une palette complète en partant d'une seule teinte, avec des nombres de la suite de Fibonacci (1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144), puis posée sur le site pour que le regard aille au bouton qui fait prendre rendez-vous.

Parle à la personne avec des mots simples, en tutoyant, et montre chaque couleur avec son code hex.

## 1. Demander la teinte

Une seule question : « Quelle teinte veux-tu pour ton site ? » Accepter un nom (« un bleu », « un vert sapin »), un code hex ou un nombre de 0 à 360.

- Un nom ou un hex : le convertir en teinte H de 0 à 360 (mode HSB, aussi appelé HSV). Repères : rouge 0, orange 30, jaune 55, vert 120, vert sapin 155, turquoise 175, bleu 215, violet 270, rose 330. Dire la teinte retenue.
- La personne ne sait pas : proposer 3 teintes qui collent à son métier (par exemple bleu 215 pour la confiance, vert 150 pour la santé, terracotta 15 pour la cuisine), et la laisser choisir.
- Un site existe déjà dans le dossier : lire sa couleur principale actuelle et proposer d'en garder la teinte.

## 2. Calculer les 4 couleurs

On prend les deux plus grands nombres de la suite sous 100 : 55 et 89. Tout se fait en HSB (H teinte, S saturation, B luminosité).

| Rôle | Réglage | Exemple avec H 215 |
|---|---|---|
| Principale | H, S 55, B 89 | #669AE3 |
| Texte | on inverse : H, S 89, B 55 | #0F438C |
| Fond | on redescend dans la suite : H, S 5, B 100 | #F2F8FF |
| Accent | nombre suivant, 144 : H + 144, S 55, B 89 (si on dépasse 360, on retire 360) | #E36668 |

Conversion HSB vers hex (s et v entre 0 et 1) :

```
c = v × s ; x = c × (1 − |((h / 60) mod 2) − 1|) ; m = v − c
(r, g, b) = (c, x, 0) si h < 60, (x, c, 0) si h < 120, (0, c, x) si h < 180,
            (0, x, c) si h < 240, (x, 0, c) si h < 300, (c, 0, x) sinon
hex = arrondi((r + m) × 255), idem pour g et b
```

Faire le calcul avec un petit script (Node ou Python) plutôt que de tête, et vérifier l'exemple du tableau avant de donner les résultats.

## 3. Vérifier que ça se lit

Calculer le contraste (formule WCAG 2.1) et le montrer :

- Texte sur fond : au moins 4,5. Sinon, baisser la luminosité du texte de 5 en 5 (55 → 50 → 45) jusqu'à 4,5, et le dire.
- Texte du bouton sur l'accent : essayer le blanc puis la couleur du texte, garder celui qui contraste le plus. Au moins 4,5 pour un petit texte, 3 pour un gros bouton en gras. Sinon, foncer l'accent par paliers de 5 (B 89 → 84 → 79…) en gardant sa teinte, jusqu'à passer, et le dire.
- Principale sur fond : sert aux titres et aux blocs, pas au petit texte. Si elle passe sous 3, ne pas l'utiliser pour du texte.

Donner un avis honnête : si l'accent jure avec le métier ou avec la principale (un rouge vif pour une clinique, un violet avec un vert sapin), le dire et proposer 2 autres accents à comparer : la teinte opposée (H + 180) et une teinte chaude ou froide proche du métier. La personne choisit ; la règle Fibonacci reste celle par défaut.

La principale (S 55, B 89) est claire : elle sert aux titres en gros, aux blocs et aux fonds de section, jamais au petit texte.

## 4. Poser la palette en 60, 30, 10

- 60 % : le fond (pages, grandes sections).
- 30 % : la principale et le texte (titres, textes, blocs, pied de page).
- 10 % : l'accent, et seulement pour ce qui fait agir : le bouton « Prendre rendez-vous » (ou « Réserver », « Demander un devis »), le prix, un badge important. Jamais pour la décoration ni pour un bouton secondaire.

Dans le code du site :

1. Repérer où vivent les couleurs (variables CSS, `tailwind.config`, thème, fichier de style). Ne rien réécrire d'autre.
2. Poser 4 variables, par exemple `--couleur-principale`, `--couleur-texte`, `--couleur-fond`, `--couleur-accent`, et remplacer les anciennes couleurs par elles.
3. Mettre l'accent sur le bouton principal de chaque page, et nulle part ailleurs à plus de 10 %.
4. Montrer avant et après : une capture de la page d'accueil (navigateur, ordinateur et téléphone) si c'est possible, sinon la liste des fichiers changés.

Pas de site dans le dossier : donner les 4 couleurs, leur rôle, leurs contrastes et un bloc CSS prêt à coller.

## 5. Ce que tu rends

1. Les 4 couleurs avec leur réglage HSB, leur hex et leur rôle.
2. Les contrastes mesurés, et ce qui a été ajusté.
3. Où chaque couleur est posée sur le site (ou le bloc CSS).
4. Une phrase sur le bouton de rendez-vous : où il est, et qu'il est le seul en accent.

Créé par Christopher Teghunian, Tint Studio (tintstudio.io).
