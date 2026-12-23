---
title: S.O.K Server
description: Installez S.O.K sur un NAS ou un serveur maison avec Docker, et rangez vos téléchargements depuis une page web.
order: 7
---

S.O.K Server, c'est le même moteur que l'app, dans une image Docker avec une interface web. Installez-le sur un NAS ou un serveur maison, indiquez-lui vos dossiers de téléchargement, et rangez-les depuis n'importe quel navigateur, sur un ordinateur, une tablette ou un téléphone : il trouve ce qu'est chaque fichier, montre les nouveaux noms, et range tout d'un coup ou ligne par ligne. Ou laissez-le [ranger les nouveaux téléchargements tout seul](#tri-automatique), et prévenir Discord, Jellyfin ou Plex.

Il utilise des **liens durs** par défaut : le fichier renommé et le téléchargement sont le même fichier sur le disque, donc vos torrents continuent de partager sans prendre plus de place.

**[Essayer la démo](/demo?lang=fr)** : la vraie interface dans votre navigateur, avec une bibliothèque d'exemple. Rien à installer, et aucun fichier n'est renommé.

## L'installer

S.O.K Server tourne sur toute machine avec Docker, en Intel/AMD et en ARM (`amd64`, `arm64`). Créez un fichier `docker-compose.yml` :

```yaml
services:
  sok-server:
    image: ghcr.io/opalehq/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Paris
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Lancez-le ensuite avec `docker compose up -d`, et ouvrez `http://<votre-serveur>:8080`.

| Réglage | Rôle |
| --- | --- |
| `/config` | Les réglages, la base de données, l'historique et les journaux. Gardez-le sur un disque sauvegardé. |
| `/data` (ou le dossier de votre choix) | Vos téléchargements et votre bibliothèque, tels que le serveur les voit. |
| `PUID`, `PGID` | L'utilisateur et le groupe sous lesquels tourne le serveur : les fichiers qu'il crée leur appartiennent. Prenez ceux de votre utilisateur du NAS (`id` dans un terminal). |
| `TZ` | Votre fuseau horaire, pour les dates affichées. |
| `8080:8080` | Le port de l'interface. Changez le premier nombre pour en utiliser un autre. |

### Montez un seul dossier parent, pour les liens durs

Un lien dur ne fonctionne qu'**à l'intérieur d'un même montage**. Si vos téléchargements sont dans `/mnt/storage/downloads` et votre bibliothèque dans `/mnt/storage/media`, montez `/mnt/storage` une seule fois (`/mnt/storage:/data`), puis utilisez `/data/downloads` et `/data/media` dans les réglages.

Les monter séparément (`/mnt/storage/downloads:/downloads` et `/mnt/storage/media:/media`) crée deux montages : les liens durs échouent entre eux, même sur le même disque. Les réglages vous le signalent, avant tout renommage.

## Première visite

Un assistant pose une question à la fois :

