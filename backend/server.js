const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// Database connection will be imported above

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Set up MongoDB connection listeners immediately
const { connectDB, setupConnectionListeners } = require('./config/database');
setupConnectionListeners();

// Connect to MongoDB (non-blocking)
connectDB().then((result) => {
  if (result.connected) {
    console.log('🎯 Database integration: READY');
  } else {
    console.log('🔧 Database integration: PENDING (check MONGODB_SETUP.md)');
  }
});

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/admin', require('./routes/admin'));

// Basic route with database status
app.get('/api/health', (req, res) => {
  const dbStatus = require('./config/database').getConnectionStatus();
  res.json({ 
    message: 'MarketMatch API is running!', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: {
      connected: dbStatus.isConnected,
      status: dbStatus.readyState === 1 ? 'connected' : 
              dbStatus.readyState === 2 ? 'connecting' : 
              dbStatus.readyState === 3 ? 'disconnecting' : 'disconnected',
      host: dbStatus.host
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 MarketMatch API Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log('Unhandled Rejection:', err.message);
  process.exit(1);
});

module.exports = app;