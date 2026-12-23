---
title: Settings
description: Destinations, file names, sources and API keys, theme, language, behavior and input formats.
order: 5
---

Click the gear at the top right of the window. The settings are one page of sections: **Destinations**, **File names**, **Sources**, **Appearance**, **Behavior**, **Tools**, **Library**, **Music**, **Books**, **Input formats** and **About**. Every change is saved right away: there is no *Save* button.

At the right, the **live preview** shows an example file before and after, with the name model you are editing.

## Destinations

The folder of each of your libraries: **Movies**, **TV Shows**, **Music**, **Books**, **Comics** and **Games**. Click **Change** to choose one.

Each page starts with its destination; you can still choose another one there with **Change folder**. TV shows go with the movies until they get a folder of their own, and comics and manga go with the books while **Comics** is empty.

## File names

Defines how files are renamed. Click a line to edit its model: words between braces are replaced with the information of the media, and the variables of the type are listed under the field. The preview at the right follows what you type. A model is saved when the field loses the focus, and only if it can be used (closed braces, only the variables of its type).

| Media | Default format | Available variables |
| --- | --- | --- |
| **Movies** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **TV Shows** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Music** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Books** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Comics** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Games** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Examples:**

- `{title} - S{season}E{episode} - {episode_title}` gives `Breaking Bad - S01E01 - Pilot.mkv`
- `{title} ({year}) [{quality}]` gives `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` gives `Daft Punk/2001 - Discovery/01. One More Time.mp3`

