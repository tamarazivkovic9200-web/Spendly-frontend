import Card from "./ui/Card";

export default function StatCard({ title, amount, color = "text-indigo-500" }) {
  return (
    <Card
      className="
        group cursor-pointer transition-all duration-300 
        hover:shadow-2xl hover:scale-[1.03]
        relative overflow-hidden
      "
    >
      {/* Pastel glow background blobs */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <div className="absolute w-40 h-40 bg-purple-300/40 rounded-full blur-2xl -top-6 -left-6"></div>
        <div className="absolute w-40 h-40 bg-pink-200/40 rounded-full blur-2xl bottom-0 right-0"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10">
        {/* Title */}
        <p className="text-sm text-slate-600 group-hover:text-slate-700 transition font-medium">
          {title}
        </p>

        {/* Amount */}
        <p
          className={`
            text-4xl font-extrabold tracking-tight drop-shadow-sm mt-2
            ${color}
          `}
        >
          {amount}
        </p>

        {/* Gradient underline (like screenshot) */}
        <div
          className="
            mt-3 h-1 w-16 rounded-full 
            bg-gradient-to-r from-indigo-300 to-purple-300 
            opacity-60 group-hover:opacity-90 transition-all
          "
        />
      </div>
    </Card>
  );
}