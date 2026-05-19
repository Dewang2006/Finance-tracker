import { FinanceProvider } from "./context/FinanceContext";
import SummaryCards from "./components/SummaryCards";
import AddTransactionForm from "./components/AddTransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

// App is the root component — it wraps everything in FinanceProvider
// so all child components can access shared state via useFinance()
export default function App() {
  return (
    <FinanceProvider>
      <div style={styles.page}>
        <div style={styles.container}>

          {/* Header */}
          <header style={styles.header}>
            <h1 style={styles.heading}>💰 Finance Tracker</h1>
            <p style={styles.subheading}>Track your income and expenses</p>
          </header>

          {/* Summary cards at the top */}
          <SummaryCards />

          {/* Form to add a new transaction */}
          <AddTransactionForm />

          {/* List of all transactions with filters */}
          <TransactionList />

          {/* Charts at the bottom */}
          <Charts />

        </div>
      </div>
    </FinanceProvider>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f7f6f3",
    padding: "2rem 1rem",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "1.5rem",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "600",
    margin: "0 0 4px",
    color: "#1a1a1a",
  },
  subheading: {
    fontSize: "14px",
    color: "#888",
    margin: 0,
  },
};
