---
title: Vérification de la bibliothèque
description: Trouvez ce qui manque à votre bibliothèque, ses doublons et les noms à corriger, et corrigez-les d'un coup.
order: 6.5
---

La **Bibliothèque** regarde vos dossiers de destination, la bibliothèque que S.O.K a construite, et liste ce qui mérite un coup d'œil : épisodes manquants, doublons, noms qui ne suivent pas votre format. Elle lit les noms et les tailles des fichiers, et le son ou la qualité de certains : aucun fichier n'est modifié. Rien ne bouge avant que vous cliquiez sur **Corriger**, et chaque correction s'annule.

## Vérifiez votre bibliothèque

Cliquez sur les étagères en haut à droite de la fenêtre, puis sur **Vérifier maintenant**. La vérification lit vos dossiers, demande ensuite aux services en ligne ce qui manque à vos séries et à vos albums, puis lit le son de vos fichiers FLAC. Vous pouvez aller sur une autre page en attendant, ou cliquer sur **Arrêter**.

S.O.K vérifie la bibliothèque une première fois tout seul, quand vous choisissez votre premier dossier de destination. Ensuite, il vérifie quand vous le demandez, ou au lancement quand la dernière vérification date de plus d'une semaine, si **Vérifier la bibliothèque au lancement** est activé dans [Réglages → Bibliothèque](/fr/guide/settings#bibliothèque).

L'accueil montre ce que contient votre bibliothèque sous **Ta bibliothèque**, et combien de points la dernière vérification a laissés à regarder.

## Ce qu'elle trouve

| Point | Ce que cela veut dire |
| --- | --- |
| **Épisodes manquants** | Seulement les épisodes déjà diffusés, dans les saisons que vous avez, sans les épisodes spéciaux. |
| **Pistes manquantes** | D'un album connu avec certitude. Quand les éditions diffèrent, S.O.K ne dit rien. |
| **Tomes manquants** | D'une série de livres ou de BD, seulement entre votre premier et votre dernier tome : S.O.K ne sait pas où une série s'arrête. |
| **Doublons** | Le même film, épisode, morceau ou livre en double. S.O.K garde la meilleure qualité (résolution, codec et HDR, source ; un FLAC avant un MP3), ou vous laisse choisir. Deux éditions ou deux parties d'un film ne sont pas des doublons. |
| **Noms à corriger** | Un fichier dont le nom ne suit pas votre [format](/fr/guide/settings#noms-de-fichiers), avec le nouveau nom à lui donner. Un épisode sans numéro reçoit le nom trouvé sur TMDB, quand il n'y a aucun doute. |
| **Mauvais dossiers de saison** | Un épisode dans le dossier d'une autre saison. |
| **Dossiers vides** | Un dossier resté vide, ou avec seulement des fichiers annexes et plus aucun média. |
| **FLAC suspects** | Des pistes probablement faites à partir d'un fichier compressé (MP3, AAC…). À titre d'information seulement : rien ne bouge. |
| **À identifier** | Une série ou un album dont S.O.K n'est pas sûr. Choisissez-le une fois : S.O.K s'en souvient et le compare aussitôt. Pas dans la liste ? Cherchez-le à la main : l'artiste et l'album, ou le titre de la série. |

S.O.K ne télécharge rien : un épisode ou un morceau manquant est un rappel. Quand un dossier de destination est introuvable (un disque débranché), la vérification le dit et laisse ses médias de côté, au lieu de les trouver tous manquants.

## Corriger

Les points sont classés selon ce qu'ils demandent : **Prêts** (S.O.K sait quoi faire), **À choisir**, **À identifier**, **Pour info** et **Laissés**. Cliquez sur un point pour le voir sur la scène, puis :

- **Corriger** range d'un coup tous les points prêts ;
- **Laisser tel quel** écarte un point des prochaines vérifications ; **Montrer à nouveau** le ramène.

Chaque correction va dans l'[Historique](/fr/guide/history) et peut s'y annuler. Un doublon, un fichier remplacé ou un dossier de fichiers annexes ne disparaît jamais pour de bon : il va dans la **corbeille de S.O.K**, un dossier caché `.sok-trash` sur le même disque, vidé au bout de 30 jours par défaut (7, 30 ou 90 jours dans [Réglages → Bibliothèque](/fr/guide/settings#bibliothèque)). D'ici là, annuler la correction le remet en place.

## Dans S.O.K Server

Le serveur a la même vérification, avec la touche **Bibliothèque** de son en-tête. Dans [Réglages → Bibliothèque](/fr/guide/server#réglages), **Vérifier la bibliothèque chaque semaine** la lance la nuit, une semaine après la dernière vérification, quand rien d'autre ne tourne ; elle est activée par défaut et ne fait que signaler. Voir [S.O.K Server](/fr/guide/server#vérification-de-la-bibliothèque). Le serveur montre aussi toute votre bibliothèque en affiches, renomme des fichiers à la main et ajoute des sous-titres.
