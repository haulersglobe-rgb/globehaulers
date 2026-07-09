require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/globehaulers';

const setupAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for admin setup.');

    const adminExists = await User.findOne({ email: 'saurabhkumar26@gmail.com' });

    if (adminExists) {
      console.log('Admin user already exists!');
      process.exit();
    }

    const admin = new User({
      name: 'Saurabh Kumar',
      email: 'saurabhkumar26@gmail.com',
      password: 'Globe@2025',
      role: 'admin'
    });

    await admin.save();
    console.log('Admin user created successfully.');
    console.log('Email: saurabhkumar26@gmail.com');
    console.log('Password: Globe@2025');
    
    process.exit();
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

setupAdmin();
