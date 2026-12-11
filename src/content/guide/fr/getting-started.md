---
title: Prise en main
description: Installez S.O.K, découvrez l'interface et rangez votre premier dossier.
order: 1
---

S.O.K (Storage Organisation Kit) identifie vos fichiers multimédias grâce à des bases de données en ligne, puis les renomme et les range dans une bibliothèque propre, compatible avec Plex, Jellyfin et Kodi.

## Installation

S.O.K est disponible pour **Windows 10 et 11 (64 bits)**, **macOS sur Apple Silicon** (M1 ou plus récent) et **Linux** (64 bits, Intel/AMD ou ARM).

### Windows

1. Allez sur la page [Télécharger](/fr/download) et téléchargez l'installateur (`SOK_Setup_vX.Y.Z.exe`).
2. Lancez l'installateur. Vous pouvez cocher **Créer une icône sur le Bureau** si vous le souhaitez.
3. Lancez **S.O.K** depuis le menu Démarrer ou depuis votre Bureau.

> Windows SmartScreen peut afficher un avertissement au premier lancement de l'installateur. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.

### macOS

1. Allez sur la page [Télécharger](/fr/download) et téléchargez l'image disque (`SOK_macOS_vX.Y.Z.dmg`).
2. Ouvrez l'image disque et faites glisser **S.O.K** sur le dossier **Applications**.
3. Lancez **S.O.K** depuis le dossier Applications ou depuis le Launchpad.

> La première fois que vous ouvrez S.O.K, macOS indique qu'il ne peut pas vérifier le développeur. Cliquez sur **Terminé**, puis ouvrez **Réglages Système → Confidentialité et sécurité**, faites défiler vers le bas et cliquez sur **Ouvrir quand même** à côté du message concernant S.O.K. Confirmez avec votre mot de passe. Vous n'avez à le faire qu'une seule fois.

### Linux

S.O.K est fourni en AppImage : un seul fichier, qui fonctionne sur la plupart des distributions, sans rien à installer.

1. Allez sur la page [Télécharger](/fr/download) et téléchargez l'AppImage de votre processeur :
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) pour la plupart des PC.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) pour les PC ARM.

   Vous ne savez pas ? Tapez `uname -m` dans un terminal : il affiche `x86_64` ou `aarch64`.
2. Autorisez le fichier à s'exécuter : faites un clic droit dessus dans votre gestionnaire de fichiers, ouvrez **Propriétés** et activez **Autoriser l'exécution du fichier comme un programme** (le libellé dépend de votre bureau). Dans un terminal : `chmod +x SOK_Linux_*.AppImage`.
3. Double-cliquez sur le fichier pour lancer **S.O.K**. Il s'ajoute à votre menu d'applications : la prochaine fois, vous pourrez le lancer depuis ce menu.

> La version Intel/AMD demande Ubuntu 22.04, Debian 12, Fedora 35 ou une distribution plus récente. La version ARM demande Ubuntu 24.04, Debian 13, Fedora 40 ou plus récent.

S.O.K fonctionne sans aucune configuration : les principales bases de données (TMDB, TVDB) sont fournies avec une clé intégrée. Il vous faut seulement une connexion internet.

## L'interface

En haut de la fenêtre, la navigation :

- le cube **S.O.K** ramène à l'accueil ;
- **Films**, **Séries**, **Musique**, **Livres** et **Jeux** ouvrent la page de chaque type. Un petit nombre à côté d'une page indique combien de fichiers elle a à ranger ;
- à droite, les étagères ouvrent la [Bibliothèque](/fr/guide/library), l'horloge l'[Historique](/fr/guide/history) et la roue dentée les [Réglages](/fr/guide/settings).

Sur Mac, le menu **Présentation** ouvre aussi les pages : <kbd>Cmd</kbd>+<kbd>1</kbd> pour l'accueil, <kbd>Cmd</kbd>+<kbd>2</kbd> à <kbd>Cmd</kbd>+<kbd>6</kbd> pour les cinq types, <kbd>Cmd</kbd>+<kbd>Y</kbd> pour l'Historique.

Toutes les pages ont la même disposition : à gauche ce qu'il y a à ranger, et à droite la **scène**, qui montre l'élément choisi (son affiche ou sa pochette, ce que S.O.K a trouvé et où il ira).

