const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const favoriteController = require('../controllers/favoriteController');

const router = express.Router();

router.use(authMiddleware);
router.post('/:problemId', favoriteController.addFavorite);
router.get('/', favoriteController.listFavorites);
router.delete('/:problemId', favoriteController.removeFavorite);

module.exports = router;
