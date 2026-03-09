const favoriteService = require('../services/favoriteService');

async function addFavorite(req, res, next) {
  try {
    const favorite = await favoriteService.addFavorite(req.user.id, req.params.problemId);
    res.status(201).json(favorite);
  } catch (error) {
    next(error);
  }
}

async function listFavorites(req, res, next) {
  try {
    const favorites = await favoriteService.listFavorites(req.user.id);
    res.json(favorites);
  } catch (error) {
    next(error);
  }
}

async function removeFavorite(req, res, next) {
  try {
    await favoriteService.removeFavorite(req.user.id, req.params.problemId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { addFavorite, listFavorites, removeFavorite };
