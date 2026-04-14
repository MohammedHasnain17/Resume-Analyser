const express = require('express');
const { authenticate } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { uploadResume } = require('../controllers/resumeController');

const router = express.Router();

router.post('/upload', authenticate, upload.single('resume'), uploadResume);

module.exports = router;
