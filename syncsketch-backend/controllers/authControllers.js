const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = 'addev'

const authControllers = {

  userSignup: async (req, res) => {
    console.log(req.body);
    const {fullname, email, password} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try{
      const userExist = await User.findOne({email: email});
      if(userExist){
        return res.json({message: 'Please Login. User Already Exists!'});
      };
      const newUser = new User({
        fullname: fullname,
        email: email,
        password: hashedPassword,
      });
      await newUser.save();
      const token = jwt.sign({id: newUser._id}, JWT_SECRET, {expiresIn: '7d'});
      res.status(201).json({success: true, user: newUser, token, message: 'User Created Successfully! You can now Login!'});
    }catch(error){
      res.status(400).json({error: 'Something went wrong, Try again later!'})
    }
  },

  userLogin: async(req, res) => {
    const {email, password} = req.body;
    try{
      const userExist = await User.findOne({email: email});
      if(!userExist){
        return res.json({message: 'Please Signup, No user found'});
      }
      if(!userExist || !(await bcrypt.compare(password, userExist.password))){
        return res.status(400).json({error: 'Invalid Credentials'});
      }
      const token = jwt.sign({id: userExist._id}, JWT_SECRET, {expiresIn: '7d'});
      res.json({success: true, user: userExist, token});
    }catch(error){
      console.error('Internal error: ', error.message);
      res.status(500).json({success: false, message: 'Something went wrong. Try again Later.'})
    }
  },
  

};

module.exports = authControllers;