const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connectDB = require('../config/db');

const seedTestData = async () => {
  try {
    await connectDB();
    
    const db = mongoose.connection.db;
    
    // Clear existing data
    await db.collection('users').deleteMany({});
    await db.collection('artisan_profiles').deleteMany({});
    await db.collection('employer_profiles').deleteMany({});
    await db.collection('worker_profiles').deleteMany({});
    
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('Test123!', salt);
    
    // Create test users
    const users = [
      // Admin
      {
        email: 'admin@cilworkforce.com',
        password,
        firstName: 'Admin',
        lastName: 'User',
        userType: 'admin',
        status: 'active',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Artisan
      {
        email: 'artisan@example.com',
        password,
        firstName: 'John',
        lastName: 'Smith',
        userType: 'artisan',
        status: 'active',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Employer
      {
        email: 'employer@example.com',
        password,
        firstName: 'Sarah',
        lastName: 'Johnson',
        userType: 'employer',
        status: 'active',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Worker
      {
        email: 'worker@example.com',
        password,
        firstName: 'Mike',
        lastName: 'Wilson',
        userType: 'worker',
        status: 'active',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    const insertedUsers = await db.collection('users').insertMany(users);
    console.log('Test users created');
    
    // Create artisan profile
    await db.collection('artisan_profiles').insertOne({
      userId: insertedUsers.insertedIds[1],
      skills: ['Carpentry', 'Plumbing', 'Painting'],
      tools: ['Hammer', 'Saw', 'Drill'],
      portfolio: [{
        title: 'Kitchen Renovation',
        description: 'Complete kitchen remodel',
        completedDate: new Date('2026-01-15')
      }],
      certifications: [{
        name: 'Certified Carpenter',
        issuingAuthority: 'Trade Board',
        dateObtained: new Date('2025-01-01')
      }],
      availability: {
        status: 'available',
        schedule: [
          { day: 'Monday', hours: '9am-5pm' },
          { day: 'Tuesday', hours: '9am-5pm' }
        ]
      },
      rating: 4.8,
      completedJobs: 45,
      earnings: { total: 25000, pending: 2000, withdrawn: 23000 }
    });
    
    // Create employer profile
    await db.collection('employer_profiles').insertOne({
      userId: insertedUsers.insertedIds[2],
      companyName: 'Smith Construction Ltd',
      companyRegistration: 'REG123456',
      industry: 'Construction',
      companySize: '50-200',
      location: 'New York, NY',
      website: 'https://smithconstruction.com',
      description: 'Leading construction company',
      verified: true,
      jobsPosted: 25,
      totalHires: 18
    });
    
    // Create worker profile
    await db.collection('worker_profiles').insertOne({
      userId: insertedUsers.insertedIds[3],
      category: 'construction',
      experience: 5,
      skills: ['Masonry', 'Concrete Work', 'Rebar'],
      availability: 'immediate',
      expectedPay: { amount: 25, period: 'hourly' },
      verificationLevel: 3,
      completedJobs: 32,
      rating: 4.5
    });
    
    // Create sample jobs
    await db.collection('jobs').insertMany([
      {
        postedBy: insertedUsers.insertedIds[2],
        postedByType: 'employer',
        title: 'Senior Carpenter Needed',
        description: 'Looking for experienced carpenter',
        category: 'construction',
        location: 'Brooklyn, NY',
        salary: { min: 30, max: 40, period: 'hourly' },
        status: 'open',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        postedBy: insertedUsers.insertedIds[2],
        postedByType: 'employer',
        title: 'Plumbing Assistant',
        description: 'Entry level plumbing position',
        category: 'construction',
        location: 'Manhattan, NY',
        salary: { min: 18, max: 22, period: 'hourly' },
        status: 'open',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
    
    console.log('Sample data created successfully!');
    console.log('\nTest Login Credentials:');
    console.log('Admin: admin@cilworkforce.com / Test123!');
    console.log('Artisan: artisan@example.com / Test123!');
    console.log('Employer: employer@example.com / Test123!');
    console.log('Worker: worker@example.com / Test123!');
    
    process.exit(0);
    
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedTestData();