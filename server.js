const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Sample product data
const products = [
  { id: 1, name: 'Smartphone', price: 699.99, description: 'Latest model smartphone with high-resolution camera', image: 'images/smartphone.svg' },
  { id: 2, name: 'Laptop', price: 1299.99, description: 'Powerful laptop for work and gaming', image: 'images/laptop.svg' },
  { id: 3, name: 'Headphones', price: 199.99, description: 'Noise-cancelling wireless headphones', image: 'images/headphones.svg' },
  { id: 4, name: 'Smartwatch', price: 249.99, description: 'Fitness tracking smartwatch with heart rate monitor', image: 'images/smartwatch.svg' },
  { id: 5, name: 'Tablet', price: 499.99, description: 'Lightweight tablet with long battery life', image: 'images/tablet.svg' },
  { id: 6, name: 'Camera', price: 799.99, description: 'Digital camera with 4K video recording', image: 'images/camera.svg' }
];

// API Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Cart data (in-memory storage for simplicity)
let cart = [];

// Cart routes
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === parseInt(productId));
  
  if (!product) return res.status(404).json({ message: 'Product not found' });
  
  const cartItem = cart.find(item => item.product.id === parseInt(productId));
  
  if (cartItem) {
    cartItem.quantity += parseInt(quantity);
  } else {
    cart.push({
      product,
      quantity: parseInt(quantity)
    });
  }
  
  res.json(cart);
});

app.delete('/api/cart/:productId', (req, res) => {
  const productId = parseInt(req.params.productId);
  cart = cart.filter(item => item.product.id !== productId);
  res.json(cart);
});

// Orders data (in-memory storage for simplicity)
let orders = [];

// Order routes
app.post('/api/orders', (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  const { customerName, email, address } = req.body;
  
  const order = {
    id: orders.length + 1,
    items: [...cart],
    customerName,
    email,
    address,
    total: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
    date: new Date()
  };
  
  orders.push(order);
  cart = []; // Clear the cart after order
  
  res.json(order);
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});