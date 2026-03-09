const problemService = require('../services/problemService');

async function listProblems(req, res, next) {
  try {
    const result = await problemService.listProblems(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getProblem(req, res, next) {
  try {
    const problem = await problemService.getProblemById(req.params.id);
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.json(problem);
  } catch (error) {
    next(error);
  }
}

async function createProblem(req, res, next) {
  try {
    const problem = await problemService.createProblem(req.body);
    res.status(201).json(problem);
  } catch (error) {
    next(error);
  }
}

module.exports = { listProblems, getProblem, createProblem };
