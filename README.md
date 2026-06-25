# Client Project Tracker

A simple app for an agency to keep track of client projects: add them, edit them, delete them, see them all in one list. There's no backend — it just uses `test_data.json` as a starting point and saves changes in your browser's local storage.

> The original assignment instructions are in [REQUIREMENTS.md](REQUIREMENTS.md) and [SUBMISSION.md](SUBMISSION.md). My answers to the reflection questions are in [REFLECTION.md](REFLECTION.md).

## What I built it with

- **React + TypeScript + Vite** — quick to set up, and types help catch mistakes early.
- **Plain CSS** — no Tailwind or component library. The app is small enough that it didn't need one.
- **One custom hook for data** (`useProjects`) — no Redux or other state library. There's really only one kind of data here, so a hook was enough.
- **No router** — it's all one page.

## How to run it

```bash
npm install
npm run dev       # starts it at http://localhost:5173
npm run build     # builds it for production
npm run preview   # lets you try the production build locally
npm test          # runs the tests
```

You'll need Node 18 or newer.

## How it's organized

```
src/
  types.ts                 # what a "project" looks like
  data/projects.json       # the starting data
  hooks/useProjects.ts      # loading/creating/editing/deleting + saving to local storage
  utils/validation.ts       # form validation rules
  components/
    ProjectList.tsx         # the table (turns into cards on mobile)
    ProjectForm.tsx         # the add/edit popup
    ConfirmDialog.tsx       # "are you sure?" before deleting
    Toolbar.tsx              # search, filters, sorting, "New Project" button
    SummaryDashboard.tsx      # the counts at the top
    LoadingState.tsx / EmptyState.tsx / ErrorState.tsx
  App.tsx                    # ties it all together
```

## What it does

- **Lists projects** — client, project name, status, priority, due date, and description.
- **Add and edit** — same popup form for both.
- **Delete** — asks for confirmation first.
- **Validation** — client name, project name, status, and priority are required, and the due date can't be before the start date.
- **Handles loading, empty, and error states** — not just the happy path.
- **Extra stuff I added**: search, filter by status/priority, sorting, and a small dashboard showing how many projects are in each status.

## Things I assumed

- Since there's no backend, I save changes to local storage so they stick around after a refresh — but only on your own browser.
- New project IDs are just "highest existing ID + 1."
- The loading spinner is fake (a short delay) since there's no real server to wait on.
- The error state happens if the saved local storage data gets corrupted somehow — there's a "Retry" button that resets it back to the original data.
- Status and Priority are fixed dropdown options, not something you can type freely.

## AI tools

I used Claude (via Claude Code) to help build this — scaffolding the project, writing the components and the data hook, the validation logic, styling, and the tests, and to test the app in a real browser before I called it done. I read through and checked everything before keeping it.
