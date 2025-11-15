const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const storeCtrl = require('../controllers/storeController');

router.get('/', authenticate, storeCtrl.listStores);

module.exports = router;
