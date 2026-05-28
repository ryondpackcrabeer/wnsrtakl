const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// File upload - no file type validation, no size limit enforcement
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Using original filename - can overwrite existing files
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });

// Upload file - NO AUTHENTICATION
router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  res.json({
    message: 'File uploaded successfully',
    filename: req.file.originalname,
    path: req.file.path
  });
});

// Serve uploaded files - NO AUTHENTICATION, path traversal possible
router.get('/:filename', (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(__dirname, '../uploads/', filename);
  res.sendFile(filePath);
});

// Delete file - NO AUTHENTICATION
router.delete('/:filename', (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(__dirname, '../uploads/', filename);
  fs.unlink(filePath, (err) => {
    if (err) return res.status(404).json({ error: 'File not found' });
    res.json({ message: 'File deleted successfully' });
  });
});

module.exports = router;
