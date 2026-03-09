const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const progressController = require('../controllers/progressController');

const router = express.Router();

router.get('/', authMiddleware, progressController.getProgress);

module.exports = router;
