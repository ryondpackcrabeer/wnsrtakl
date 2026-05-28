const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const authMiddleware = require('../middleware/auth');

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${crypto.randomUUID()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('File type not allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE }
});

// Upload file - requires authentication
router.post('/', authMiddleware, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded or file type not allowed' });
  }
  res.json({
    message: 'File uploaded successfully',
    filename: req.file.filename
  });
});

// Serve uploaded files - requires authentication, prevents path traversal
router.get('/:filename', authMiddleware, (req, res) => {
  const { filename } = req.params;
  const sanitized = path.basename(filename);
  const filePath = path.resolve(path.join(__dirname, '../uploads/', sanitized));
  const uploadsDir = path.resolve(path.join(__dirname, '../uploads'));

  if (!filePath.startsWith(uploadsDir)) {
    return res.status(403).json({ error: 'Access denied' });
  }

  res.sendFile(filePath, (err) => {
    if (err) return res.status(404).json({ error: 'File not found' });
  });
});

// Delete file - requires authentication
router.delete('/:filename', authMiddleware, (req, res) => {
  const { filename } = req.params;
  const sanitized = path.basename(filename);
  const filePath = path.resolve(path.join(__dirname, '../uploads/', sanitized));
  const uploadsDir = path.resolve(path.join(__dirname, '../uploads'));

  if (!filePath.startsWith(uploadsDir)) {
    return res.status(403).json({ error: 'Access denied' });
  }

  fs.unlink(filePath, (err) => {
    if (err) return res.status(404).json({ error: 'File not found' });
    res.json({ message: 'File deleted successfully' });
  });
});

module.exports = router;
