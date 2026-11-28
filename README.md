# connorclements.github.io

Personal portfolio built with Vue 3, Vite and Tailwind CSS v4, with light and dark themes.

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Editing content

All copy (experience, projects, stack, contact details) lives in
`src/data/profile.js`. Components in `src/components/` only handle layout.

## Contact form

The form posts to [Formspree](https://formspree.io). Create a form there, then
add its ID (e.g. `xyzabcd`) as a repository **variable** named `FORMSPREE_ID`
(Settings → Secrets and variables → Actions → Variables). Locally, put
`VITE_FORMSPREE_ID=xyzabcd` in `.env.local`.

Without an ID the form falls back to opening a pre-filled email.

## Deploying

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every
push to `main`. In the repo settings set **Pages → Source** to **GitHub Actions**.

## Archive

`archive/` holds the original IT Career Switch course projects. They're no
longer deployed because their third-party API keys have expired.

## Colours & themes

The palette ([coolors](https://coolors.co/palette/264653-2a9d8f-e9c46a-f4a261-e76f51))
and the neutral colour roles (`page`, `surface`, `ink`, `body`, `line`…) are
defined at the top of `src/style.css`. Dark mode redefines those roles under
`.dark`, so components rarely need `dark:` classes. The theme follows the
visitor's system setting until they use the toggle in the nav.
