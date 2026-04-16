const express = require("express");
const router = express.Router();

// 🧠 In-memory DB
let users = [];
let expenses = [];

// ===================== REGISTER =====================
router.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required ❌" });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "User already exists ❌" });
  }

  users.push({ email, password });

  res.json({
    message: "User registered successfully ✅",
    users
  });
});

// ===================== LOGIN =====================
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials ❌" });
  }

  res.json({ message: "Login successful ✅" });
});

// ===================== ADD EXPENSE =====================
router.post("/add-expense", (req, res) => {
  const { amount, category } = req.body;

  if (!amount || !category) {
    return res.status(400).json({ message: "All fields required ❌" });
  }

  expenses.push({ amount, category });

  res.json({
    message: "Expense added ✅",
    expenses
  });
});

// ===================== GET EXPENSES =====================
router.get("/expenses", (req, res) => {
  res.json(expenses);
});

// ===================== DELETE EXPENSE =====================
router.delete("/expense/:index", (req, res) => {
  const index = Number(req.params.index);

  if (index < 0 || index >= expenses.length) {
    return res.status(404).json({ message: "Not found ❌" });
  }

  expenses.splice(index, 1);

  res.json({
    message: "Deleted successfully ✅",
    expenses
  });
});

// ===================== EDIT EXPENSE =====================
router.put("/expense/:index", (req, res) => {
  const index = Number(req.params.index);
  const { amount, category } = req.body;

  if (index < 0 || index >= expenses.length) {
    return res.status(404).json({ message: "Not found ❌" });
  }

  expenses[index] = { amount, category };

  res.json({
    message: "Updated successfully ✅",
    expenses
  });
});

module.exports = router;