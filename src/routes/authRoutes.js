const express = require('express');
const validate = require('../middlewares/validation');
const authController = require('../controllers/authController');
const { registerSchema, loginSchema, refreshSchema } = require('../validations/authValidation');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', validate(refreshSchema), authController.refresh);
router.post('/logout', validate(refreshSchema), authController.logout);

module.exports = router;
