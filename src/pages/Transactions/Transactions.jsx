import { useState } from "react";
import Layout from "../../layout/MainLayout";

// ------- MOCK DATA -------
const initialTransactions = [
  { id: 1, merchant: "Starbucks", category: "Coffee", type: "expense", amount: -6.5, date: "2025-12-08" },
  { id: 2, merchant: "Groceries", category: "Food", type: "expense", amount: -42.9, date: "2025-12-07" },
  { id: 3, merchant: "Salary", category: "Income", type: "income", amount: 1250, date: "2025-12-01" },
  { id: 4, merchant: "Netflix", category: "Entertainment", type: "expense", amount: -9.99, date: "2025-12-01" },
  { id: 5, merchant: "Zara", category: "Shopping", type: "expense", amount: -69.0, date: "2025-11-30" },
  { id: 6, merchant: "Gym", category: "Health", type: "expense", amount: -25.0, date: "2025-11-29" },
  { id: 7, merchant: "Gift", category: "Income", type: "income", amount: 150, date: "2025-11-29" },
];

const filters = ["All", "Income", "Expense", "Food", "Coffee", "Entertainment", "Shopping", "Health"];

export default function Transactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const itemsPerPage = 5;
  const [page, setPage] = useState(1);

  const filtered = transactions.filter((t) => {
    const matchesFilter =
      activeFilter === "All" ||
      t.type.toLowerCase() === activeFilter.toLowerCase() ||
      t.category.toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch =
      t.merchant.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800">Transactions</h1>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition"
        >
          + Add Transaction
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search transactions..."
        className="w-full max-w-md p-3 mb-6 rounded-xl shadow bg-white border border-slate-200"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-6">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => {
              setActiveFilter(f);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              activeFilter === f
                ? "bg-indigo-600 text-white shadow"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Merchant</th>
              <th className="py-3">Category</th>
              <th className="py-3">Date</th>
              <th className="py-3 text-right">Amount</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {displayed.map((t) => (
              <tr key={t.id} className="border-b last:border-none">
                <td className="py-4 font-medium">{t.merchant}</td>
                <td className="py-4 text-slate-600">{t.category}</td>
                <td className="py-4 text-slate-500">{t.date}</td>

                <td className={`py-4 text-right font-semibold ${
                  t.amount < 0 ? "text-red-500" : "text-green-600"
                }`}>
                  {t.amount < 0 ? "-" : "+"}${Math.abs(t.amount)}
                </td>

                <td className="py-4 text-right">
                  <button
                    className="text-indigo-600 mr-4 hover:underline"
                    onClick={() => setShowEditModal(t.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-500 hover:underline"
                    onClick={() => setDeleteId(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {displayed.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-slate-500">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-slate-100 rounded-lg disabled:opacity-40"
          >
            Prev
          </button>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-slate-100 rounded-lg disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {/* ADD MODAL */}
      {showAddModal && (
        <TransactionModal
          title="Add Transaction"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAdd}
        />
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <TransactionModal
          title="Edit Transaction"
          onClose={() => setShowEditModal(null)}
          onSubmit={handleEdit}
          defaultData={transactions.find((t) => t.id === showEditModal)}
        />
      )}

      {/* DELETE MODAL */}
      {deleteId && (
        <ConfirmDeleteModal
          onCancel={() => setDeleteId(null)}
          onConfirm={handleDelete}
        />
      )}
    </Layout>
  );

  // ------- ADD -------
  function handleAdd(e) {
    e.preventDefault();
    const form = e.target;

    const newTransaction = {
      id: Date.now(),
      merchant: form.merchant.value,
      category: form.category.value,
      type: form.type.value,
      amount: form.type.value === "expense" ? -Math.abs(form.amount.value) : Math.abs(form.amount.value),
      date: form.date.value,
    };

    setTransactions([newTransaction, ...transactions]);
    setShowAddModal(false);
  }

  // ------- EDIT -------
  function handleEdit(e) {
    e.preventDefault();
    const form = e.target;

    setTransactions((prev) =>
      prev.map((t) =>
        t.id === showEditModal
          ? {
              ...t,
              merchant: form.merchant.value,
              category: form.category.value,
              type: form.type.value,
              amount: form.type.value === "expense" ? -Math.abs(form.amount.value) : Math.abs(form.amount.value),
              date: form.date.value,
            }
          : t
      )
    );

    setShowEditModal(null);
  }

  // ------- DELETE -------
  function handleDelete() {
    setTransactions((prev) => prev.filter((t) => t.id !== deleteId));
    setDeleteId(null);
  }
}

/* ------------------ MODALS ------------------ */

function TransactionModal({ title, onClose, onSubmit, defaultData = {} }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <form
        onSubmit={onSubmit}
        className="bg-white rounded-2xl shadow-xl p-8 w-[480px] animate-fadeIn space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">{title}</h2>

        {/* Merchant */}
        <div>
          <label className="text-sm text-gray-600">Merchant</label>
          <input
            name="merchant"
            defaultValue={defaultData.merchant || ""}
            placeholder="e.g. Starbucks"
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        {/* Category + Type */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <input
              name="category"
              defaultValue={defaultData.category || ""}
              placeholder="e.g. Food"
              className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Type</label>
            <select
              name="type"
              defaultValue={defaultData.type || "expense"}
              className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="text-sm text-gray-600">Amount</label>
          <input
            type="number"
            step="0.01"
            name="amount"
            defaultValue={Math.abs(defaultData.amount || "")}
            placeholder="0.00"
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        {/* Date */}
        <div>
          <label className="text-sm text-gray-600">Date</label>
          <input
            type="date"
            name="date"
            defaultValue={defaultData.date || ""}
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

function ConfirmDeleteModal({ onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="bg-white p-6 rounded-2xl w-[350px] shadow-xl">
        <h2 className="text-lg font-semibold mb-4">Delete Transaction?</h2>
        <p className="text-slate-600 mb-6">This action cannot be undone.</p>

        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 bg-slate-200 rounded-lg">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded-lg">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}