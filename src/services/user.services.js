
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async(data)=>{
  const hash = await bcrypt.hash(data.password,10);
  data.password = hash;
  return await User.create(data);
};

exports.login = async(email,password)=>{
  const user = await User.findOne({email});
  if(!user) throw new Error('User not found');

  const match = await bcrypt.compare(password,user.password);
  if(!match) throw new Error('Invalid password');

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});

  return {user,token};
};

exports.getAllUsers = async()=>{
  return await User.find();
};

exports.getUserById = async(id)=>{
  return await User.findById(id);
};

exports.updateUser = async(id,data)=>{
  return await User.findByIdAndUpdate(id,data,{new:true});
};

exports.deleteUser = async(id)=>{
  return await User.findByIdAndDelete(id);
};

