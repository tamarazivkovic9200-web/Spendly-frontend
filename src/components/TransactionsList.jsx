import Card from "./ui/Card";

export default function TransactionsList() {
  const items = [
    { name: "Starbucks ☕", date: "Today", amount: -6.5 },
    { name: "Groceries 🛒", date: "Yesterday", amount: -32.1 },
    { name: "Salary 💼", date: "Dec 1", amount: 1250 },
    { name: "Netflix 🎬", date: "Dec 1", amount: -9.99 },
  ];

  return (
    <Card className="relative p-6">

      {/* GLOW BACKGROUND BLOBS */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute w-40 h-40 bg-purple-200/50 rounded-full blur-2xl -top-6 -left-6"></div>
        <div className="absolute w-28 h-28 bg-indigo-200/50 rounded-full blur-xl bottom-0 right-0"></div>
      </div>

      <h2 className="text-xl font-semibold text-slate-800 mb-4 relative z-10">
        Latest Transactions
      </h2>

      <ul className="relative z-10 divide-y divide-white/40">
        {items.map((t, i) => (
          <li
            key={i}
            className="
              flex justify-between items-center py-4 
              hover:scale-[1.01] hover:bg-white/40 
              transition-all duration-300 rounded-xl px-2
            "
          >
            {/* LEFT SECTION */}
            <div>
              <p className="font-medium text-slate-800">{t.name}</p>
              <p className="text-sm text-slate-500">{t.date}</p>
            </div>

            {/* AMOUNT */}
            <p
              className={`text-sm font-bold ${
                t.amount < 0 ? "text-red-500" : "text-green-600"
              }`}
            >
              {t.amount < 0 ? "-" : "+"}${Math.abs(t.amount)}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
