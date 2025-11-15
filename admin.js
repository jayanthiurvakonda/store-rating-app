const express = require('express');
const router = express.Router();
const { authenticate, authorizeRole } = require('../middleware/auth');
const adminCtrl = require('../controllers/adminController');

router.use(authenticate, authorizeRole('admin'));

router.post('/users', adminCtrl.addUser);
router.post('/stores', adminCtrl.addStore);
router.get('/dashboard', adminCtrl.dashboardCounts);
router.get('/users', adminCtrl.getUsers);
router.get('/stores', adminCtrl.getStores);

module.exports = router;
