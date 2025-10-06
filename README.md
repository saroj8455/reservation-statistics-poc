# Reservation Statistics Overview (Angular + Node/Express + SQLite/Sequelize)

A responsive web application that visualizes reservation statistics (by **weekday** and **group size**) for a selected **restaurant (betriebId)** and **time period**. Built with **Angular 17** (frontend) and **Node.js/Express + Sequelize + SQLite** (backend).

---

## Tech Stack

- **Frontend:** Angular 17 (standalone), Chart.js via ng2-charts, optional Tailwind CSS
- **Backend:** Node 20, Express 4, Sequelize 6, SQLite3
- **Quality:** SonarQube

---

## Prerequisites

- Node.js ≥ 18 (recommended 20)
- npm ≥ 9
- (Optional) Docker for SonarQube

---

## Backend – Setup & Run

1. **Configure DB path**: Place your SQLite DB at `backend/data/reservations.sqlite` and set `.env`:

```env
PORT=4000
SQLITE_PATH=./data/reservations.sqlite
NODE_ENV=development
LOG_SQL=false
```

2. **Install dependencies**:

```bash
cd backend
npm install
```

3. **Run the server**:

```bash
npm start
```

The server runs at `http://localhost:4000`.

4. **API Endpoints**:

- `GET GET http://localhost:4000/health`: Get earliest reservation date
- `GET http://localhost:4000/api/stats/overview?betriebId={id}&startDate={YYYY-MM-DD}&endDate={YYYY-MM-DD}`: Get reservation stats for a restaurant and date range.
- `GET http://localhost:4000/api/stats/overview?betriebId=1&from=2025-09-07&to=2025-10-06`

## Frontend – Setup & Run

1. **Install dependencies**:

```bash
cd frontend
npm install
```

2. **Run the Angular app**:

```bash
npm start
```

The app runs at `http://localhost:4200`.
![alt text](image.png)

## Troubleshooting

**ng2-charts / Angular dependency conflict (ERESOLVE)**:

```bash
npm install ng2-charts@6 chart.js@^4 --force
# or
npm install ng2-charts@6 chart.js@^4 --legacy-peer-deps
```

- Using --force/--legacy-peer-deps bypasses peer checks and can hide real incompatibilities. Prefer the clean fix above.
