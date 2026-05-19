import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useFinance } from "../context/FinanceContext";

const CAT_COLORS = {
  Food: "#1D9E75", Transport: "#378ADD", Shopping: "#D4537E",
  Entertainment: "#BA7517", Health: "#533AB7", Rent: "#D85A30",
  Salary: "#1D9E75", Freelance: "#185FA5", Other: "#888780",
};

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// Bar chart comparing income vs expense
function SummaryBarChart() {
  const { totalIncome, totalExpense } = useFinance();

  const data = [
    { name: "Income", value: Math.round(totalIncome) },
    { name: "Expenses", value: Math.round(totalExpense) },
  ];

  return (
    <div style={styles.card}>
      <h3 style={styles.chartTitle}>Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barSize={50}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => "₹" + v / 1000 + "k"} />
          <Tooltip formatter={(v) => fmt(v)} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            <Cell fill="#1D9E75" />
            <Cell fill="#D85A30" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Category breakdown with horizontal bars
function CategoryBreakdown() {
  const { transactions } = useFinance();

  // Get expenses grouped by category
  const expenses = transactions.filter((t) => t.type === "expense");
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  const byCategory = {};
  expenses.forEach((t) => {
    byCategory[t.cat] = (byCategory[t.cat] || 0) + t.amount;
  });

  // Sort by amount, take top 5
  const sorted = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div style={styles.card}>
      <h3 style={styles.chartTitle}>Spending by Category</h3>
      {sorted.length === 0 ? (
        <p style={{ fontSize: "13px", color: "#888" }}>No expenses yet.</p>
      ) : (
        sorted.map(([cat, amt]) => {
          const pct = Math.round((amt / total) * 100);
          return (
            <div key={cat} style={styles.barRow}>
              <div style={styles.barLabel}>
                <span style={{ fontSize: "13px" }}>{cat}</span>
                <span style={{ fontSize: "12px", color: "#888" }}>{fmt(amt)} ({pct}%)</span>
              </div>
              <div style={styles.barTrack}>
                <div
                  style={{
                    ...styles.barFill,
                    width: `${pct}%`,
                    background: CAT_COLORS[cat] || "#888",
                  }}
                />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// Export both charts together
export default function Charts() {
  return (
    <div style={styles.grid}>
      <CategoryBreakdown />
      <SummaryBarChart />
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
  },
  card: {
    background: "#fff",
    border: "0.5px solid #e0e0e0",
    borderRadius: "12px",
    padding: "1rem 1.25rem",
  },
  chartTitle: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    margin: "0 0 12px",
  },
  barRow: { marginBottom: "10px" },
  barLabel: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "4px",
  },
  barTrack: {
    background: "#f0f0ee",
    borderRadius: "4px",
    height: "8px",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.4s",
  },
};
