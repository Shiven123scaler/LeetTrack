# 🚀 LeetTrack — DSA Progress Tracker

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-11-FFCA28?logo=firebase&logoColor=white)](https://firebase.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Stop random grinding. Master DSA with strategic tracking.**

LeetTrack is a professional command center for your LeetCode journey. It goes beyond simple "solved" counts by tracking your **confidence levels**, **revision needs**, and **topic-wise mastery**.

---

## ✨ Features

- **📊 Comprehensive Dashboard** — Visualize your progress with difficulty breakdowns (Easy/Medium/Hard) and real-time topic coverage heatmaps.
- **🔐 Secure Authentication** — Personal accounts powered by Firebase Auth to keep your data private and synced.
- **📝 Detailed Problem Logging** — Log problems with titles, LeetCode URLs, difficulty, status, and your own personal revision notes.
- **🎯 Confidence Calibration** — Rate your mastery on a scale of 1–5 to track retention and identify what needs more practice.
- **🔍 Smart Filtering & Search** — Instantly find problems by name or filter through 20+ DSA topics to review specific concepts.
- **🔁 Revisit Workflow** — Explicitly mark shaky problems for a "Revisit" so they never slip through the cracks.

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://reactjs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Firebase](https://firebase.google.com/) (Authentication & Firestore NoSQL)
- **Routing:** [React Router 7](https://reactrouter.com/)
- **State Management:** Context API & Custom Hooks

---

## 📸 Screenshots

<div align="center">
  <p align="center">
    <strong>Dashboard Overview</strong><br>
    <i>Detailed stats and topic-wise progress tracking</i>
  </p>
  <img src="/assets/Screenshot 2026-04-21 at 21.05.11.png" alt="Dashboard" width="800">
  
  <br><br>
  
  <p align="center">
    <strong>Problem Management</strong><br>
    <i>Searchable log with difficulty and confidence badges</i>
  </p>
  <img src="/assets/Screenshot 2026-04-21 at 21.06.37.png" alt="Problem List" width="800">
</div>

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/leettrack.git
cd leettrack
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root and add your Firebase configuration:
```env
VITE_API_KEY=your_api_key
VITE_AUTH_DOMAIN=your_auth_domain
VITE_PROJECT_ID=your_project_id
VITE_APP_ID=your_app_id
```

### 4. Run Development Server
```bash
npm run dev
```

---

## 🏗️ Project Structure

```text
src/
├── components/   # Reusable UI (Cards, Badges, Forms)
├── context/      # AuthContext for global user state
├── hooks/        # Custom logic (useProblems, useStats)
├── pages/        # Main route views
├── services/     # Firebase / Firestore config
└── constants.js  # Global DSA topic list
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ by Shiven for the Batch 2029 React End-Term Project
</p>
