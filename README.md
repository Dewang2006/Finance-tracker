# 💰 Finance Tracker

A modern Finance Tracker web application built with React that helps users manage income and expenses, monitor balances, and visualize spending patterns through charts.

---

## 🚀 Features

* Add income and expense transactions
* View total balance, income, and expenses
* Transaction history tracking
* Data visualization using charts
* Clean and responsive UI
* Context API for global state management
* Real-time balance updates

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript (ES6+)
* Recharts
* React Context API

### Tools

* npm
* React Scripts

---

## 📂 Project Structure

```bash
finance-tracker/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── AddTransactionForm
│   │   ├── Charts
│   │   ├── SummaryCards
│   │   └── TransactionList
│   │
│   ├── context/
│   │   └── FinanceContext
│   │
│   ├── App.jsx
│   └── index.js
│
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/finance-tracker.git
```

### 2. Navigate into the project directory

```bash
cd finance-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

The application will run on:

```bash
http://localhost:3000
```

---

## 📊 Application Modules

### Summary Cards

Displays:

* Total Balance
* Total Income
* Total Expenses

### Add Transaction Form

Allows users to:

* Add transaction title
* Enter amount
* Select income or expense type

### Transaction List

* Displays all transactions
* Tracks spending history
* Shows transaction details

### Charts

Visual representation of:

* Income distribution
* Expense tracking
* Financial overview

---

## 🧠 State Management

The application uses the React Context API through `FinanceProvider` to manage global finance data across components.

---

## 📦 Available Scripts

### Run development server

```bash
npm start
```

### Build production version

```bash
npm run build
```

---

## 🔮 Future Improvements

* Local storage or database integration
* Authentication system
* Monthly budget planning
* Expense categories
* Dark mode support
* Export reports to PDF/Excel
* Backend API integration

---

## 🧪 Learning Outcomes

This project demonstrates:

* React component architecture
* State management using Context API
* Form handling in React
* Dynamic chart rendering with Recharts
* Component-based UI design

---

## 👨‍💻 Author

Developed by Dewang Budakoti.

---

## 📄 License

This project is open-source and available under the MIT License.
