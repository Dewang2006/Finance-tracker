import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const CAT_EMOJI = {
  Food: "🍔", Transport: "🚌", Shopping: "🛒",
  Entertainment: "🎮", Health: "💊", Rent: "🏠",
  Salary: "💰", Freelance: "💻", Other: "📦",
};

const FILTERS = ["All", "Income", "Expense", "Food", "Transport", "Shopping", "Entertainment"];

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// Single transaction row
function TransactionItem({ tx }) {
  const { deleteTransaction } = useFinance();
  const isIncome = tx.type === "income";

  return (
    <div style={styles.item}>
      {/* Category icon circle */}
      <div style={{ ...styles.icon, background: isIncome ? "#E1F5EE" : "#FAECE7" }}>
        {CAT_EMOJI[tx.cat] || "📦"}
      </div>

      {/* Description and category */}
      <div style={styles.desc}>
        <p style={styles.name}>{tx.desc}</p>
        <p style={styles.meta}>{tx.cat} • {tx.date}</p>
      </div>

      {/* Amount — green for income, red for expense */}
      <span style={{ ...styles.amount, color: isIncome ? "#1D9E75" : "#D85A30" }}>
        {isIncome ? "+" : "−"}{fmt(tx.amount)}
      </span>

      {/* Delete button */}
      <button
        onClick={() => deleteTransaction(tx.id)}
        style={styles.deleteBtn}
        aria-label="Delete transaction"
      >
        ✕
      </button>
    </div>
  );
}

// Full list with filter buttons
export default function TransactionList() {
  const { transactions } = useFinance();
  const [activeFilter, setActiveFilter] = useState("All");

  // Filter transactions based on selected filter
  const filtered = transactions.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Income") return t.type === "income";
    if (activeFilter === "Expense") return t.type === "expense";
    return t.cat === activeFilter;
  });

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {/* Filter buttons */}
      <div style={styles.filterRow}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              ...styles.filterBtn,
              ...(activeFilter === f ? styles.activeFilter : {}),
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      <div style={styles.list}>
        {filtered.length === 0 ? (
          <p style={styles.empty}>No transactions found.</p>
        ) : (
          filtered.map((tx) => <TransactionItem key={tx.id} tx={tx} />)
        )}
      </div>
    </div>
  );
}

const styles = {
  filterRow: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },
  filterBtn: {
    padding: "4px 12px",
    fontSize: "12px",
    borderRadius: "20px",
    border: "0.5px solid #ddd",
    background: "transparent",
    cursor: "pointer",
    color: "#888",
    fontFamily: "inherit",
  },
  activeFilter: {
    background: "#f0f0ee",
    color: "#1a1a1a",
    borderColor: "#aaa",
  },
  list: {
    background: "#fff",
    border: "0.5px solid #e0e0e0",
    borderRadius: "12px",
    overflow: "hidden",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 1.25rem",
    borderBottom: "0.5px solid #f0f0f0",
  },
  icon: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  desc: { flex: 1, minWidth: 0 },
  name: { fontSize: "14px", fontWeight: "500", margin: 0, color: "#1a1a1a" },
  meta: { fontSize: "12px", color: "#888", margin: 0 },
  amount: { fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap" },
  deleteBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#bbb",
    fontSize: "13px",
    padding: "2px 6px",
    borderRadius: "4px",
  },
  empty: {
    textAlign: "center",
    padding: "2rem",
    color: "#888",
    fontSize: "14px",
    margin: 0,
  },
};
