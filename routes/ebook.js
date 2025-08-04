const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const ebooksDir = path.join(__dirname, '../ebooks');

// GET /api/ebook/list
router.get('/list', (req, res) => {
  fs.readdir(ebooksDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Failed to read ebook directory' });
    res.json(files.filter(file => file.endsWith('.txt')));
  });
});

// GET /api/ebook/read/:filename
router.get('/read/:filename', (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(ebooksDir, filename);

  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Failed to read file' });
    res.json({ text: data });
  });
});

console.log(ebooksDir);
module.exports = router;
