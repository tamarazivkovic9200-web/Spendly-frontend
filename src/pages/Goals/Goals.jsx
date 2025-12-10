import { useState, useEffect } from "react";
import Layout from "../../layout/MainLayout";
import api from "../../api/axios";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [form, setForm] = useState({
    name: "",
    target_amount: "",
    saved_amount: "",
    deadline: "",
  });

  // LOAD GOALS
  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const res = await api.get("/goals/");
      setGoals(res.data);
    } catch (err) {
      console.error("LOAD GOALS ERROR:", err);
    }
  };

  // OPEN ADD MODAL
  const openAdd = () => {
    setEditingGoal(null);
    setForm({
      name: "",
      target_amount: "",
      saved_amount: "",
      deadline: "",
    });
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEdit = (goal) => {
    setEditingGoal(goal);
    setForm({
      name: goal.name,
      target_amount: goal.target_amount,
      saved_amount: goal.saved_amount,
      deadline: goal.deadline || "",
    });
    setShowModal(true);
  };

  // SAVE GOAL
  const saveGoal = async () => {
    if (!form.name || !form.target_amount) return;

    const payload = {
      name: form.name,
      target_amount: Number(form.target_amount),
      saved_amount: Number(form.saved_amount),
      deadline: form.deadline || null,
    };

    try {
      if (editingGoal) {
        await api.put(`/goals/${editingGoal.id}/`, payload);
      } else {
        await api.post("/goals/", payload);
      }

      setShowModal(false);
      loadGoals();
    } catch (err) {
      console.error("SAVE ERROR:", err.response?.data || err);
    }
  };

  // DELETE
  const deleteGoal = async (id) => {
    try {
      await api.delete(`/goals/${id}/`);
      loadGoals();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  };

  // PROGRESS CALCULATION
  const getPercent = (goal) => {
    if (!goal.target_amount) return 0;
    return Math.round((goal.saved_amount / goal.target_amount) * 100);
  };

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  const getStatus = (goal, percent) => {
    if (percent >= 100) return { label: "Goal Reached", color: "text-green-600" };
    if (percent >= 70) return { label: "Almost There", color: "text-indigo-600" };
    if (percent >= 40) return { label: "On Track", color: "text-blue-600" };
    return { label: "Behind", color: "text-red-600" };
  };

  return (
    <Layout>

      {/* ⭐ CENTERED WRAPPER */}
      <div className="max-w-6xl mx-auto mt-20">

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900">Goals</h1>

          <button
            onClick={openAdd}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
          >
            + Add Goal
          </button>
        </div>

        {/* GOALS LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {goals.map((goal) => {
            const percent = getPercent(goal);
            const clamped = clamp(percent, 0, 100);
            const status = getStatus(goal, percent);

            let barColor = "bg-indigo-500";
            if (percent >= 100) barColor = "bg-green-500";
            else if (percent >= 70) barColor = "bg-purple-500";
            else if (percent >= 40) barColor = "bg-blue-500";
            else barColor = "bg-red-500";

            return (
              <div
                key={goal.id}
                className="bg-white rounded-2xl shadow p-6 flex flex-col"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">{goal.name}</h2>

                  <span className={`text-sm font-bold ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                {/* PROGRESS BAR */}
                <div className="mt-4 w-full bg-slate-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${barColor}`}
                    style={{ width: `${clamped}%` }}
                  ></div>
                </div>

                <p className="text-xs text-slate-600 mt-2 mb-4">
                  Saved: ${goal.saved_amount} / ${goal.target_amount} ({percent}%)
                </p>

                {goal.deadline && (
                  <p className="text-xs text-slate-500 mb-3">
                    Deadline: {goal.deadline}
                  </p>
                )}

                {/* ACTION BUTTONS */}
                <div className="flex gap-4 text-lg">
                  <button onClick={() => openEdit(goal)}>✏️</button>
                  <button onClick={() => deleteGoal(goal.id)}>🗑️</button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm z-[9999]">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-[420px]">
            <h2 className="text-3xl font-bold mb-8">
              {editingGoal ? "Edit Goal" : "Add Goal"}
            </h2>

            {/* NAME */}
            <label className="block mb-2 font-medium text-slate-700">Goal Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6"
            />

            {/* TARGET AMOUNT */}
            <label className="block mb-2 font-medium text-slate-700">Target Amount</label>
            <input
              type="number"
              value={form.target_amount}
              onChange={(e) => setForm({ ...form, target_amount: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6"
            />

            {/* SAVED AMOUNT */}
            <label className="block mb-2 font-medium text-slate-700">Saved Amount</label>
            <input
              type="number"
              value={form.saved_amount}
              onChange={(e) => setForm({ ...form, saved_amount: e.target.value })}
              className="w-full p-3 border rounded-xl mb-6"
            />

            {/* DEADLINE */}
            <label className="block mb-2 font-medium text-slate-700">Deadline (optional)</label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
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
                onClick={saveGoal}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
              >
                {editingGoal ? "Save Changes" : "Add Goal"}
              </button>
            </div>
          </div>
        </div>
      )}

    </Layout>
  );
}