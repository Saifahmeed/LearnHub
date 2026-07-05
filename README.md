# LearnHub 🎓

> A premium, portfolio-grade university course management system built with React + Vite + Framer Motion.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 **Auth** | Register (university email), email verification flow, login, logout, session persistence |
| 📚 **Course Catalog** | 52+ courses across 8 departments, live search, advanced filters |
| 🛒 **Enrollment Cart** | Add courses, schedule conflict detection, confirm enrollment |
| 📊 **Student Dashboard** | GPA tracker, degree progress, enrolled courses, drop courses |
| 📅 **Weekly Schedule** | Visual calendar grid of enrolled courses |
| 👤 **Profile & Transcript** | Student info, grades, cumulative GPA |
| 🔔 **Announcements** | Dismissible system alerts |
| 🎨 **Design** | Dark-mode, glassmorphism, Framer Motion animations, shimmer skeletons |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

---

## 🎯 Demo Account

Log in instantly with:
```
Email:    ahmed.hassan@alm.edu
Password: Demo@123
```

---

## 📁 Structure

```
src/
├── components/      # Navbar, CourseCard, CartSidebar, CourseDetailModal, Toast
├── data/            # mockCourses.js — 52 courses across 8 departments
├── features/
│   ├── auth/        # RegisterPage, LoginPage
│   ├── courses/     # CatalogPage (search + advanced filters)
│   ├── dashboard/   # DashboardPage
│   ├── schedule/    # SchedulePage (weekly calendar)
│   └── profile/     # ProfilePage + transcript
├── pages/           # LandingPage, NotFoundPage
├── store/           # authStore, courseStore, uiStore (Zustand)
└── styles/          # index.css — full design system
```

---

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Framer Motion** — page transitions, staggered card entrances, spring animations
- **Zustand** — lightweight state management
- **Lucide React** — icons
- **Vanilla CSS** — custom design system with CSS variables

---

## 📝 Notes

- All data is mock (no backend required)
- Session is stored in localStorage
- Email verification is simulated (click "Simulate Email Verification")
- University email domain: `@alm.edu` or `@university.edu`

---

Built for portfolio demonstration. 🚀
