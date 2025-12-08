import Card from "./ui/Card";

export default function Budgets() {
  const budgets = [
    { id: 1, name: "Food", spent: 120, limit: 300, color: "from-indigo-400 to-purple-400" },
    { id: 2, name: "Shopping", spent: 250, limit: 500, color: "from-pink-400 to-fuchsia-400" },
    { id: 3, name: "Transport", spent: 60, limit: 150, color: "from-blue-400 to-sky-400" },
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-6">Budgets</h2>

      <div className="flex flex-col gap-5">
        {budgets.map((b) => {
          const pct = Math.round((b.spent / b.limit) * 100);

          return (
            <div
              key={b.id}
              className="
                relative bg-white/50 border border-white/40 
                backdrop-blur-xl rounded-2xl p-4 shadow-md
                hover:shadow-xl hover:scale-[1.01] transition-all duration-300
              "
            >
              {/* Background glow blobs */}
              <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="absolute w-32 h-32 bg-purple-200/40 blur-2xl rounded-full -top-6 -left-6"></div>
                <div className="absolute w-20 h-20 bg-pink-200/40 blur-xl rounded-full bottom-0 right-0"></div>
              </div>

              {/* Budget Name + Percentage */}
              <div className="relative z-10 flex justify-between mb-2">
                <p className="font-semibold text-slate-800">{b.name}</p>
                <p className="text-sm font-semibold text-slate-700">{pct}%</p>
              </div>

              {/* PASTEL PROGRESS BAR */}
              <div className="relative z-10 w-full h-3 bg-white/60 rounded-full overflow-hidden">
                <div
                  className={`
                    h-full rounded-full bg-gradient-to-r ${b.color}
                    transition-all duration-700
                  `}
                  style={{ width: `${pct}%` }}
                ></div>
              </div>

              {/* Spent / Limit */}
              <p className="relative z-10 mt-2 text-xs text-slate-600">
                Spent ${b.spent} of ${b.limit}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}