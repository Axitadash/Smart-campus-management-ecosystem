# Smart Campus Management Ecosystem - Analytics & Admin Reports (Intern 4 & 5 Modules)

This repository contains the full-stack codebase developed from scratch for **Intern 4 (Analytics Dashboard)** and **Intern 5 (Admin & Reports)** as part of the Smart Campus Management Ecosystem.

---

## 🌟 Modules Built

### 1. Intern 4 – Analytics Dashboard Module
- **Placement Statistics**: Visualized placement rates, package distribution (ranges in LPA), department-wise average packages, and top recruiter partners using interactive **Chart.js** doughnut and bar charts.
- **Attendance Charts**: Campus-wide daily attendance trends (last 30 school days), department comparisons, and a warning roster list for deficit students.
- **Student Performance Analysis**: GPA spread distribution histograms and a GPA vs Attendance scatter plot correlation map to identify academic risk factors.

### 2. Intern 5 – Admin & Reports Module
- **Role Management**: Security control grid allowing administrators to inspect users, reassign roles (Admin, Teacher, Recruiter, Student), and fine-tune permission matrices dynamically.
- **Notifications**: Broadcast notice center permitting staff to dispatch notifications to specific roles or global public feeds.
- **PDF Report Generation**: Server-side document compilation using **PDFKit**. Generates professional, multi-page PDFs (Comprehensive, Placement, Attendance, Performance) with styled headers, footer bands, and grid tables.
- **Documentation**: Integrated API and setup documentation directly into the dashboard console.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite-based), Chart.js & `react-chartjs-2`, Lucide Icons, and modern glassmorphism styled with custom CSS.
- **Backend**: Node.js, Express, `mysql2` client driver, PDFKit document stream.
- **Database**: MySQL (configured with username `root` and password `Nirjara@123`).

---

## 📁 Project Directory Structure

```text
smart_campus_admin_analytics/
├── backend/
│   ├── routes/
│   │   ├── admin.js       # User list, role toggles, notifications
│   │   ├── analytics.js   # Aggregate SQL query endpoints for Chart.js
│   │   ├── auth.js        # Mock logins and permission loader
│   │   └── reports.js     # PDFKit server-side document builder
│   ├── .env               # Database connection settings
│   ├── db.js              # Connection pool & automatic database creation
│   ├── package.json       # Express, mysql2, pdfkit config
│   ├── seed.js            # Reset script & 1200+ attendance records seeder
│   └── server.js          # Main Express server entrypoint
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AdminPanel.jsx
    │   │   ├── AttendanceAnalytics.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── PerformanceAnalytics.jsx
    │   │   ├── PlacementAnalytics.jsx
    │   │   └── Reports.jsx
    │   ├── App.jsx        # Sidebar routing, logins, and alert states
    │   ├── index.css      # Rich glassmorphic dark theme variables & classes
    │   └── main.jsx       # Mount entrypoint
    ├── index.html
    ├── package.json       # React, Chart.js, Vite configurations
    └── vite.config.js     # Dev server proxying `/api` -> `5000`
```

---

## 🔌 API Route Specifications

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Authenticate user & load permissions | None |
| `GET` | `/api/analytics/placement` | Retrieve summaries, statuses & package spreads | None |
| `GET` | `/api/analytics/attendance` | Retrieve trends, averages, and deficit rosters | None |
| `GET` | `/api/analytics/performance` | Retrieve GPA histograms, averages & scatters | None |
| `GET` | `/api/admin/users` | List all system accounts and role connections | None |
| `PUT` | `/api/admin/users/:id/role` | Reassign role ID to specified user | None |
| `GET` | `/api/admin/roles` | Retrieve permission settings for roles | None |
| `PUT` | `/api/admin/roles/:id` | Update permission matrices for specified role | None |
| `GET` | `/api/admin/notifications` | List latest broadcast records | None |
| `POST` | `/api/admin/notifications` | Create & send notification broadcast | None |
| `GET` | `/api/reports/generate` | Compile and stream download of PDF report | `type` (comprehensive, placement, attendance, performance) |

---

## 🚀 Setup & Launch Instructions

### Prerequisites
Make sure **MySQL** is running locally.

### 1. Install & Seed Database
Reset and populate the database with over 1,200 mock records to display rich dashboards immediately:
```bash
cd backend
npm install
npm run seed
```

### 2. Start Backend Server
```bash
# inside backend/
npm run dev
```
The server will boot on [http://localhost:5000](http://localhost:5000).

### 3. Start Frontend Client
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
Vite will compile and launch the client portal on [http://localhost:3000](http://localhost:3000).

### 4. Credentials for Login
Choose one of the roles on the login screen or enter manually:
* **Admin**: `admin` / `admin123`
* **Teacher**: `teacher` / `teacher123`
* **Recruiter**: `recruiter` / `recruiter123`
* **Student**: `student` / `student123`
