const express = require('express');
const { authenticate } = require('../middleware/auth');
const { getHistory, deleteAnalysis } = require('../controllers/historyController');

const router = express.Router();

router.get('/', authenticate, getHistory);
router.delete('/:id', authenticate, deleteAnalysis);

module.exports = router;
