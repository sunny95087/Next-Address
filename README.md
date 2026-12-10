# Full-Stack Real Estate Portal (MERN Stack)

A complete full-stack Real Estate Portal built with **MongoDB, Express.js, React (Vite + Tailwind CSS), and Node.js**.

## Features Included
- **Authentication & RBAC:** JWT-based Login/Register with `user` and `admin` roles.
- **Property Listings (CRUD):** Create, view, and delete properties with price, location, BHK, type (`Apartment`, `Villa`, `Plot`, `Commercial`), and purpose (`Sale` / `Rent`).
- **Multi-Criteria Search & Filters:** Filter by city/keyword, purpose, property type, BHK, min/max price, and sorting (`newest`, `price_asc`, `price_desc`).
- **Favorite Properties:** Toggle saved/wishlist properties per user and view them in a dedicated Favorites tab.
- **Contact Owners (Inquiries):** Buyers can send inquiries to property owners; owners can view received leads in their dashboard.
- **Admin Panel:** View platform stats, approve/reject pending property listings, and manage/delete users.

---

## Quick Setup Guide

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local MongoDB Compass/Server or MongoDB Atlas URI)

### 2. Backend Setup
```bash
cd backend
npm install
# Create a .env file (or copy .env.example)
cp .env.example .env
# Start backend server (runs on http://localhost:5000)
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
# Start React Vite dev server (runs on http://localhost:5173)
npm run dev
```

### 4. Creating an Admin User
Register a user normally through the UI, then in MongoDB update that user's `role` field from `"user"` to `"admin"` (or call `POST /api/auth/register` with `"role": "admin"` for testing).
