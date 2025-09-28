const axios = require('axios');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const API_BASE = 'http://localhost:5000/api';

// Test data
const testUser = {
  name: 'Test User',
  email: 'test@example.com',
  password: 'password123',
  role: 'buyer'
};

const testVendor = {
  name: 'Test Vendor',
  email: 'vendor@example.com',
  password: 'password123',
  role: 'vendor',
  businessName: 'Test Business',
  businessDescription: 'A test business'
};

const testProduct = {
  name: 'Test Product',
  description: 'A test product description',
  price: 99.99,
  category: 'Electronics',
  stock: 10,
  sku: 'TEST001'
};

let authToken = '';
let vendorToken = '';
let testProductId = '';

const testAPI = async () => {
  console.log('🧪 Starting API Tests...\n');
  
  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...');
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health Check:', health.data.message);
    console.log('📊 Database Status:', health.data.database.status);
    console.log('');
    
    // Test 2: User Registration
    console.log('2️⃣ Testing User Registration...');
    try {
      const userReg = await axios.post(`${API_BASE}/auth/register`, testUser);
      console.log('✅ User Registration:', userReg.data.message);
      authToken = userReg.data.token;
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ User already exists, attempting login...');
        const login = await axios.post(`${API_BASE}/auth/login`, {
          email: testUser.email,
          password: testUser.password
        });
        authToken = login.data.token;
        console.log('✅ User Login successful');
      } else {
        throw error;
      }
    }
    console.log('');
    
    // Test 3: Vendor Registration
    console.log('3️⃣ Testing Vendor Registration...');
    try {
      const vendorReg = await axios.post(`${API_BASE}/auth/register`, testVendor);
      console.log('✅ Vendor Registration:', vendorReg.data.message);
      vendorToken = vendorReg.data.token;
    } catch (error) {
      if (error.response?.data?.message?.includes('already exists')) {
        console.log('ℹ️ Vendor already exists, attempting login...');
        const login = await axios.post(`${API_BASE}/auth/login`, {
          email: testVendor.email,
          password: testVendor.password
        });
        vendorToken = login.data.token;
        console.log('✅ Vendor Login successful');
      } else {
        throw error;
      }
    }
    console.log('');
    
    // Test 4: Get Current User
    console.log('4️⃣ Testing Get Current User...');
    const currentUser = await axios.get(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✅ Current User:', currentUser.data.user.name, `(${currentUser.data.user.role})`);
    console.log('');
    
    // Test 5: Get Products (Public)
    console.log('5️⃣ Testing Get Products (Public)...');
    const products = await axios.get(`${API_BASE}/products`);
    console.log('✅ Products Retrieved:', products.data.products?.length || 0, 'products');
    console.log('');
    
    // Test 6: Get Categories
    console.log('6️⃣ Testing Get Categories...');
    const categories = await axios.get(`${API_BASE}/products/categories/list`);
    console.log('✅ Categories Retrieved:', categories.data.categories?.length || 0, 'categories');
    console.log('');
    
    // Test 7: Create Product (Vendor)
    console.log('7️⃣ Testing Create Product (Vendor)...');
    try {
      const createProduct = await axios.post(`${API_BASE}/products`, testProduct, {
        headers: { 
          Authorization: `Bearer ${vendorToken}`,
          'Content-Type': 'application/json'
        }
      });
      console.log('✅ Product Created:', createProduct.data.message);
      testProductId = createProduct.data.product?._id;
    } catch (error) {
      console.log('⚠️ Product Creation:', error.response?.data?.message || error.message);
    }
    console.log('');
    
    // Test 8: Get Vendor Products
    console.log('8️⃣ Testing Get Vendor Products...');
    try {
      const vendorProducts = await axios.get(`${API_BASE}/products/vendor/my-products`, {
        headers: { Authorization: `Bearer ${vendorToken}` }
      });
      console.log('✅ Vendor Products:', vendorProducts.data.products?.length || 0, 'products');
    } catch (error) {
      console.log('⚠️ Vendor Products:', error.response?.data?.message || error.message);
    }
    console.log('');
    
    // Test 9: Update Product (if created)
    if (testProductId) {
      console.log('9️⃣ Testing Update Product...');
      try {
        const updatedProduct = await axios.put(`${API_BASE}/products/${testProductId}`, {
          ...testProduct,
          price: 129.99
        }, {
          headers: { 
            Authorization: `Bearer ${vendorToken}`,
            'Content-Type': 'application/json'
          }
        });
        console.log('✅ Product Updated:', updatedProduct.data.message);
      } catch (error) {
        console.log('⚠️ Product Update:', error.response?.data?.message || error.message);
      }
      console.log('');
    }
    
    console.log('🎉 All API tests completed!\n');
    
  } catch (error) {
    console.error('❌ API Test failed:', error.response?.data || error.message);
  }
};

// Check if server is running
const checkServer = async () => {
  try {
    await axios.get(`${API_BASE}/health`);
    return true;
  } catch (error) {
    return false;
  }
};

const main = async () => {
  console.log('🔍 Checking if server is running...');
  const serverRunning = await checkServer();
  
  if (!serverRunning) {
    console.log('❌ Server not running on port 5000');
    console.log('💡 Please start the server with: npm start');
    process.exit(1);
  }
  
  await testAPI();
};

main();