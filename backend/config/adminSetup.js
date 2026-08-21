import Admin from '../models/Admin.js';


const createDefaultAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    // Skip if no admin credentials are provided
    if (!adminEmail || !adminPassword) {
      console.log('Skipping default admin creation: No admin credentials provided');
      return;
    }

    // Check if admin already exists
    const adminExists = await Admin.findOne({
      $or: [
        { email: adminEmail },
        { username: process.env.ADMIN_USERNAME || 'admin' }
      ]
    });

    if (!adminExists) {
      const adminUsername = process.env.ADMIN_USERNAME || 'admin';

      await Admin.create({
        name: process.env.ADMIN_NAME || 'Admin',
        email: adminEmail,
        username: adminUsername,
        password: adminPassword,
        role: 'superadmin'
      });

      console.log('Admin user created successfully from environment variables');
    } else {
      // Update existing admin to ensure password matches env
      adminExists.name = process.env.ADMIN_NAME || 'Admin';
      adminExists.username = process.env.ADMIN_USERNAME || 'admin';
      adminExists.email = adminEmail;

      // Only update password if specific env var is set to force reset, or just always reset for dev convenience
      // Here we will always reset it to match the current env setup for debugging
      adminExists.password = adminPassword;

      await adminExists.save();
      console.log('Admin user updated successfully from environment variables');
    }
  } catch (error) {
    console.error('Error creating/updating default admin:', error);
  }
};

export default createDefaultAdmin;
