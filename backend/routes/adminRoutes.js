const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/register', adminController.registerAdmin);
router.post('/login', adminController.loginAdmin);
router.get('/me', adminController.getAdminMe);
router.get('/data', adminController.getAdminData);
router.post('/data', adminController.addAdminData);
router.delete('/data/:id', adminController.deleteAdminData);

module.exports = router;
