# Media Packs

The metadata layer for Auteur's music and sound-effect library.

This first version intentionally tracks indexes, tags, editorial profiles and
audio-analysis results, while keeping binary media outside Git. The local
workspace remains the source of truth for the files themselves:

```text
workspace/
├── Auteur/
├── Auteur-Workspace/
└── media-packs/
```

Auteur checks this pack for `music/index.json` and `audio/sfx/index.json`, then
falls back to the workspace when a binary is not present in the pack. This lets
you keep a large or personally licensed library local without changing the
timeline schema.

Set `AUTEUR_MEDIA_PACK` when the pack is stored elsewhere. If you later want to
distribute a subset of the library, add the selected binaries under
`music/inbox`, `music/library` or `audio/sfx/inbox` and keep them out of the
main repository unless their license permits redistribution.
