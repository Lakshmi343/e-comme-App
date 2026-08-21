

Backend server for the E-commerce application with user authentication and admin panel.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **MongoDB Setup**
   - Make sure MongoDB is installed and running on your system
   - For local MongoDB: Ensure MongoDB service is running
   - For MongoDB Atlas: Get your connection string from Atlas dashboard

3. **Environment Variables**
   - Create a `.env` file in the backend directory
   - Add the following variables:
     ```
     PORT=5000
     FRONTEND_URL=http://localhost:5173
     MONGODB_URI=mongodb://localhost:27017/ecommerce
     JWT_SECRET=your-super-secret-jwt-key-change-in-production
     ADMIN_JWT_SECRET=your-super-secret-admin-jwt-key-change-in-production
     ```
   - For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority`

4. **Start the Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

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

### Health Check
- `GET /api/health` - Server health check

## Default Admin Credentials

- Username: `admin`
- Password: `admin123`

**⚠️ Important:** Change the default admin password in production!

## Database

The application uses MongoDB with Mongoose ODM. The database connection is established when the server starts.

### Collections:
- `users` - Regular user accounts (Mongoose model: User)
- `admins` - Admin accounts (Mongoose model: Admin)

### MongoDB Connection:
- Local MongoDB: `mongodb://localhost:27017/ecommerce`
- MongoDB Atlas: Use your Atlas connection string in `MONGODB_URI`

The default admin account is automatically created on first server start if it doesn't exist.

## Security Notes

- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Separate JWT secrets for users and admins
- Admin routes are protected with separate middleware

