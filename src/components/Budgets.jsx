import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "./ui/Card";
import api from "../api/axios";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadBudgets();
    loadTransactions();
  }, []);

  const loadBudgets = async () => {
    try {
      const res = await api.get("/budgets/");
      setBudgets(res.data);
    } catch (err) {
      console.log("LOAD BUDGETS ERROR:", err);
    }
  };

  const loadTransactions = async () => {
    try {
      const res = await api.get("/transactions/");
      setTransactions(res.data);
    } catch (err) {
      console.log("LOAD TX ERROR:", err);
    }
  };

  // Calculate spent per budget
  const getSpent = (budget) => {
    const month = budget.month;
    const year = budget.year;

    const spent = transactions
      .filter(
        (t) =>
          t.category === budget.category &&
          t.type === "expense" &&
          new Date(t.date).getMonth() + 1 === month &&
          new Date(t.date).getFullYear() === year
      )
      .reduce((sum, t) => {
        const val = Number(t.amount);
        return sum + (val < 0 ? Math.abs(val) : val);
      }, 0);

    return spent;
  };

  const pastelColors = [
    "from-indigo-400 to-purple-400",
    "from-pink-400 to-fuchsia-400",
    "from-blue-400 to-sky-400",
    "from-emerald-400 to-teal-400",
  ];

  const preview = budgets.slice(0, 3); // show max 3 budgets

  return (
    <Card className="p-6 relative">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-xl font-semibold text-slate-800">Budgets</h2>

        <Link
          to="/budgets"
          className="text-indigo-600 text-sm font-medium hover:text-indigo-800 transition"
        >
          See All →
        </Link>
      </div>

      {/* EMPTY STATE */}
      {preview.length === 0 ? (
        <p className="text-slate-500 text-sm">No budgets yet.</p>
      ) : (
        <div className="flex flex-col gap-5">
          {preview.map((b, index) => {
            const spent = getSpent(b);
            const limit = Number(b.amount);
            const pct = Math.round((spent / limit) * 100);

            return (
              <div
                key={b.id}
                className="
                  relative bg-white/50 border border-white/40 
                  backdrop-blur-xl rounded-2xl p-4 shadow-md
                  hover:shadow-xl hover:scale-[1.01] transition-all duration-300
                "
              >
                {/* Glow blobs */}
                <div className="absolute inset-0 opacity-40 pointer-events-none">
                  <div className="absolute w-32 h-32 bg-purple-200/40 blur-2xl rounded-full -top-6 -left-6"></div>
                  <div className="absolute w-20 h-20 bg-pink-200/40 blur-xl rounded-full bottom-0 right-0"></div>
                </div>

                {/* Header */}
                <div className="relative z-10 flex justify-between mb-2">
                  <p className="font-semibold text-slate-800">{b.category_name}</p>
                  <p className="text-sm font-semibold text-slate-700">{pct}%</p>
                </div>

                {/* Progress bar */}
                <div className="relative z-10 w-full h-3 bg-white/60 rounded-full overflow-hidden">
                  <div
                    className={`
                      h-full rounded-full bg-gradient-to-r 
                      ${pastelColors[index % pastelColors.length]}
                    `}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  ></div>
                </div>

                {/* Spent info */}
                <p className="relative z-10 mt-2 text-xs text-slate-600">
                  Spent ${spent} of ${limit}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}