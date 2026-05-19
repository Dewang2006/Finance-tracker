import { useFinance } from "../context/FinanceContext";

// Helper to format numbers as Indian Rupees
function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// A single card displaying one metric
function MetricCard({ label, value, color }) {
  return (
    <div style={styles.card}>
      <p style={styles.label}>{label}</p>
      <p style={{ ...styles.value, color }}>{value}</p>
    </div>
  );
}

// SummaryCards shows Income, Expense, Balance at the top
export default function SummaryCards() {
  const { totalIncome, totalExpense, balance } = useFinance();

  return (
    <div style={styles.grid}>
      <MetricCard label="Total Income" value={fmt(totalIncome)} color="#1D9E75" />
      <MetricCard label="Total Expenses" value={fmt(totalExpense)} color="#D85A30" />
      <MetricCard
        label="Balance"
        value={fmt(balance)}
        color={balance >= 0 ? "#1D9E75" : "#D85A30"}
      />
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginBottom: "1.5rem",
  },
  card: {
    background: "#f5f5f3",
    borderRadius: "8px",
    padding: "1rem",
  },
  label: {
    fontSize: "12px",
    color: "#888",
    margin: "0 0 4px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  value: {
    fontSize: "22px",
    fontWeight: "500",
    margin: 0,
  },
};
