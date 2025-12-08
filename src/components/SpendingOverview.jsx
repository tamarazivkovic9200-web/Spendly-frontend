import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", amount: 20 },
  { day: "Tue", amount: 30 },
  { day: "Wed", amount: 55 },
  { day: "Thu", amount: 45 },
  { day: "Fri", amount: 80 },
  { day: "Sat", amount: 65 },
];

export default function SpendingOverview() {
  return (
    <div className="rounded-3xl p-8 shadow-xl bg-gradient-to-br from-white/70 via-purple-50/40 to-indigo-50/60 backdrop-blur-xl">

      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Spending Overview
      </h2>

      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            {/* Subtle grid */}
            <CartesianGrid
              strokeDasharray="3 5"
              stroke="rgba(150,150,200,0.2)"
              vertical={false}
            />

            {/* X labels */}
            <XAxis
              dataKey="day"
              tick={{ fill: "#6b7280", fontSize: 14 }}
              axisLine={false}
              tickLine={false}
            />

            {/* Gradient background fill */}
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            {/* Smooth glowing line */}
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#7c3aed"
              strokeWidth={4}
              fill="url(#colorUv)"
            />

            {/* Custom tooltip */}
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
                borderRadius: "15px",
                border: "1px solid rgba(255,255,255,0.4)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.09)",
              }}
              labelStyle={{ fontWeight: "600", color: "#4b5563" }}
              itemStyle={{ color: "#7c3aed", fontWeight: "500" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}