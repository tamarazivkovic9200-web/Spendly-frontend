import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/LandingPage/Landing";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import Dashboard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Budgets from "./pages/Budgets/Budgets";
import Goals from "./pages/Goals/Goals";
import Settings from "./pages/Settings/Settings";

import MainLayout from "./layout/MainLayout";

import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <BrowserRouter>

      {/* 🔥 TOAST POPUP SUPPORT (mora biti u root) */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
          style: {
            borderRadius: "10px",
            background: "#fff",
            color: "#333",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          },
        }}
      />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PRIVATE ROUTES */}
        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/transactions"
          element={
            <MainLayout>
              <Transactions />
            </MainLayout>
          }
        />

        <Route
          path="/budgets"
          element={
            <MainLayout>
              <Budgets />
            </MainLayout>
          }
        />

        <Route
          path="/goals"
          element={
            <MainLayout>
              <Goals />
            </MainLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <MainLayout>
              <Settings />
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
