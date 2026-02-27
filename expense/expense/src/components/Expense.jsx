import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./Expense.css";

function Expense({ fetchExpenses }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  useEffect(() => {
    if (location.state !== null) {
      setForm({
        title: location.state.val.title,
        amount: location.state.val.amount,
        category: location.state.val.category,
        date: location.state.val.date?.substring(0, 10)
      });
    }
  }, [location.state]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (location.state !== null) {
        await axios.put(
          `http://localhost:5000/api/expenses/${location.state.val._id}`,
          form
        );
        alert("Expense updated successfully!"); 
        await axios.post("http://localhost:5000/api/expenses", form);
        alert("Expense added successfully!"); 
      }

      fetchExpenses();
      navigate("/dashboard");
    } catch (err) {
      console.log("Something went wrong!"); 
    }
  };

  return (
    <div className="expense-container">
      <div className="expense-card">
        <h2>{location.state ? "Update Expense" : "Add Expense"}</h2>

        <form onSubmit={handleSubmit} className="expense-form">
          <input
            type="text"
            name="title"
            placeholder="Enter Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="amount"
            placeholder="Enter Amount"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {location.state ? "Update Expense" : "Add Expense"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Expense;