# TalentTrace: client

Web client for TalentTrace, an HR platform for managing candidates and employees: assessments, vacancies and meetings.

**Stack:** Angular 21, Angular Material, TypeScript. Server: [talentTrace-be](https://github.com/lobt2000/talentTrace-be)

- **Companies** add managers and employees, and accept managers who signed up on
  their own.
- **Managers** run vacancies with their hiring team, keep candidates with CVs and
  interview stages, and write performance reviews for employees.

## Run it

You need Node 22.13 or newer (20.19 also works for this project alone).

```bash
npm install
npm start
```

The app opens on <http://localhost:4200>. Requests to `/api` go to
`http://localhost:3000`, where the API runs by default; change
[proxy.json](proxy.json) for another address.

## Scripts

| Command                | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `npm start`            | Development server with the API proxy            |
| `npm run build`        | Production build in `dist/`                      |
| `npm test`             | Unit tests in Chrome, rerun on every change      |
| `npm run test:ci`      | Unit tests once, in headless Chrome              |
| `npm run lint`         | ESLint for the code and the templates            |
| `npm run prettier`     | Format `src/`                                    |

## Where things are

- `src/app/layout/company`, `src/app/layout/manager`: the pages of the two kinds
  of accounts, each behind its guard.
- `src/app/shared/components`: everything used by more than one page.
- `src/app/service`: the session, dialogs, the loader and breadcrumbs. The
  interceptors add the token, show the loader and report failed requests, so
  pages don't have to.
- `src/styles.scss`: the palette, as CSS variables. `src/assets/style` has the
  shared buttons, panels and grids.
- `src/assets/i18n/ua.json`: Ukrainian texts. The key is the English text, so
  English needs no file entries.

## Production

Serve `dist/talentTrace-fe` as static files, send unknown paths to `index.html`
and forward `/api` to the API on the same origin.

## Not built yet

These are shown as "Arriving soon" or explained on the page: the messenger,
comments, importing people from a file, and resetting a password by email.
