const express = require('express');
const boardControllers = require('../controllers/boardControllers');
const {createNewBoard, getUserBoards} = boardControllers;

const authMiddleware = require('../middlewares/authMiddleware');

const boardRouter = express.Router();

boardRouter.post('/create', authMiddleware, createNewBoard);
boardRouter.get('/allboards', authMiddleware, getUserBoards);

module.exports = boardRouter;