const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Create indexes for better performance
    await createIndexes();
    
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const createIndexes = async () => {
  // Get collections
  const db = mongoose.connection.db;
  
  // Create indexes for users collection
  await db.collection('users').createIndex({ email: 1 }, { unique: true });
  await db.collection('users').createIndex({ userType: 1 });
  await db.collection('users').createIndex({ status: 1 });
  
  // Create indexes for sessions
  await db.collection('sessions').createIndex({ userId: 1 });
  await db.collection('sessions').createIndex({ token: 1 });
  await db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  
  // Create indexes for jobs
  await db.collection('jobs').createIndex({ status: 1 });
  await db.collection('jobs').createIndex({ category: 1 });
  await db.collection('jobs').createIndex({ 'applicants.userId': 1 });
  
  console.log('Database indexes created');
};

module.exports = connectDB;