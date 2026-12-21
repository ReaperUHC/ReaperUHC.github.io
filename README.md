# Portfolio

My personal page: https://reaperuhc.github.io

Plain HTML, CSS and JavaScript, with no build step. To see it, run `python -m http.server` in this folder and open http://localhost:8000.

- `index.html`: the home page. One `<section class="project">` per project.
- `web-clue/`, `kairos/`, `chainlab/`, `last-breath/`, `codenames/`: one page per project.
- `style.css`: light and dark colours are at the top.
- `site.js`: the language and the videos, on every page.
- `script.js`: the Markov chain of the home page.

Each project has an icon, `images/icon-<project>.svg`, also used for its browser tab.

The pages load `style.css?v=5`, `site.js?v=5` and `script.js?v=5`. After a change in one of these files, raise the number in every page: browsers keep the old file for ten minutes otherwise.

## Languages

The pages are in French and English. Both texts are in the HTML, and `site.js` picks one from the last choice of the visitor or from the browser settings. Add `?lang=en` or `?lang=fr` to a link to choose for them.

- Paragraphs are written twice, with `lang="fr"` and `lang="en"`.
- Short texts are in French, with the English one in `data-en`. Image descriptions use `data-en-alt`.

The pictures and videos of The Last Breath and Codenames are not free to use: these games are not released.

The font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), under the SIL Open Font License (`fonts/OFL.txt`).