### La page d'accueil

L'accueil vous dit **Dépose tout ici.** Déposez des fichiers ou des dossiers n'importe où sur la fenêtre, ou cliquez sur **Choisir un dossier** (<kbd>Cmd</kbd>+<kbd>O</kbd> sur Mac, <kbd>Ctrl</kbd>+<kbd>O</kbd> sur Windows et Linux).

S.O.K trie les fichiers par type et envoie chacun vers sa page, qui les cherche aussitôt. L'accueil affiche alors une ligne par type, avec le nombre de fichiers reconnus et de fichiers qui attendent votre avis ; **Voir** ouvre la page.

Certains fichiers ont un type que S.O.K ne peut que supposer, comme une image disque (un jeu ou une vidéo ?) ou une vidéo au milieu d'épisodes (un bonus ?). Ils sont listés sous les types, avec la raison : choisissez leur type et cliquez sur **Ajouter**.

À droite, **Ta bibliothèque** compte ce que contiennent vos dossiers de destination et dit comment s'est passée sa dernière vérification ; **Voir** ouvre la [Bibliothèque](/fr/guide/library). **Tes disques** montre l'espace utilisé et libre sur chaque disque de votre ordinateur. Un bandeau rappelle votre dernier rangement, avec **Annuler ce rangement**.

### Tout ranger

Quand vos fichiers sont reconnus, **Tout ranger** range tout ce qui est prêt, sur toutes les pages, d'un coup. Le raccourci fonctionne depuis n'importe quelle page : <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> sur Mac, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> sur Windows et Linux.

L'accueil commence par lister ce qui sera rangé, type par type : chacun va dans le dossier de destination de son type, et **Tes disques** montre la place qu'il restera sur chaque disque. Rien ne bouge avant **Ranger**. Seuls les fichiers prêts sont rangés : ceux qui attendent votre réponse restent où ils sont, et un type sans dossier de destination reste aussi.

Le rangement se fait type par type, et vous pouvez aller sur une autre page en attendant. À la fin, chaque type est un rangement à part dans l'[Historique](/fr/guide/history), qui peut s'annuler seul ; **Voir ce qui attend** ouvre ce qui a encore besoin de vous.

## Votre premier rangement

Le plus rapide pour voir S.O.K à l'œuvre, c'est une série :

1. Ouvrez **Séries**.
2. Déposez le dossier de vos épisodes sur la fenêtre, ou cliquez sur **Choisir un dossier**. S.O.K regroupe les épisodes par série et cherche chaque série.
3. Cliquez sur **Changer de dossier** en bas et choisissez où vont vos séries. C'est là que votre bibliothèque sera créée. Vous pouvez aussi la régler une fois pour toutes dans [Réglages → Destinations](/fr/guide/settings#destinations).
4. Vérifiez les nouveaux noms dans la liste, puis cliquez sur **Ranger les épisodes** (<kbd>Cmd</kbd>+<kbd>R</kbd> sur Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> sur Windows et Linux).

Il n'y a pas de confirmation : vous pouvez arrêter le rangement avec **Arrêter**, et l'annuler. À la fin, la page indique combien de fichiers ont été rangés, avec **Ouvrir le dossier** et **Annuler le rangement** : les fichiers reviennent exactement là où ils étaient.

> **Important :** par défaut, les fichiers sont **déplacés** : ils quittent le dossier source et vont dans la destination. Choisissez **Lien dur** ou **Copier** dans [Réglages → Comportement](/fr/guide/settings#comportement) pour garder les originaux. Vous pouvez annuler un rangement depuis la page [Historique](/fr/guide/history), tant que les fichiers n'ont pas été déplacés entre-temps.

## Et ensuite

- [Séries](/fr/guide/tv-shows) : séries, saisons et épisodes
- [Films](/fr/guide/movies) : renommer tout un dossier de films d'un coup
- [Musique, livres et jeux](/fr/guide/music-books-games)
- [Vérification de la bibliothèque](/fr/guide/library) : épisodes manquants, doublons, noms à corriger
- [Historique et annulation](/fr/guide/history) : remettre en place des fichiers renommés
- [Réglages](/fr/guide/settings) : destinations, noms de fichiers, sources, thème et langue
- [FAQ et dépannage](/fr/guide/faq)
