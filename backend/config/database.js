const mongoose = require('mongoose');

let isConnected = false;
let reconnectTimeout = null;
let listenersSetup = false;
let heartbeatInterval = null;
let adminUserCreated = false;

const baseDelay = 1000; // Start with 1 second
const heartbeatDelay = 30000; // Check every 30 seconds after max retries

const connectDB = async (retryCount = 0, isHeartbeat = false) => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    
    if (!mongoUri) {
      throw new Error('MONGODB_URI environment variable is not set. Please check your Replit secrets.');
    }
    
    if (!isHeartbeat) {
      console.log(`🔄 Attempting to connect to MongoDB... (attempt ${retryCount + 1})`);
      console.log('📍 MongoDB URI:', mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));
    } else {
      console.log('💓 MongoDB heartbeat check...');
    }
    
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Clear any pending reconnection attempts
    if (reconnectTimeout) {
      clearTimeout(reconnectTimeout);
      reconnectTimeout = null;
    }
    
    // Clear heartbeat if running
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval);
      heartbeatInterval = null;
    }
    
    // Create admin user on first successful connection
    if (!adminUserCreated) {
      await createAdminUser();
      adminUserCreated = true;
    }
    
    return { connected: true, connection: conn };
  } catch (error) {
    isConnected = false;
    
    if (!isHeartbeat) {
      console.error(`❌ MongoDB connection failed (attempt ${retryCount + 1}):`, error.message);
      
      if (retryCount < 5) {
        const delay = Math.min(baseDelay * Math.pow(2, retryCount), 30000);
        console.log(`⏳ Retrying connection in ${delay/1000}s...`);
        
        reconnectTimeout = setTimeout(() => {
          connectDB(retryCount + 1);
        }, delay);
      } else {
        console.log('⚠️ Initial connection attempts completed. Starting background monitoring...');
        console.log('🔄 Will continuously attempt to reconnect when MongoDB becomes available.');
        console.log('💡 Please check MONGODB_SETUP.md for setup instructions');
        
        // Start continuous background heartbeat
        startHeartbeat();
      }
    }
    
    return { connected: false, error: error.message };
  }
};

const startHeartbeat = () => {
  if (!heartbeatInterval) {
    heartbeatInterval = setInterval(async () => {
      if (!isConnected) {
        await connectDB(0, true);
      }
    }, heartbeatDelay);
    console.log('💓 Background MongoDB monitoring started (30s intervals)');
  }
};

const setupConnectionListeners = () => {
  mongoose.connection.on('disconnected', () => {
    console.log('⚠️ MongoDB disconnected. Starting reconnection attempts...');
    isConnected = false;
    if (!reconnectTimeout && !heartbeatInterval) {
      startHeartbeat();
    }
  });

  mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB error:', err.message);
    isConnected = false;
  });

  mongoose.connection.on('reconnected', () => {
    console.log('✅ MongoDB reconnected successfully');
    isConnected = true;
    // Clear heartbeat since we're connected
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval);
      heartbeatInterval = null;
    }
  });

  console.log('👂 MongoDB connection listeners registered');
};

const getConnectionStatus = () => {
  return {
    isConnected,
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host
  };
};

const createAdminUser = async () => {
  try {
    const User = require('../models/User');
    const bcrypt = require('bcryptjs');
    
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@marketmatch.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
      
      const adminUser = new User({
        name: process.env.ADMIN_NAME || 'System Administrator',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
        isVerified: true
      });
      
      await adminUser.save();
      console.log('✅ Admin user created successfully');
      console.log(`Admin Email: ${adminEmail}`);
    } else {
      console.log('✅ Admin user already exists');
    }
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
};

module.exports = { connectDB, getConnectionStatus, setupConnectionListeners };