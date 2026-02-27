const mongoose = require('mongoose'); 
var expenseSchema = mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  date: Date
});
var expenseModel = mongoose.model("Expense", expenseSchema);
module.exports = expenseModel;