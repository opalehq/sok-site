---
title: Library check
description: Find what your library lacks, its duplicates and the names to fix, and fix them in one go.
order: 6.5
---

The **Library** looks at your destination folders, the library S.O.K built, and lists what deserves a look: missing episodes, duplicates, names that do not follow your format. It reads the names and sizes of the files, and the sound or the quality of some: no file is changed. Nothing moves before you click **Fix**, and every fix can be undone.

## Check your library

Click the shelves at the top right of the window, then **Check now**. The check reads your folders, then asks the online services what your series and albums lack, then reads the sound of your FLAC files. You can go to another page meanwhile, or click **Stop**.

S.O.K checks the library once on its own, when you choose your first destination folder. After that, it checks when you ask, or at launch when the last check is over a week old if **Check the library at launch** is on in [Settings → Library](/guide/settings#library).

The home page shows what your library holds under **Your library**, and how many points the last check left to look at.

## What it finds

| Point | What it means |
| --- | --- |
| **Missing episodes** | Only the episodes already aired, in the seasons you have, without the specials. |
| **Missing tracks** | Of an album known for sure. With editions that differ, S.O.K says nothing. |
| **Missing volumes** | Of a book or comic series, only between your first and your last volume: S.O.K does not know where a series ends. |
| **Duplicates** | The same movie, episode, track or book twice. S.O.K keeps the best quality (resolution, codec and HDR, source; a FLAC before an MP3), or lets you pick. Two editions or two parts of a movie are not duplicates. |
| **Names** | A file whose name does not follow your [format](/guide/settings#file-names), with the new name to give it. An episode without a number gets the name found on TMDB, when there is no doubt. |
| **Season folders** | An episode in the folder of another season. |
| **Empty folders** | A folder left empty, or with only side files and no media left. |
| **Suspect FLAC** | Tracks likely made from a compressed file (MP3, AAC…). For information only: nothing moves. |
| **To identify** | A series or an album S.O.K is not sure of. Pick it once: S.O.K remembers it and compares it at once. Not in the list? Search for it by hand: the artist and the album, or the title of the series. |

S.O.K downloads nothing: a missing episode or track is a reminder. When a destination folder is not there (a disk unplugged), the check says so and leaves its media out, instead of finding them all missing.

## Fix

The points are sorted by what they need: **Ready** (S.O.K knows what to do), **To pick**, **To identify**, **For info** and **Left**. Click a point to see it on the scene, then:

- **Fix** puts away every Ready point in one go;
- **Leave as is** keeps a point out of the next checks; **Show again** brings it back.

Each fix goes to the [History](/guide/history) and can be undone from there. A duplicate, a replaced file or a folder of side files never disappears outright: it goes to the **S.O.K trash**, a hidden `.sok-trash` folder on the same disk, which is emptied after 30 days by default (7, 30 or 90 days in [Settings → Library](/guide/settings#library)). Until then, undoing the fix puts it back.

## In S.O.K Server

The server has the same check, from the **Library** key of its header. In [Settings → Library](/guide/server#settings), **Check the library each week** runs it at night, a week after the last check, when nothing else runs; it is on by default and only reports. See [S.O.K Server](/guide/server#library-check). The server also shows your whole library as posters, renames files by hand and adds subtitles.
