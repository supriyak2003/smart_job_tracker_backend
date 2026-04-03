const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Job.deleteMany();
    await User.deleteMany();

    // Create a test user
    const createdUsers = await User.create([
      {
        name: 'Test Setup User',
        email: 'test@example.com',
        password: 'password123', // Will be hashed by pre-save middleware
      }
    ]);

    const user = createdUsers[0]._id;

    // Create sample jobs
    const sampleJobs = [
      {
        user,
        company: 'Google',
        role: 'Frontend Engineer',
        status: 'Interview',
        notes: 'Tech screen tomorrow. Need to review React hooks thoroughly.',
      },
      {
        user,
        company: 'Meta',
        role: 'Full Stack Developer',
        status: 'Applied',
        notes: 'Applied via referral from Jane.',
      },
      {
        user,
        company: 'Stripe',
        role: 'Software Engineer',
        status: 'Offer',
        notes: 'Offered 120k base. Deadline to accept is next Monday.',
      },
      {
        user,
        company: 'Amazon',
        role: 'Backend SDE II',
        status: 'Rejected',
        notes: 'Failed the system design round.',
      },
      {
        user,
        company: 'Netflix',
        role: 'UI Engineer',
        status: 'Interview',
        notes: 'Completed technical take-home assignment, waiting for recruiter call.',
      }
    ];

    await Job.insertMany(sampleJobs);

    console.log('Dummy Data Successfully Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Job.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error destroying data: ${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
