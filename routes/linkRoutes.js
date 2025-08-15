const express = require('express');
const { createSite, getSite, editSite, deleteSite } = require('../controllers/linkController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create-site', authMiddleware, createSite);
router.put('/edit-site/:id', authMiddleware, editSite);
router.delete('/delete-site/:id', authMiddleware, deleteSite);
router.get('/:shortId', getSite);

module.exports = router;
