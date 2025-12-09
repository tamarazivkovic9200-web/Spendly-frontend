import { useState, useEffect } from "react";
import Layout from "../../layout/MainLayout";
import api from "../../api/axios";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: "",
    year: "",
  });

  // ============================
  // LOAD categories + budgets
  // ============================
  useEffect(() => {
    loadBudgets();
    loadCategories();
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

  // ============================
  // MODALS
  // ============================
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

  // ============================
  // SAVE BUDGET
  // ============================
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

  // ============================
  // DELETE
  // ============================
  const deleteBudget = async (id) => {
    try {
      await api.delete(`/budgets/${id}/`);
      loadBudgets();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  };

  // ============================
  // UI HELPERS
  // ============================
  const getPercent = (b) => {
    const spent = 0; // kasnije priključiš real spent
    return Math.round((spent / b.amount) * 100) || 0;
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900">Budgets</h1>

        <button
          onClick={openAdd}
          className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
        >
          + Add Budget
        </button>
      </div>

      {/* BUDGET LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {budgets.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-2xl shadow p-6 flex flex-col"
          >
            <div className="flex justify-between">
              <h2 className="text-xl font-semibold">{b.category_name}</h2>
              <span className="text-sm font-bold text-indigo-600">
                {getPercent(b)}%
              </span>
            </div>

            <div className="mt-3 w-full bg-slate-200 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-indigo-500"
                style={{ width: `${getPercent(b)}%` }}
              ></div>
            </div>

            <p className="text-xs text-slate-600 mt-2 mb-4">
              Budget: ${b.amount}
            </p>

            <div className="flex gap-4 text-lg">
              <button onClick={() => openEdit(b)}>✏️</button>
              <button onClick={() => deleteBudget(b.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {/* ============================
          MODAL
      ============================ */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm z-[9999]">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-[420px]">

            <h2 className="text-3xl font-bold mb-8">
              {editingBudget ? "Edit Budget" : "Add Budget"}
            </h2>

            {/* CATEGORY */}
            <label className="block mb-2 font-medium text-slate-700">Category</label>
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
            <label className="block mb-2 font-medium text-slate-700">
              Budget Amount ($)
            </label>
            <input
              type="number"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6"
            />

            {/* MONTH */}
            <label className="block mb-2 font-medium text-slate-700">
              Month (1–12)
            </label>
            <input
              type="number"
              min="1"
              max="12"
              placeholder="Month"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6"
            />

            {/* YEAR */}
            <label className="block mb-2 font-medium text-slate-700">
              Year
            </label>
            <input
              type="number"
              placeholder="Year"
              min="2020"
              max="2100"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className="w-full p-3 border rounded-xl mb-8"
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
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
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