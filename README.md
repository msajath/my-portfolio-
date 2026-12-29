# Portfolio of Mohamed Sajath

A website with a home page and one case study for each project. Every case study says what was measured and where the
project still breaks.

[PRD.md](PRD.md) explains who the site is for, the content rules and the design.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. The page updates by itself when you save a file.

## Change the content

| What | Where |
| --- | --- |
| Introduction, LinkedIn, email, resume, education | `src/content/site.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Skills | `src/content/skills.ts` |
| Colours and text sizes | `src/app/globals.css` |

- A link or section without a value stays hidden.
- For the resume, create a folder named `public` next to `src` and put the file in it, for example `public/resume.pdf`.
  Its path in `site.ts` is then `/resume.pdf`.
- This repository is public, and so is every old version of its files. Take your home address and phone number out of the
  resume before you add it.

## Add a project

1. Copy an entry in `src/content/projects.ts` and give it a new `slug`. Its page appears at `/projects/<slug>`.
2. Choose its place. The order in the file is the order on the site. The first project belongs to the bands at the top of
   the home page, the next four are shown with a figure, and the rest in short.
3. Leave out `results` until you have a figure for it. Figures are in `src/components/figures`.

TypeScript reports anything that is missing. A private project has no field for a link to its code.

## Check it

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium   # once
npm test
```

The tests open the finished build in a real browser, as a desktop and as a phone. They check that

- every page loads without errors and fits a screen that is 320 px wide,
- [axe](https://github.com/dequelabs/axe-core) finds no accessibility problems,
- every link inside the site works, and no private code is linked,
- the home page works without JavaScript and stands still for people who switched motion off.

GitHub runs the same checks on every push. See `.github/workflows/checks.yml`.

## Put it online

The site is made for [Vercel](https://vercel.com/new). Import this repository there. No settings are needed, because every
page is built ahead of time and there is no database or secret.

With your own domain, add the environment variable `NEXT_PUBLIC_SITE_URL`, for example `https://example.com`. Search
engines and link previews use it.

## Fonts

[Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk) and
[Literata](https://github.com/googlefonts/literata) are used under the SIL Open Font License. The licences are in
`src/fonts`.
