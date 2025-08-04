const express = require('express');
const fs = require('fs');
const router = express.Router();
const productPath = './data/products.json';

router.get('/products', (req, res) => {
  const products = JSON.parse(fs.readFileSync(productPath));
  res.json(products);
});

router.post('/bill', (req, res) => {
  const products = JSON.parse(fs.readFileSync(productPath));
  const { items } = req.body; // [{ id: 1, quantity: 2 }]
  
  const bill = items.map(item => {
    const product = products.find(p => p.id === item.id);
    return {
      ...product,
      quantity: item.quantity,
      total: product.price * item.quantity
    };
  });

  const totalAmount = bill.reduce((sum, item) => sum + item.total, 0);

  res.json({ bill, totalAmount });
});

module.exports = router;
