# PetPal 🐾

A full-stack pet adoption & shop platform built with React + Express + MongoDB.

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6, Axios |
| Backend  | Node.js, Express 5, MongoDB, Mongoose, JWT (cookie) |
| Email    | Nodemailer (Brevo SMTP) |

---

## Project Structure

```
petpal/
├── backend/          # Express API
│   ├── config/       # DB + email config
│   ├── controllers/  # Route handlers
│   ├── middleware/   # JWT auth, admin auth
│   ├── models/       # Mongoose schemas
│   ├── routes/       # Express routers
│   ├── seed.js       # Database seeder
│   └── server.js     # Entry point
│
└── frontend/         # React app
    └── src/
        ├── api/      # All Axios calls (index.js)
        ├── components/
        │   ├── auth/    # ProtectedRoute
        │   └── layout/  # Navbar, Sidebar, Footer, UserLayout
        ├── context/  # AuthContext (user, role, cart count)
        ├── data/     # staticData.js (fallback data)
        ├── pages/
        │   ├── auth/    # Login, Register, VerifyOtp, Forgot/Reset
        │   ├── admin/   # Full admin panel (6 pages)
        │   └── ...      # All user-facing pages
        └── utils/    # toast.js
```

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`) **or** a MongoDB Atlas URI

### 2. Backend setup

```bash
cd backend
npm install

# Edit .env — set your MONGO_URI and JWT_SECRET
# The defaults work for local MongoDB

npm run seed    # Creates admin user + sample pets & products
npm run dev     # Starts on http://localhost:4000
```

Default admin credentials created by seed:
- **Email:** `admin@petpal.com`
- **Password:** `admin123`

Custom credentials:
```bash
ADMIN_EMAIL=you@example.com ADMIN_PASS=yourpass node seed.js
```

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev     # Starts on http://localhost:5173
```

---

## API Endpoints

### Auth  `/api/auth`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/register` | — | Register new user |
| POST | `/login` | — | Login, sets JWT cookie |
| POST | `/logout` | — | Clear cookie |
| GET  | `/is-auth` | ✓ | Check session |
| POST | `/send-verify-otp` | ✓ | Send email OTP |
| POST | `/verify-account` | ✓ | Verify with OTP |
| POST | `/send-reset-otp` | — | Password reset OTP |
| POST | `/reset-password` | — | Reset with OTP |

### User  `/api/user`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET  | `/data` | ✓ | Get current user |
| PUT  | `/update` | ✓ | Update profile |
| PUT  | `/change-password` | ✓ | Change password |

### Pets  `/api/pets`
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET    | `/` | — | List all (filter, search, sort, page) |
| GET    | `/mine` | ✓ | My listings |
| GET    | `/:id` | — | Single pet |
| POST   | `/` | ✓ | Create listing |
| PUT    | `/:id` | ✓ | Update (owner only) |
| DELETE | `/:id` | ✓ | Delete (owner only) |

### Products, Stores, Cart, Orders
Same REST pattern — see `backend/routes/` for full details.

### Admin  `/api/admin`  *(role: admin required)*
| Method | Path | Description |
|--------|------|-------------|
| GET  | `/stats` | Platform stats (users, pets, revenue…) |
| GET  | `/users` | All users (search, page) |
| PUT  | `/users/:id/role` | Change role |
| DELETE | `/users/:id` | Delete user |
| GET  | `/pets` | All pets (search, page) |
| PUT  | `/pets/:id/toggle` | Toggle availability |
| DELETE | `/pets/:id` | Delete pet |
| GET  | `/products` | All products (search, page) |
| PUT  | `/products/:id/toggle` | Toggle active |
| DELETE | `/products/:id` | Delete product |
| GET  | `/stores` | All stores |
| PUT  | `/stores/:id/approve` | Approve store + upgrade owner role |
| DELETE | `/stores/:id` | Delete store + downgrade owner |
| GET  | `/orders` | All orders (filter by status, page) |
| PUT  | `/orders/:id/status` | Update order status |

---

## User Roles

| Role | Access |
|------|--------|
| `user` | Browse, cart, orders, can request a store |
| `storeuser` | Everything + manage own store, add pet/product listings |
| `admin` | Full admin panel at `/admin` |

---

## Environment Variables

### Backend `.env`
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/petpal
JWT_SECRET=your_super_secret_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
SMTP_USER=your_brevo_smtp_user
SMTP_PASS=your_brevo_smtp_pass
SENDER_EMAIL=noreply@petpal.com
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:4000
```

---

## Pages

| Route | Page | Auth |
|-------|------|------|
| `/` | Home | Public |
| `/pet` | Browse pets | Public |
| `/pet/:id` | Pet details | Public |
| `/products` | Shop products | Public |
| `/products/:id` | Product details | Public |
| `/all-stores` | All stores | Public |
| `/store/:id` | Store page | Public |
| `/blog` | All articles | Public |
| `/blog/:id` | Blog post | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/verify-otp` | Verify email | Public |
| `/forgot-password` | Forgot password | Public |
| `/reset-password` | Reset password | Public |
| `/dashboard` | User dashboard | ✓ |
| `/cart` | Shopping cart | ✓ |
| `/orders` | Order history | ✓ |
| `/profile` | Edit profile | ✓ |
| `/notifications` | Notifications | ✓ |
| `/open-store` | Request a store | ✓ user |
| `/my-store` | Manage store | ✓ storeuser |
| `/add-product` | Add pet/product | ✓ storeuser |
| `/admin` | Admin dashboard | ✓ admin |
| `/admin/users` | Manage users | ✓ admin |
| `/admin/pets` | Manage pets | ✓ admin |
| `/admin/products` | Manage products | ✓ admin |
| `/admin/stores` | Manage stores | ✓ admin |
| `/admin/orders` | Manage orders | ✓ admin |
