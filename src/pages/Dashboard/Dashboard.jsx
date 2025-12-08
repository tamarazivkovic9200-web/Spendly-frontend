// src/pages/Dashboard/Dashboard.jsx
import Layout from "../../layout/MainLayout";
import StatCard from "../../components/StatCard";
import SpendingOverview from "../../components/SpendingOverview";
import PieChartBox from "../../components/PieChartBox";
import Budgets from "../../components/Budgets";
import Goals from "../../components/Goals";
import TransactionsList from "../../components/TransactionsList";

export default function Dashboard() {
  return (
    <Layout>
      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Balance" amount="$1,850" icon="💰" color="text-indigo-600" />
        <StatCard title="Income" amount="$2,300" icon="⬆️" color="text-green-600" />
        <StatCard title="Expenses" amount="$450" icon="⬇️" color="text-red-500" />
      </div>

      {/* CHARTS + GOALS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <SpendingOverview />
        </div>
        <Goals />
      </div>

      {/* BUDGETS + LATEST TRANSACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Budgets />
        <TransactionsList />
      </div>
    </Layout>
  );
}
