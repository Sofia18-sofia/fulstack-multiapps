const express = require('express');
const fs = require('fs');
const router = express.Router();
const filePath = './data/todos.json';

router.get('/', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(filePath));
  res.json(todos);
});

router.post('/', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(filePath));
  const newTodo = { id: Date.now(), text: req.body.text, done: false };
  todos.push(newTodo);
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
  res.status(201).json(newTodo);
});

router.put('/:id', (req, res) => {
  let todos = JSON.parse(fs.readFileSync(filePath));
  todos = todos.map(todo =>
    todo.id == req.params.id ? { ...todo, ...req.body } : todo
  );
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
  res.json({ success: true });
});

router.delete('/:id', (req, res) => {
  let todos = JSON.parse(fs.readFileSync(filePath));
  todos = todos.filter(todo => todo.id != req.params.id);
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
  res.json({ success: true });
});

module.exports = router;
