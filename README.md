# bekzod.dev

Personal site of Bekzod Temirov, senior frontend engineer. One page in Uzbek, Russian and English.

React 19, TypeScript, Vite, CSS Modules. No UI kit, no state library, no server.

## Commands

| Command            | What it does                                                   |
| ------------------ | -------------------------------------------------------------- |
| `npm run dev`      | Starts the site on http://localhost:5173                       |
| `npm run check`    | Formatting, lint, FSD rules, types, unit tests and build       |
| `npm run test:e2e` | Browser tests against the built site, on a desktop and a phone |
| `npm run format`   | Formats every file                                             |

## Structure

The code follows [Feature-Sliced Design](https://feature-sliced.design). A layer may import only from the layers below it, and only through a slice's `index.ts`. [Steiger](https://github.com/feature-sliced/steiger) checks both in CI.

```
src/
  app/        entry point, global styles
  pages/      home
  widgets/    header, hero, work, app-showcase, about, xonobod, contact
  features/   switch-language, send-request
  entities/   project, mobile-app
  shared/     config, i18n, lib, ui
```

## Changing things

- **Text.** Every slice keeps its own in `i18n/copy.ts`. A translation missing in one language does not compile.
- **Projects and apps.** Order lives in `project-id.ts` and `mobile-app-id.ts`; names, links and pictures sit next to them.
- **Phone and email.** `src/shared/config/contact.ts`.

## Delivery

Every push to `main` and every pull request runs the checks in GitHub Actions. Vercel builds a preview for each pull request. A push to `main` reaches https://bekzod.dev only after the `check` job passes; until then the previous version stays live.
