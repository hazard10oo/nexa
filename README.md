# Nexa - Business Management Platform

Nexa is a frontend-only SaaS dashboard for small teams to manage projects, tasks and clients. It is built as a portfolio piece with a focus on clean React architecture, a consistent design system and real interactions.

**Live demo:** https://nexa-nu-wheat.vercel.app

![Dashboard](./screenshots/dashboard.png)
![Projects](./screenshots/projects.png)

## Features

- Dashboard with live statistics, recent projects, task donut chart and recent activity, all calculated from real data
- Projects: card layout, status filter, create, edit, delete with confirmation, and a details page
- Tasks: filters by status, priority and project, quick status change, overdue highlighting, create, edit and delete
- Clients: loaded once from the DummyJSON API, plus local clients, with create, edit, delete and a details page
- Global search across projects, tasks and clients (Ctrl/Cmd + K)
- Notifications for overdue and upcoming deadlines
- Editable profile, data export and reset to demo data
- Form validation, toasts, loading, error and empty states
- Fully responsive layout with a mobile drawer navigation

## Tech stack

- React 19 with Vite
- Tailwind CSS v4
- React Router
- Lucide icons
- Fetch API with DummyJSON
- localStorage for persistence

## About the data

- Clients come from the DummyJSON `/users` endpoint on first load and are then stored locally.
- DummyJSON does not save write operations, so everything you add or edit is saved in your browser only (localStorage).
- Local and API clients are labelled in the clients table.

## Getting started

```bash
git clone https://github.com/hazard10oo/nexa.git
cd nexa
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/    reusable components (ui/ holds the design system pieces)
├── context/       shared data and toast providers
├── data/          seed data and constants
├── hooks/         useLocalStorage, useData, useToast
├── layouts/       dashboard layout
├── pages/         one file per route
├── services/      API calls
└── utils/         date and helper functions
```
