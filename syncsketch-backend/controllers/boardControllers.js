const Board = require("../models/Board");

const boardControllers = {

  createNewBoard: async(req, res) => {
    const {boardName} = req.body;
    const user = req.user;
    try{
      const isBoardExist = await Board.findOne({boardName: boardName});
      if(isBoardExist){
        return res.json({message: 'BoardName is taken..Try new'});
      }
      const newBoard = new Board({
        boardName: boardName,
        owner: user._id,
        collaborators: []
      });
      await newBoard.save();
      res.status(201).json({newBoard, message: 'New Board Created Successfully'});
    }catch(err){
      res.status(500).json({error: err, message: 'Something went wrong. Try Again Later.'})
    }
  },

  getUserBoards: async(req, res) => {
    const userId = req.user._id.toString();
    try{
      const allBoards = await Board.find({});
      const userBoards = allBoards.reduce((acc, board) => {
        if(board.owner.toString() === userId){
          acc.ownedBoards.push(board)
        }else if(board.collaborators.includes(userId)){
          acc.collabBoards.push(board)
        }
        return acc;
      }, {ownedBoards: [], collabBoards: []});
      res.status(201).json({userOwnedBoards: userBoards.ownedBoards, userCollabBoards: userBoards.collabBoards});
    }catch(error){
      console.log(error);
      res.status(500).json({message: 'Internal Error', error});
    }
  }

};

module.exports = boardControllers;