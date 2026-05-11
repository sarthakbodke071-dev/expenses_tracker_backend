const userService = require('../services/user.services');
exports.register = async(req,res)=>{
  try{
    console.log(req.body);
    const result = await userService.register(req.body);
    res.json(result);
  }catch(err){
    res.status(400).json({"message":err.message});
  }
};

exports.login = async(req,res)=>{
  try{
    const result = await userService.login(req.body.email,req.body.password);
    res.json(result);
  }catch(err){
    res.status(400).json({message:err.message});
  }
};

exports.getUsers = async(req,res)=>{
  res.json(await userService.getAllUsers());
};

exports.getUser = async(req,res)=>{
  res.json(await userService.getUserById(req.params.id));
};

exports.updateUser = async(req,res)=>{
  res.json(await userService.updateUser(req.params.id,req.body));
};

exports.deleteUser = async(req,res)=>{
  res.json(await userService.deleteUser(req.params.id));
};



