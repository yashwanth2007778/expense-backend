import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);

  const BASE_URL = "https://expense-backend-x8g4.onrender.com";

  // LOGIN
  const login = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.message === "Login successful ✅") {
        setIsLoggedIn(true);
      }

      setMessage(data.message);
    } catch (error) {
      console.log(error);
      setMessage("Server error");
    }
  };

  // LOGOUT
  const logout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    setExpenses([]);
    setMessage("");
  };

  // ADD EXPENSE
  const addExpense = async () => {
    const res = await fetch(`${BASE_URL}/api/auth/add-expense`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, category })
    });

    const data = await res.json();
    setExpenses(data.expenses || []);
  };

  // GET EXPENSES
  const loadExpenses = async () => {
    const res = await fetch(`${BASE_URL}/api/auth/expenses`);
    const data = await res.json();
    setExpenses(data || []);
  };

  // DELETE
  const deleteExpense = async (index) => {
    const res = await fetch(
      `${BASE_URL}/api/auth/expense/${index}`,
      { method: "DELETE" }
    );

    const data = await res.json();
    setExpenses(data.expenses || []);
  };

  // EDIT
  const editExpense = async (index) => {
    const newAmount = prompt("New amount:");
    const newCategory = prompt("New category:");

    const res = await fetch(
      `${BASE_URL}/api/auth/expense/${index}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: newAmount, category: newCategory })
      }
    );

    const data = await res.json();
    setExpenses(data.expenses || []);
  };

  // ================= LOGIN PAGE =================
  if (!isLoggedIn) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Login Page</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={login}>Login</button>

        <h3>{message}</h3>
      </div>
    );
  }

  // ================= DASHBOARD =================
  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Dashboard</h2>

      <button onClick={logout}>Logout</button>
      <br /><br />

      <button onClick={loadExpenses}>Load Expenses</button>

      <h3>Add Expense</h3>

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br /><br />

      <button onClick={addExpense}>Add Expense</button>

      <h3>Expenses</h3>

      <ul>
        {expenses.map((exp, index) => (
          <li key={index}>
            ₹{exp.amount} - {exp.category}

            <button onClick={() => deleteExpense(index)}>
              Delete
            </button>

            <button onClick={() => editExpense(index)}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;