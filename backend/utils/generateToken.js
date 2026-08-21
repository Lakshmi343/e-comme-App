import jwt from 'jsonwebtoken';

const generateToken = (res, userId, userType = 'user') => {
  const token = jwt.sign(
    { userId, userType },
    process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    { expiresIn: '30d' }
  );


  res.cookie('jwt', token, {
    httpOnly: false,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000, 
  });

  console.log('✅ JWT Cookie generated and set:', token);


  return token;
};

export default generateToken;
