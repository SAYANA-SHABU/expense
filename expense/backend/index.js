const express = require("express");
const cors = require("cors");
require("./connection");
const expenseModel = require("./models/expense");
const app = express();

app.use(express.json());
app.use(cors());

// Expense Routes
app.post("/api/expenses", async (req, res) => {
  try {
    await new expenseModel(req.body).save();
    res.status(201).json({ message: "Expense added successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add expense" });
  }
});

app.get("/api/expenses", async (req, res) => {
  try {
    const expenses = await expenseModel.find();
    res.json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

app.put("/api/expenses/:id", async (req, res) => {
  try {
    await expenseModel.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Expense updated successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update expense" });
  }
});

app.delete("/api/expenses/:id", async (req, res) => {
  try {
    await expenseModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete expense" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});