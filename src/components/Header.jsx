export default function Header() {
  return (
    <header
      className="
        w-full rounded-3xl p-5 mb-8
        bg-gradient-to-r from-white/60 via-purple-50/50 to-indigo-50/60
        backdrop-blur-2xl
        border border-white/40
        shadow-[0_8px_20px_rgba(0,0,0,0.05)]
        flex justify-between items-center
        transition-all duration-300
      "
    >
      {/* LEFT SIDE */}
      <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
        Welcome back, Tamara <span className="animate-pulse">👋</span>
      </h1>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        <div className="text-right leading-tight">
          <p className="font-semibold text-slate-700">Tamara</p>
          <p className="text-xs text-slate-500">Welcome back</p>
        </div>

        <img
          src="https://i.pravatar.cc/150?img=47"
          alt="Avatar"
          className="
            w-12 h-12 rounded-full border border-white/50 shadow-md
            hover:scale-105 transition
          "
        />
      </div>
    </header>
  );
}