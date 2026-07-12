# Vj's Services 🛠️

A full-stack web application that connects clients with professional specialists across various fields.

## 👨‍💻 Developer
**Shahab** — 4th Semester BCS, COMSATS Abbottabad

## 🚀 Tech Stack

**Frontend:** React + Vite, Bootstrap 5, React Hook Form, Zod, Axios, React Router DOM  
**Backend:** PHP (XAMPP), MySQL  
**Tools:** phpMyAdmin, XAMPP Control Panel

## ✨ Features

- Browse specialists by profession (Doctor, Electrician, Plumber, Teacher, and more)
- Client registration and login
- Specialist registration with admin approval system
- Book a specialist with date, slot, and problem description
- Specialist dashboard to accept/reject bookings
- Admin portal to add, view, update, delete and approve specialists
- Dark/Light theme support

## 👥 User Roles

| Role | Access |
|------|--------|
| **Admin** | Full control — manage specialists, approve requests |
| **Specialist** | Dashboard — view and manage their bookings |
| **Client** | Browse specialists and make bookings |

## 📁 Project Structure

Vj-s-Services/
├── React Frontend (JSX, routing, context, API calls)
└── PHP Backend (REST endpoints, MySQL database)

## ⚙️ How to Run Locally

1. Clone the repo
2. Place PHP files inside `htdocs/vjs-services-backend/` in XAMPP
3. Import the database in phpMyAdmin (DB name: `vj's_services`)
4. Start Apache and MySQL in XAMPP
5. Run the React frontend with `npm install` then `npm run dev`
6. Open `http://localhost:5173`


