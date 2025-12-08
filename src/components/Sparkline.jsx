import { LineChart, Line, ResponsiveContainer } from "recharts";

const data = [
  { value: 20 },
  { value: 40 },
  { value: 25 },
  { value: 50 },
  { value: 45 },
  { value: 60 },
];

export default function Sparkline() {
  return (
    <div className="w-full h-10">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke="#6366F1"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}