# Pulse — Developer Productivity Dashboard

A production-quality, fully responsive Developer Productivity Dashboard built for the **Innovation Hacks Full Stack Development Internship**. This is a frontend-only implementation powered by realistic mock data — no backend, Firebase, or Supabase involved.

## Overview

Pulse gives a team a single place to see how work is moving: project progress, task status, weekly velocity, and team assignments — presented with the polish of a modern SaaS product (in the spirit of Linear, Notion, and Jira).

## Features

- **Dashboard** — key stat widgets (projects, tasks, completed, pending, overall progress %), a weekly productivity bar chart, a task status pie chart, and a preview of active projects.
- **Projects** — a searchable, filterable grid of project cards with progress bars, priority badges, due dates, status, and team avatars.
- **Tasks** — a sortable task table (task, project, priority, status, due date, assignee) with colored status/priority badges and combined search + filter.
- **Profile** — editable profile UI (name, role, bio, skills) with frontend-only state, plus active project count and completion rate.
- **Settings** — working dark mode toggle (persisted via `localStorage`), notification toggles, language selector, and an account section.
- **404 Page** — a branded not-found page with a way back to the dashboard.
- **Loading states** — shimmer skeleton loaders for stat cards, project cards, charts, and table rows.
- **Empty state** — illustrated "No projects found" / "No tasks found" state with a clear-filters action.
- **Error state** — reusable error component with a Retry action, wired to the mock data layer's simulated fetch.
- **Fully responsive** — tested down to mobile widths, with a collapsible sidebar (drawer) and hamburger menu.

## Tech Stack

- **React 19** + **Vite** — app shell and build tooling
- **Tailwind CSS** — utility-first styling with a custom design token system
- **JavaScript** (no TypeScript)
- **React Router v6** — client-side routing
- **Lucide React** — icon set
- **Recharts** — bar chart and pie chart
- **Framer Motion** — subtle page, card, and toggle animations

## Design System

| Token    | Hex       |
|----------|-----------|
| Primary  | `#2563EB` |
| Accent   | `#7C3AED` |
| Success  | `#10B981` |
| Warning  | `#F59E0B` |
| Danger   | `#EF4444` |

Typography pairs **Lexend** (display/headings) with **Inter** (body/UI text) and **JetBrains Mono** for data-dense or code-like content. Surfaces use rounded `2xl` cards, soft layered shadows, a glassmorphism navbar (`backdrop-blur` + translucent background), and a consistent spacing rhythm.

## Folder Structure

```
src/
  components/     Reusable UI: Navbar, Sidebar, ProjectCard, TaskTable, charts,
                   badges, skeleton loaders, empty/error states, etc.
  pages/           Route-level views: Dashboard, Projects, Tasks, Profile,
                   Settings, NotFound
  layouts/         DashboardLayout — sidebar + navbar + routed content shell
  hooks/           useLocalStorage, useDebounce
  context/         ThemeContext (dark mode), AppDataContext (mock async data
                   + loading/error/retry), GlobalSearchContext (navbar search)
  data/            mockData.js — projects, tasks, team members, chart data
  utils/           helpers.js — formatting, badge style maps, chart colors
  assets/          (reserved for static assets)
```

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

## Mock Data

All data lives in `src/data/mockData.js`:

- **8 projects** across AI, healthcare, EdTech, DevOps, design, and research
- **30 tasks** distributed across projects, priorities, and statuses
- **5 team members** with role and avatar color
- Weekly productivity series for the bar chart, derived task-status counts for the pie chart

`AppDataContext` wraps this data in a simulated async fetch (with a short delay) so the loading and error states behave the way they would against a real API — swap the `simulateFetch` calls for real `fetch()`/API calls when the backend is ready.

## Screenshots

_Add screenshots of the Dashboard, Projects, Tasks, Profile, and Settings pages here (light and dark mode) once the app is running locally._

- `docs/screenshots/dashboard-light.png`
- `docs/screenshots/dashboard-dark.png`
- `docs/screenshots/projects.png`
- `docs/screenshots/tasks.png`
- `docs/screenshots/profile.png`
- `docs/screenshots/settings.png`
- `docs/screenshots/mobile-sidebar.png`

## Future Enhancements

- Connect to a real backend (REST or GraphQL) and replace the mock data layer
- Authentication and per-user workspaces
- Drag-and-drop Kanban board view for tasks
- Real-time notifications via WebSockets
- CSV/PDF export for reports and task lists
- Role-based permissions (admin, manager, contributor)
- Project detail pages with activity timelines and comments
- Unit and integration tests (Vitest + React Testing Library)

## Notes

This is Phase 1 (frontend only) of the Developer Productivity Dashboard, built to spec for the Innovation Hacks internship brief: no backend, no Firebase, no Supabase, no TypeScript — mock data only, fully responsive, production-quality UI.
