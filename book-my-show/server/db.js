const mongoose = require('mongoose');

const MONGODB_URI =
  'mongodb+srv://admin:gowtham@cluster0.gy0entb.mongodb.net/bookmyshow?retryWrites=true&w=majority';



const connectDB = async () => {
  try {
    console.log('🔌 Attempting to connect to MongoDB...');
    
    await mongoose.connect(MONGODB_URI);
    
    console.log('✅ MongoDB connected successfully!');
    
    // Log successful connection details
    const conn = mongoose.connection;
    console.log(`   Database: ${conn.name}`);
    console.log(`   Host: ${conn.host}`);
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('Error details:', error);
    
    // Provide helpful error messages for common issues
    if (error.name === 'MongoServerError') {
      if (error.code === 8000) {
        console.error('\n🔑 Authentication failed. Please check:');
        console.error('1. Your MongoDB Atlas username and password');
        console.error('2. If the database user has proper permissions');
      } else if (error.code === 'ENOTFOUND') {
        console.error('\n🌐 Network error. Please check:');
        console.error('1. Your internet connection');
        console.error('2. MongoDB Atlas IP whitelist settings');
      }
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;
