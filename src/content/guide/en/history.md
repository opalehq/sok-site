---
title: History and undo
description: See the renames you made and put the files back where they were.
order: 6
---

S.O.K remembers your last 100 renames. Each one can be undone, all at once or file by file.

## Right after a rename

At the end of a rename, the page has an **Undo the renaming** key. Click it and the files go back to their folder with their old name. They also go back to the list, so you can pick another match and sort them again.

The home page also recalls your last rename in a band, with **Undo this rename**.

## The History page

Click the clock at the top right of the window (on a Mac, also **View → History** or <kbd>Cmd</kbd>+<kbd>Y</kbd>). The renames are grouped by day (today, yesterday, earlier this month); the older months are folded into one line each. Each line gives the time, the covers, what was sorted (*5 movies sorted*), where from and where to, and the size.

Click a rename to see it on the scene: where it came from and went to, the transfer (moved, hard links or copied), the size, and its files, each with what it **was**. Point at a path to read it whole.

- **Undo** puts back every file of the rename, after a confirmation.
- The key next to a file (**Put this file back**) puts back that file only. When a rename has many files, click *and N other files* to list them all.
- **Open the folder** shows where the files went.
- A rename with a **Suspect FLAC** says so on its line, and shows these tracks first.
- A rename that was undone is marked *Undone*, or *Partly undone* when only some of its files went back. When files were moved since, the line says so.
- **Clear history**, at the bottom, forgets every rename, after a confirmation. The files stay where they are, but the renames can no longer be undone.

## What an undo does

- Each file goes back to its old folder, with its old name. Its subtitles go back with it.
- A file renamed with a **hard link** or a **copy** is deleted, if the original is still there: the original never moved.
- If a rename replaced a file and *Backup before rename* was on, the replaced file is put back.
- The posters and covers saved by the rename are deleted once all their files are back. Images that were already there are never touched.
- The folders the rename created are deleted when they are left empty.
- A file a better version replaced, or a fix of the [library check](/guide/library) sent to the S.O.K trash, comes back from the trash, as long as the trash was not emptied.

An undo **never replaces a file**. A file is left where it is, and listed in the message with the reason, when:

- it was **moved or deleted** since the rename;
- **another file has its old name** in the old folder.

Move or rename that file yourself, then click **Undo** again: the files already back are skipped.
