const express = require('express');
const router = express.Router();
const { getQuestions, submitExam } = require('../controllers/examController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/questions').get(protect, getQuestions);

router.route('/submit').post(protect, submitExam);

module.exports = router;
