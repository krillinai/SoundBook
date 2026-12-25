# SoundBook Guide

[Home](../README.md) · [Sound index](catalog.md) · [What does CC0 mean?](../README.md#what-does-cc0-mean) · [Sources](../SOURCES.md)

## Find a sound

Extract the whole repository and open `index.html`. Search and playback work offline. Selecting a creator opens the original source page online.

### Scene filters

**Featured** is a one-page selection of 30 sounds for common editing tasks. **Favorites** is your own saved list. All three tabs share the same filters.

Choose one or more scene tags to include sounds matching **any** selected scene. For example, **Transitions** and **Documents** include both swishes and paper sounds. A page turn that fits both appears only once. Narrow the results with a category, duration or search term. **All scenes** clears just the scene tags. **Reset filters** clears all filters without leaving the tab.

### Search examples

| What you need | Search | Narrow it down |
| --- | --- | --- |
| One keystroke | `keyboard` | Choose **Under 0.5 s** to compare three single keys. |
| A typing sequence | `keyboard` | Choose **Over 2 s** to find `K006`. |
| A page turning | `page flip` | Use **Play page** to compare four endings. |
| Traffic under a street scene | `traffic loop` | Listen to the middle, then check the loop point. |
| A familiar confirmation cue | `U10` | Search by ID to find the same file again. |

Search checks the ID, name, category, tags, original filename and creator. Every word must match the same sound. Combine a category with a duration filter, or reset the filters and switch to **All sounds** to start over.

## Compare and save

- Select a play button or small waveform to listen. Drag across the large waveform to seek. Previous and next follow the filtered list.
- **Play page** starts with the first sound on the current page and stops at the last. Star sounds to compare them under **Favorites**. Favorites stay in your browser.
- When browsing offline, select the file icon to open a WAV or right-click to save it. You can also drag the file from `selected/` into your editor. Archive the WAV alongside your edit so the project still works on another machine.

## Sync sound to picture

[W05](../selected/W05.wav) lasts about 0.42 seconds and peaks 104 ms after it starts. For a card sliding across the screen, start the swish roughly three frames before the fastest movement at 30 fps. Listen again with the voice-over.

The peak is a starting point. A page lifting and a page settling are two different actions. To emphasize the second, line up the end of the rustle with the moment the paper lies flat. Compare the scene with and without the effect.

## Selection and provenance

Screening compares frequency balance, active duration and short-term dynamics when a comparable sound exists. It also checks the edges of one-shots and the joins of loops. The selection includes editorial choices, not a full listening review. Always audition a loop in context.

The collection draws from 20 packs by 14 creators. Look up an ID in [catalog.json](../catalog.json) for the original filename, source page, download URL and checksums. See [What does CC0 mean?](../README.md#what-does-cc0-mean) for the scope of the dedication.

## Maintenance

Only maintainers need Node.js. From the repository root:

```sh
npm install
npm run build
node docs/generate.cjs
npm test
```

1. Check the creator's page and the license in the original package. Permission to use a sound in a finished video alone is not enough to redistribute the WAV. Keep the original package and license evidence.
2. Assign an unused ID. Add the WAV to `selected/` and update `catalog.json` and `SOURCES.md`. Check its scene tags in [collections.cjs](../collections.cjs), which also sets the Featured order. Preserve the channel count when converting to 48 kHz, 24-bit PCM WAV. Use English for labels, categories and search tags.
3. Rebuild `index.html` from the template, styles, playback code, icons and catalog. Regenerate the index, badges and preview waveforms. Check example links and counts, and refresh the desktop and mobile screenshots after UI changes.
4. Run the tests to verify file membership, IDs, source counts, waveform lengths, language and WAV checksums. Commit both the source files and generated output.

## Auteur compatibility

SoundBook was formerly named `media-packs`. The offline player reads only the main `catalog.json` and `selected/`. Private media is not distributed here. For older Auteur projects, point `AUTEUR_MEDIA_PACK` at the private media root with the original indexes and matching files. Those recordings are not covered by SoundBook's CC0 designation.

The legacy [music metadata](../music/metadata.json) lists track IDs and checksums, not playback paths. The original `music/index.json` belongs with the private files. The [legacy effects index](../audio/sfx/index.json) is separate from the 305-sound catalog.
