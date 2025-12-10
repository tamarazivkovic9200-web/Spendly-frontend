import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";

export default function SpendingOverview({ income, expenses, balance }) {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const pct = income > 0 ? (expenses / income) * 100 : 0;

    let start = 0;
    const end = pct;
    const duration = 800;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setPercentage(start);
    }, 16);

    return () => clearInterval(counter);
  }, [income, expenses]);

  const data = [
    { name: "Expenses", value: expenses },
    { name: "Remaining", value: balance },
  ];

  const COLORS = ["#fda4af", "#93c5fd"]; // pink + soft blue

  return (
    <div
      className="
        p-6 rounded-2xl shadow-lg
        bg-gradient-to-br from-white/70 via-white/40 to-white/20
        backdrop-blur-xl border border-white/40
      "
    >
      {/* TITLE */}
      <h2 className="text-lg font-semibold mb-4">Spending Overview</h2>

      {/* CHART */}
      <div className="relative w-full h-[260px]">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => {
                const minSlice =
                  entry.name === "Expenses" && entry.value < 1 ? 1 : entry.value;

                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index]}
                    stroke="white"
                    strokeWidth={3}
                    value={minSlice}
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* PERCENTAGE CENTER TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-2xl font-bold text-indigo-600">
            {percentage.toFixed(1)}%
          </p>
          <p className="text-xs text-slate-500">spent</p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-4 flex justify-around text-sm text-slate-700">
        <p>
          Expenses:{" "}
          <span className="font-bold text-red-500">
            ${expenses.toLocaleString()}
          </span>
        </p>

        <p>
          Balance:{" "}
          <span className="font-bold text-indigo-500">
            ${balance.toLocaleString()}
          </span>
        </p>
      </div>
    </div>
  );
}