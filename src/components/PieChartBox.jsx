import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Card from "./ui/Card";

const data = [
  { name: "Food", value: 400 },
  { name: "Shopping", value: 300 },
  { name: "Transport", value: 200 },
  { name: "Entertainment", value: 150 },
];

const COLORS = ["#a5b4fc", "#c4b5fd", "#fbcfe8", "#fde68a"];

export default function PieChartBox() {
  return (
    <Card className="relative overflow-hidden h-full">

      {/* Pastel Blobs */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <div className="absolute -top-6 -right-6 w-28 h-28 bg-pink-200/50 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-200/40 rounded-full blur-xl"></div>
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-slate-800 mb-4 relative z-10">
        Spending Breakdown
      </h2>

      {/* Chart Container FIXED to avoid width(-1) errors */}
      <div className="relative z-10 w-full min-h-[260px] flex items-center justify-center">
        <div className="w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  background: "rgba(255,255,255,0.8)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.4)",
                  backdropFilter: "blur(8px)",
                }}
              />

              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                cornerRadius={8}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-3 mt-4 relative z-10">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ background: COLORS[i] }}
            ></span>
            <span className="text-sm text-slate-700">{item.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}