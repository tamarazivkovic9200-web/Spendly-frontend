import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
    LayoutGrid,
    Wallet,
    PiggyBank,
    Target,
    Settings,
} from "lucide-react";

export default function Sidebar() {
    const [expanded, setExpanded] = useState(false);

    const menu = [
        { name: "Dashboard", icon: <LayoutGrid size={22} />, to: "/dashboard" },
        { name: "Transactions", icon: <Wallet size={22} />, to: "/transactions" },
        { name: "Budgets", icon: <PiggyBank size={22} />, to: "/budgets" },
        { name: "Goals", icon: <Target size={22} />, to: "/goals" },
        { name: "Settings", icon: <Settings size={22} />, to: "/settings" },
    ];

    return (
        <div
            onMouseEnter={() => setExpanded(true)}
            onMouseLeave={() => setExpanded(false)}
            className={`
                h-screen fixed left-0 top-0 z-40 flex flex-col
                transition-all duration-300 ease-in-out
                ${expanded ? "w-56" : "w-20"}
                bg-gradient-to-b from-purple-400 via-fuchsia-500 to-indigo-700
                text-white shadow-xl
            `}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 py-6">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center font-bold text-lg">
                    S
                </div>

                {expanded && (
                    <span className="text-xl font-semibold tracking-wide">Spendly</span>
                )}
            </div>

            {/* MENU */}
            <nav className="flex flex-col mt-4 gap-1">
                {menu.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) =>
                            `
                                flex items-center gap-4
                                px-4 py-3 mx-2 rounded-xl cursor-pointer
                                transition-all duration-200
                                ${
                                    isActive
                                        ? "bg-white text-purple-700 shadow-md"
                                        : "text-white/90 hover:bg-white/10"
                                }
                            `
                        }
                    >
                        {item.icon}

                        {expanded && (
                            <span className="text-sm font-medium">{item.name}</span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* LOGOUT BUTTON */}
            <div className="mt-auto mb-4 px-2">
                <button
                    onClick={() => {
                        localStorage.removeItem("access");
                        localStorage.removeItem("refresh");
                        window.location.href = "/login";
                    }}
                    className="
                        flex items-center gap-4 w-full
                        px-4 py-3 rounded-xl 
                        text-red-200 hover:bg-white/10 
                        transition cursor-pointer
                    "
                >
                    <span className="text-xl"></span>

                    {expanded && (
                        <span className="text-sm font-medium">Log Out</span>
                    )}
                </button>
            </div>

            {/* FOOTER */}
            <div className="px-4 pb-6 text-white/70 text-xs">
                © 2025 Spendly
            </div>
        </div>
    );
}
