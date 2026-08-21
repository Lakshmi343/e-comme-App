
import asyncHandler from 'express-async-handler';
import Admin from '../models/Admin.js';
import generateToken from '../utils/generateToken.js';


const authAdmin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });

  if (admin && (await admin.matchPassword(password))) {
    const token = generateToken(res, admin._id, 'admin');

    res.json({
      success: true,
      token,
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        username: admin.username,
        role: admin.role,
      }
    });
  } else {
    res.status(401);
    throw new Error('Invalid username or password');
  }
});


const registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, username, password, role } = req.body;

  const adminExists = await Admin.findOne({ email });

  if (adminExists) {
    res.status(400);
    throw new Error('Admin with this email already exists');
  }

  const adminUsernameExists = await Admin.findOne({ username });

  if (adminUsernameExists) {
    res.status(400);
    throw new Error('Admin with this username already exists');
  }

  const admin = await Admin.create({
    name,
    email,
    username,
    password,
    role: (req.admin && req.admin.role === 'superadmin') ? role : 'admin'
  });

  if (admin) {
    res.status(201).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      username: admin.username,
      role: admin.role,
    });
  } else {
    res.status(400);
    throw new Error('Invalid admin data');
  }
});


const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin._id);

  if (admin) {
    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });
  } else {
    res.status(404);
    throw new Error('Admin not found');
  }
});

export { authAdmin, registerAdmin, getAdminProfile };
