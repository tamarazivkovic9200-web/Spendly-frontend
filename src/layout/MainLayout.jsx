import { useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function MainLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  // SHOW TOPBAR ONLY ON DASHBOARD
  const showTopbar =
    location.pathname === "/" ||
    location.pathname === "/dashboard";

  return (
    <div className="flex bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* MAIN AREA */}
      <main
        className={`
          flex-1 p-10 w-full max-w-[1500px] mx-auto 
          transition-[margin] duration-300
          ${isOpen ? "ml-64" : "ml-20"}
        `}
      >
        {/* TOPBAR ONLY ON DASHBOARD */}
        {showTopbar && <Topbar />}

        {/* PAGE CONTENT */}
        <div className="mt-8">
          {children}
        </div>
      </main>
    </div>
  );
}