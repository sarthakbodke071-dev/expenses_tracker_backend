
const service = require('../services/transaction.services');

exports.create = async(req,res)=>{
  const data = {...req.body,userId:req.user.id};
  res.json(await service.createTransaction(data));
};

exports.getAll = async(req,res)=>{
  res.json(await service.getTransactions(req.user.id));
};

exports.getOne = async(req,res)=>{
  res.json(await service.getTransactionById(req.params.id));
};

exports.update = async(req,res)=>{
  res.json(await service.updateTransaction(req.params.id,req.body));
};

exports.delete = async(req,res)=>{
  res.json(await service.deleteTransaction(req.params.id));
};

exports.currentMonth = async(req,res)=>{
  res.json(await service.getCurrentMonth(req.user.id));
};

exports.history = async(req,res)=>{
  res.json(await service.getHistory(req.user.id));
};










