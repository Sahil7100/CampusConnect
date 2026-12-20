# CampusConnect

A full-stack campus **Lost & Found** management platform built with Node.js (ES Modules), Express 5, MongoDB, WebSockets, and React 19 + Vite. CampusConnect gives students and campus administrators a single real-time portal to report misplaced belongings, catalog found items, verify ownership claims, and coordinate safe returns.

---

## Core Capabilities

| Role | Capabilities |
| :--- | :--- |
| **Students** | Publish lost or found reports with Cloudinary photo uploads, search and filter live feeds by category/location, submit proof-of-ownership claims, track statuses in **My Claims**, and receive real-time alerts. |
| **Administrators** | Review pending claims in the **Admin Moderation** hub, inspect claimant details and proof, approve or reject claims with feedback, mark approved items as handed back, and manage platform users. |

### Highlights
- **Real-Time Alerting (`ws`)**: Authenticated WebSocket connections broadcast newly reported items, smart keyword matches between lost and found items, and claim status updates directly to toast popups and the notification center.
- **Role-Separated Workflows**: Students file and track claims; administrators focus exclusively on moderation (`/admin`) and cannot submit claims.
- **Modern Cobalt & Emerald Interface**: Responsive glassmorphic UI with persistent Light/Dark mode switching, custom SVG branding, and Outfit typography.
- **Security & Validation**: JWT authentication, `bcryptjs` password hashing, `helmet` security headers, auth endpoint rate limiting, and startup environment validation (`config/envCheck.js`).

---

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router v7, Context API (`AuthContext`, `ThemeContext`, `NotificationContext`), Vanilla CSS
- **Backend**: Node.js (ES Modules), Express 5, Mongoose ODM, `ws` WebSocket server
- **Media & Storage**: MongoDB Atlas, Multer, Cloudinary (`multer-storage-cloudinary`)
- **Security**: JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `helmet`, `express-rate-limit`, CORS

---

## Project Layout

```text
CampusConnect/
├── config/
│   ├── db.js                  # MongoDB connection setup
│   └── envCheck.js            # Required environment variable guard
├── controllers/               # Route handlers (auth, lost, found, claims, admin, notifications)
├── middleware/
│   ├── auth.js                # JWT protect & admin role middleware
│   └── upload.js              # Multer + Cloudinary image upload config (5 MB max)
├── models/                    # Mongoose schemas (User, LostItem, FoundItem, Claim, Notification)
├── routes/                    # Express API routers mounted under /api/*
├── services/
│   ├── notificationService.js # DB notifications + smart lost/found keyword matching
│   └── socketService.js       # Authenticated WebSocket server (/ws) & heartbeat pruning
├── client/
│   ├── public/                # CampusConnect SVG favicon & static assets
│   └── src/
│       ├── components/        # Navbar, Footer, GlassCard, ItemCard, MetricCard, Toasts
│       ├── context/           # Auth, Theme, and Notification providers
│       ├── pages/             # Dashboard, ReportItem, MyClaims, AdminDashboard, LoginRegister, AboutApp
│       ├── services/api.js    # Fetch wrapper for backend REST endpoints
│       ├── App.jsx            # Client routes & role-based route guards
│       └── index.css          # Light/Dark Cobalt & Emerald design tokens
├── .env.example               # Environment template
├── package.json               # Root ESM configuration & scripts
└── server.js                  # Express + WebSocket entrypoint & production SPA server
```

---

## API & WebSocket Endpoints

| Endpoint | Purpose |
| :--- | :--- |
| `POST /api/auth/register`, `POST /api/auth/login` | Account registration & JWT login (rate-limited) |
| `GET \| PUT /api/auth/me` | Fetch or update authenticated user profile |
| `GET \| POST /api/lost`, `GET \| PUT \| DELETE /api/lost/:id` | Lost item CRUD, search, pagination, and `/api/lost/my` |
| `GET \| POST /api/found`, `GET \| PUT \| DELETE /api/found/:id` | Found item CRUD, search, pagination, and `/api/found/my` |
| `POST /api/claims`, `GET /api/claims/my` | Student claim submission & personal claim tracking |
| `GET /api/claims`, `PUT /api/claims/:id/review`, `PUT /api/claims/:id/return` | Admin claim queue, review decisions, and return completion |
| `GET \| DELETE /api/notifications`, `PUT /api/notifications/read-all` | Notification feed, unread counts, and read/delete actions |
| `GET /api/admin/stats`, `/api/admin/activity`, `/api/admin/users` | Admin metrics, recent activity, and user role management |
| `GET /api/health` | Service health check |
| `WS /ws?token=<jwt>` | Real-time notification and broadcast channel |

---

## Local Setup

### Prerequisites
- **Node.js** v18+ (tested on Node v22 with native ES Modules)
- **MongoDB** (Atlas cluster or local MongoDB instance)
- **Cloudinary** account for item photo storage

### 1. Install Dependencies
```bash
npm install
npm install --prefix client
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in the project root and populate your credentials:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusConnect?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

### 3. Run in Development
Start the backend API + WebSocket server:
```bash
npm run dev
```

In a second terminal, start the Vite frontend dev server:
```bash
npm run dev --prefix client
```
- Client: `http://localhost:5173`
- API & WebSocket server: `http://localhost:5000`

### 4. Production Build & Run
Build the client bundle and serve both API and static frontend from Express:
```bash
npm run build
NODE_ENV=production npm start
```

### Creating an Admin Account
All public registrations default to the `student` role. To grant admin privileges, register an account and update its `role` field from `"student"` to `"admin"` in your MongoDB `users` collection.

---

## Author & License

Developed and maintained by **Sahil Chaurasia** ([GitHub](https://github.com/Sahil7100) · [LinkedIn](https://www.linkedin.com/in/sahilchaurasia03/) · sahilchaurasia7100@gmail.com).  
Released under the [MIT License](LICENSE).
