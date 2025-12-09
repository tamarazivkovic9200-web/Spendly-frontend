import { useEffect, useState } from "react";
import api from "../../api/axios";
import { jwtDecode } from "jwt-decode";

import StatCard from "../../components/StatCard";
import SpendingOverview from "../../components/SpendingOverview";
import Budgets from "../../components/Budgets";
import Goals from "../../components/Goals";
import TransactionsList from "../../components/TransactionsList";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);

  // Load user from token
  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      const decoded = jwtDecode(token);
      setUser(decoded);
    }
  }, []);

  // Load categories
  useEffect(() => {
    api.get("/categories/")
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Balance" amount="$1,850" color="text-indigo-600" />
        <StatCard title="Income" amount="$2,300" color="text-green-600" />
        <StatCard title="Expenses" amount="$450" color="text-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <SpendingOverview />
        </div>
        <Goals />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Budgets />
        <TransactionsList />
      </div>
    </div>
  );
}
