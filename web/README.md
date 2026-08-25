# Portfolio Management System — web front end

Frontend-only modernization of the CICS online inquiry transaction (`PINQ` / `INQONLN`).
There is no backend: every read goes through a typed client in `src/api` that resolves
JSON fixtures, so the same function signatures can later be pointed at a real service.

## Requirements

Node 22 (see `.nvmrc`).

## Scripts

| Script                 | Purpose                          |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Vite dev server                  |
| `npm run build`        | Typecheck + production build     |
| `npm run typecheck`    | `tsc -b`                         |
| `npm test`             | Vitest (jsdom + Testing Library) |
| `npm run lint`         | Oxlint                           |
| `npm run format`       | Prettier write                   |
| `npm run format:check` | Prettier check (also run in CI)  |

## Layout

- `src/api` — typed client, domain types and fixtures. `client.ts` is the only module that
  knows where data comes from; swapping fixtures for HTTP calls should not change callers.
- `src/components` — shared primitives (`AppShell`, `Button`, `Field`, `MessageBar`,
  `EmptyState`, `Spinner`, `PageHeader`, `FunctionKeyLegend`).
- `src/menu` — the three main-menu options and the function codes `INQONLN` dispatched on.
- `src/screens` — one component per legacy map.
- `src/session` — stand-in for the CICS sign-on state that `SECMGR` validated.
- `src/styles/tokens.css` — design tokens.

## Legacy mapping

| Legacy                | Web                       |
| --------------------- | ------------------------- |
| `MENMAP` main menu    | `/`                       |
| Option 1 → `INQPORT`  | `/positions`              |
| Option 2 → `INQHIST`  | `/history`                |
| Option 3 → `EXIT`     | `/exit`                   |
| Invalid function code | `NotFoundScreen`          |
| PF3                   | `Esc`                     |
| Enter on option field | Enter, or click an option |

The position and history screens are placeholders in this phase; navigation, option
validation and session lifecycle are complete.

## Open data-model questions

The legacy sources disagree on how positions and transactions are keyed
(`ACCOUNT-NO + FUND-ID` in the data dictionary vs `PORTFOLIO-ID + date + INVESTMENT-ID`
in the copybooks) and on transaction type codes (`BY`/`SL`/`FE` vs `BU`/`SL`/`TR`/`FE`).
The fixture client accepts either an account number or a portfolio id until this is
settled; the inquiry screens will need a decision before they are implemented.
