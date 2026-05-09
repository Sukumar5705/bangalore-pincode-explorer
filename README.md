# 🏙️ Bangalore Pincode Explorer

A full-stack MERN web app to instantly look up Bangalore area names by pincode, and pincodes by area name — with autocomplete suggestions and a clean, responsive UI.

---

## ✨ Features

- 🔍 **Search by Pincode** — Enter any 6-digit Bangalore pincode and get full postal details
- 📍 **Search by Area Name** — Type a locality/area name and see all matching pincodes
- ⚡ **Autocomplete Suggestions** — Debounced live suggestions as you type
- 🗃️ **90+ Bangalore Pincodes** — Pre-seeded MongoDB database covering all major areas
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- ⚠️ **Graceful Error Handling** — Invalid inputs, no results, server errors
- 🎨 **Distinctive Dark UI** — Editorial aesthetic with Syne + DM Mono fonts

---

## 🛠️ Tech Stack

| Layer     | Tech                          |
|-----------|-------------------------------|
| Frontend  | React 18, Vite, Custom CSS    |
| Backend   | Node.js, Express.js           |
| Database  | MongoDB + Mongoose            |
| Dev Tools | Nodemon, Concurrently, Morgan |

---

## 📂 Project Structure

```
bangalore-pincode-explorer/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx   # Search input with autocomplete
│   │   │   ├── ResultCard.jsx  # Pincode / Area result display
│   │   │   └── UI.jsx          # Loader, ErrorBanner, EmptyState
│   │   ├── hooks/
│   │   │   ├── useSearch.js    # Search state logic
│   │   │   └── useDebounce.js  # Debounce utility hook
│   │   ├── services/
│   │   │   └── api.js          # Axios API calls
│   │   ├── styles/
│   │   │   └── index.css       # All styles + CSS variables
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── vite.config.js
│
├── server/                     # Express backend
│   ├── src/
│   │   ├── controllers/
│   │   │   └── pincodeController.js   # Business logic
│   │   ├── routes/
│   │   │   └── pincodeRoutes.js       # API route definitions
│   │   ├── models/
│   │   │   └── Pincode.js             # Mongoose schema
│   │   ├── middleware/
│   │   │   └── errorHandler.js        # 404 + global error handler
│   │   ├── data/
│   │   │   └── pincodes.js            # 90+ Bangalore pincode records
│   │   ├── utils/
│   │   │   └── seed.js                # Auto-seed on first run
│   │   ├── app.js                     # Express app config
│   │   └── server.js                  # Entry point (DB connect + listen)
│   └── package.json
│
├── package.json                # Root scripts (dev, build)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/bangalore-pincode-explorer.git
cd bangalore-pincode-explorer
```

---

### 2. Install All Dependencies

```bash
npm run install:all
```

Or manually:

```bash
npm install
cd server && npm install
cd ../client && npm install
```

---

### 3. Configure Environment

```bash
# Server
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bangalore-pincodes
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> **MongoDB Atlas:** Replace `MONGO_URI` with your Atlas connection string.

---

### 4. Run the App

```bash
npm run dev
```

This starts both:
- **Backend** → `http://localhost:5000`
- **Frontend** → `http://localhost:5173`

The database is **auto-seeded** with 90+ Bangalore pincodes on first run. No manual setup needed.

---

## 🔌 API Documentation

### Base URL: `http://localhost:5000/api`

---

#### `GET /api/pincode/:pincode`

Get postal details for a 6-digit pincode.

```http
GET /api/pincode/560034
```

**Response:**
```json
{
  "success": true,
  "data": {
    "pincode": "560034",
    "area": "Indiranagar",
    "locality": "Indiranagar",
    "district": "Bangalore",
    "state": "Karnataka",
    "branchType": "Sub Post Office",
    "deliveryStatus": "Delivery"
  }
}
```

---

#### `GET /api/area/:name`

Search pincodes by area/locality name (case-insensitive, partial match).

```http
GET /api/area/indiranagar
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [ ... ]
}
```

---

#### `GET /api/suggestions?q=query`

Autocomplete suggestions for the search input.

```http
GET /api/suggestions?q=indi
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "pincode": "560034", "area": "Indiranagar", "locality": "Indiranagar" },
    { "pincode": "560038", "area": "Indiranagar 2nd Stage", "locality": "100 Feet Road" }
  ]
}
```

---

#### `GET /api/all?page=1&limit=20`

Paginated list of all Bangalore pincodes.

```http
GET /api/all?page=1&limit=20
```

**Response:**
```json
{
  "success": true,
  "total": 95,
  "page": 1,
  "pages": 5,
  "data": [ ... ]
}
```

---

## 🔒 Input Validation

| Input | Validation |
|-------|-----------|
| Pincode | Must be exactly 6 digits (`/^\d{6}$/`) |
| Area name | Minimum 2 characters |
| Suggestions query | Returns empty array if < 2 chars |

---

## 🌐 Deployment

### Frontend → Vercel

```bash
cd client
npm run build
# Deploy dist/ to Vercel
```

### Backend → Render / Railway

1. Create a new Web Service
2. Set build command: `npm install`
3. Set start command: `node src/server.js`
4. Add environment variables from `.env`

### Database → MongoDB Atlas

Replace `MONGO_URI` in your deployment env with your Atlas connection string.

---

## 📋 Sample Pincodes to Try

| Pincode | Area |
|---------|------|
| 560001 | Bangalore GPO / MG Road |
| 560034 | Indiranagar |
| 560047 | Electronic City |
| 560054 | Whitefield |
| 560013 | Koramangala |
| 560046 | HSR Layout |
| 560037 | Marathahalli |
| 560062 | Yelahanka |

---

## 📄 License

MIT © 2024

---

Built with ❤️ for Bangalore · MERN Stack · Clean Architecture
