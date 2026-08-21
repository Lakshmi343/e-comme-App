
 
import mongoose from 'mongoose';
// import createDefaultAdmin from './config/adminSetup.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    if (process.env.CREATE_DEFAULT_ADMIN !== 'false') {
      await createDefaultAdmin();
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};


export default connectDB;
