---
title: Réglages
description: Destinations, noms de fichiers, sources et clés d'API, thème, langue, comportement et formats d'entrée.
order: 5
---

Cliquez sur la roue dentée en haut à droite de la fenêtre. Les réglages tiennent sur une seule page, en sections : **Destinations**, **Noms de fichiers**, **Sources**, **Apparence**, **Comportement**, **Outils**, **Bibliothèque**, **Musique**, **Livres**, **Formats d'entrée** et **À propos**. Chaque modification est enregistrée tout de suite : il n'y a pas de bouton *Enregistrer*.

À droite, l'**aperçu en direct** montre un fichier d'exemple avant et après, avec le modèle de nom que vous modifiez.

## Destinations

Le dossier de chacune de vos bibliothèques : **Films**, **Séries**, **Musique**, **Livres**, **BD** et **Jeux**. Cliquez sur **Changer** pour en choisir un.

Chaque page part de sa destination ; vous pouvez toujours en choisir une autre sur la page, avec **Changer de dossier**. Les séries vont avec les films tant qu'elles n'ont pas de dossier à elles, et les BD et les mangas vont avec les livres tant que **BD** est vide.

## Noms de fichiers

Définit comment les fichiers sont renommés. Cliquez sur une ligne pour modifier son modèle : les mots entre accolades sont remplacés par les informations du média, et les variables du type sont listées sous le champ. L'aperçu à droite suit ce que vous tapez. Un modèle est enregistré quand le champ perd le focus, et seulement s'il est utilisable (accolades fermées, uniquement les variables de son type).

| Média | Format par défaut | Variables disponibles |
| --- | --- | --- |
| **Films** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Séries** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Musique** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Livres** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **BD** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Jeux** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Exemples :**

- `{title} - S{season}E{episode} - {episode_title}` donne `Breaking Bad - S01E01 - Chute libre.mkv`
- `{title} ({year}) [{quality}]` donne `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` donne `Daft Punk/2001 - Discovery/01. One More Time.mp3`

Dans les formats de la musique, des livres et des BD, chaque `/` crée un dossier. Une valeur qu'un fichier n'a pas est retirée avec ce qui l'entoure : sans année, `{title} ({year})` donne `Titre`. `{season_num}` et `{episode_num}` ne sont pas complétés par un zéro (`1` au lieu de `01`). `{series}` et `{series_number}` viennent du nom du livre ou du fichier lui-même (voir [Livres → Séries](/fr/guide/music-books-games#séries)). **Classement** choisit entre **Par série**, le format ci-dessus (par défaut d'une nouvelle installation), et **Par auteur**, `{author} - {title} ({year})` dans un dossier à part. `{tags}` sont les tags du nom d'origine du jeu, comme `(USA) (Rev 1)`.

Les caractères interdits par Windows dans les noms de fichiers (`< > : " / \ | ? *`) sont retirés.

## Sources

Les bases de données en ligne où S.O.K cherche, par type de média (films et séries, musique, livres, BD et mangas, jeux, affiches et pochettes).

Pour un type qui a plusieurs services, la première ligne, **Cherché en premier**, les liste : cliquez sur l'un d'eux pour le chercher en premier. Ensuite, chaque service a une ligne avec son état :

| État | Services | Ce que vous devez faire |
| --- | --- | --- |
| **Clé intégrée** | TMDB, TVDB, Fanart.tv | Rien. Une clé est fournie ; vous pouvez quand même saisir la vôtre. |
| **Gratuit** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Rien. |
| **À configurer** | OMDb, Last.fm, Comic Vine, RAWG | Ajoutez une clé personnelle gratuite (voir plus bas). L'état devient alors **Ta clé**. |
| **Non connecté** | Spotify, IGDB | Connectez un compte (voir plus bas). L'état devient alors **Connecté**. |

L'état s'affiche dans la couleur d'avertissement quand le service cherché en premier a encore besoin de sa clé.

### Ajouter une clé personnelle

1. Cliquez sur la ligne du service, puis sur **Obtenir** : S.O.K ouvre la page où créer une clé gratuite.
2. Copiez la clé et collez-la dans le champ. Elle est enregistrée quand vous appuyez sur <kbd>Entrée</kbd> ou quittez le champ ; videz le champ pour la supprimer.

### Connecter un compte

1. Cliquez sur la ligne de Spotify ou d'IGDB, puis sur **Se connecter**.
2. S.O.K demande la clé d'API (et le secret, si le service en a besoin) et peut ouvrir la page du service pour la créer.
3. Quand ça fonctionne, l'état passe à *Connecté*. **Déconnecter** supprime la connexion.

> Vos clés sont enregistrées chiffrées sur votre ordinateur.

## Apparence

- **Thème** : **Sombre**, **Clair** ou **Système** (par défaut), qui suit le mode clair ou sombre de votre ordinateur.
- **Langue** : English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. La langue fixe aussi les mots utilisés dans les noms de dossiers (*Saison*, *Season*, *Staffel*...).

## Comportement

