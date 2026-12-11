---
title: Getting started
description: Install S.O.K, take a tour of the interface and organize your first folder.
order: 1
---

S.O.K (Storage Organisation Kit) identifies your media files using online databases, then renames and moves them into a clean library that works with Plex, Jellyfin and Kodi.

## Installation

S.O.K is available for **Windows 10 and 11 (64-bit)**, **macOS on Apple Silicon** (M1 or later) and **Linux** (64-bit, Intel/AMD or ARM).

### Windows

1. Go to the [Download](/download) page and download the installer (`SOK_Setup_vX.Y.Z.exe`).
2. Run the installer. You can tick **Create a desktop shortcut** if you want one.
3. Launch **S.O.K** from the Start menu or from your desktop.

> Windows SmartScreen may show a warning the first time you run the installer. Click **More info**, then **Run anyway**.

### macOS

1. Go to the [Download](/download) page and download the disk image (`SOK_macOS_vX.Y.Z.dmg`).
2. Open the disk image and drag **S.O.K** onto the **Applications** folder.
3. Launch **S.O.K** from the Applications folder or from Launchpad.

> The first time you open S.O.K, macOS says it cannot verify the developer. Click **Done**, then open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to the S.O.K message. Confirm with your password. You only need to do this once.

### Linux

S.O.K comes as an AppImage: a single file that runs on most distributions, with nothing to install.

1. Go to the [Download](/download) page and download the AppImage for your processor:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) for most PCs.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) for ARM PCs.

   Not sure? Run `uname -m` in a terminal: it prints `x86_64` or `aarch64`.
2. Allow the file to run: right-click it in your file manager, open **Properties** and turn on **Allow executing file as program** (the wording depends on your desktop). In a terminal: `chmod +x SOK_Linux_*.AppImage`.
3. Double-click the file to launch **S.O.K**. It adds itself to your applications menu, so next time you can start it from there.

> The Intel/AMD version needs Ubuntu 22.04, Debian 12, Fedora 35 or a more recent distribution. The ARM version needs Ubuntu 24.04, Debian 13, Fedora 40 or more recent.

S.O.K works without any setup: the main databases (TMDB, TVDB) come with a built-in key. You only need an internet connection.

## The interface

At the top of the window, the navigation:

- the **S.O.K** cube goes back to the home page;
- **Movies**, **TV Shows**, **Music**, **Books** and **Games** open the page of each type. A small number next to a page tells how many files it has to sort;
- at the right, the shelves open the [Library](/guide/library), the clock the [History](/guide/history) and the gear the [Settings](/guide/settings).

On a Mac, the **View** menu opens the pages too: <kbd>Cmd</kbd>+<kbd>1</kbd> for the home page, <kbd>Cmd</kbd>+<kbd>2</kbd> to <kbd>Cmd</kbd>+<kbd>6</kbd> for the five types, <kbd>Cmd</kbd>+<kbd>Y</kbd> for the History.

Every page has the same layout: what there is to sort on the left, and at the right the **scene**, which shows the item selected (its poster or cover, what S.O.K found and where it will go).

### Home page

The home page says **Drop everything here.** Drop files or folders anywhere on the window, or click **Choose a folder** (<kbd>Cmd</kbd>+<kbd>O</kbd> on a Mac, <kbd>Ctrl</kbd>+<kbd>O</kbd> on Windows and Linux).

S.O.K sorts the files by type and sends each one to its page, which searches them right away. The home page then shows a line per type, with how many files are recognized and how many wait for you; **See** opens the page.

Some files have a type S.O.K can only guess, such as a disc image (a game or a video?) or a video among episodes (a bonus?). They are listed under the types, with the reason: choose their type and click **Add**.

At the right, **Your library** counts what your destination folders hold and says how its last check went; **See** opens the [Library](/guide/library). **Your disks** shows the space used and free on each disk of your computer. A band recalls your last rename, with **Undo this rename**.

### Sort all

When your files are recognized, **Sort all** puts away everything that is Ready, on every page, in one go. The shortcut works from any page: <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> on a Mac, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> on Windows and Linux.

The home page first lists what will be sorted, type by type: each goes to the destination folder of its type, and **Your disks** shows the room each disk will have left. Nothing moves before **Sort**. Only the Ready files are sorted: the ones waiting for your answer stay where they are, and a type without a destination folder stays too.

The sorting goes type by type, and you can go to another page meanwhile. At the end, each type is a rename of its own in the [History](/guide/history), which can be undone on its own; **See what waits** opens what still needs you.

## Your first organization

The quickest way to see S.O.K in action is a TV series:

1. Open **TV Shows**.
2. Drop the folder with your episodes on the window, or click **Choose a folder**. S.O.K groups the episodes by series and searches each series.
3. Click **Change folder** at the bottom and choose where your TV shows go. This is where your library will be built. You can also set it once for all in [Settings → Destinations](/guide/settings#destinations).
4. Check the new names in the list, then click **Sort the episodes** (<kbd>Cmd</kbd>+<kbd>R</kbd> on a Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> on Windows and Linux).

There is no confirmation: you can stop the rename with **Stop**, and undo it. At the end, the page says how many files were sorted, with **Open the folder** and **Undo the renaming**: the files go back exactly where they were.

> **Important:** by default, files are **moved**: they leave the source folder and go to the destination. Choose **Hard link** or **Copy** in [Settings → Behavior](/guide/settings#behavior) to keep the originals. You can undo a rename from the [History](/guide/history) page, as long as the files were not moved since.

## Next steps

- [TV shows](/guide/tv-shows): series, seasons and episodes
- [Movies](/guide/movies): rename a whole folder of movies at once
- [Music, books and games](/guide/music-books-games)
- [Library check](/guide/library): missing episodes, duplicates, names to fix
- [History and undo](/guide/history): put renamed files back
- [Settings](/guide/settings): destinations, file names, sources, theme and language
- [FAQ and troubleshooting](/guide/faq)
