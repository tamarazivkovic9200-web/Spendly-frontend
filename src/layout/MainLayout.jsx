import Sidebar from "../components/Sidebar";

export default function Layout({ children }) {
  return (
    <div className="flex bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10 w-full max-w-[1500px] mx-auto">
        {children}
      </main>
    </div>
  );
}
