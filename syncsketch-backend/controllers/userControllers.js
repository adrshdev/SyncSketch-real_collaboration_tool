const mongoose  = require('mongoose');
const User = require('../models/User');

const userControllers = {

  fetchUserDetails: async (req, res) => {
    try{
      const user = req.user;
      res.status(200).json({currentUser: user})
    }catch(error){
      res.status(501).json({error: error});
    }
  }

}

module.exports = userControllers;