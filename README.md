# hamannpark.com

The Hamann Park Neighborhood Association website, built with [Astro](https://astro.build).

## Run it on your computer

```sh
npm install     # first time only
npm run dev     # then open http://localhost:4321
```

## Common edits

| To change… | Edit this file |
|---|---|
| Add an **Updates** post | Add a new `.md` file in `src/content/posts/` (copy an existing one) |
| Add an **event** (also drives the homepage countdown) | `src/data/events.ts` |
| Board / **People** | `src/data/people.ts` (photos go in `public/images/`) |
| Email, Facebook, mailing address | `src/data/site.ts` |
| Any page's text | `src/pages/` |
| Colors and fonts | `src/styles/global.css` |

Events move from "Upcoming" to "Past" automatically once their date passes.

## Notes

- The membership form sends through Formspree. Put the form ID in `src/data/site.ts` (`formspreeId`). Submissions are emailed to the address on the Formspree account.
- The site is hosted on GitHub Pages. Pushing to `main` rebuilds and publishes it automatically (see `.github/workflows/deploy.yml`).
- Post URLs match the old WordPress addresses (e.g. `/2025/10/13/driveway-gathering/`), so old links keep working.
