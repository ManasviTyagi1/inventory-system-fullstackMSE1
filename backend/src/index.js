require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Store Inventory Management API is running',
    version: '1.0.0',
    endpoints: {
      'GET    /products': 'Get all products',
      'POST   /products': 'Add a new product',
      'GET    /products/:id': 'Get product by ID',
      'PUT    /products/:id': 'Update product',
      'DELETE /products/:id': 'Delete product',
      'GET    /products/search?name=xyz': 'Search by name',
      'GET    /products/category?cat=xyz': 'Filter by category'
    }
  });
});

// Routes
app.use('/products', productRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
