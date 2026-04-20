const fs = require("fs");

const getData = () => {
  return JSON.parse(fs.readFileSync("data.json"));
};

const saveData = (data) => {
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
};
const express = require("express");
const router = express.Router();

// 🧠 In-memory DB
let users = [];
let expenses = [];

// ===================== REGISTER =====================
router.post("/register", (req, res) => {
  const data = getData();
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ message: "All fields required ❌" });
  }

  const exists = data.users.find(u => u.email === email);
  if (exists) {
    return res.json({ message: "User already exists ❌" });
  }

  data.users.push({ email, password });
  saveData(data);

  res.json({ message: "Registered successfully ✅" });
});

// ===================== LOGIN =====================
router.post("/login", (req, res) => {
  const data = getData();
  const { email, password } = req.body;

  const user = data.users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({ message: "Invalid credentials ❌" });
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