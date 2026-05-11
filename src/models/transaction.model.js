const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    note: {
      type: String,
    },
    amount: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    month: {
      type: Number,
    },

    year: {
      type: Number,
    },
  },
  {
     timestamps: true },
     
);

module.exports = mongoose.model("Transaction", TransactionSchema);
