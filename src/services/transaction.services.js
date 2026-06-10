const Transaction = require('../models/transaction.model');
const Spend = require('../models/spend.model');
const mongoose = require("mongoose");

exports.createTransaction = async(data)=>{

  const date = new Date(data.date || Date.now());
  data.month = date.getMonth()+1;
  data.year = date.getFullYear();

  const transaction = await Transaction.create(data);

  const spend = await Spend.findOne({userId:data.userId});

  if(spend){
    spend.amount += data.amount;
    await spend.save();
  }else{
    await Spend.create({userId:data.userId,amount:data.amount});
  }

  return transaction;
};

exports.getTransactions = async(userId)=>{
  return await Transaction.find({ userId: userId }).sort({ date: -1 });
};

exports.getTransactionById = async(id)=>{
  return await Transaction.findById(id);
};

exports.updateTransaction = async(id,data)=>{
  return await Transaction.findByIdAndUpdate(id,data,{new:true});
};


exports.deleteTransaction = async (id) => {
  const transaction = await Transaction.findById(id);

  if (!transaction) return null;

  const spend = await Spend.findOne({
    userId: transaction.userId,
  });

  if (spend) {
    spend.amount -= transaction.amount;
    await spend.save();
  }

  return await Transaction.findByIdAndDelete(id);
};

exports.getCurrentMonth = async(userId)=>{
  const now = new Date();
  const month = now.getMonth()+1;
  const year = now.getFullYear();

  return await Transaction.find({userId,month,year});
};

exports.getHistory = async (userId) => {
  return await Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId)
      }
    },
    {
      $group: {
        _id: {
          month: '$month',
          year: '$year'
        },
        transactions: { $push: '$$ROOT' },
        total: { $sum: '$amount' }
      }
    },
    {
      $sort: {
        '_id.year': -1,
        '_id.month': -1
      }
    }
  ]);
};
