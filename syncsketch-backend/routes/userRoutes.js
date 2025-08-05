const express = require('express');
const userControllers = require('../controllers/userControllers');
const authMiddleware = require('../middlewares/authMiddleware');
const {fetchUserDetails} = userControllers;

const userRoutes = express.Router();

userRoutes.get('/me', authMiddleware, fetchUserDetails);

module.exports = userRoutes;