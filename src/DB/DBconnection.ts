
import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose.connect('mongodb://localhost:27017/socialMediaDB');
  console.log('MongoDB connected');
};
