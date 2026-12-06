# Woodstock Lodge 11

Public reference for the officers of Woodstock Masonic Lodge No. 11, Woodstock, New Brunswick. The site is plain HTML, CSS, and JavaScript. There is no build step and no analytics.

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

A quiz on one office uses the folder name as a query parameter, for example:

`https://sdbrewer360.github.io/Woodstock-Lodge-11/officers/quiz/?officer=senior-warden`

Each officer page links to that address with the text "Quiz me on this role".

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

Best scores are stored only in the browser under the localStorage key `woodstock-lodge-11-quiz-best`. The site does not send answers or scores anywhere.

## Add another section

The home page is a list of sections. Officers is the only one now. To add something such as events or education:

1. Create a folder at the repository root, for example `events/index.html`.
2. Copy the header, footer, and stylesheet link from `index.html`, and point the links up a level (`../`, `../css/site.css`, `../favicon.svg`).
3. Add another card to the section list in `index.html`.

## What belongs on this site

This is a public website. Publish officer duties, history, and practical tips only. Do not add ritual wording, signs, words, grips, or esoteric ceremony text.
