import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { 
  authAdmin, 
  registerAdmin, 
  getAdminProfile 
} from '../controllers/adminController.js';

const router = express.Router();

// Public routes
router.post('/login', authAdmin);
router.post('/register', registerAdmin);

// Protected routes
router.get('/profile', protect, getAdminProfile);

export default router;
