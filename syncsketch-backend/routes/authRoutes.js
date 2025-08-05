const express = require('express');
const authControllers = require('../controllers/authControllers');
const {userSignup, userLogin} = authControllers;

const authRouter = express.Router();


authRouter.post('/signup', userSignup);
authRouter.post('/login', userLogin);

module.exports = authRouter;