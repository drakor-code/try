const express = require('express');
const { getStats } = require('../controllers/statsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats/:id', authMiddleware, getStats);

module.exports = router;
