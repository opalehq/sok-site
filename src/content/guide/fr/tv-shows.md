---
title: Séries
description: Renommez vos épisodes et rangez-les dans des dossiers de série et de saison.
order: 2
---

La page **Séries** prend des épisodes, d'une série ou de plusieurs, et en fait une bibliothèque rangée par série et par saison.

## Avant de commencer

S.O.K trouve le numéro de saison et d'épisode dans chaque nom de fichier. Les formes les plus courantes sont :

| Forme | Exemple |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Un fichier dont S.O.K ne sait pas lire le nom peut être décrit dans [Réglages → Formats d'entrée](/fr/guide/settings#formats-dentrée).

Pour un épisode sans numéro déjà dans votre bibliothèque, comme `Saison 2/05 - Le titre.mkv`, la [vérification de la bibliothèque](/fr/guide/library) le cherche sur TMDB et propose son nom.

**Formats pris en charge :** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Étape par étape

### 1. Ajoutez vos épisodes

Déposez un ou plusieurs dossiers sur la fenêtre, ou cliquez sur **Choisir un dossier**. S.O.K regarde aussi dans les sous-dossiers. Il regroupe les épisodes par série : un dossier de téléchargements avec plusieurs séries convient très bien, la phrase sous le titre indique alors *Répartis dans 2 séries.*

### 2. Vérifiez chaque série

Chaque série est une ligne : son affiche, son titre, ses saisons et son nombre d'épisodes (*Saison 1 · 3 épisodes*). Sous la série choisie, ses épisodes sont listés avec leur nouveau nom (*S01E01 Chute libre*) et ce que chaque fichier était.

La scène montre l'affiche de la série et, pour chaque saison, un carré par épisode : ceux que vous avez sont allumés, par exemple *3 épisodes trouvés sur 7*.

Si S.O.K n'est pas sûr de la série, ou n'a rien trouvé, la scène demande **Quelle série est-ce ?** Tapez le titre et cliquez sur le bon résultat (vérifiez l'année pour distinguer les remakes). **Ce n'est pas ça** relance la recherche pour une série fausse, et **Laisser ce fichier** la retire de la liste : ses fichiers restent là où ils sont.

### 3. Choisissez la destination

La destination des séries est celle de [Réglages → Destinations](/fr/guide/settings#destinations), en général la racine de votre bibliothèque de séries (par exemple `D:\Médias\Séries`). Pour la changer, cliquez sur **Changer de dossier** en bas.

### 4. Rangez

Cliquez sur **Ranger les épisodes** (<kbd>Cmd</kbd>+<kbd>R</kbd> sur Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> sur Windows et Linux). Il n'y a pas de confirmation : la liste montre chaque fichier pendant qu'il bouge, et **Arrêter** s'arrête après le fichier en cours. À la fin, **Annuler le rangement** remet chaque fichier là où il était.

## Résultat

Avec les réglages par défaut, vous obtenez :

```text
Séries/
└── Breaking Bad/
    ├── Saison 1/
    │   ├── Breaking Bad S01E01 Chute libre.mkv
    │   └── Breaking Bad S01E02 Le Choix.mkv
    └── Saison 2/
        └── ...
```

Le mot *Saison* suit la langue de l'app (*Season*, *Staffel*…). Quand la série a déjà des dossiers de saison dans son dossier, une nouvelle saison est nommée comme eux : `Saison 05` à côté de `Saison 01`.

Vous pouvez changer le format des noms dans [Réglages → Noms de fichiers](/fr/guide/settings#noms-de-fichiers). Chaque rangement est listé sur la page [Historique](/fr/guide/history).

## Épisodes déjà dans votre bibliothèque

Comme pour les films, S.O.K compare un épisode que votre bibliothèque a déjà avec le nouveau, et ne le remplace que par une meilleure version, quand vous cliquez sur **Remplacer** (voir [Films → Déjà dans votre bibliothèque](/fr/guide/movies#déjà-dans-votre-bibliothèque)). Un pack de saison est jugé épisode par épisode : la ligne dit par exemple *2 nouveaux · 1 déjà là*, et **Remplacer** range les épisodes nouveaux et meilleurs et laisse les autres.
