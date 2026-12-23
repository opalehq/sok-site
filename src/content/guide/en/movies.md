---
title: Movies
description: Rename many movie files at once, each matched with its own movie.
order: 3
---

The **Movies** page renames a whole batch of movies at once: each file is matched with its own movie.

**Supported formats:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Step by step

### 1. Add your movies

Drop your video files or folders on the window, or click **Choose a folder**. S.O.K looks for videos inside the folders, including their subfolders. You can drop more files at any time: they join the list.

S.O.K then searches each file on its own, from its name.

### 2. Check the list

Each movie is a line: its poster, the title and the year found, and under them what the file **was**, its original name. At the right, the quality read from the name (`4K`, `1080p`…) and a gauge of five notches: how sure S.O.K is of the match.

Click a line, or move with the <kbd>↑</kbd> and <kbd>↓</kbd> keys, to see it on the scene: its poster, its format, its size, the database it was recognized with, and the full path it **will be stored** at.

The sentence under the title sums up the list, for example *6 recognized. 1 waits for your answer.* A movie is recognized when a match has the title of the file and, when the file gives one, its year. The others wait for you:

- **Several matches could fit**, or **nothing was found** (the title shows *Unknown title*): the scene asks **Which movie is it?** Type the title in the search field (add the year to tell remakes apart: `Dune 2021`) and click the right result. **Cancel** goes back to the scene.
- **The match is wrong**: click **This is not it** on the scene, then search and pick the right one.
- **The file is not a movie**, or you want to keep it out: click **Leave this file**. It leaves the list and stays where it is.

### 3. Choose the destination

The destination of the movies is the one of [Settings → Destinations](/guide/settings#destinations). To change it, click **Change folder** at the bottom. The line under the keys says where the movies go, and how many unrecognized files stay where they are.

### 4. Sort

Click **Sort the movies**: its number is the number of recognized movies. The shortcut is <kbd>Cmd</kbd>+<kbd>R</kbd> on a Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> on Windows and Linux.

Only the recognized movies are renamed; the others stay in the list. There is no confirmation: the list shows each file as it moves, and **Stop** stops after the file in progress (what is already sorted stays sorted). You can go to another page meanwhile.

At the end, the page says *5 movies sorted.*, with each new path, the time it took and what was left in place. **Open the folder** shows the destination; **Undo the renaming** puts every file back exactly where it was. A file still waiting has a **Pick** key: choose its movie, then sort again.

## Result

With the default format, each file is renamed to `Title (Year)` in the destination folder:

```text
Movies/
├── Dune (2021).mkv
├── Inception (2010).mp4
└── The Matrix (1999).mkv
```

You can change the format in [Settings → File names](/guide/settings#file-names), for example to add the quality with `{quality}`. Subtitles follow their movie (see [Settings → Behavior](/guide/settings#behavior)).

A special edition keeps its name, `Heat (1995) - Director's Cut.mkv`, and a movie in several files keeps its parts: `Dune (2021) - cd1.avi` and `Dune (2021) - cd2.avi`.

## Already in your library

Before sorting, S.O.K looks whether your library already has the movie: the same file, or the same movie in its folder. It then compares only what it reads for sure: the **resolution**, then the **codec** and the HDR, then the **source** (WEB, Blu-ray, Remux). The size never decides on its own. The quality of the old file comes from its name, from its original name in the History, or from the file itself when [MKVToolNix](/guide/settings#tools) is there.

- **Better version**: the new file is better. The line says *to replace*; click **Replace** on the scene. When you sort, the old file goes to the S.O.K trash, on the same disk, and its subtitles in a language the new one lacks are kept.
- **Already in your library**: your copy is as good or better. The new file stays where it is; **Replace anyway** sorts it all the same.
- **Quality unknown**: S.O.K cannot read the quality of the old file, so it asks you: **Replace** or **Keep the old one**.

The scene shows both files side by side, criterion by criterion, and where each quality was read. The trash is emptied after 30 days by default (see [Settings → Library](/guide/settings#library)); until then, undoing the rename from the [History](/guide/history) puts the old file back.