In the music, book and comic formats, each `/` makes a folder. A value that a file does not have is left out with what surrounds it: without a year, `{title} ({year})` gives `Title`. `{season_num}` and `{episode_num}` are not padded (`1` instead of `01`). `{series}` and `{series_number}` come from the name of the book or from the file itself (see [Books → Series](/guide/music-books-games#series)). **Book layout** chooses between **By series**, the format above (the default of a new installation), and **By author**, `{author} - {title} ({year})` in a folder of its own. `{tags}` are the tags of the original name of the game, such as `(USA) (Rev 1)`.

Characters that Windows forbids in file names (`< > : " / \ | ? *`) are removed.

## Sources

The online databases S.O.K searches, by type of media (movies and TV shows, music, books, comics and manga, games, posters and covers).

For a type with several services, the first line, **Searched first**, lists them: click one to search it first. Then each service has a line with its state:

| State | Services | What you need to do |
| --- | --- | --- |
| **Built-in key** | TMDB, TVDB, Fanart.tv | Nothing. A key is included; you can still enter your own. |
| **Free** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nothing. |
| **To set up** | OMDb, Last.fm, Comic Vine, RAWG | Add a free personal key (see below). The state then says **Your key**. |
| **Not connected** | Spotify, IGDB | Connect an account (see below). The state then says **Connected**. |

The state shows in the caution color when the service searched first still needs its key.

### Adding a personal key

1. Click the line of the service, then **Get**: S.O.K opens the page where you can create a free key.
2. Copy the key and paste it into the field. It is saved when you press <kbd>Enter</kbd> or leave the field; empty the field to remove it.

### Connecting an account

1. Click the line of Spotify or IGDB, then **Connect**.
2. S.O.K asks for the API key (and the secret, if the service needs one) and can open the service's page to create it.
3. When it succeeds, the state changes to *Connected*. **Disconnect** removes the connection.

> Your keys are stored encrypted on your computer.

## Appearance

- **Theme**: **Dark**, **Light** or **System** (the default), which follows the light or dark mode of your computer.
- **Language**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. The language also sets the words used in folder names (*Season*, *Saison*, *Staffel*...).

## Behavior

| Option | Effect |
| --- | --- |
| **File mode** | **Move** (the default): the files leave the source folder. **Hard link**: the original stays where it is, so torrents keep seeding, without using more space; the destination must be on the same drive. **Copy**: the original stays, and the copy takes the space twice. |
| **Create missing folders** | Creates the series and season folders in the destination when they do not exist. |
| **Download posters** | After a rename, saves the poster or cover of each item where Plex, Jellyfin and Kodi look for it: `Movie (Year)-poster.jpg` next to a movie, `poster.jpg` in a series folder, `cover.jpg` in an album or book folder. An image already there is kept. Games get none. Off by default. |
| **Backup before rename** | If a file with the same name already exists in the destination, keeps a copy of it with the `.backup` extension before replacing it. |
| **Skip duplicates** | If a file with the same name already exists in the destination, leaves the source file where it is instead of replacing it. |
| **Move subtitles with videos** | The subtitles of a video are renamed and moved with it. On by default. See below. |
| **Log operations** | Writes every move to the log file. |

### Subtitles

With **Move subtitles with videos** on, a subtitle file (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) named like its video follows it, with the language it gives: `Movie.fr.srt` becomes `Dune (2021).fr.srt`, `Movie.en.forced.srt` becomes `Dune (2021).en.forced.srt`.

When the name gives no language, S.O.K reads the text of the subtitle and adds its language, only when it is sure: `Movie.srt` written in French becomes `Dune (2021).fr.srt`.

The subtitles of a **`Subs`** folder (or `Subtitles`) next to the video follow it too: those of `Subs/<name of the episode>/` for an episode, those right in `Subs/` for a movie alone in its folder. They are named from their language, `2_English.srt` becomes `Dune (2021).en.srt`, and numbered when two have the same one (`Dune (2021).en.2.srt`).

## Tools

**MKVToolNix** reads the resolution and the codec of a video whose name says nothing, to compare two versions of a movie or an episode (see [Movies → Already in your library](/guide/movies#already-in-your-library)). S.O.K looks for it on its own; if it is not found, click **Choose mkvmerge**. Without it, the quality is read from the file name only. It is free on [mkvtoolnix.download](https://mkvtoolnix.download).

## Library

- **Days in the trash**: 7, 30 (the default) or 90. How long a file sent to the S.O.K trash by a fix of the [library check](/guide/library) or a better version stays there, so it can be put back.
- **Check the library at launch**: when the last check is over a week old. Off by default: S.O.K checks only when you ask, from the [Library](/guide/library).

## Music

- **Replace with a better version**: an album in FLAC replaces the same album in MP3, or in FLAC of a lower real quality, once you click **Replace**. Off by default: both stay.
- **Find suspect FLAC**: reads the sound of the lossless tracks and flags the ones likely made from a compressed file. On by default.
- **Write the information into the tracks**, and **Replace the information already there**: see [Music → Tags and cover](/guide/music-books-games#tags-and-cover). Off by default, and not with hard links.

## Books

- **Write the series into the files**, and **Replace the information already there**: see [Books → Comics and manga](/guide/music-books-games#comics-and-manga). Off by default, and not with hard links.

## Input formats

Describes how **your** files are named, so S.O.K reads names it does not know. Use the variables of the file names:

1. Choose the **Kind** (TV Series, Movie, Music, Book, Game).
2. Type a pattern, for example `{artist} - {year} - {album} - {track} - {title}`, and click **Add**.
3. Check it: paste a file name, with its extension, in the field under it. S.O.K shows what it reads and which pattern it used.

Your patterns are tried before the forms S.O.K already knows, listed under the field (*Recognized by default*).

- Spaces, dots and underscores are the same separator: `{title} {year}` also reads `The.Matrix.1999`.
- `{ignore}` skips a part of the name, such as the quality or the release group: `{title} {year} {ignore}` reads `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` takes four digits, and the season, episode, track and disc numbers take digits.
- A TV series pattern needs `{episode}`, the others need `{title}`.

A video read by a TV series pattern counts as an episode on the home page, and one read by a Movie pattern as a movie.

## About

- **Version**: the version you are running.
- **Check for updates**: at launch, S.O.K tells you when a new version is available. On Linux, it can replace the AppImage with the new version and restart.
- **Discord Rich Presence**: shows what you are doing in S.O.K on your Discord profile.
- **Reset settings**: restores every setting to its default value, after confirmation.
