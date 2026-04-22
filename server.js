console.log("Server file is running...");
const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Mobile', price: 20000 },
  { id: 3, name: 'Headphones', price: 2000 }
];

let nextId = 4;

// GET all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET one product
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ error: 'Product not found' });
});

// POST create product
app.post('/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || isNaN(price)) {
    return res.status(400).json({ error: 'Invalid data' });
  }

  const product = { id: nextId++, name, price: parseInt(price) };
  products.push(product);
  res.status(201).json(product);
});

// PUT update product
app.put('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

// DELETE product
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  const deleted = products.splice(index, 1);
  res.json({ message: 'Deleted', product: deleted });
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
