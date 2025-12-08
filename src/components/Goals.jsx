import Card from "./ui/Card";

export default function Goals() {
  const goals = [
    { id: 1, name: "New Laptop", saved: 500, target: 1200, color: "#6366F1" },
    { id: 2, name: "Vacation Trip", saved: 450, target: 1500, color: "#8B5CF6" },
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Your Goals
      </h2>

      <div className="flex gap-6">
        {goals.map((g) => {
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
              {/* Pastel Glow Blobs */}
              <div className="absolute inset-0 opacity-50 pointer-events-none">
                <div className="absolute w-24 h-24 bg-purple-200/40 rounded-full blur-xl -top-4 -left-4"></div>
                <div className="absolute w-24 h-24 bg-pink-200/40 rounded-full blur-xl bottom-0 right-0"></div>
              </div>

              {/* CIRCLE PROGRESS */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  {/* Background circle */}
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="3.5"
                  />

                  {/* Progress */}
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831"
                    fill="none"
                    stroke={g.color}
                    strokeWidth="3.5"
                    strokeDasharray={`${pct}, 100`}
                    strokeLinecap="round"
                  />
                </svg>

                {/* Percentage in center */}
                <span className="absolute text-sm font-semibold text-slate-700">
                  {pct}%
                </span>
              </div>

              {/* GOAL LABEL */}
              <p className="relative z-10 font-semibold mt-2">{g.name}</p>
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