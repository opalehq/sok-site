---
title: TV shows
description: Rename your episodes and sort them into series and season folders.
order: 2
---

The **TV Shows** page takes episodes, of one series or of several, and turns them into a library organized by series and season.

## Before you start

S.O.K finds the season and episode number in each file name. The most common patterns are:

| Pattern | Example |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

A file whose name S.O.K cannot read can be described in [Settings → Input formats](/guide/settings#input-formats).

For an episode already in your library without a number, such as `Season 2/05 - The Title.mkv`, the [library check](/guide/library) looks for it on TMDB and proposes its name.

**Supported formats:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Step by step

### 1. Add your episodes

Drop one or more folders on the window, or click **Choose a folder**. S.O.K also looks in subfolders. It groups the episodes by series, so a download folder with several series is fine: the sentence under the title says *Spread over 2 series.*

### 2. Check each series

Each series is a line: its poster, its title, and its seasons and number of episodes (*Season 1 · 3 episodes*). Under the series selected, its episodes are listed with their new name (*S01E01 Pilot*) and what each file was.

The scene shows the poster of the series and, for each season, a square per episode: the episodes you have are lit, for example *3 episodes found out of 7*.

If S.O.K is not sure of the series, or found nothing, the scene asks **Which series is it?** Type the title and click the right result (check the year to tell remakes apart). **This is not it** searches again for a series that is wrong, and **Leave this file** takes it out of the list: its files stay where they are.

### 3. Choose the destination

The destination of the TV shows is the one of [Settings → Destinations](/guide/settings#destinations), usually the root of your TV library (for example `D:\Media\TV Shows`). To change it, click **Change folder** at the bottom.

### 4. Sort

Click **Sort the episodes** (<kbd>Cmd</kbd>+<kbd>R</kbd> on a Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> on Windows and Linux). There is no confirmation: the list shows each file as it moves, and **Stop** stops after the file in progress. At the end, **Undo the renaming** puts every file back where it was.

## Result

With the default settings, you get:

```text
TV Shows/
└── Breaking Bad/
    ├── Season 1/
    │   ├── Breaking Bad S01E01 Pilot.mkv
    │   └── Breaking Bad S01E02 Cat's in the Bag.mkv
    └── Season 2/
        └── ...
```

The word *Season* follows the language of the app (*Saison*, *Staffel*…). When the series already has season folders in its folder, a new season is named like them: `Season 05` next to `Season 01`.

You can change the file name format in [Settings → File names](/guide/settings#file-names). Every organization is listed on the [History](/guide/history) page.

## Episodes already in your library

As for movies, S.O.K compares an episode your library already has with the new one and replaces it only with a better version, once you click **Replace** (see [Movies → Already in your library](/guide/movies#already-in-your-library)). A season pack is judged episode by episode: the line says, for example, *2 new · 1 already there*, and **Replace** sorts the new and better episodes and leaves the others.
