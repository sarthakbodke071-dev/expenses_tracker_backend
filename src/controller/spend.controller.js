const service = require('../services/spend.services');
exports.getTotal = async(req,res)=>{
  res.json(await service.getTotalSpend(req.user.id));
};
