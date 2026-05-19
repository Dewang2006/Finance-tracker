import { createContext, useContext, useState, useEffect } from "react";

// 1. Create the context
const FinanceContext = createContext();

// 2. Sample data to start with
const SAMPLE_TRANSACTIONS = [
  { id: 1, desc: "Monthly salary", amount: 50000, cat: "Salary", type: "income", date: "2025-05-01" },
  { id: 2, desc: "Grocery shopping", amount: 2400, cat: "Food", type: "expense", date: "2025-05-03" },
  { id: 3, desc: "Metro pass", amount: 600, cat: "Transport", type: "expense", date: "2025-05-05" },
  { id: 4, desc: "Netflix subscription", amount: 499, cat: "Entertainment", type: "expense", date: "2025-05-07" },
  { id: 5, desc: "Freelance project", amount: 15000, cat: "Freelance", type: "income", date: "2025-05-10" },
  { id: 6, desc: "Restaurant dinner", amount: 1200, cat: "Food", type: "expense", date: "2025-05-12" },
];

// 3. Provider component — wraps the whole app and shares state
export function FinanceProvider({ children }) {
  // Load from localStorage or use sample data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("finance_transactions");
    return saved ? JSON.parse(saved) : SAMPLE_TRANSACTIONS;
  });

  const [nextId, setNextId] = useState(() => {
    const saved = localStorage.getItem("finance_nextid");
    return saved ? parseInt(saved) : 7;
  });

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("finance_nextid", nextId.toString());
  }, [nextId]);

  // Add a new transaction
  function addTransaction(desc, amount, cat, type) {
    const today = new Date().toISOString().split("T")[0];
    const newTx = { id: nextId, desc, amount: parseFloat(amount), cat, type, date: today };
    setTransactions((prev) => [newTx, ...prev]);
    setNextId((prev) => prev + 1);
  }

  // Delete a transaction by id
  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Share everything via context
  return (
    <FinanceContext.Provider
      value={{ transactions, addTransaction, deleteTransaction, totalIncome, totalExpense, balance }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

// 4. Custom hook — easy way to use the context in any component
export function useFinance() {
  return useContext(FinanceContext);
}
