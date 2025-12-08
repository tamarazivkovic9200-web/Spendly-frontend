import { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function Goals() {
  const [goals, setGoals] = useState([
    { id: 1, name: "New Laptop", target: 1200, saved: 300 },
    { id: 2, name: "Vacation Trip", target: 1500, saved: 450 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [form, setForm] = useState({
    name: "",
    target: "",
    saved: "",
  });

  // OPEN ADD MODAL
  const openAddModal = () => {
    setEditingGoal(null);
    setForm({ name: "", target: "", saved: "" });
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEditModal = (goal) => {
    setEditingGoal(goal);
    setForm({
      name: goal.name,
      target: goal.target,
      saved: goal.saved,
    });
    setShowModal(true);
  };

  // SAVE NEW OR EDITED GOAL
  const handleSave = () => {
    if (!form.name || !form.target) return;

    if (editingGoal) {
      // UPDATE EXISTING GOAL
      const updated = goals.map((g) =>
        g.id === editingGoal.id
          ? {
              ...g,
              name: form.name,
              target: Number(form.target),
              saved: Number(form.saved),
            }
          : g
      );
      setGoals(updated);
    } else {
      // ADD NEW GOAL
      const newGoal = {
        id: Date.now(),
        name: form.name,
        target: Number(form.target),
        saved: Number(form.saved),
      };
      setGoals([...goals, newGoal]);
    }

    setShowModal(false);
  };

  // DELETE GOAL
  const deleteGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  // CALCULATE %
  const getPercent = (g) =>
    Math.round((g.saved / g.target) * 100) || 0;

  return (
    <div className="flex bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900">Your Goals</h1>

          <button
            onClick={openAddModal}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
          >
            + Add Goal
          </button>
        </div>

        {/* QUICK GOAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {goals.map((g) => (
            <div
              key={g.id}
              className="bg-white rounded-2xl p-6 shadow flex flex-col items-center"
            >
              <div className="relative w-24 h-24 mb-4">
                <svg className="absolute inset-0 w-full h-full">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#6366F1"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(getPercent(g) / 100) * 251} 251`}
                    strokeLinecap="round"
                    transform="rotate(-90 48 48)"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
                  {getPercent(g)}%
                </span>
              </div>

              <p className="font-semibold text-lg">{g.name}</p>
              <p className="text-sm text-slate-500">
                ${g.saved} / ${g.target}
              </p>
            </div>
          ))}
        </div>

        {/* ALL GOALS LIST */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">All Goals</h2>

          {goals.map((g) => (
            <div key={g.id} className="mb-8">
              <div className="flex justify-between">
                <p className="font-semibold">{g.name}</p>
                <span className="font-semibold">{getPercent(g)}%</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-3 mt-2 mb-1">
                <div
                  className="h-3 bg-purple-500 rounded-full"
                  style={{ width: `${getPercent(g)}%` }}
                ></div>
              </div>

              <p className="text-xs text-slate-500 mb-2">
                Saved ${g.saved} of ${g.target}
              </p>

              <div className="flex gap-4 text-lg text-slate-500">
                <button onClick={() => openEditModal(g)}>✏️</button>
                <button onClick={() => deleteGoal(g.id)}>🗑️</button>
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
              {editingGoal ? "Edit Goal" : "Add New Goal"}
            </h2>

            <input
              type="text"
              placeholder="Goal name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 border rounded-lg mb-4"
            />

            <input
              type="number"
              placeholder="Target amount"
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="w-full p-3 border rounded-lg mb-4"
            />

            <input
              type="number"
              placeholder="Saved so far"
              value={form.saved}
              onChange={(e) => setForm({ ...form, saved: e.target.value })}
              className="w-full p-3 border rounded-lg mb-6"
            />

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                {editingGoal ? "Save Changes" : "Add Goal"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}