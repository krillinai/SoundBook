<div align="center">

<h1><img src="docs/brand/soundbook.svg" width="363" alt="SoundBook"></h1>

**[Listen to SoundBook online](https://krillinai.github.io/SoundBook/)** · [Use offline](#quick-start)

Search 305 CC0 sound effects, compare waveforms and download the original WAVs.

<p>
  <a href="docs/catalog.md"><img src="docs/brand/sounds.svg" height="22" alt="305 sounds"></a>
  <a href="docs/catalog.md"><img src="docs/brand/categories.svg" height="22" alt="17 categories"></a>
  <a href="SOURCES.md"><img src="docs/brand/format.svg" height="22" alt="48 kHz, 24-bit WAV"></a>
</p>

[**Quick start**](#quick-start) · [CC0](#what-does-cc0-mean) · [Gallery](#sound-gallery) · [Index](docs/catalog.md) · [Guide](docs/guide.md)

</div>

## What does CC0 mean?

**CC0 (Creative Commons Zero)** is a public domain dedication. The person applying it gives up their copyright and related rights to the fullest extent the law allows. Where that waiver does not work, CC0 provides a fallback license.

**Can I use these sounds in a paid project?** Yes. You can copy, edit, mix, perform and redistribute the sounds, including in commercial work, without asking permission or paying royalties under CC0. For example, you can use a click in a client video or include a modified WAV in a game.

**Do I need to give credit?** No. CC0 does not require attribution. We keep [creator and source records](SOURCES.md) so you can check the original releases or credit the creators voluntarily.

**What is covered?** The 305 WAV files in [selected/](selected/) are listed as CC0 by their original publishers. This does not put SoundBook's code, icons, documentation or legacy media under CC0. CC0 does not clear other people's rights, such as privacy or publicity rights, or grant trademark or patent rights. It provides no warranty. Do not imply that a creator endorses your project.

[Official CC0 summary](https://creativecommons.org/publicdomain/zero/1.0/) · [Full legal text](https://creativecommons.org/publicdomain/zero/1.0/legalcode.en) · [Sources](SOURCES.md)

## Quick start

Choose **Code → Download ZIP** and extract the entire folder, or clone the latest version:

```sh
git clone --depth 1 https://github.com/krillinai/SoundBook.git
```

1. Double-click `index.html`. Keep `selected/` beside it. No installation or server is needed.
2. Open **Featured** for 30 picks, or stay in **All sounds** and choose a scene such as **Documents**. Search for `page flip` and press **Play page** to compare four versions. Star your favorites.
3. Find the ID you liked, such as `B004`, and drag [B004.wav](selected/B004.wav) from the `selected/` folder into your editor.

[![SoundBook desktop player with search, waveforms, sharing and favorites](docs/pages-1366.png)](https://krillinai.github.io/SoundBook/)

[Mobile view](docs/pages-390.png) · [Sharing](docs/guide.md#share-a-sound) · [Scene filters](docs/guide.md#scene-filters) · [Browse all 305 effects](docs/catalog.md)

## Sound gallery

[Interface](#interface-feedback) · [Devices](#typing-and-cameras) · [Transitions](#transitions-and-paper) · [Ambience](#ambience-and-weather) · [All 17 categories](docs/catalog.md)

Select a name or waveform to open the WAV file. Each waveform spans the full clip. Check the duration in the top right to compare lengths.

### Interface feedback

[Switch](selected/C18.wav) · [Bubble pop](selected/P05.wav) · [Confirmation](selected/U10.wav)

<p>
  <a href="selected/C18.wav"><img src="docs/previews/C18.svg" width="32%" alt="C18 Switch, 0.14 s"></a>
  <a href="selected/P05.wav"><img src="docs/previews/P05.svg" width="32%" alt="P05 Bubble pop, 0.06 s"></a>
  <a href="selected/U10.wav"><img src="docs/previews/U10.svg" width="32%" alt="U10 Confirmation, 0.29 s"></a>
</p>

### Typing and cameras

[Single key](selected/K023.wav) · [Typing](selected/K006.wav) · [Camera](selected/H001.wav)

<p>
  <a href="selected/K023.wav"><img src="docs/previews/K023.svg" width="32%" alt="K023 Single key, 0.25 s"></a>
  <a href="selected/K006.wav"><img src="docs/previews/K006.svg" width="32%" alt="K006 Typing, 5.38 s"></a>
  <a href="selected/H001.wav"><img src="docs/previews/H001.svg" width="32%" alt="H001 Camera, 0.48 s"></a>
</p>

### Transitions and paper

[Bamboo swish](selected/W05.wav) · [Page turn](selected/B004.wav) · [Paper tear](selected/F003.wav)

<p>
  <a href="selected/W05.wav"><img src="docs/previews/W05.svg" width="32%" alt="W05 Bamboo swish, 0.42 s"></a>
  <a href="selected/B004.wav"><img src="docs/previews/B004.svg" width="32%" alt="B004 Page turn, 1.09 s"></a>
  <a href="selected/F003.wav"><img src="docs/previews/F003.svg" width="32%" alt="F003 Paper tear, 0.50 s"></a>
</p>

### Ambience and weather

[Road traffic](selected/Y035.wav) · [Running water](selected/Y040.wav) · [Thunder](selected/Y093.wav)

<p>
  <a href="selected/Y035.wav"><img src="docs/previews/Y035.svg" width="32%" alt="Y035 Road traffic, 16.67 s"></a>
  <a href="selected/Y040.wav"><img src="docs/previews/Y040.svg" width="32%" alt="Y040 Running water, 6.37 s"></a>
  <a href="selected/Y093.wav"><img src="docs/previews/Y093.svg" width="32%" alt="Y093 Thunder, 5.26 s"></a>
</p>

## Choosing a sound

In a screen recording, someone types a command, presses Enter and waits for a result. Pick the moment the viewer needs to notice.

| What matters? | Try | Where to place it |
| --- | --- | --- |
| The command is being typed | [K006 Typing](selected/K006.wav) | Trim the recording to the typing animation. Stop when the text stops. |
| The user presses Enter | [K023 Single key](selected/K023.wav) | Match the key press. Leave the preceding typing silent. |
| The operation succeeded | [U10 Confirmation](selected/U10.wav) | Wait for the success state. A click alone does not mean the request succeeded. |

For a transition, try lining up the loudest part of [W05](selected/W05.wav) with the fastest part of the movement. Its peak falls about 104 ms into the sound, so start it three frames early at 30 fps. [More timing examples](docs/guide.md#sync-sound-to-picture)

## FAQ

**Can I download just one sound?** Yes. Choose a file in the [sound index](docs/catalog.md). The full set of WAV files is about 83.23 MiB.

**Why can I see waveforms but hear nothing?** The page embeds the waveforms and loads the WAV files on demand. Extract the whole folder and open `index.html` locally. The GitHub source view does not run the player.

**Why are there gaps in the IDs?** Retained clips keep their original IDs and paths. The collection reflects automated screening and editorial preferences. Not every clip has been individually auditioned.

## Project files

| Task | Start here |
| --- | --- |
| Browse by category and length | [Index](docs/catalog.md) · [WAV files](selected/) |
| Read tags, waveforms and checksums | [Catalog](catalog.json) |
| Edit the player | [Template](player.html.in) · [Styles](deck.css) · [Playback](deck.js) |
| Update the collection | [Maintenance](docs/guide.md#maintenance) · [Tests](verify.cjs) · [Build](build.cjs) · [Docs generator](docs/generate.cjs) |

[MotionBook](https://github.com/krillinai/MotionBook) · [Auteur compatibility](docs/guide.md#auteur-compatibility) · [Sources](SOURCES.md)
