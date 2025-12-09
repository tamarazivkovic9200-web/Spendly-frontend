import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Card from "./ui/Card";

export default function TransactionsList() {
  const [items, setItems] = useState([]);

  // LOAD LAST 4 TRANSACTIONS
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/transactions/");
        const latest = res.data.slice(0, 4); // samo 4
        setItems(latest);
      } catch (err) {
        console.error("Error loading latest transactions:", err);
      }
    };

    load();
  }, []);

  return (
    <Card className="relative p-6 rounded-3xl shadow-xl bg-white/50 backdrop-blur-md">

      {/* DECORATION */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute w-40 h-40 bg-purple-100 rounded-full blur-2xl -top-5 -left-5"></div>
        <div className="absolute w-32 h-32 bg-blue-100 rounded-full blur-2xl bottom-0 right-0"></div>
      </div>

      {/* HEADER */}
      <div className="relative z-10 flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800">Latest Transactions</h2>

        <Link
          to="/transactions"
          className="
            text-indigo-600 font-medium text-sm
            hover:text-indigo-800 
            transition-all duration-200
          "
        >
          See All →
        </Link>
      </div>

      {/* LIST */}
      <ul className="relative z-10">
        {items.map((t) => (
          <li
            key={t.id}
            className="
              flex justify-between items-center 
              py-4 px-4 mb-3 
              bg-white/70 backdrop-blur-md
              rounded-xl shadow-sm
              hover:shadow-md hover:bg-white/90 
              transition-all duration-300
            "
          >
            {/* LEFT SIDE */}
            <div className="flex flex-col">
              <p className="text-base font-semibold text-slate-900">
                {t.merchant || t.category_name}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {new Date(t.date).toLocaleDateString()}
              </p>
            </div>

            {/* AMOUNT */}
            <p
              className={`
                text-base font-bold 
                ${t.amount < 0 ? "text-red-500" : "text-green-600"}
              `}
            >
              {t.amount < 0 ? "-" : "+"}${Math.abs(t.amount)}
            </p>
          </li>
        ))}

        {/* NO DATA */}
        {items.length === 0 && (
          <p className="text-sm text-slate-500 py-4 text-center">
            No transactions yet.
          </p>
        )}
      </ul>
    </Card>
  );
}
