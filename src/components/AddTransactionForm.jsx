import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const CATEGORIES = [
  { value: "Food", emoji: "🍔" },
  { value: "Transport", emoji: "🚌" },
  { value: "Shopping", emoji: "🛒" },
  { value: "Entertainment", emoji: "🎮" },
  { value: "Health", emoji: "💊" },
  { value: "Rent", emoji: "🏠" },
  { value: "Salary", emoji: "💰" },
  { value: "Freelance", emoji: "💻" },
  { value: "Other", emoji: "📦" },
];

export default function AddTransactionForm() {
  // Local state — only this component needs these values
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [cat, setCat] = useState("Food");
  const [type, setType] = useState("expense");
  const [error, setError] = useState("");

  // Get addTransaction function from global context
  const { addTransaction } = useFinance();

  function handleSubmit(e) {
    e.preventDefault(); // prevent page reload

    // Validate inputs
    if (!desc.trim()) { setError("Please enter a description."); return; }
    if (!amount || parseFloat(amount) <= 0) { setError("Please enter a valid amount."); return; }

    // Add transaction via context
    addTransaction(desc.trim(), amount, cat, type);

    // Reset form
    setDesc("");
    setAmount("");
    setCat("Food");
    setError("");
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Add Transaction</h2>

      {/* Type toggle — Income or Expense */}
      <div style={styles.typeToggle}>
        <button
          onClick={() => setType("income")}
          style={{
            ...styles.typeBtn,
            ...(type === "income" ? styles.activeincome : {}),
          }}
        >
          + Income
        </button>
        <button
          onClick={() => setType("expense")}
          style={{
            ...styles.typeBtn,
            ...(type === "expense" ? styles.activeexpense : {}),
          }}
        >
          − Expense
        </button>
      </div>

      {/* Form fields */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Description (e.g. Grocery shopping)"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          style={styles.input}
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          style={styles.input}
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.emoji} {c.value}
            </option>
          ))}
        </select>

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.submitBtn}>
          Add Transaction
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    border: "0.5px solid #e0e0e0",
    borderRadius: "12px",
    padding: "1rem 1.25rem",
    marginBottom: "1.5rem",
  },
  title: {
    fontSize: "15px",
    fontWeight: "500",
    margin: "0 0 12px",
  },
  typeToggle: {
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
  },
  typeBtn: {
    padding: "7px 20px",
    fontSize: "13px",
    borderRadius: "8px",
    border: "0.5px solid #ddd",
    background: "transparent",
    cursor: "pointer",
    color: "#888",
    fontFamily: "inherit",
  },
  activeincome: {
    background: "#E1F5EE",
    color: "#0F6E56",
    borderColor: "#5DCAA5",
  },
  activeexpense: {
    background: "#FAECE7",
    color: "#993C1D",
    borderColor: "#F0997B",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "9px 12px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "0.5px solid #ddd",
    fontFamily: "inherit",
    outline: "none",
  },
  error: {
    color: "#D85A30",
    fontSize: "13px",
    margin: 0,
  },
  submitBtn: {
    padding: "10px",
    fontSize: "14px",
    fontWeight: "500",
    borderRadius: "8px",
    border: "none",
    background: "#1a1a1a",
    color: "#fff",
    cursor: "pointer",
    fontFamily: "inherit",
  },
};
