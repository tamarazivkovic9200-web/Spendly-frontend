import { useEffect, useState } from "react";
import api from "../../api/axios";
import { jwtDecode } from "jwt-decode";

import StatCard from "../../components/StatCard";
import SpendingOverview from "../../components/SpendingOverview";
import Budgets from "../../components/Budgets";
import Goals from "../../components/Goals";
import TransactionsList from "../../components/TransactionsList";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);

  const [income, setIncome] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [newIncome, setNewIncome] = useState("");

  // LOAD USER
  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      const decoded = jwtDecode(token);
      setUser(decoded);
    }
  }, []);

  // LOAD EVERYTHING ON START
  useEffect(() => {
    loadTransactions();
    loadBudgets();
    loadGoals();
    loadIncome();
  }, []);

  // TRANSACTIONS
  const loadTransactions = async () => {
    try {
      const res = await api.get("/transactions/");
      const allTransactions = res.data;

      setTransactions(allTransactions.slice(0, 5));

      const expenses = allTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);

      setTotalExpenses(expenses);
    } catch (err) {
      console.error("LOAD TRANSACTIONS ERROR:", err);
    }
  };

  // BUDGETS
  const loadBudgets = async () => {
    try {
      const res = await api.get("/budgets/");
      setBudgets(res.data.slice(0, 3));
    } catch (err) {
      console.error("LOAD BUDGETS ERROR:", err);
    }
  };

  // GOALS
  const loadGoals = async () => {
    try {
      const res = await api.get("/goals/");
      setGoals(res.data.slice(0, 2));
    } catch (err) {
      console.error("LOAD GOALS ERROR:", err);
    }
  };

  // INCOME
  const loadIncome = async () => {
    try {
      const res = await api.get("/income/");
      setIncome(Number(res.data.monthly_income));
    } catch (err) {
      console.error("LOAD INCOME ERROR:", err);
    }
  };

  const saveIncome = async () => {
    try {
      const res = await api.put("/income/", {
        monthly_income: Number(newIncome),
      });

      setIncome(Number(res.data.monthly_income));
      setShowIncomeModal(false);
    } catch (err) {
      console.error("SAVE INCOME ERROR:", err);
    }
  };

  // TOTAL BALANCE
  useEffect(() => {
    setTotalBalance(income - totalExpenses);
  }, [income, totalExpenses]);

  return (
    <div>

      {/* TOP STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Balance"
          amount={`$${totalBalance.toLocaleString()}`}
          color="text-indigo-600"
        />

        <StatCard
          title="Income"
          amount={`$${income.toLocaleString()}`}
          color="text-green-600"
          editable={true}
          onClick={() => setShowIncomeModal(true)}
        />

        <StatCard
          title="Expenses"
          amount={`$${totalExpenses.toLocaleString()}`}
          color="text-red-500"
        />
      </div>

      {/* SPENDING + GOALS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <SpendingOverview
            income={income}
            expenses={totalExpenses}
            balance={totalBalance}
          />
        </div>
        <Goals goals={goals} />
      </div>

      {/* BUDGETS + TRANSACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Budgets budgets={budgets} />
        <TransactionsList transactions={transactions} />
      </div>

      {/* INCOME MODAL */}
      {showIncomeModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-80">
            <h2 className="text-lg font-semibold mb-4">Set Monthly Income</h2>

            <input
              type="number"
              className="w-full p-2 border rounded-lg mb-4"
              placeholder="Enter income"
              value={newIncome}
              onChange={(e) => setNewIncome(e.target.value)}
            />

            <button
              onClick={saveIncome}
              className="w-full py-2 bg-indigo-600 text-white rounded-lg"
            >
              Save
            </button>

            <button
              onClick={() => setShowIncomeModal(false)}
              className="w-full mt-2 text-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
