const Spend = require("../models/spend.model");
exports.getTotalSpend = async (userId) => {
  return await Spend.findOne({ userId });
};
