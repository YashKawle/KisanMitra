# KisanMitra

A full-stack agri marketplace connecting farmers, traders, millers, and buyers/renters for paddy trading and equipment rental.

## What's new in this update

1. **Admin Dashboard** (`/dashboard/admin`) — full control center:
   - Manage users: create, edit, change role, disable/enable, delete
   - Moderate every marketplace (produce) listing and equipment listing
   - View every order/transaction on the platform
   - Edit site content: hero heading/subtitle, about section, mission & vision, contact info, banner image — all rendered live on the homepage without touching code
2. **Live weather** — powered by [Open-Meteo](https://open-meteo.com) (free, no API key). Uses your browser's location automatically, and you can search any other city to see its weather instead. See Farmer Dashboard → Weather Report.
3. **New "User" role** — a general buyer/renter account type, selectable at registration, with its own dashboard (`/dashboard/user`) showing profile, listings, and transaction history.
4. **Dynamic marketplace & equipment** — any role (farmer, trader, miller, or user) can publish a produce or equipment listing from their dashboard's **My Listings** page. It instantly appears for everyone on the public **Marketplace** / **Equipment Rental** pages, along with the seller/owner's name and contact number.

## Project structure

- `server/` — Express + MongoDB (Mongoose) API
- `client/` — React (Vite) frontend

## Setup

### 1. Install dependencies
```bash
# from the project root (installs server dependencies)
npm install

# then the client
cd client
npm install
```

### 2. Configure environment
A `.env` file already exists at the project root. Update `MONGO_URI` if you're using MongoDB Atlas instead of a local MongoDB instance. Default values:
```
MONGO_URI=mongodb://127.0.0.1:27017/kisanmitra
JWT_SECRET=KisanMitraSecret2026
PORT=5000
ADMIN_EMAIL=admin@kisanmitra.in
ADMIN_PASSWORD=Admin@123
```

### 3. Run MongoDB
Make sure a MongoDB instance is running and reachable at `MONGO_URI` (locally: `mongod`, or point to your Atlas cluster).

### 4. Start the backend
```bash
# from the project root
node server/server.js
```
On first run, a default **admin** account is automatically created using `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (default: `admin@kisanmitra.in` / `Admin@123`). **Change this password after your first login** via Admin Dashboard → Manage Users.

### 5. Start the frontend
```bash
cd client
npm run dev
```
The app will be available at the Vite dev server URL (typically `http://localhost:5173`), talking to the API at `http://localhost:5000`.

## Roles

| Role   | Registration | Dashboard          | Can list produce/equipment |
|--------|--------------|---------------------|------------------------------|
| Farmer | Public       | `/dashboard/farmer`  | Yes |
| Trader | Public       | `/dashboard/trader`  | Yes |
| Miller | Public       | `/dashboard/miller`  | Yes |
| User   | Public       | `/dashboard/user`    | Yes |
| Admin  | Seeded only  | `/dashboard/admin`   | Manages everyone else |

## Notes
- Listing images are simple URL strings for now (no file-upload storage is configured) — feel free to add a Cloudinary/S3 integration to `config/cloudinary.js` if you want direct image uploads.
- Weather uses Open-Meteo, which requires no API key and works out of the box.
