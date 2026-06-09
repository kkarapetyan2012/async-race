# Async Race

## Score

370 / 400

## Deployment

Frontend Deployment:

https://async-race-typescript-react.netlify.app/

## Project Description

Async Race is a Single Page Application built with React, TypeScript, Redux Toolkit, React Router, and Vite.

The application allows users to manage a collection of cars, run races, control car engines, and track race winners using the provided backend API.

## Tech Stack

* React
* TypeScript
* Redux Toolkit
* React Router
* Vite
* CSS
* ESLint (Airbnb)
* Prettier

## Local Setup

### Install dependencies

```bash
npm install
```

### Start backend server

```bash
npm run server
```

Backend URL:

```text
http://localhost:3000
```

### Start frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### Build project

```bash
npm run build
```

## Features

### Garage View

* Create cars
* Update cars
* Delete cars
* Delete winners together with cars
* Generate 100 random cars
* Select car for editing
* Car color customization
* Garage pagination (7 cars per page)
* Empty garage handling
* Empty page handling

### Race

* Start engine animation
* Stop engine animation
* Race all cars on current page
* Reset race
* Winner banner
* Winner saving
* Winner statistics update
* Best time tracking
* Race state handling
* Action restrictions during race

### Winners View

* Winners table
* Sorting by wins
* Sorting by best time
* Pagination (10 winners per page)
* Unique winners list
* Best race result tracking

### Code Quality

* Strict TypeScript
* Redux Toolkit state management
* React Router navigation
* Custom hooks
* Reusable components
* Modular architecture
* Path aliases (`@`)
* Barrel exports (`index.ts`)
* Prettier configuration
* ESLint configuration

## Folder Structure

```text
src/
├── api/
├── assets/
├── components/
├── constants/
├── helpers/
├── hooks/
├── pages/
├── state/
├── types/
└── main.tsx
```

## Scripts

```bash
npm run dev
```

Starts frontend development server.

```bash
npm run server
```

Starts local backend server.

```bash
npm run build
```

Creates production build.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run format
```

Formats source code using Prettier.

```bash
npm run ci:format
```

Checks formatting using Prettier.

# Checklist

## UI Deployment

* Implemented deployment using Netlify

## Requirements to Commits and Repository

* Checklist included in README.md
* Score calculation included
* UI deployment link included

## Basic Structure (80 points)

* Implemented Two Views (10 points)
* Implemented Garage View Content (30 points)
* Implemented Winners View Content (10 points)
* Implemented Persistent State (30 points)

Score: 80 / 80

## Garage View (90 points)

* Implemented Car Creation And Editing Panel. CRUD Operations (20 points)
* Implemented Color Selection (10 points)
* Implemented Random Car Creation (20 points)
* Implemented Car Management Buttons (10 points)
* Implemented Pagination (10 points)
* Implemented Empty Garage handling (10 points)
* Implemented Empty Garage Page handling (10 points)

Score: 90 / 90

## Winners View (50 points)

* Implemented Display Winners (15 points)
* Implemented Pagination for Winners (10 points)
* Implemented Winners Table (15 points)
* Implemented Sorting Functionality (10 points)

Score: 50 / 50

## Race (170 points)

* Implemented Start Engine Animation (20 points)
* Implemented Stop Engine Animation (20 points)
* Implemented Responsive Animation (30 points)
* Implemented Start Race Button (10 points)
* Implemented Reset Race Button (15 points)
* Implemented Winner Announcement (5 points)
* Implemented Button States (20 points)
* Implemented Actions during the race (50 points)

Score: 170 / 170

## Prettier and ESLint Configuration (10 points)

* Implemented Prettier Setup (5 points)
* Implemented ESLint Configuration (5 points)

Score: 10 / 10

## Overall Code Quality

* Modular architecture
* Custom hooks
* Reusable components
* TypeScript strict mode
* Redux Toolkit
* Path aliases
* Barrel exports
* Helper functions
* Readable code structure

Estimated bonus score: 70 / 100

## Self Assessment

Total estimated score:

**370 / 400**

## Notes

The deployed version contains the frontend only.

The backend is not deployed and should be started locally:

```bash
npm run server
```

Backend URL:

```text
http://localhost:3000
```
