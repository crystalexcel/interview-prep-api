const solutionService = require('../services/solutionService');

async function submitSolution(req, res, next) {
  try {
    const solution = await solutionService.submitSolution(req.user.id, req.body);
    res.status(201).json(solution);
  } catch (error) {
    next(error);
  }
}

async function getMySolutions(req, res, next) {
  try {
    const result = await solutionService.getMySolutions(req.user.id, req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { submitSolution, getMySolutions };
