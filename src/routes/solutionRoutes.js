const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validation');
const solutionController = require('../controllers/solutionController');
const { solutionSchema } = require('../validations/solutionValidation');

const router = express.Router();

router.use(authMiddleware);
router.post('/', validate(solutionSchema), solutionController.submitSolution);
router.get('/my', solutionController.getMySolutions);

module.exports = router;
