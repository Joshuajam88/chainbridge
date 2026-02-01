const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
    senderId: mongoose.Schema.Types.ObjectId,
    receiverId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transaction", TransactionSchema);
