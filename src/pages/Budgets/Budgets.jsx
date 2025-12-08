import { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function Budgets() {
  const [budgets, setBudgets] = useState([
    { id: 1, name: "Food", limit: 300, spent: 120 },
    { id: 2, name: "Shopping", limit: 500, spent: 250 },
    { id: 3, name: "Transport", limit: 150, spent: 60 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [form, setForm] = useState({
    name: "",
    limit: "",
    spent: "",
  });

  // OPEN ADD MODAL
  const openAdd = () => {
    setEditingBudget(null);
    setForm({ name: "", limit: "", spent: "" });
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEdit = (b) => {
    setEditingBudget(b);
    setForm({
      name: b.name,
      limit: b.limit,
      spent: b.spent,
    });
    setShowModal(true);
  };

  // SAVE NEW OR UPDATED BUDGET
  const saveBudget = () => {
    if (!form.name || !form.limit) return;

    if (editingBudget) {
      // UPDATE
      setBudgets(
        budgets.map((b) =>
          b.id === editingBudget.id
            ? {
                ...b,
                name: form.name,
                limit: Number(form.limit),
                spent: Number(form.spent),
              }
            : b
        )
      );
    } else {
      // ADD NEW
      setBudgets([
        ...budgets,
        {
          id: Date.now(),
          name: form.name,
          limit: Number(form.limit),
          spent: Number(form.spent),
        },
      ]);
    }

    setShowModal(false);
  };

  // DELETE
  const deleteBudget = (id) => {
    setBudgets(budgets.filter((b) => b.id !== id));
  };

  // PERCENT CALC
  const getPercent = (b) => Math.min(100, Math.round((b.spent / b.limit) * 100));

  return (
    <div className="flex bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900">Budgets</h1>

          <button
            onClick={openAdd}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
          >
            + Add Budget
          </button>
        </div>

        {/* BUDGET CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {budgets.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl shadow p-6 flex flex-col"
            >
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold">{b.name}</h2>
                <span className="text-sm font-bold text-indigo-600">
                  {getPercent(b)}%
                </span>
              </div>

              <div className="mt-3 w-full bg-slate-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    getPercent(b) >= 90
                      ? "bg-red-500"
                      : getPercent(b) >= 70
                      ? "bg-yellow-500"
                      : "bg-indigo-500"
                  }`}
                  style={{ width: `${getPercent(b)}%` }}
                ></div>
              </div>

              <p className="text-xs text-slate-600 mt-2 mb-4">
                Spent ${b.spent} of ${b.limit}
              </p>

              <div className="flex gap-4 text-lg">
                <button onClick={() => openEdit(b)}>✏️</button>
                <button onClick={() => deleteBudget(b.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
            <h2 className="text-2xl font-bold mb-6">
              {editingBudget ? "Edit Budget" : "Add Budget"}
            </h2>

            {/* NAME */}
            <input
              type="text"
              placeholder="Budget name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 border rounded-lg mb-4"
            />

            {/* LIMIT */}
            <input
              type="number"
              placeholder="Limit amount"
              value={form.limit}
              onChange={(e) => setForm({ ...form, limit: e.target.value })}
              className="w-full p-3 border rounded-lg mb-4"
            />

            {/* SPENT */}
            <input
              type="number"
              placeholder="Spent so far"
              value={form.spent}
              onChange={(e) => setForm({ ...form, spent: e.target.value })}
              className="w-full p-3 border rounded-lg mb-6"
            />

            {/* BUTTONS */}
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={saveBudget}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                {editingBudget ? "Save Changes" : "Add Budget"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}