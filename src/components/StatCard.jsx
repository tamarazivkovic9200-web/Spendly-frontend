export default function StatCard({
  title,
  amount,
  color = "text-indigo-600",
  editable = false,
  onClick,
}) {
  return (
    <div
      onClick={editable ? onClick : undefined}
      className="
        relative overflow-hidden
        p-6 rounded-[26px]
        shadow-lg hover:shadow-xl
        transition-all duration-300
        cursor-pointer
        border border-white/30
        bg-white/20 backdrop-blur-xl
      "
      style={{
        backgroundImage: "url('/wave-bg-wide.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative z-10">
        <p className="text-sm font-medium text-slate-700">{title}</p>
        <h2 className={`text-3xl font-semibold mt-2 ${color}`}>
          {amount}
        </h2>
      </div>
    </div>
  );
}