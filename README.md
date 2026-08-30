# 📋 Task Management Application (Full Stack JavaScript)

Aplikasi manajemen tugas (*Task Management*) berbasis RESTful API dan Single Page Application (SPA). Aplikasi ini dibuat untuk memenuhi instruksi **Technical Test – Full Stack JavaScript Developer (Middle)** dengan isolasi data multi-user, autentikasi JWT, relasi database PostgreSQL via Sequelize ORM, dan antarmuka modern menggunakan React + Tailwind CSS.

---

## 🛠️ Tech Stack

### Backend
- **Runtime & Framework:** Node.js, Express.js
- **Database & ORM:** PostgreSQL, Sequelize ORM
- **Authentication & Security:** JSON Web Token (JWT), Bcrypt (Password Hashing), CORS

### Frontend
- **Framework & Tooling:** React (Vite)
- **Styling:** Tailwind CSS
- **Routing & State:** React Router DOM v6, React Context API
- **HTTP Client & Feedback:** Axios, SweetAlert2

---

## 📂 Struktur Direktori

```text
task-management-app/
├── backend/
│   ├── src/
│   │   ├── config/          # Konfigurasi Sequelize & koneksi DB
│   │   ├── controllers/     # Logika bisnis (Auth & Task)
│   │   ├── middlewares/     # JWT Verification Middleware
│   │   ├── models/          # Model Sequelize (User & Task)
│   │   ├── routes/          # Express API Endpoints
│   │   └── app.js           # Express Server & DB Sync
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios Interceptor Instance
│   │   ├── context/         # Auth State Management
│   │   ├── pages/           # Views (Login, Register, Dashboard)
│   │   ├── App.jsx          # Protected Routing
│   │   ├── index.css        # Tailwind directives
│   │   └── main.jsx
│   └── package.json
└── README.md


```bash
git clone <URL_REPOSITORY_ANDA>
cd task-management-app
```

```bash
cd backend
npm install
```

```bash
cp .env.example .env
```

# Isi dari .env
```bash
PORT=5000
DATABASE_URL=postgresql://postgres:postgrespassword@localhost:5432/taskdb
JWT_SECRET=supersecretjwtkey_123456
```

# jalankan aplikasi backend
```bash
npm run dev
```
===========================================================================================
# Install aplikasi frontend

```bash
cd frontend
npm install
```

```bash
npm run dev
```
