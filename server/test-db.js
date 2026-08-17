import mongoose from 'mongoose';

const testConnection = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/skillTrack');
    console.log('✅ MongoDB connected successfully!');
    console.log('📊 Database:', mongoose.connection.name);
    await mongoose.disconnect();
    console.log('✅ Test complete!');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
  }
};

testConnection();