const progressService = require('../services/progressService');

async function getProgress(req, res, next) {
  try {
    const progress = await progressService.getProgress(req.user.id);
    res.json(progress);
  } catch (error) {
    next(error);
  }
}

module.exports = { getProgress };
