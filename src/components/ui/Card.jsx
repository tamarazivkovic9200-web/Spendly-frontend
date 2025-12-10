export default function Card({ children, className = "", onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden
        rounded-3xl p-6 shadow-lg
        border border-white/40
        bg-white/30 backdrop-blur-2xl
        transition-all duration-300
        ${className}
        ${onClick ? "cursor-pointer" : ""}
      `}
    >

      {/* WAVE BACKGROUND */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage: "url('/wave-bg-wide.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* CONTENT */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}