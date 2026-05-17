import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();
await connectDB();

const email = process.env.ADMIN_EMAIL || 'admin@example.com';
const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
const existing = await User.findOne({ email });

if (existing) {
  console.log(`Admin already exists: ${email}`);
} else {
  await User.create({ name: 'Portfolio Admin', email, password, role: 'admin' });
  console.log(`Admin created: ${email}`);
}

process.exit(0);
