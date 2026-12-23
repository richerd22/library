# The Library - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    LIBRARY_REPORT=src/content LIBRARY_OUT=. STRICT=1 python3 src/build.py
    LIBRARY_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-libraries.json`, `*-records.json`, `*-themes.json`, `*-sampled.json`) become /libraries/, /records/, /themes/ and /sampled/, each also published as JSON.
The hub's sleeve player lives in `app.js` (six original cues, a loopable break) and `style.css` (`.lp`).
