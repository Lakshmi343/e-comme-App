import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import Admin from '../models/Admin.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Get token from cookies or Authorization header
  token = req.cookies.jwt || req.headers.authorization?.split(' ')[1];

  // Debug logging
  console.log('Auth Middleware - Headers:', req.headers.authorization);
  console.log('Auth Middleware - Cookies:', req.cookies);
  console.log('Auth Middleware - Token:', token);

  if (!token) {
    console.log('No token found in request');
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  try {
    // Access env var at runtime to ensure it is loaded
    const secret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

    // Verify token
    const decoded = jwt.verify(token, secret);

    // Get admin from the token
    req.admin = await Admin.findById(decoded.userId).select('-password');

    if (!req.admin) {
      res.status(401);
      throw new Error('Not authorized, admin not found');
    }

    next();
  } catch (error) {
    console.error('Authentication error:', error.message);
    res.status(401);
    throw new Error('Not authorized, token failed: ' + error.message);
  }
});

export const admin = (req, res, next) => {
  if (req.admin) {
    next();
  } else {
    res.status(403);
    throw new Error('Not authorized as an admin');
  }
};
