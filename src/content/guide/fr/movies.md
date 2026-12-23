---
title: Films
description: Renommez de nombreux films d'un coup, chacun associé à son propre film.
order: 3
---

La page **Films** renomme tout un lot de films d'un coup : chaque fichier est associé à son propre film.

**Formats pris en charge :** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Étape par étape

### 1. Ajoutez vos films

Déposez vos fichiers vidéo ou vos dossiers sur la fenêtre, ou cliquez sur **Choisir un dossier**. S.O.K cherche les vidéos dans les dossiers, sous-dossiers compris. Vous pouvez en déposer d'autres à tout moment : ils rejoignent la liste.

S.O.K cherche ensuite chaque fichier tout seul, d'après son nom.

### 2. Vérifiez la liste

Chaque film est une ligne : son affiche, le titre et l'année trouvés, et en dessous ce que le fichier **était**, son nom d'origine. À droite, la qualité lue dans le nom (`4K`, `1080p`…) et une jauge de cinq crans : à quel point S.O.K est sûr du résultat.

Cliquez sur une ligne, ou déplacez-vous avec les touches <kbd>↑</kbd> et <kbd>↓</kbd>, pour la voir sur la scène : son affiche, son format, sa taille, la base qui l'a reconnue, et le chemin complet où il **sera rangé**.

La phrase sous le titre résume la liste, par exemple *6 reconnus. 1 attend ton avis.* Un film est reconnu quand un résultat a le titre du fichier et, si le fichier en donne une, son année. Les autres attendent votre avis :

- **Plusieurs résultats possibles**, ou **rien de trouvé** (le titre affiche *Titre inconnu*) : la scène demande **Quel film est-ce ?** Tapez le titre dans le champ de recherche (ajoutez l'année pour distinguer les remakes : `Dune 2021`) et cliquez sur le bon résultat. **Annuler** revient à la scène.
- **Le résultat est faux** : cliquez sur **Ce n'est pas ça** sur la scène, puis cherchez et choisissez le bon.
- **Le fichier n'est pas un film**, ou vous voulez le mettre de côté : cliquez sur **Laisser ce fichier**. Il quitte la liste et reste là où il est.

### 3. Choisissez la destination

La destination des films est celle de [Réglages → Destinations](/fr/guide/settings#destinations). Pour la changer, cliquez sur **Changer de dossier** en bas. La ligne sous les touches indique où vont les films, et combien de fichiers non reconnus restent là où ils sont.

### 4. Rangez

Cliquez sur **Ranger les films** : son nombre est celui des films reconnus. Le raccourci est <kbd>Cmd</kbd>+<kbd>R</kbd> sur Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> sur Windows et Linux.

Seuls les films reconnus sont renommés ; les autres restent dans la liste. Il n'y a pas de confirmation : la liste montre chaque fichier pendant qu'il bouge, et **Arrêter** s'arrête après le fichier en cours (ce qui est déjà rangé le reste). Vous pouvez aller sur une autre page en attendant.

À la fin, la page affiche par exemple *5 films rangés.*, avec chaque nouveau chemin, le temps passé et ce qui est resté en place. **Ouvrir le dossier** montre la destination ; **Annuler le rangement** remet chaque fichier exactement là où il était. Un fichier qui attend encore a une touche **Choisir** : choisissez son film, puis rangez à nouveau.

## Résultat

Avec le format par défaut, chaque fichier est renommé en `Titre (Année)` dans le dossier de destination :

```text
Films/
├── Dune (2021).mkv
├── Inception (2010).mp4
└── Matrix (1999).mkv
```

Vous pouvez changer le format dans [Réglages → Noms de fichiers](/fr/guide/settings#noms-de-fichiers), par exemple pour ajouter la qualité avec `{quality}`. Les sous-titres suivent leur film (voir [Réglages → Comportement](/fr/guide/settings#comportement)).

Une édition spéciale garde son nom, `Heat (1995) - Director's Cut.mkv`, et un film en plusieurs fichiers garde ses parties : `Dune (2021) - cd1.avi` et `Dune (2021) - cd2.avi`.

## Déjà dans votre bibliothèque

Avant de ranger, S.O.K regarde si votre bibliothèque a déjà le film : le même fichier, ou le même film dans son dossier. Il compare alors seulement ce qu'il lit avec certitude : la **résolution**, puis le **codec** et le HDR, puis la **source** (WEB, Blu-ray, Remux). La taille ne décide jamais seule. La qualité de l'ancien fichier vient de son nom, de son nom d'origine dans l'Historique, ou du fichier lui-même quand [MKVToolNix](/fr/guide/settings#outils) est là.

- **Meilleure version** : le nouveau fichier est meilleur. La ligne dit *à remplacer* ; cliquez sur **Remplacer** sur la scène. Au rangement, l'ancien fichier va dans la corbeille de S.O.K, sur le même disque, et ses sous-titres dans une langue que le nouveau n'a pas sont gardés.
- **Déjà dans ta médiathèque** : votre exemplaire est aussi bon ou meilleur. Le nouveau fichier reste où il est ; **Remplacer quand même** le range malgré tout.
- **Qualité inconnue** : S.O.K ne peut pas lire la qualité de l'ancien fichier, il vous demande donc : **Remplacer** ou **Garder l'ancienne**.

La scène montre les deux fichiers côte à côte, critère par critère, et d'où vient chaque qualité. La corbeille est vidée au bout de 30 jours par défaut (voir [Réglages → Bibliothèque](/fr/guide/settings#bibliothèque)) ; d'ici là, annuler le rangement depuis l'[Historique](/fr/guide/history) remet l'ancien fichier en place.
