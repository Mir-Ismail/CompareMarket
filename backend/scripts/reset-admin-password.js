/*
  Usage:
    node backend/scripts/reset-admin-password.js

  This script resets (or creates) the admin user with the password from
  ADMIN_PASSWORD (or 'admin123' by default). It relies on the User model's
  pre-save hook to hash the password exactly once.
*/

const path = require('path');
const dotenv = require('dotenv');
// Load .env from current working directory, then fall back to project root
const triedPaths = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(__dirname, '../../.env'),
];
for (const p of triedPaths) {
  const res = dotenv.config({ path: p, override: false });
  if (!res.error) break;
}

const mongoose = require('mongoose');
const { connectDB } = require('../config/database');
const User = require('../models/User');

(async () => {
  try {
    const { connected } = await connectDB();
    if (!connected) {
      console.error('Failed to connect to MongoDB. Aborting.');
      process.exit(1);
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@marketmatch.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminName = process.env.ADMIN_NAME || 'System Administrator';

    let admin = await User.findOne({ email: adminEmail }).select('+password');

    if (!admin) {
      admin = new User({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        isVerified: true,
      });
    } else {
      admin.password = adminPassword; // pre-save hook will hash
      admin.name = admin.name || adminName;
      admin.role = 'admin';
      admin.isVerified = true;
    }

    await admin.save();
    console.log('✅ Admin credentials reset.');
    console.log(`Email: ${adminEmail}`);
    console.log('Password: [from ADMIN_PASSWORD or default admin123]');
  } catch (err) {
    console.error('Error resetting admin password:', err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
})();


