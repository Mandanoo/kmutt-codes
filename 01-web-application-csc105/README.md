# CSC105 Web Application

This folder contains CSC105 web application coursework, from static HTML/CSS workshops through React frontends, Express APIs, database/ORM work, authentication, and larger mini-projects.

## Featured Web Projects

- SubSync - full-stack subscription tracking group project: [project repository](https://github.com/FreddieTheObserver/CSC105-G12-TeamSAFF-SubSync)
- Gumi & Go - CSC105 group web project: [project repository](https://github.com/FreddieTheObserver/CSC105-G12-TeamSAFF-Gumi-Go)
- CrisisTrade - Hackathon 2026 web project: [project repository](https://github.com/FreddieTheObserver/hackathon-crisistrade)

## Topic And Project Index

| Path | What It Contains | Main Logic |
| --- | --- | --- |
| `01-html/workshop1/` | Early static HTML page with CSS and image assets. | Builds a simple visual page using HTML structure, linked CSS, and local images. |
| `02-css/workshop2/` | CSS selector, ID/class, profile, and timetable practice. | Practices styling separate HTML pages with CSS files and image assets. |
| `05-react-basics/lab01-expense-tracker/` | React/Vite expense tracker lab. | Uses React components/state to represent expense-tracking UI logic. |
| `05-react-basics/my-expense-tracker/` | Additional React expense tracker practice. | Practice version of the expense tracker workflow. |
| `05-react-basics/practice/pet-adoption-starter/` | Starter pet adoption React app. | Incomplete practice app with a navbar and starter Vite/React structure. |
| `07-tailwind/lab02-profile/` | Profile project using React, Vite, and Tailwind. | Builds a styled profile page with Tailwind utility classes. |
| `08-forms-routing/lab03-csc-router-app/` | React Router lab. | Uses React Router-style page navigation and routed views. |
| `09-backend-intro/lab04-todo-api/` | Todo API lab. | Express/TypeScript API practice for todo-style records. |
| `09-backend-intro/pet-store-api/` | Pet store API project. | Express/TypeScript backend with controller, route, model, and service layers for pet data. |
| `10-database-orm/lab05-task-management/` | Task management backend with Prisma/SQLite. | CRUD-style API practice with database schema and generated Prisma files. |
| `10-database-orm/social-media-api/` | Social media backend with Prisma/SQLite. | API practice for user/social-media style records and database migrations. |
| `11-authentication/authn-authz-template/` | Authentication/authorization template. | Client/server template for auth-related CSC105 practice. |
| `mini-projects/petadopt/` | Completed pet adoption React mini-project. | Multi-section pet adoption site with reusable components, pages, and image assets. |
| `mini-projects/recipe-book/` | Recipe book React mini-project. | React app for recipe-style content and UI practice. |
| `mini-projects/subsync/` | Full-stack subscription tracking project. | Client/server app for subscription records, categories, billing cycles, split-pay, and monthly cost logic. |
| `mini-projects/subsync-draft/` | Early SubSync HTML/draft material. | HTML mockups and draft subscription utility logic kept separate from the completed project. |
| `mini-projects/task-manager/` | Task manager React mini-project. | React task-management UI practice. |

## How To Run Projects

Run commands from inside the specific project folder:

```bash
npm install
npm run dev
```

Backend projects may also require local `.env` values and SQLite/Prisma setup. Local `.env`, `dev.db`, `node_modules/`, and `dist/` files are ignored by the root `.gitignore`.
