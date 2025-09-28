const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const fixDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/marketmatch';
    console.log('🔄 Connecting to MongoDB...');
    console.log('📍 URI:', mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));
    
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Get the users collection
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');
    
    // Check if username index exists
    console.log('🔍 Checking existing indexes...');
    const indexes = await usersCollection.indexes();
    console.log('Current indexes:', indexes.map(idx => idx.name));
    
    // Check for username index
    const usernameIndex = indexes.find(idx => idx.key && idx.key.username);
    
    if (usernameIndex) {
      console.log('⚠️ Found problematic username index:', usernameIndex.name);
      
      try {
        // Drop the username index
        await usersCollection.dropIndex(usernameIndex.name);
        console.log('✅ Successfully dropped username index');
      } catch (error) {
        console.log('❌ Error dropping index:', error.message);
      }
    } else {
      console.log('✅ No username index found');
    }
    
    // Clean up any documents with username field
    console.log('🧹 Cleaning up username fields from existing documents...');
    const result = await usersCollection.updateMany(
      { username: { $exists: true } },
      { $unset: { username: 1 } }
    );
    console.log(`✅ Cleaned username field from ${result.modifiedCount} documents`);
    
    // Check final indexes
    const finalIndexes = await usersCollection.indexes();
    console.log('Final indexes:', finalIndexes.map(idx => idx.name));
    
    console.log('🎉 Database fix completed successfully');
    
  } catch (error) {
    console.error('❌ Database fix failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

fixDatabase();