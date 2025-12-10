import Card from "./ui/Card";
import { Link } from "react-router-dom";

export default function Goals({ goals = [] }) {
  // Ako nema goals podataka — empty state
  if (!goals || goals.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-slate-800">Your Goals</h2>

          <Link
            to="/goals"
            className="text-indigo-600 text-sm font-medium hover:text-indigo-800 transition"
          >
            See All →
          </Link>
        </div>

        <p className="text-slate-500 text-sm">No goals added yet.</p>
      </Card>
    );
  }

  // Pretvori backend goal u UI format
  const uiGoals = goals.map((g, index) => ({
    id: g.id,
    name: g.name,
    saved: Number(g.saved_amount),
    target: Number(g.target_amount),
    color: index % 2 === 0 ? "#6366F1" : "#8B5CF6",
  }));

  return (
    <Card className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-slate-800">Your Goals</h2>

        <Link
          to="/goals"
          className="text-indigo-600 text-sm font-medium hover:text-indigo-800 transition"
        >
          See All →
        </Link>
      </div>

      <div className="flex gap-6">
        {uiGoals.slice(0, 2).map((g) => {
          const pct = Math.round((g.saved / g.target) * 100);

          return (
            <div
              key={g.id}
              className="
                relative bg-white/40 rounded-2xl p-4 w-44
                backdrop-blur-xl border border-white/50 shadow-md
                hover:shadow-xl hover:scale-[1.02] transition-all duration-300
                flex flex-col items-center text-center
              "
            >
              {/* Glow blobs */}
              <div className="absolute inset-0 opacity-50 pointer-events-none">
                <div className="absolute w-24 h-24 bg-purple-200/40 rounded-full blur-xl -top-4 -left-4"></div>
                <div className="absolute w-24 h-24 bg-pink-200/40 rounded-full blur-xl bottom-0 right-0"></div>
              </div>

              {/* Progress circle */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    d="
                      M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831
                    "
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="3.5"
                  />

                  <path
                    d="
                      M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                    "
                    fill="none"
                    stroke={g.color}
                    strokeWidth="3.5"
                    strokeDasharray={`${pct}, 100`}
                    strokeLinecap="round"
                  />
                </svg>

                <span className="absolute text-sm font-semibold text-slate-700">
                  {pct}%
                </span>
              </div>

              {/* Labels */}
              <p className="relative z-10 font-semibold mt-2 truncate">{g.name}</p>
              <p className="relative z-10 text-sm text-slate-600">
                ${g.saved} / ${g.target}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}