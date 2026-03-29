# Marmuf Lead Management System Setup Guide

This project is a Production-Ready Multi-Business Lead Management System built with React, Node.js/Express, and MySQL.

---

## 🛠 Prerequisites
- **Node.js** (v18+)
- **MySQL Server**
- **npm**

---

## 1. Database Configuration
1. Open your MySQL client (Workbench or CLI).
2. Run the SQL script found in `database/schema.sql` to create the database and `leads` table.
   - Database name: `marmuf`
   - User: `root`
   - Default Password: `Sharma1004ss!` (Change in `Backend/.env` if needed)

---

## 2. Backend Setup
1. Open a terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Verify the `.env` file credentials match your MySQL setup.
3. Start the server (development mode with nodemon):
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5000`*

---

## 3. Frontend Setup
1. Open a new terminal and navigate to the `Frontend/mine` directory:
   ```bash
   cd Frontend/mine
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The app will run on `http://localhost:5173` (or 5174)*

---

## 🔐 Admin Access
To access the Admin Dashboard:
1. Click the **Login** button in the top-right corner of the Landing Page.
2. Enter the following credentials:
   - **Email:** `admin@marmuf`
   - **Password:** `marmuf123`
3. You will be redirected to the **Master Dashboard** where you can view, filter, and manage leads for all 4 business domains.

---

## 🏛 Project Highlights
- **Dynamic Forms**: Submissions for Construction, Interior, Software, and Marketing each capture unique fields stored in a single `extra_data` JSON column.
- **Modern UI**: Clean "White & Light Blue" professional theme with glassmorphism and smooth animations.
- **Admin Tools**: Real-time auto-refresh (30s) for leads, CSV export, and detailed lead viewing.
- **Responsive**: Fully optimized for Mobile, Tablet, and Desktop views.
