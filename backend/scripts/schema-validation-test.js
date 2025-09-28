const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Load models
const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');

const testSchemaValidation = async () => {
  console.log('🧪 MarketMatch Schema Validation Test\n');
  
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/marketmatch';
    console.log('🔄 Connecting to MongoDB...');
    
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ Connected to MongoDB successfully\n');
    
    // Test 1: User Schema Validation
    console.log('1️⃣ Testing User Schema Validation...');
    
    // Test valid buyer user
    const validBuyer = {
      name: 'Test Buyer',
      email: 'buyer@test.com',
      password: 'password123',
      role: 'buyer'
    };
    
    const buyerValidation = new User(validBuyer);
    try {
      await buyerValidation.validate();
      console.log('✅ Buyer user schema: VALID');
    } catch (error) {
      console.log('❌ Buyer user validation failed:', error.message);
    }
    
    // Test valid vendor user
    const validVendor = {
      name: 'Test Vendor',
      email: 'vendor@test.com',
      password: 'password123',
      role: 'vendor',
      businessName: 'Test Business',
      businessDescription: 'A test business description'
    };
    
    const vendorValidation = new User(validVendor);
    try {
      await vendorValidation.validate();
      console.log('✅ Vendor user schema: VALID');
    } catch (error) {
      console.log('❌ Vendor user validation failed:', error.message);
    }
    
    // Test invalid vendor (missing businessName)
    const invalidVendor = {
      name: 'Invalid Vendor',
      email: 'invalid@test.com',
      password: 'password123',
      role: 'vendor'
      // Missing businessName - should fail
    };
    
    const invalidVendorValidation = new User(invalidVendor);
    try {
      await invalidVendorValidation.validate();
      console.log('❌ Invalid vendor should have failed validation');
    } catch (error) {
      console.log('✅ Invalid vendor correctly rejected:', error.message);
    }
    
    console.log('');
    
    // Test 2: Category Schema Validation
    console.log('2️⃣ Testing Category Schema Validation...');
    
    const validCategory = {
      name: 'Electronics',
      description: 'Electronic devices and gadgets',
      isActive: true
    };
    
    const categoryValidation = new Category(validCategory);
    try {
      await categoryValidation.validate();
      console.log('✅ Category schema: VALID');
      console.log(`   Generated slug: ${categoryValidation.slug}`);
    } catch (error) {
      console.log('❌ Category validation failed:', error.message);
    }
    
    console.log('');
    
    // Test 3: Product Schema Validation
    console.log('3️⃣ Testing Product Schema Validation...');
    
    // Create a dummy ObjectId for testing
    const dummyCategoryId = new mongoose.Types.ObjectId();
    const dummyVendorId = new mongoose.Types.ObjectId();
    
    const validProduct = {
      name: 'Test Product',
      description: 'A comprehensive test product description',
      shortDescription: 'Short description',
      price: 99.99,
      originalPrice: 129.99,
      sku: 'TEST001',
      category: dummyCategoryId,
      vendor: dummyVendorId,
      stock: 50,
      specifications: [
        { name: 'Color', value: 'Blue' },
        { name: 'Material', value: 'Plastic' }
      ],
      features: ['Feature 1', 'Feature 2'],
      dimensions: {
        length: 10,
        width: 5,
        height: 3
      },
      tags: ['test', 'sample'],
      weight: 1.5
    };
    
    const productValidation = new Product(validProduct);
    try {
      await productValidation.validate();
      console.log('✅ Product schema: VALID');
      console.log(`   Stock status: ${productValidation.stockStatus}`);
    } catch (error) {
      console.log('❌ Product validation failed:', error.message);
    }
    
    // Test invalid product (negative price)
    const invalidProduct = {
      name: 'Invalid Product',
      description: 'Product with negative price',
      price: -10, // Should fail
      sku: 'INVALID001',
      category: dummyCategoryId,
      vendor: dummyVendorId,
      stock: 10
    };
    
    const invalidProductValidation = new Product(invalidProduct);
    try {
      await invalidProductValidation.validate();
      console.log('❌ Invalid product should have failed validation');
    } catch (error) {
      console.log('✅ Invalid product correctly rejected:', error.message);
    }
    
    console.log('');
    
    // Test 4: Frontend Data Compatibility
    console.log('4️⃣ Testing Frontend Data Compatibility...');
    
    // Simulate frontend registration data
    const frontendUserData = {
      name: 'Frontend User',
      email: 'frontend@test.com',
      password: 'password123',
      role: 'vendor',
      businessName: 'Frontend Business',
      businessDescription: 'Business from frontend'
    };
    
    const frontendUserValidation = new User(frontendUserData);
    try {
      await frontendUserValidation.validate();
      console.log('✅ Frontend user data: COMPATIBLE');
    } catch (error) {
      console.log('❌ Frontend user data incompatible:', error.message);
    }
    
    // Simulate frontend product data (as sent from forms)
    const frontendProductData = {
      name: 'Frontend Product',
      description: 'Product created from frontend form',
      shortDescription: 'Short desc',
      price: '199.99', // Note: comes as string from forms
      originalPrice: '249.99',
      sku: 'FRONTEND001',
      category: dummyCategoryId.toString(), // Often comes as string
      vendor: dummyVendorId,
      stock: '25', // Note: comes as string from forms
      specifications: JSON.stringify([
        { name: 'Size', value: 'Large' }
      ]), // Comes as JSON string from frontend
      features: JSON.stringify(['Feature A', 'Feature B']),
      dimensions: JSON.stringify({
        length: 12,
        width: 8,
        height: 4
      }),
      tags: JSON.stringify(['frontend', 'test']),
      weight: '2.5'
    };
    
    // Process the data as the backend would
    const processedProductData = {
      ...frontendProductData,
      price: parseFloat(frontendProductData.price),
      originalPrice: parseFloat(frontendProductData.originalPrice),
      stock: parseInt(frontendProductData.stock),
      weight: parseFloat(frontendProductData.weight),
      specifications: JSON.parse(frontendProductData.specifications),
      features: JSON.parse(frontendProductData.features),
      dimensions: JSON.parse(frontendProductData.dimensions),
      tags: JSON.parse(frontendProductData.tags)
    };
    
    const frontendProductValidation = new Product(processedProductData);
    try {
      await frontendProductValidation.validate();
      console.log('✅ Frontend product data: COMPATIBLE');
    } catch (error) {
      console.log('❌ Frontend product data incompatible:', error.message);
    }
    
    console.log('\n🎉 Schema validation tests completed!');
    
  } catch (error) {
    console.error('❌ Schema validation test failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testSchemaValidation();