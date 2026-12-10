# 🏡 Next-Address (EstateHub) — Full-Stack Real Estate Portal

A modern, full-stack MERN PropTech platform connecting property owners directly with buyers and tenants—eliminating brokerage middlemen. Built with interactive map discovery, automated address geocoding, a live EMI calculator, tour scheduling, and an administrative moderation & deal-tracking panel.

🔗 **GitHub Repository:** [sunny95087/Next-Address](https://github.com/sunny95087/Next-Address)

---

## ✨ Key Features

### 🔍 Buyer & Tenant Experience
* **Smart Search & Multi-Criteria Filtering:** Filter listings by city, locality, landmark, purpose (`Sale` / `Rent`), property category (`Apartment`, `Villa`, `Plot`, `Commercial`), BHK configuration, budget range, and price/date sorting with server-side pagination.
* **Interactive Grid & Map Discovery:** Switch seamlessly between a card grid view (with automatic `₹/sq.ft` calculation) and an interactive map view powered by Leaflet & OpenStreetMap.
* **Interactive Home Loan EMI Calculator:** Real-time sliders on `Sale` property pages to calculate monthly EMI based on down payment percentage, interest rate, and loan tenure.
* **Favorites & Side-by-Side Comparison:** Save shortlisted homes and compare key specifications, pricing, and area side by side.
* **Direct Owner Inquiries & Tour Scheduling:** Contact owners directly with optional preferred visit dates and times, and track tour confirmation status from the user dashboard.

### 🏢 Property Owner Workflow
* **Real-Time Live Listing Preview:** Preview how a property card will appear to buyers in real time while filling out the listing form.
* **Automatic Backend Geocoding:** Enter only the `City` and `Locality`—the backend automatically fetches accurate latitude and longitude coordinates via the OpenStreetMap Nominatim API.
* **Full CRUD Dashboard:** Manage posted listings (create, edit price/details via modal, and delete with inline confirmation) and accept or decline buyer visit requests.

### 🛡️ Admin Moderation & Security
* **Admin Control Panel:** Approve or reject newly submitted properties, monitor all buyer-owner inquiries, mark deals as **Sold / Rented**, and manage registered user accounts.
* **Production-Hardened Backend:** Secured with `Helmet` HTTP headers, strict `CORS` origin policies, JWT authentication, `bcryptjs` password hashing, and `express-rate-limit` brute-force protection on authentication routes.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), React Router DOM, Tailwind CSS, Lucide Icons, Leaflet / React-Leaflet, React Hot Toast, Axios |
| **Backend** | Node.js, Express.js, Mongoose ODM, JSON Web Tokens (JWT), Bcryptjs, Helmet, Express Rate Limit |
| **Database** | MongoDB |
| **External APIs** | OpenStreetMap Nominatim API (Auto-Geocoding), Unsplash (Property Media) |

---

## 📁 Project Structure

```text
real-estate-portal/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT verification & admin role guard
│   ├── models/
│   │   ├── User.js                # User schema (roles & saved favorites)
│   │   ├── Property.js            # Property schema (geo-coordinates & status)
│   │   └── Inquiry.js             # Buyer inquiries & tour scheduling schema
│   ├── routes/
│   │   ├── auth.js                # Register, login & profile endpoints
│   │   ├── properties.js          # Filter, pagination, auto-geocode & full CRUD
│   │   ├── favorites.js           # Toggle & retrieve saved properties
│   │   ├── inquiries.js           # Send inquiries & manage visit statuses
│   │   └── admin.js               # Stats, listing moderation & deal closure
│   ├── .env.example               # Environment variable template
│   ├── seed.js                    # Database seeder with geo-tagged listings
│   └── server.js                  # Express app, security middleware & DB connection
├── frontend/
│   ├── src/
│   │   ├── components/            # Navbar, Footer, PropertyCard, PropertyMap
│   │   ├── context/               # AuthContext (JWT session & favorites state)
│   │   ├── pages/                 # Home, PropertyDetails, AddProperty, Dashboard,
│   │   │                          # Favorites, AdminPanel, Login, Register, NotFound
│   │   ├── api.js                 # Axios instance with Bearer token interceptor
│   │   ├── App.jsx                # Route definitions & protected route wrappers
│   │   └── index.css              # Tailwind CSS & typography configuration
│   └── index.html
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18 or higher recommended — required for built-in `fetch` geocoding)
* **MongoDB** (Local MongoDB Community Server or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone [https://github.com/sunny95087/Next-Address.git](https://github.com/sunny95087/Next-Address.git)
cd Next-Address
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/realestate_portal
JWT_SECRET=super_secret_jwt_key_change_in_production
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser.

---

## 🌱 Seeding Sample Data (Optional)

1. Register an account through the web UI (`http://localhost:5173/register`).
2. *(Optional)* Promote that user to `admin` in MongoDB (`role: "admin"`) to access `/admin`.
3. Run the seeder script inside `backend/` to populate geo-tagged properties across major Indian cities:
   ```bash
   cd backend
   node seed.js
   ```

---

## 🔌 Core API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new buyer/owner account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/properties` | Public | Fetch approved listings with filters, sorting & pagination |
| `POST` | `/api/properties` | Protected | Create a new property with automatic geocoding |
| `PUT` | `/api/properties/:id` | Owner / Admin | Update property details & re-geocode if address changes |
| `DELETE` | `/api/properties/:id` | Owner / Admin | Delete a property listing |
| `POST` | `/api/favorites/toggle/:id` | Protected | Add or remove a property from saved favorites |
| `POST` | `/api/inquiries` | Protected | Send an inquiry and optionally request a property tour |
| `PATCH` | `/api/inquiries/:id/visit` | Owner | Confirm or decline a scheduled property visit |
| `GET` | `/api/admin/stats` | Admin | Retrieve platform-wide user, listing & deal metrics |
| `PATCH` | `/api/admin/properties/:id/status` | Admin | Approve, reject, or mark a property as sold/rented |

---

## 📄 License

This project was developed for educational and portfolio demonstration purposes.