const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const healthCheck = async () => {
  console.log('🩺 MarketMatch Database Health Check\n');
  
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/marketmatch';
    console.log('🔄 Connecting to MongoDB...');
    console.log('📍 URI:', mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));
    
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ Connected to MongoDB successfully\n');
    
    // Get database and collections info
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    console.log('📊 Database Collections:');
    collections.forEach(col => {
      console.log(`   - ${col.name}`);
    });
    console.log('');
    
    // Check users collection specifically
    if (collections.find(col => col.name === 'users')) {
      console.log('🔍 Analyzing users collection...');
      const usersCollection = db.collection('users');
      
      // Get indexes
      const indexes = await usersCollection.indexes();
      console.log('📋 Current indexes:');
      indexes.forEach(idx => {
        console.log(`   - ${idx.name}: ${JSON.stringify(idx.key)}`);
      });
      
      // Check for problematic username index
      const usernameIndex = indexes.find(idx => idx.key && idx.key.username);
      if (usernameIndex) {
        console.log('⚠️  PROBLEM FOUND: username index exists but User model has no username field');
        console.log('🔧 This is causing the E11000 duplicate key error');
        console.log('💡 Solution: Run the database fix script');
      } else {
        console.log('✅ No username index found - schema is clean');
      }
      
      // Count documents
      const userCount = await usersCollection.countDocuments();
      console.log(`📈 Total users: ${userCount}`);
      
      // Check for documents with username field
      const usersWithUsername = await usersCollection.countDocuments({ username: { $exists: true } });
      if (usersWithUsername > 0) {
        console.log(`⚠️  ${usersWithUsername} user documents have username field (should be removed)`);
      }
      
    } else {
      console.log('ℹ️  Users collection does not exist yet');
    }
    
    console.log('\n🎯 Health Check Complete');
    
  } catch (error) {
    if (error.message.includes('ECONNREFUSED')) {
      console.log('❌ Cannot connect to MongoDB');
      console.log('💡 Make sure MongoDB is running:');
      console.log('   Windows: net start MongoDB');
      console.log('   macOS: brew services start mongodb-community');
      console.log('   Linux: sudo systemctl start mongod');
    } else {
      console.error('❌ Health check failed:', error.message);
    }
  } finally {
    await mongoose.disconnect();
  }
};

healthCheck();