| Option | Effet |
| --- | --- |
| **Mode de fichier** | **Déplacer** (par défaut) : les fichiers quittent le dossier source. **Lien dur** : l'original reste à sa place, pour que les torrents continuent d'être partagés, sans prendre de place en plus ; la destination doit être sur le même disque. **Copier** : l'original reste, et la copie prend deux fois la place. |
| **Créer les dossiers manquants** | Crée les dossiers de série et de saison dans la destination quand ils n'existent pas. |
| **Télécharger les affiches** | Après un rangement, enregistre l'affiche ou la pochette de chaque élément là où Plex, Jellyfin et Kodi la cherchent : `Film (Année)-poster.jpg` à côté d'un film, `poster.jpg` dans un dossier de série, `cover.jpg` dans un dossier d'album ou de livre. Une image déjà présente est gardée. Les jeux n'en ont pas. Désactivé par défaut. |
| **Sauvegarder avant renommage** | Si un fichier du même nom existe déjà dans la destination, en garde une copie avec l'extension `.backup` avant de le remplacer. |
| **Ignorer les doublons** | Si un fichier du même nom existe déjà dans la destination, laisse le fichier source à sa place au lieu de le remplacer. |
| **Déplacer les sous-titres avec les vidéos** | Les sous-titres d'une vidéo sont renommés et déplacés avec elle. Activé par défaut. Voir plus bas. |
| **Journaliser les opérations** | Écrit chaque déplacement dans le fichier journal. |

### Sous-titres

Avec **Déplacer les sous-titres avec les vidéos** activé, un fichier de sous-titres (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) nommé comme sa vidéo la suit, avec la langue qu'il indique : `Film.fr.srt` devient `Dune (2021).fr.srt`, `Film.en.forced.srt` devient `Dune (2021).en.forced.srt`.

Quand le nom ne donne pas de langue, S.O.K lit le texte des sous-titres et ajoute leur langue, seulement quand il en est sûr : `Film.srt` écrit en français devient `Dune (2021).fr.srt`.

Les sous-titres d'un dossier **`Subs`** (ou `Subtitles`) à côté de la vidéo la suivent aussi : ceux de `Subs/<nom de l'épisode>/` pour un épisode, ceux directement dans `Subs/` pour un film seul dans son dossier. Ils sont nommés d'après leur langue, `2_English.srt` devient `Dune (2021).en.srt`, et numérotés quand deux ont la même (`Dune (2021).en.2.srt`).

## Outils

**MKVToolNix** lit la résolution et le codec d'une vidéo dont le nom ne dit rien, pour comparer deux versions d'un film ou d'un épisode (voir [Films → Déjà dans votre bibliothèque](/fr/guide/movies#déjà-dans-votre-bibliothèque)). S.O.K le cherche tout seul ; s'il est introuvable, cliquez sur **Choisir mkvmerge**. Sans lui, la qualité n'est lue que dans le nom du fichier. Il est gratuit sur [mkvtoolnix.download](https://mkvtoolnix.download).

## Bibliothèque

- **Jours dans la corbeille** : 7, 30 (par défaut) ou 90. Combien de temps un fichier envoyé à la corbeille de S.O.K par une correction de la [vérification de la bibliothèque](/fr/guide/library) ou par une meilleure version y reste, pour pouvoir être remis en place.
- **Vérifier la bibliothèque au lancement** : quand la dernière vérification date de plus d'une semaine. Désactivé par défaut : S.O.K ne vérifie que sur demande, depuis la [Bibliothèque](/fr/guide/library).

## Musique

- **Remplacer par une meilleure version** : un album en FLAC remplace le même album en MP3, ou en FLAC d'une qualité réelle plus basse, quand vous cliquez sur **Remplacer**. Désactivé par défaut : les deux restent.
- **Repérer les FLAC suspects** : lit le son des pistes sans perte et signale celles probablement faites à partir d'un fichier compressé. Activé par défaut.
- **Écrire les infos dans les pistes**, et **Remplacer les infos déjà là** : voir [Musique → Tags et pochette](/fr/guide/music-books-games#tags-et-pochette). Désactivé par défaut, et pas avec les liens durs.

## Livres

- **Écrire la série dans les fichiers**, et **Remplacer les infos déjà là** : voir [Livres → BD et mangas](/fr/guide/music-books-games#bd-et-mangas). Désactivé par défaut, et pas avec les liens durs.

## Formats d'entrée

Décrit comment **vos** fichiers sont nommés, pour que S.O.K lise des noms qu'il ne connaît pas. Utilisez les variables des noms de fichiers :

1. Choisissez le **Type** (Série TV, Film, Musique, Livre, Jeu).
2. Tapez un modèle, par exemple `{artist} - {year} - {album} - {track} - {title}`, et cliquez sur **Ajouter**.
3. Vérifiez-le : collez un nom de fichier, avec son extension, dans le champ en dessous. S.O.K affiche ce qu'il lit et le modèle utilisé.

Vos modèles sont essayés avant les formes que S.O.K connaît déjà, listées sous le champ (*Reconnus par défaut*).

- Les espaces, points et tirets bas sont le même séparateur : `{title} {year}` lit aussi `The.Matrix.1999`.
- `{ignore}` saute une partie du nom, comme la qualité ou le groupe de diffusion : `{title} {year} {ignore}` lit `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` prend quatre chiffres, et les numéros de saison, d'épisode, de piste et de disque prennent des chiffres.
- Un modèle de série TV a besoin de `{episode}`, les autres de `{title}`.

Une vidéo lue par un modèle de série TV compte comme un épisode sur l'accueil, et une vidéo lue par un modèle de film comme un film.

## À propos

- **Version** : la version que vous utilisez.
- **Vérifier les mises à jour** : au lancement, S.O.K vous prévient quand une nouvelle version est disponible. Sur Linux, il peut remplacer l'AppImage par la nouvelle version et redémarrer.
- **Discord Rich Presence** : affiche ce que vous faites dans S.O.K sur votre profil Discord.
- **Réinitialiser les paramètres** : remet chaque réglage à sa valeur par défaut, après confirmation.
