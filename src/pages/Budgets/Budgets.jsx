import { useState, useEffect } from "react";
import Layout from "../../layout/MainLayout";
import api from "../../api/axios";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: "",
    year: "",
  });

  // ============================================================
  // LOAD DATA
  // ============================================================
  useEffect(() => {
    loadBudgets();
    loadCategories();
    loadTransactions();
  }, []);

  const loadBudgets = async () => {
    try {
      const res = await api.get("/budgets/");
      setBudgets(res.data);
    } catch (err) {
      console.error("LOAD BUDGETS ERROR:", err);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await api.get("/categories/");
      setCategories(res.data);
    } catch (err) {
      console.error("LOAD CATEGORIES ERROR:", err);
    }
  };

  const loadTransactions = async () => {
    try {
      const res = await api.get("/transactions/");
      setTransactions(res.data);
    } catch (err) {
      console.error("LOAD TRANSACTIONS ERROR:", err);
    }
  };

  // ============================================================
  // CALCULATE SPENT
  // ============================================================
  const getSpentAmount = (budget) => {
    return transactions
      .filter(
        (t) =>
          t.category === budget.category &&
          t.type === "expense" &&
          new Date(t.date).getMonth() + 1 === budget.month &&
          new Date(t.date).getFullYear() === budget.year
      )
      .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);
  };

  const getPercentUsed = (budget, spent) => {
    const amount = Number(budget.amount);
    if (!amount) return 0;
    return Math.round((spent / amount) * 100);
  };

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  // ============================================================
  // MODAL CONTROL
  // ============================================================
  const openAdd = () => {
    setEditingBudget(null);
    setForm({ category: "", amount: "", month: "", year: "" });
    setShowModal(true);
  };

  const openEdit = (b) => {
    setEditingBudget(b);
    setForm({
      category: b.category,
      amount: b.amount,
      month: b.month,
      year: b.year,
    });
    setShowModal(true);
  };

  const saveBudget = async () => {
    if (!form.category || !form.amount || !form.month || !form.year) return;

    const payload = {
      category: Number(form.category),
      amount: Number(form.amount),
      month: Number(form.month),
      year: Number(form.year),
    };

    try {
      if (editingBudget) {
        await api.put(`/budgets/${editingBudget.id}/`, payload);
      } else {
        await api.post("/budgets/", payload);
      }
      setShowModal(false);
      loadBudgets();
    } catch (err) {
      console.error("SAVE ERROR:", err.response?.data || err);
    }
  };

  const deleteBudget = async (id) => {
    try {
      await api.delete(`/budgets/${id}/`);
      loadBudgets();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  };

  // ============================================================
  // UI
  // ============================================================

  const sortedBudgets = [...budgets].sort((a, b) => {
    const spentA = getSpentAmount(a);
    const spentB = getSpentAmount(b);
    return spentB - spentA;
  });

  return (
    <Layout>

      {/* ⭐ CENTER WRAPPER ⭐ */}
      <div className="max-w-5xl mx-auto mt-20">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Budgets
          </h1>

          <button
            onClick={openAdd}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            + Add Budget
          </button>
        </div>

        {/* LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {sortedBudgets.map((b) => {
            const amount = Number(b.amount);
            const spent = getSpentAmount(b);
            const remaining = amount - spent;
            const percent = getPercentUsed(b, spent);
            const barPercent = clamp(percent, 0, 100);

            // Colors
            let barColor = "bg-indigo-500";
            if (percent > 100) barColor = "bg-red-500";
            else if (percent > 80) barColor = "bg-orange-500";
            else if (percent > 50) barColor = "bg-yellow-400";

            // Badge
            let badge = null;
            if (percent > 100)
              badge = (
                <span className="text-red-600 text-sm font-semibold ml-2">
                  • Over Budget!
                </span>
              );
            else if (percent > 80)
              badge = (
                <span className="text-orange-500 text-sm font-semibold ml-2">
                  • Almost over
                </span>
              );
            else if (percent < 30)
              badge = (
                <span className="text-green-600 text-sm font-semibold ml-2">
                  • Great!
                </span>
              );

            return (
              <div
                key={b.id}
                className="bg-white rounded-3xl shadow-xl p-8 relative overflow-hidden border border-white/40 hover:shadow-2xl hover:scale-[1.01] transition-all"
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="absolute w-40 h-40 bg-purple-300 blur-3xl -top-10 -left-10"></div>
                  <div className="absolute w-32 h-32 bg-indigo-300 blur-3xl bottom-0 right-0"></div>
                </div>

                <div className="relative z-10">
                  {/* TITLE */}
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-bold text-slate-900">
                      {b.category_name}
                    </h2>

                    <span
                      className={`text-lg font-bold ${
                        percent > 100
                          ? "text-red-600"
                          : percent > 80
                          ? "text-orange-500"
                          : "text-indigo-600"
                      }`}
                    >
                      {percent}%
                    </span>
                  </div>

                  {badge}

                  {/* BAR */}
                  <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden mt-3">
                    <div
                      className={`h-4 ${barColor} rounded-full transition-all duration-700`}
                      style={{ width: `${barPercent}%` }}
                    ></div>
                  </div>

                  {/* DETAILS */}
                  <p
                    className={`mt-4 text-lg font-semibold ${
                      remaining < 0 ? "text-red-600" : "text-slate-900"
                    }`}
                  >
                    Remaining: ${remaining.toFixed(2)}
                  </p>

                  <p className="text-sm text-slate-600 mt-1">
                    Budget: ${amount.toFixed(2)} • Spent: ${spent.toFixed(2)}
                  </p>

                  {/* ACTIONS */}
                  <div className="flex gap-4 text-2xl mt-5">
                    <button
                      onClick={() => openEdit(b)}
                      className="hover:scale-125 transition"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteBudget(b.id)}
                      className="hover:scale-125 transition"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center backdrop-blur-md z-[9999]">
          <div className="bg-white p-8 rounded-3xl shadow-xl w-[420px]">
            <h2 className="text-3xl font-bold mb-8">
              {editingBudget ? "Edit Budget" : "Add Budget"}
            </h2>

            {/* CATEGORY */}
            <label className="block mb-2 font-medium">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6 bg-white"
            >
              <option value="">Choose category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            {/* AMOUNT */}
            <label className="block mb-2 font-medium">Budget Amount ($)</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl mb-6"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            {/* MONTH */}
            <label className="block mb-2 font-medium">Month (1–12)</label>
            <input
              type="number"
              min="1"
              max="12"
              className="w-full p-3 border rounded-xl mb-6"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
            />

            {/* YEAR */}
            <label className="block mb-2 font-medium">Year</label>
            <input
              type="number"
              min="2020"
              max="2100"
              className="w-full p-3 border rounded-xl mb-8"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
            />

            {/* BUTTONS */}
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 border rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={saveBudget}
                className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
              >
                {editingBudget ? "Save Changes" : "Add Budget"}
              </button>
            </div>
          </div>
        </div>
      )}

    </Layout>
  );
}
