const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { submitRating } = require('../controllers/ratingController');

router.post('/', authenticate, submitRating);

module.exports = router;
