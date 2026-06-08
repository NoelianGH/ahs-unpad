// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

/**
 * @swagger
 * /api/users:
 * get:
 * summary: Retrieve a list of users
 * responses:
 * 200:
 * description: Success
 */
router.get('/', userController.getUsers);

module.exports = router;