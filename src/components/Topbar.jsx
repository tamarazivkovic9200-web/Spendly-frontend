import { useLocation } from "react-router-dom";

export default function Topbar() {
  const { pathname } = useLocation();

  const titles = {
    "/dashboard": "Dashboard",
    "/transactions": "Transactions",
    "/budgets": "Budgets",
    "/goals": "Goals",
    "/settings": "Settings",
  };

  const pageTitle = titles[pathname] || "Dashboard";

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm px-8 py-4 flex justify-between items-center">

      <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
        {pageTitle}
      </h1>

      <div className="flex items-center gap-3">
        <div className="text-right leading-tight">
          <p className="text-sm font-medium text-slate-700">Tamara</p>
          <p className="text-xs text-slate-400 -mt-1">Welcome back</p>
        </div>

        <img
          src="https://i.pravatar.cc/60"
          className="w-10 h-10 rounded-full border border-slate-200 shadow-sm"
        />
      </div>

    </div>
  );
}
