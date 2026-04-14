const express = require('express');
const { authenticate } = require('../middleware/auth');
const { analyze, getAnalysis } = require('../controllers/analysisController');

const router = express.Router();

router.post('/', authenticate, analyze);
router.get('/:id', authenticate, getAnalysis);

module.exports = router;
