# SoundBook Guide

[Home](../README.md) · [Sound index](catalog.md) · [What does CC0 mean?](../README.md#what-does-cc0-mean) · [Sources](../SOURCES.md)

## Find a sound

Extract the whole repository and open `index.html`. Search and playback work offline. Selecting a creator opens the original source page online.

### Scene filters

**Featured** is a one-page selection of 30 sounds for common editing tasks. **Favorites** is your own saved list. An optional local **Voice-over** tab compares three picks under one spoken line. All tabs share the same filters.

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

- Use the play button to start or stop a sound. Click or drag anywhere on its waveform to listen from that point. Press Escape to stop playback.
- **Play page** starts with the first sound on the current page and stops at the last. Star sounds to compare them under **Favorites**. Favorites stay in your browser.
- When browsing offline, select the file icon to open a WAV or right-click to save it. You can also drag the file from `selected/` into your editor. Archive the WAV alongside your edit so the project still works on another machine.

## Share a sound

Use the chain icon on any row. A check mark confirms the copy. If your browser blocks the clipboard, copy the selected URL instead. Offline copies use the public SoundBook address, never your local file path. For a local bookmark, append `#sound=B004` to your own `index.html` URL.

A sound link opens **All sounds** with the exact ID in search. It clears conflicting filters and stops playback. Reset filters to browse again. An unknown ID shows the full library and a message. Shared links contain neither favorites nor local narration.

## Compare with narration

On a local build with the optional demos, open `local.html#voice-over`. Play **Voice only**, then **With voice** on any row. Each click restarts the same 2.50 s line. The round play button, waveform, page playback and downloads still use the original effects.

| Cue | Try it on | Onset / peak / end | Preview gain |
| --- | --- | --- | --- |
| W05 Bamboo Swish | A cut, pan or change of topic | 10 / 104 / 280 ms | -2.87 dB |
| K023 Single Key | A word, label or detail appearing | 10 / 17 / 130 ms | -9.90 dB |
| X001 Bell | A result or milestone worth letting ring | 0 / 42 / 915 ms | -4.50 dB |

Onset and end are the first and last 5 ms windows within 30 dB of the loudest window. Times are relative to the effect file. All effects start at 0.76 s in the mix. The voice peaks at half scale throughout. Each effect targets -28 dBFS RMS in its loudest non-overlapping 50 ms block, capped at 16% peak amplitude. There is no ducking or normalization after summing.

**Screening, not a listening panel.** Among the 30 Featured files, comparing normalized envelopes and eight frequency bands flagged I03 and I05 as similar impacts (0.91 cosine similarity, not proof of duplication). A second impact added little to the short key cue. B004 takes about 155 ms to build and peaks at 420 ms; align it to a page turn separately. S004 and Y040 run past the sentence and compete with it for longer. In 20 ms windows where speech was active, their 300-4000 Hz energy came within 6 dB of speech or exceeded it for 480 and 420 ms respectively, versus zero windows for the three picks. This proxy cannot predict intelligibility or taste. Check the bell's high frequencies on your own speakers.

The four files in `preview/` are local listening demos, separate from the 305 CC0 effects. The original line is synthesized locally with macOS Samantha. To regenerate on a Mac with FFmpeg, run `npm run render:voice`, then `npm run build:local`. The local tests subtract the dry track from each mix and check that the residual matches the scaled original at the specified offset to within one 16-bit sample unit.

## Sync sound to picture

[W05](../selected/W05.wav) lasts about 0.42 seconds and peaks 104 ms after it starts. For a card sliding across the screen, start the swish roughly three frames before the fastest movement at 30 fps. Listen again with the voice-over.

The peak is a starting point. A page lifting and a page settling are two different actions. To emphasize the second, line up the end of the rustle with the moment the paper lies flat. Compare the scene with and without the effect.

## Selection and provenance

Screening compares frequency balance, active duration and short-term dynamics when a comparable sound exists. It also checks the edges of one-shots and the joins of loops. The selection includes editorial choices, not a full listening review. Always audition a loop in context.

The collection draws from 20 packs by 14 creators. Look up an ID in [catalog.json](../catalog.json) for the original filename, source page, download URL and checksums. See [What does CC0 mean?](../README.md#what-does-cc0-mean) for the scope of the dedication.

## Maintenance

Only maintainers need Node.js. From the repository root:

```sh
npm ci
npm run build
node docs/generate.cjs
npm test
```

1. Check the creator's page and the license in the original package. Permission to use a sound in a finished video alone is not enough to redistribute the WAV. Keep the original package and license evidence.
2. Assign an unused ID. Add the WAV to `selected/` and update `catalog.json` and `SOURCES.md`. Check its scene tags in [collections.cjs](../collections.cjs), which also sets the Featured order. Preserve the channel count when converting to 48 kHz, 24-bit PCM WAV. Use English for labels, categories and search tags.
3. Rebuild `index.html` from `player.html.in`, `deck.css`, `deck.js` (playback), `library.js` (search and filters), icons and catalog. The English interface also accepts Chinese search terms from the WAV metadata and search aliases. Regenerate the index, badges and preview waveforms. Check example links and counts, and refresh the desktop and mobile screenshots after UI changes.
4. Run the tests to verify file membership, IDs, source counts, waveform lengths, language and WAV checksums. Commit both the source files and generated output.

## Pages preflight

1. Run `npm run build` and `npm test` for the offline player. Public builds always omit Voice-over. Keep `local.html` and `preview/` local: the catalog's CC0 designation does not cover the rendered narration or mixes.
2. Run `npm run build:pages`. It regenerates only `dist/SoundBook/`, checks the 305 WAV hashes, 17 categories and 30 picks, and verifies the output contains only `index.html`, `.nojekyll` and `selected/`. This command does not deploy anything.
3. For a subpath check, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and visit `http://127.0.0.1:8080/SoundBook/#sound=Y093`. Check silent navigation, a bad ID, copy and manual fallback, playback, stopping, download and favorites. Check the GitHub source list and individual creator links.
4. Use only the **contents** of `dist/SoundBook/` as the Pages root. Do not upload the repository, the parent directory or the local player. After a separately authorized release, check the README link and a copied link on the public host. Earlier player versions ignore the sound fragment.

## Auteur compatibility

SoundBook was formerly named `media-packs`. The offline player uses the embedded catalog and `selected/`. Private media is not distributed here. For older Auteur projects, point `AUTEUR_MEDIA_PACK` at the private media root with the original indexes and matching files. Those recordings are not covered by SoundBook's CC0 designation.

The legacy [music metadata](../music/metadata.json) lists track IDs and checksums, not playback paths. The original `music/index.json` belongs with the private files. The [legacy effects index](../audio/sfx/index.json) is separate from the 305-sound catalog.
