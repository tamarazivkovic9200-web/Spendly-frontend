export default function Card({ children, className = "" }) {
  return (
    <div
      className={`
        rounded-3xl p-6 shadow-lg border border-white/40
        bg-white/30 backdrop-blur-2xl
        bg-gradient-to-br from-white/60 via-white/20 to-white/10
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}