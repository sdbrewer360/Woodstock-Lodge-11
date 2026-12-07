# Woodstock Lodge 11

Public reference for the officers and working tools of Woodstock Masonic Lodge No. 11, Woodstock, New Brunswick. The site is plain HTML, CSS, and JavaScript. There is no build step and no analytics.

The pages use relative links so they work on this project site:

`https://sdbrewer360.github.io/Woodstock-Lodge-11/`

Do not start links with `/`. A root-absolute link would leave the project path and 404.

## Enable GitHub Pages

If the site is not already publishing:

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `main`. It uploads the site and deploys it with `actions/upload-pages-artifact` and `actions/deploy-pages`.

The first deployment can pause until a repository owner approves the `github-pages` environment. After a green run, the site is at the address above. Pushing to `main` publishes again.

## Stable URLs

Printed QR codes should use these addresses, including the trailing slash. Do not rename an officer folder after a code has been printed.

| Page | URL |
| --- | --- |
| Home | https://sdbrewer360.github.io/Woodstock-Lodge-11/ |
| Officers | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/ |
| Quiz | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/quiz/ |
| Worshipful Master | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/worshipful-master/ |
| Senior Warden | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/senior-warden/ |
| Junior Warden | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/junior-warden/ |
| Treasurer | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/treasurer/ |
| Secretary | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/secretary/ |
| Chaplain | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/chaplain/ |
| Senior Deacon | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/senior-deacon/ |
| Junior Deacon | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/junior-deacon/ |
| Senior Steward | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/senior-steward/ |
| Junior Steward | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/junior-steward/ |
| Director of Ceremonies | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/director-of-ceremonies/ |
| Inner Guard | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/inner-guard/ |
| Tyler | https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/tyler/ |
| Working Tools | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/ |
| Working Tools quiz | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/quiz/ |
| Twenty-Four-Inch Gauge | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/24-inch-gauge/ |
| Common Gavel | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/common-gavel/ |
| Square | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/square/ |
| Level | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/level/ |
| Plumb | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/plumb/ |
| Trowel | https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/trowel/ |

A quiz on one office uses the folder name as a query parameter, for example:

`https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/quiz/?officer=senior-warden`

Each officer page links to that address with the text "Quiz me on this role".

A quiz on one working tool uses the folder name the same way:

`https://sdbrewer360.github.io/Woodstock-Lodge-11/tools/quiz/?tool=24-inch-gauge`

Each tool page links to that address with the text "Quiz me on this tool". The tool folder names are already printed on QR codes. Do not rename them.

## Edit an officer page

Open `officers/<folder>/index.html` and edit the paragraphs and lists. Keep the wording to duties, history of the office, and practical tips.

The line `Source: Token Tuesday, <date>` is the visible source note. The officers index repeats the opening sentence of each page as the card summary. If you change that sentence, update the matching card in `officers/index.html` as well.

Leave the folder name as it is. That name is the public URL.

## Edit quiz questions

Questions live in [`officers/quiz.json`](officers/quiz.json). The quiz page loads that file, so a change is published on the next deploy. No JavaScript rebuild is required.

Each item has this shape:

```json
{
  "officer": "Senior Warden",
  "type": "single_choice",
  "question": "Question text.",
  "answers": [
    { "text": "One answer", "correct": false },
    { "text": "The right answer", "correct": true }
  ],
  "explanation": "Why the right answer is right."
}
```

- `officer` must match a name in `OFFICERS` at the top of `officers/quiz/quiz.js`.
- `type` is `single_choice` (exactly one `correct: true`) or `multi_choice` (more than one). Multi-choice questions show "Select all that apply."
- The page shuffles answers, and it shuffles which questions appear. A round is 10 questions, or fewer when that officer has fewer than 10 in the file.
- The explanation is shown after Submit, with a link to that officer's page.

To add an office later: add the name and folder slug to `OFFICERS` in `officers/quiz/quiz.js` (lodge order), add a card on `officers/index.html`, add a link in the quiz page's `<noscript>` list, and create `officers/<slug>/index.html`.

Best scores for the officer quiz are stored only in the browser under the localStorage key `woodstock-lodge-11-quiz-best`. The site does not send answers or scores anywhere.

## Edit a working tool page

Open `tools/<folder>/index.html` and edit the paragraphs and lists. Keep the wording to the publicly known symbolic meanings, history, and practical tips in Shawn Cox's Freemason Friday series. Do not add ritual wording.

The line `Source: Freemason Friday, <date>` is the visible source note. The tools index repeats the opening sentence of each page as the card summary. If you change that sentence, update the matching card in `tools/index.html` as well.

Leave the folder name as it is. Printed QR codes use that URL.

The tools are grouped by degree on `tools/index.html`: Entered Apprentice (Twenty-Four-Inch Gauge, Common Gavel), Fellowcraft (Square, Level, Plumb), and Master Mason (Trowel).

## Edit working tool quiz questions

Questions live in [`tools/quiz.json`](tools/quiz.json). The quiz page loads that file. Each item uses `tool` instead of `officer`, and also has `slug` and `degree`:

```json
{
  "tool": "Square",
  "slug": "square",
  "degree": "Fellowcraft",
  "type": "single_choice",
  "question": "Question text.",
  "answers": [
    { "text": "One answer", "correct": false },
    { "text": "The right answer", "correct": true }
  ],
  "explanation": "Why the right answer is right."
}
```

- `tool` is the name shown on the question. `slug` must match the folder name (`24-inch-gauge`, `common-gavel`, `square`, `level`, `plumb`, `trowel`).
- `type` is `single_choice` (exactly one `correct: true`) or `multi_choice` (more than one). Multi-choice questions show "Select all that apply."
- A round is up to 10 questions, or all of them when a tool has fewer than 10.
- The explanation is shown after Submit, with a link to that tool's page.
- The tools quiz keeps its own best score in localStorage under `woodstock-lodge-11-tools-quiz-best`. It does not share the officer quiz score.

The page reuses `officers/quiz/quiz.js`. `tools/quiz/index.html` sets `window.LODGE_QUIZ` so the script reads `tool`, `?tool=`, and the tools score key. Leave the officer quiz page without that setting.

## Add another section

The home page lists the sections. Officers and Working Tools are there now. To add something such as events or education:

1. Create a folder at the repository root, for example `events/index.html`.
2. Copy the header, footer, and stylesheet link from `index.html`, and point the links up a level (`../`, `../css/site.css`, `../favicon.svg`).
3. Add another card to the section list in `index.html`.

## What belongs on this site

This is a public website. Publish officer duties, history, and practical tips, and the publicly known symbolic meanings of the working tools. Do not add ritual wording, signs, words, grips, or esoteric ceremony text.
