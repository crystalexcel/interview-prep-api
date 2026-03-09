const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const validate = require('../middlewares/validation');
const problemController = require('../controllers/problemController');
const { problemSchema } = require('../validations/problemValidation');

const router = express.Router();

router.get('/', problemController.listProblems);
router.get('/:id', problemController.getProblem);
router.post('/', authMiddleware, adminMiddleware, validate(problemSchema), problemController.createProblem);

module.exports = router;
