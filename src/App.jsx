 import { BrowserRouter, Routes, Route } from "react-router-dom";

import { FinanceProvider } from "./context/FinanceContext";

import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import SummaryCards from "./components/SummaryCards";
import AddTransactionForm from "./components/AddTransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

function Dashboard() {
  return (
    <FinanceProvider>
      <div style={styles.page}>
        <div style={styles.container}>

          {/* Header */}
          <header style={styles.header}>
            <div>
              <h1 style={styles.heading}>💰 Finance Tracker</h1>
              <p style={styles.subheading}>
                Track your income and expenses
              </p>
            </div>

          </header>

          {/* Summary cards */}
          <SummaryCards />

          {/* Add transaction form */}
          <AddTransactionForm />

          {/* Transaction list */}
          <TransactionList />

          {/* Charts */}
          <Charts />

        </div>
      </div>
    </FinanceProvider>
  );
}

// Main App Component
export default function App() {
  return (
    <BrowserRouter>

      <AuthProvider>

        <Routes>

          {/* Login Route */}
          <Route
            path="/login"
            element={<Login />}
          />

          {/* Register Route */}
          <Route
            path="/register"
            element={<Register />}
          />

          {/* Protected Dashboard */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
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
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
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