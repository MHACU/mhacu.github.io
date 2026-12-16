# ACU — Engineering Hub

A static hub for first-year engineering at Ahram Canadian University: seven subjects,
their five study sections and Videos section, the real files inside them, and the exam timetable. No login, no
backend, no build step at serve time — GitHub Pages serves these files as they are.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The shell. One page, all screens are in-page routes. |
| `assets/app.css` | The whole look: paper-grey ground, ink text, one ochre accent. |
| `assets/app.js` | Router, screens, and the in-browser search over the catalogue. |
| `assets/poster.jpg` | Poster frame for the intro video. |
| `intro.mp4` | The two-minute tour, played inline from the home screen. |
| `catalogue.json` | **Generated.** Every subject, section and file, with real names, Drive ids and dates. |
| `data/timetable.json` | The exam schedule. Edited by hand, never generated. |

## What the catalogue holds

- The seven subject folders, `01 - Mechanics (BSE005n)` … `07 - Ethics (HUM001n)`.
- Six sections per subject: the five standardized ones (General Study, Questions &
  Practice, Final Exam, Assignments & Projects, References & Extra) plus Videos. A section
  with no files is still written, and the site shows it as `قيد الإعداد` instead of a link.
- Each file: Drive id, real name, type, modified date, view link, download link, preview
  URL. Files stay in Drive — the site carries the catalogue and the previews, and the
  large PDFs and videos open from the hub.

## Rules the site keeps

- Five study sections followed by Videos, in the same order for every subject.
- Only the approved author credit or mark may appear. Student ID, personal email and grades stay off the site.
- One current version per file where several exist; older ones fold under
  "previous versions". The generator only groups files on an explicit version marker and
  never guesses from upload time.
- Search runs in the browser against `catalogue.json`, and every result shows its path
  (Subject › Section › File).
- Home to a file is three selections: subject, section, file.
