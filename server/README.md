Setup
1) Create a .env file in this folder with:

PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-secret
ADMIN_CODE=your-admin-signup-code # optional; defaults to admin123 if omitted

2) Install deps and start:
- npm install
- npm run dev

API
- GET /api/users
- POST /api/users { name, email, password }


