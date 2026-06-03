# Voyager (Project Management Tool)

A full-stack project management application built for teams, featuring 
role-based access control (manager vs. employee), a dynamic project and 
task dashboard, and live activity statistics.

**Built by a team of 5 as part of CS36000: Software Development at 
Purdue Fort Wayne.**

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Auth:** Custom OTP email authentication
- **Backend:** Firebase/Firestore (NoSQL)
- **Real-time:** Firestore live data sync


## My Contributions

### `components/Modal.tsx` (Global Modal Component)
- Reusable modal component adopted across all team members' 
  feature pages
- Click-outside dismissal via a split `onClick` / 
  `e.stopPropagation()` pattern, preventing accidental closes from 
  clicks inside the modal content

### `components/Navbar.tsx` (Global Navigation Component)
- Fully responsive navbar adopted across all pages in the 
  application, with hamburger menu for mobile with animated open/close 
  transitions.
- Role-aware rendering: displays "Manager" or "Employee" badge and 
  routes the logo click to the correct dashboard based on 
  `accountType` prop
- Profile dropdown with mouse-leave dismissal, profile photo 
  selection via index, and logout action integration

### `components/Overview.tsx` (Project Overview Component)
- Reusable progress bar component displaying task completion, 
  in-progress, and roadblocked percentages as a proportional 
  segmented bar
- Accepts optional `children` prop to support both project-level 
  and task-level overview layouts within one component

### `components/OverviewCard.tsx` (Project Card Component)
- Card variant of the Overview component used in dashboard grid 
  layouts, with hover scale animation and click navigation support
- Shared the same segmented progress bar logic, scoped to a 
  fixed-width card format for responsive grid display

### `hooks/dbQueries.tsx` (Firestore Data Access Layer)
- Full data access layer connecting all frontend views to 
  Firestore via async `DocumentReference` traversal
- Three query functions covering the full data hierarchy: 
  `getUserProjects`, `getProjectTasks`, and `getTaskEntries`
- Each function resolves a `keys` array of Firestore 
  `DocumentReference` objects into typed class instances (`project`, 
  `task`, `entry`), enabling consistent data shapes across all pages

### `app/home/manager/page.tsx` (Manager Dashboard)
- Manager-facing home page with live project and task 
  statistics: active project count, total in-progress tasks, and 
  total roadblocked tasks aggregated across all projects
- Fetches and correlates project and task data in parallel on mount, 
  storing as a 2D task array indexed to the projects array for 
  efficient per-project lookups

### `app/home/employee/page.tsx` (Employee Dashboard)
- Employee-facing home page scoped to assigned projects 
  and tasks, sharing the same data fetching pattern as the manager 
  dashboard with a reduced statistics panel appropriate to the role

### `app/login/verify.tsx` (Signin Page Helper functions)
- `verifyOTP()` uses Firestore DocumentReference to retrieve OTP requested to account upon sign in attempt, returns promise containing `success` boolean and `message` string for debugging and unexpected behaviour
- `verifyCode()` returns result of verifyOTP given the code typed in by the user on the signin page. 

### `app/login/page.tsx` (Signin Page)
- Sign in page with email field, upon clicking OTP code is sent to user to the user's email, transfer to proper homepage occurs once `verify` returns true

## Notes

- Full source code is in a private repository per course academic 
integrity policy. This repository contains my personal contributions 
and project documentation.