1. **Compte** : un nom et un mot de passe de 8 caractères ou plus. C'est le seul compte du serveur, pour y entrer depuis n'importe quel appareil.
2. **Téléchargements** : les dossiers où votre client torrent ou Usenet dépose ce qu'il télécharge, tels que le serveur les voit (`/data/downloads`, pas le chemin de votre NAS). Choisissez-les dans les dossiers du serveur.
3. **Médiathèque** : où va chaque type (films, séries, musique, livres, jeux). Cliquez sur un dossier pour le changer ; un type que vous n'avez pas peut rester sans dossier.
4. **Et l'original** : en **lien dur** (par défaut), en **copie** ou **déplacé**.
5. **Ranger tout seul** : oui ou non, et à quel rythme (voir [Tri automatique](#tri-automatique)).

**C'est prêt** résume ensuite où vont les fichiers, et **Lancer la première analyse** ouvre l'interface. Tout se change plus tard dans les réglages.

L'interface prend la langue de votre navigateur. Vous restez connecté 30 jours sur ce navigateur. Après 5 mots de passe faux, les tentatives suivantes attendent 30 secondes.

**Mot de passe oublié ?** Ajoutez `SOK_RESET_PASSWORD=1` et votre nouveau mot de passe dans `SOK_PASSWORD` à l'`environment` du fichier compose, puis redémarrez le conteneur (`docker compose up -d`). Connectez-vous avec le nouveau mot de passe, puis retirez les deux lignes. Vos réglages, votre historique et vos choix sont gardés.

## L'interface

En haut, comme dans l'app : le cube mène à l'**Analyse**, puis **Films**, **Séries**, **Musique**, **Livres** et **Jeux**, chacun avec le nombre de fichiers qu'il a à ranger. À droite, l'**Historique**, les **Réglages** et la touche pour se déconnecter. Sur un téléphone, un menu les remplace.

## Analyser vos téléchargements

Sur la page **Analyse**, cliquez sur **Analyser**. S.O.K trie les fichiers de vos dossiers sources par type, puis cherche chacun d'eux ; la progression s'affiche en direct, et vous pouvez changer de page pendant ce temps.

La page indique ensuite combien de fichiers il y a à ranger, avec une ligne par type : combien sont reconnus, à choisir et introuvables, et **Voir** pour ouvrir son écran. À droite, vos dossiers sources et **Tes disques**, avec l'espace utilisé et libre.

**À vérifier** liste les fichiers dont le type est une supposition (une image disque, une vidéo au milieu d'épisodes…), avec la raison : cliquez sur le bon type. Le fichier rejoint son écran et il est cherché aussitôt, et les analyses suivantes s'en souviennent.

Chaque nouvelle analyse garde ce que vous avez choisi : le résultat, le texte de recherche et la destination d'une ligne retrouvée.

## Vérifier et ranger

Chaque type a son écran : une phrase (*9 films à ranger.*), des filtres (**Tous**, **Prêts**, **À choisir**, **Introuvables**) et la liste. Chaque ligne a l'affiche, le titre trouvé, ce que le fichier **était**, et la jauge de cinq crans qui dit à quel point S.O.K est sûr. Une série est une seule ligne avec ses épisodes ; cliquez de nouveau dessus pour les replier ou les déplier.

Cliquez sur une ligne pour la voir sur la scène à droite : son affiche, sa taille, le mode de fichier, la base qui l'a reconnue, et où elle **sera rangée**. Avec plusieurs dossiers de destination pour le type, cliquez sur celui où elle doit aller.

| Statut | Signification |
| --- | --- |
| **Prêt** | Un résultat sûr : le titre et l'année (ou l'auteur, l'artiste) correspondent. |
| **À choisir** | Plusieurs résultats possibles, ou une question en attente (le dossier d'une série, la langue d'une piste). La scène montre les résultats, avec leur affiche : cliquez sur le bon. |
| **Introuvable** | Rien de trouvé. Cherchez un autre titre sur la scène, ou laissez le fichier là où il est. |

**Ce n'est pas ça**, sur la scène, relance la recherche pour une ligne fausse.

Cliquez sur **Ranger les films** (ou les épisodes, les pistes…), en bas, pour ranger toutes les lignes prêtes. Pour n'en ranger que certaines, faites <kbd>Cmd</kbd>-clic ou <kbd>Ctrl</kbd>-clic sur des lignes (<kbd>Maj</kbd>-clic pour une plage, un appui long sur un téléphone), puis cliquez sur **Ranger la sélection**. La ligne sous la touche indique le mode de fichier et où vont les fichiers.

Avant de commencer, le serveur vérifie la place sur les disques (voir *Garder libre sur chaque disque* dans les [Réglages](#réglages)), et en mode lien dur que les liens peuvent fonctionner. Les lignes rangées quittent la liste ; un fichier qui n'a pas pu être rangé reste sur sa ligne, avec la raison. À la fin, **Annuler ce rangement** remet les fichiers en place.

### Une série déjà dans votre bibliothèque

Quand une série a déjà un dossier dans votre bibliothèque de séries, ses nouveaux épisodes y vont, même quand le dossier porte un autre nom : S.O.K le reconnaît grâce à un identifiant dans son nom ou dans son `tvshow.nfo`, grâce à l'endroit où il a déjà rangé la série, ou grâce à l'un des titres de la série (son titre original, une autre langue). La scène dit comment il l'a trouvé, et quelles saisons et quels épisodes y sont déjà. Le dossier n'est jamais renommé, et une nouvelle saison est nommée comme les autres (`Saison 05` à côté de `Saison 01`).

Quand la série a plusieurs dossiers, la ligne attend : la scène demande **Dans quel dossier ?** Choisissez-en un, ou **Nouveau dossier**.

### Sous-titres

Les sous-titres suivent leur vidéo (`Film.fr.srt` devient `Dune (2021).fr.srt`), comme dans l'app : ceux d'un dossier `Subs` aussi, et S.O.K lit le texte des sous-titres sans langue pour l'ajouter (voir [Réglages → Comportement](/fr/guide/settings#sous-titres)).

### Sous-titres manquants

Avec **Télécharger les sous-titres manquants** activé, dans **Réglages → Sous-titres**, S.O.K Server cherche sur OpenSubtitles.com, après chaque rangement, les sous-titres qui manquent à une vidéo, dans les langues que vous choisissez. Il ne prend que des sous-titres faits pour votre version de la vidéo, et aucun dans la langue de son audio. Aucune clé n'est nécessaire ; un compte OpenSubtitles est facultatif et donne plus de téléchargements par jour. Pour trouver les bons, S.O.K envoie une empreinte de la vidéo, jamais la vidéo elle-même. Désactivé par défaut.

**Où les mettre** propose **À côté de la vidéo** (par défaut) ou **Dans le MKV**, qui prend aussi les sous-titres arrivés avec la vidéo. Le MKV est alors réécrit, donc pas avec les liens durs. Pour un seul film ou épisode, **Ajouter des sous-titres** sur sa fiche de la [bibliothèque](#vérification-de-la-bibliothèque) liste les sous-titres qui existent et ajoute celui que vous choisissez.

## Les vidéos elles-mêmes

Trois interrupteurs de **Réglages → Comportement** modifient les vidéos, en mode **Copier** ou **Déplacer** seulement : avec les liens durs, le fichier est celui du torrent et ne doit pas changer. Ils sont désactivés par défaut.

### Convertir les vidéos en MKV

Les vidéos MP4, M4V, MOV, TS et AVI deviennent des MKV pendant qu'elles sont rangées. Seul le conteneur change : aucune qualité n'est perdue. Le nouveau MKV est vérifié (ses pistes et sa durée) avant de prendre sa place ; au moindre problème, l'original n'est pas touché et le fichier reste sur sa ligne. En mode **Déplacer**, l'original est supprimé une fois le MKV en place. Un AVI dont le son se décalerait reste un AVI.

### Compléter les langues des pistes

Une piste audio ou de sous-titres sans langue fait choisir la mauvaise à Jellyfin, Plex ou une télé. S.O.K lit les pistes des vidéos pendant l'analyse, et la scène affiche **Audio sans langue** et **Sous-titres sans langue**. Avec l'interrupteur activé, il écrit les langues dont il est sûr : d'après le nom de la piste (*French AC3 5.1*), le texte d'un sous-titre, ou pour une seule piste audio d'après le nom du fichier (`FRENCH`, `VOSTFR`…) ou la langue originale du film.

Cliquez sur **Audio sans langue** ou **Sous-titres sans langue** sur la scène pour voir chaque piste, ce que S.O.K lui donne et pourquoi, et choisir vous-même sa langue (pour une série, un choix vaut pour tous les épisodes). Vos choix sont écrits même avec l'interrupteur désactivé.

**Langue incertaine** dit ce qui se passe quand une piste n'a pas de langue dont S.O.K est sûr : **Ranger quand même** (par défaut), **Attendre pour l'audio** ou **Attendre pour tout**. Une ligne qui attend est *à choisir* : la scène demande **Quelle langue ?**, avec **Choisir les langues** et **Ranger sans ces langues**.

### Écrire les infos dans les fichiers

S.O.K écrit les informations du film ou de l'épisode dans sa vidéo : le titre, l'année, les réalisateurs, les genres, le résumé et l'affiche (pour un épisode, la série, la saison, le numéro et le titre de l'épisode). Un lecteur, l'Explorateur Windows ou le Finder affichent alors le vrai titre et l'affiche au lieu du nom du téléchargement. Cela fonctionne sur les vidéos MKV et MP4, et remplace les informations déjà présentes.

## Tri automatique

S.O.K Server peut faire tout cela tout seul. Dans **Réglages → Tri automatique**, activez **Trier automatiquement les nouveaux fichiers** : il demande d'abord, car les lignes prêtes seront rangées sans vous, y compris celles déjà affichées.

- Toutes les **5 minutes** (réglable, de 1 à 1440), le serveur regarde vos dossiers sources.
- Un fichier est pris **une fois son téléchargement terminé** : la même taille qu'au passage précédent. Les fichiers en cours de téléchargement (`.part`, `.!qB`, `.crdownload`…) sont laissés de côté.
- Votre client torrent peut aussi prévenir S.O.K qu'un téléchargement est terminé : il est alors rangé tout de suite. Créez la clé sous **Trier dès la fin d'un torrent**, puis copiez la commande affichée dans votre client.
- De nouveaux fichiers terminés lancent une analyse, puis les lignes **prêtes** sont rangées. Les lignes à choisir, les introuvables et les fichiers à vérifier **vous attendent**, comme après un clic sur **Analyser**.
- Une ligne que vous rendez prête vous-même (un résultat choisi, un dossier choisi, une langue donnée) est rangée au passage suivant, même sans nouveau fichier.
- La page Analyse indique qu'il est activé, et les réglages montrent son dernier passage et ce qu'il a rangé.

Tout ce qu'il range est dans l'**Historique**, marqué comme rangé par le tri automatique, et s'annule comme le reste.

## Déjà dans votre bibliothèque

Comme l'app, S.O.K Server compare un film ou un épisode que votre bibliothèque a déjà avec le nouveau, et ne le remplace que par une version sûrement meilleure, quand vous cliquez sur **Remplacer** (voir [Films → Déjà dans votre bibliothèque](/fr/guide/movies#déjà-dans-votre-bibliothèque)). L'ancienne copie va dans la corbeille de S.O.K, sur le même disque. Avec **Remplacer une meilleure version sans demander** activé, dans **Réglages → Tri automatique**, le tri automatique la remplace tout seul quand c'est sûr ; dans le doute, il attend **Remplacer**. Désactivé par défaut.

Quand votre copie est aussi bonne ou meilleure, le nouveau fichier reste où il est, sous le filtre **Laissés**. **Mettre celui-ci à la corbeille** l'envoie dans la corbeille de S.O.K, et l'Historique le remet.

## Seedbox

S.O.K Server peut récupérer ce qui est terminé sur votre seedbox, puis le ranger comme le reste. Dans **Réglages → Seedbox**, activez **Rapatrier depuis une seedbox**, puis donnez :

- le **Protocole** : **SFTP**, **FTPS** ou **FTP**. En FTP, votre mot de passe circule en clair sur le réseau : si votre seedbox propose FTPS, choisissez-le, c'est le même FTP, chiffré ;
- l'**Adresse**, le **Port**, l'**Utilisateur** et son **Mot de passe** (ou une **Clé SSH** en SFTP, collée sans phrase secrète). Ils sont enregistrés chiffrés ;
- le **Dossier sur la seedbox** à regarder, et l'**Arrivée sur le serveur** : ce dossier devient une source. Mettez-le sur le disque de votre bibliothèque : le rangement est alors un simple déplacement ;
- le **Débit maximum** (vide : sans limite) et la fréquence du **Regarder toutes les** (5 minutes par défaut).

**Tester la connexion** vérifie le tout et dit ce que contient la seedbox. En SFTP, la clé de la seedbox est approuvée la première fois ; si elle change ensuite, le serveur s'arrête jusqu'à ce que vous cliquiez sur **Faire confiance à la nouvelle clé**.

La première fois, S.O.K liste ce que la seedbox contient déjà et ne rapatrie rien avant votre réponse : **Tout rapatrier**, **Choisir** certains téléchargements, ou **Seulement ce qui arrive ensuite**. Vous pouvez rapatrier le reste plus tard.

Un fichier est pris une fois que sa taille ne bouge plus d'un passage au suivant, et un album ou une saison arrive entier, quand tous ses fichiers sont là. Les fichiers **restent sur la seedbox**, pour que vous puissiez continuer à les partager. Un transfert coupé en route reprend au passage suivant, et le serveur vérifie la place libre avant chaque fichier. La page Analyse suit les transferts. Avec le tri automatique désactivé, ce qui arrive attend dans son dossier votre prochain **Analyser**.

## Vérification de la bibliothèque

La touche **Bibliothèque**, dans l'en-tête, vérifie vos dossiers de destination comme le fait l'app : épisodes, pistes et tomes manquants, doublons, noms à corriger, dossiers vides, FLAC suspects (voir [Vérification de la bibliothèque](/fr/guide/library)). **Vérifier maintenant** la lance ; rien ne bouge avant **Corriger**, et chaque correction va dans l'Historique. Dans **Réglages → Bibliothèque**, **Vérifier la bibliothèque chaque semaine** la lance la nuit, une semaine après la dernière vérification, quand rien d'autre ne tourne (activé par défaut), et **Jours qu'un fichier reste dans la corbeille** va de 1 à 365 (30 par défaut).

La page a deux côtés. **À regarder** liste les points de la vérification. **Tout** montre toute votre bibliothèque en affiches : films, séries, albums et livres, avec leur qualité, leurs épisodes et ce qui manque.

Sur un film ou une série, **Renommer à la main** ouvre les noms de ses fichiers, pour ceux qu'aucun service ne connaît (un tournoi, un spectacle, des vidéos personnelles). Changez-les un par un, remplacez un texte ou numérotez-les tous d'un coup. Rien ne bouge avant **Renommer**, un nom déjà pris est refusé, et les sous-titres suivent leur vidéo. La vérification laisse ensuite ces noms tels quels.

## Notifications

S.O.K Server vous prévient, vous et vos autres applications, de ce qui se passe. Réglez cela dans **Réglages → Notifications** : cliquez sur une ligne, remplissez-la, **Enregistrer**, puis **Tester** :

| Cible | Ce qu'il faut donner | Ce qu'elle fait |
| --- | --- | --- |
| **Discord** | L'adresse d'un webhook d'un salon (paramètres du salon → Intégrations → Webhooks) | Un message dans le salon |
| **ntfy** | Le serveur (`ntfy.sh` ou le vôtre), un sujet difficile à deviner, et un jeton si besoin | Une notification sur votre téléphone |
| **Gotify** | Son adresse et le jeton d'une application (Apps → Créer une application) | Une notification de votre serveur Gotify |
| **Telegram** | Le jeton d'un bot créé avec @BotFather ; écrivez-lui une fois, puis **Trouver ma discussion** | Un message de votre bot |
| **E-mail** | Votre serveur SMTP, son port et sa sécurité, l'utilisateur et le mot de passe, l'expéditeur et le destinataire | Un e-mail |
| **Apprise** | Une adresse Apprise | Plus d'une centaine d'autres services (Pushover, Slack, Matrix, Signal…) |
| **Jellyfin** | Son adresse (`http://jellyfin:8096`) et une clé d'API (Tableau de bord → Clés API) | Actualise les bibliothèques après chaque rangement |
| **Plex** | Son adresse (`http://plex:32400`) et votre jeton Plex | Actualise les bibliothèques après chaque rangement |
| **Webhook** | N'importe quelle adresse | Envoie l'événement en JSON (Home Assistant, n8n…) |

Les adresses, les clés, les jetons et les mots de passe sont enregistrés chiffrés, et ne sont plus jamais affichés une fois enregistrés.

Chaque cible choisit ce pour quoi elle est prévenue : **Fichiers rangés**, **Tri automatique bloqué** (place manquante, renommage refusé), **Seedbox** (un problème, et le retour à la normale), **Vérification terminée**, **Meilleure version** (remplacée, ou qui attend votre choix) et **Disque presque plein**. Puis comment envoyer :

- **Détail** : **Court** (une ligne) ou **Détaillé** (affiches, champs et liste des fichiers) ;
- **Envoi** : **À chaque fois**, **Toutes les heures** ou un **Résumé du jour** à l'heure de votre choix ;
- **Heures calmes** : les problèmes partent toujours tout de suite, le reste attend la fin des heures calmes ou le résumé ;
- **Médias** : seulement certains types ; et pour Discord, une **Mention** pour les problèmes.

L'aperçu à droite montre le message tel que la cible l'affichera. Renseignez l'**Adresse de S.O.K Server**, telle qu'elle s'ouvre de l'extérieur, pour que les messages y renvoient. **Disque presque plein** est signalé une seule fois quand un disque de vos dossiers passe sous le seuil que vous fixez (50 Go par défaut ; 0 le désactive).

**Un script** peut aussi s'exécuter après chaque rangement, avec le rangement en JSON sur son entrée et `SOK_MEDIA_TYPE`, `SOK_RENAMED` et `SOK_AUTO` dans son environnement. Par sécurité, il ne se règle pas depuis la page web : placez le script dans un dossier monté et donnez son chemin dans l'`environment` du conteneur, par exemple `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Réglages

Les réglages tiennent sur une seule page de blocs, et chaque modification est enregistrée tout de suite. À droite, l'aperçu en direct montre un fichier avant et après, avec le modèle de nom que vous modifiez.

- **Dossiers** : vos **sources** (surveillées) et les **destinations** de chaque type ; la première d'un type est celle par défaut. **BD** est le dossier des BD et des mangas de l'onglet Livres ; vide, elles vont avec les livres. Cliquez sur **Parcourir…** pour choisir un dossier du serveur.
- **Comportement** : le **mode de fichier** (**Lien dur**, par défaut, **Copier** ou **Déplacer**), puis les mêmes interrupteurs que dans l'app (voir [Réglages](/fr/guide/settings#comportement)), les [trois interrupteurs des vidéos](#les-vidéos-elles-mêmes), **Langue incertaine** et **Garder libre sur chaque disque** (1 Go par défaut) : avant de ranger, le serveur vérifie que les disques qui reçoivent des copies gardent cette place ; sinon rien ne bouge et il indique ce qui manque. En mode lien dur, il vérifie que les liens fonctionnent entre vos dossiers, et dit quoi changer sinon, avec une touche pour passer en **Copier**.
- **Musique** et **Livres** : les mêmes interrupteurs que dans l'app : **Remplacer par une meilleure version**, **Repérer les FLAC suspects**, les tags des pistes et la série des livres (voir [Réglages → Musique](/fr/guide/settings#musique)).
- **Sous-titres**, **Seedbox**, **Tri automatique**, **Bibliothèque** et **Notifications** : voir plus haut.
- **Noms de fichiers** : les modèles de noms, les mêmes que dans l'app (voir [Réglages → Noms de fichiers](/fr/guide/settings#noms-de-fichiers)).
- **Sources** : les services cherchés en premier pour chaque type, et leurs clés. Contrairement à l'app, l'image n'a **aucune clé intégrée** : TMDB (films et séries) demande votre propre clé, gratuite sur [themoviedb.org](https://www.themoviedb.org/settings/api). Deezer, MusicBrainz et Open Library fonctionnent sans clé. Cliquez sur un service, collez la clé, **Enregistrer**, puis **Tester**. Les clés sont enregistrées chiffrées, et ne sont plus jamais affichées. Les clés données par des variables d'environnement, comme `API_KEY_TMDB_V4`, apparaissent comme *Définie par une variable d'environnement* et ne peuvent pas être changées depuis l'interface.
- **Apparence** : le **thème**, **Sombre** (par défaut), **Clair** ou **Système**, gardé dans chaque navigateur, et la **langue** de l'interface et des noms de dossiers.
- **Compte** et **À propos** : qui est connecté, la version, le dossier des données et la documentation.

## Historique et annulation

L'**Historique** liste vos rangements par jour, avec leur heure, leur type, leurs fichiers, d'où et vers où. Cliquez sur l'un d'eux pour voir ses fichiers avec ce que chacun était : **Annuler ce rangement** remet tous les fichiers du rangement en place, après confirmation ; **Remettre** ne remet qu'un fichier (avec ses sous-titres). Après une annulation partielle, **Annuler le reste** la termine.

- Un **lien dur** ou une **copie** est supprimé : l'original n'a jamais bougé. Une copie convertie en MKV, ou dont les langues ou les infos ont été écrites, est supprimée aussi tant que son original est là.
- Un fichier **déplacé** retourne dans son ancien dossier.
- Un **renommage à la main** s'annule avec **Remettre les anciens noms**, et un sous-titre que vous avez ajouté avec **Retirer ce sous-titre**.

Une annulation ne remplace jamais un fichier, comme dans l'app (voir [Historique et annulation](/fr/guide/history#ce-que-fait-une-annulation)).

### Fichiers déjà traités

Avec les liens durs, un fichier renommé reste dans vos téléchargements. S.O.K s'en souvient et le laisse de côté aux analyses suivantes, tant qu'il ne change pas : la page Analyse indique combien sont laissés de côté, avec **Les montrer**. La liste **Déjà traités** de l'Historique les affiche ; choisissez ceux à reprendre (la marque d'une vignette, <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>-clic, ou un appui long) et cliquez sur **Analyser à nouveau** : la prochaine analyse les prend comme s'ils venaient d'arriver. Un fichier dont le rangement a été annulé est analysé à nouveau, lui aussi.

## Mettre à jour

```sh
docker compose pull
docker compose up -d
```

Vos réglages, votre historique et vos choix sont gardés dans `/config`.

## Derrière un reverse proxy

S.O.K Server fonctionne derrière Nginx, Traefik ou Caddy. Si votre proxy demande déjà une connexion (Authelia, Authentik…), vous pouvez désactiver la connexion de S.O.K avec `SOK_AUTH=none` : un bandeau rappelle alors que c'est le proxy qui protège le serveur.
