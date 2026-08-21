# E-commerce Application

A full-stack e-commerce application with user authentication and admin panel.

## Project Structure

```
E commerce/
├── frontend/          # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── pages/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   ├── RegisterPage.tsx
│   │   │   │   ├── AdminLoginPage.tsx
│   │   │   │   └── AdminDashboardPage.tsx
│   │   │   └── ...
│   │   └── stores/
│   │       └── authStore.ts
│   └── ...
└── backend/           # Node.js + Express backend
    ├── server.js
    ├── db.js
    ├── controllers/
    │   ├── authController.js
    │   └── adminController.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── adminRoutes.js
    └── middleware/
        └── authMiddleware.js
```

## Features

### User Features
- User registration and login
- Protected routes
- JWT-based authentication
- Persistent login state

### Admin Features
- Separate admin login system
- Admin dashboard
- Protected admin routes
- Separate JWT tokens for admin

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. **MongoDB Setup**
   - Make sure MongoDB is installed and running
   - For local MongoDB: Ensure MongoDB service is running
   - For MongoDB Atlas: Get your connection string from Atlas dashboard

4. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   ADMIN_JWT_SECRET=your-super-secret-admin-jwt-key-change-in-production
   ```
   - For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority`

5. Start the backend server:
   ```bash
   npm start
   ```
   Or for development:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

### User Authentication
- `POST /api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
- `POST /api/auth/login` - User login
  - Body: `{ email, password }`
- `GET /api/auth/me` - Get current user (requires token)
  - Header: `Authorization: Bearer <token>`

### Admin Authentication
- `POST /api/admin/login` - Admin login
  - Body: `{ username, password }`
- `GET /api/admin/me` - Get current admin (requires admin token)
  - Header: `Authorization: Bearer <admin-token>`

## Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`

⚠️ **Important:** Change the default admin password in production!

## Frontend Routes

- `/` - Home page
- `/login` - User login page
- `/register` - User registration page
- `/admin/login` - Admin login page
- `/admin/dashboard` - Admin dashboard (protected)
- `/account` - User account page
- Other existing routes (cart, checkout, etc.)

## Database

The application uses MongoDB with Mongoose ODM. Make sure MongoDB is installed and running before starting the backend server.

### Collections
- `users` - Regular user accounts (Mongoose model: User)
- `admins` - Admin accounts (Mongoose model: Admin)

### MongoDB Setup
- **Local MongoDB**: Ensure MongoDB service is running on your system
- **MongoDB Atlas**: Use your Atlas connection string in the `MONGODB_URI` environment variable

The database connection is established when the backend server starts, and the default admin account is automatically created if it doesn't exist.

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Separate JWT secrets for users and admins
- Protected routes with middleware
- CORS configured for frontend-backend communication

## Development Notes

- The backend uses ES modules (`type: "module"` in package.json)
- Frontend uses React Router for navigation
- Zustand is used for state management
- Authentication state is persisted in localStorage

## Troubleshooting

1. **MongoDB connection errors**: 
   - Ensure MongoDB is installed and running
   - Check that `MONGODB_URI` in `.env` is correct
   - For local MongoDB: Verify MongoDB service is running (`mongod` process)
   - For MongoDB Atlas: Check your connection string and network access settings

2. **Database errors**: Make sure MongoDB is accessible and the connection string is correct

3. **CORS errors**: Check that `FRONTEND_URL` in backend `.env` matches your frontend URL

4. **Token errors**: Ensure JWT secrets are set in the backend `.env` file

5. **Port conflicts**: Change the `PORT` in backend `.env` if port 5000 is already in use

