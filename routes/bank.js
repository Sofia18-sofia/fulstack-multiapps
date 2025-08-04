const express = require('express');
const fs = require('fs');
const router = express.Router();
const userPath = './data/bankUsers.json';

function getUsers() {
  return JSON.parse(fs.readFileSync(userPath));
}

function saveUsers(users) {
  fs.writeFileSync(userPath, JSON.stringify(users, null, 2));
}

// Get all users
router.get('/', (req, res) => {
  res.json(getUsers());
});

// Deposit
router.post('/deposit/:id', (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id == req.params.id);
  const amount = Number(req.body.amount);
  if (user) {
    user.balance += amount;
    user.transactions.push({
      type: 'Deposit',
      amount,
      date: new Date().toISOString()
    });
    saveUsers(users);
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Withdraw
router.post('/withdraw/:id', (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id == req.params.id);
  const amount = Number(req.body.amount);
  if (user) {
    if (user.balance >= amount) {
      user.balance -= amount;
      user.transactions.push({
        type: 'Withdraw',
        amount,
        date: new Date().toISOString()
      });
      saveUsers(users);
      res.json(user);
    } else {
      res.status(400).json({ error: 'Insufficient balance' });
    }
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Add new user
router.post('/add', (req, res) => {
  const users = getUsers();
  const { name } = req.body;

  if (!name) return res.status(400).json({ error: 'Name is required' });

  const newUser = {
    id: Date.now(),
    name,
    balance: 0,
    transactions: []
  };

  users.push(newUser);
  saveUsers(users);
  res.status(201).json(newUser);
});

// Delete user
router.delete('/delete/:id', (req, res) => {
  let users = getUsers();
  const userId = parseInt(req.params.id);

  const index = users.findIndex(user => user.id === userId);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(index, 1);
  saveUsers(users);
  res.json({ message: 'User deleted successfully' });
});

module.exports = router;
