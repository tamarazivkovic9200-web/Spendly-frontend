import { useState, useEffect } from "react";
import Layout from "../../layout/MainLayout";
import api from "../../api/axios";

const filters = ["All", "Income", "Expense"];

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const itemsPerPage = 5;
  const [page, setPage] = useState(1);

  // LOAD TRANSACTIONS
  useEffect(() => {
    api
      .get("/transactions/")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error("Error loading transactions:", err));
  }, []);

  // LOAD CATEGORIES
  useEffect(() => {
    api
      .get("/categories/")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error loading categories:", err));
  }, []);

  // FILTER + SEARCH
  const filtered = transactions.filter((t) => {
    const matchesFilter =
      activeFilter === "All" ||
      (t.type || "").toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch = (t.category_name?.toLowerCase() || "").includes(
      search.toLowerCase()
    );

    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  // ADD TRANSACTION
  async function handleAdd(e) {
    e.preventDefault();
    const form = e.target;

    const newData = {
      category: Number(form.category.value),
      type: form.type.value,
      amount: Number(form.amount.value),
      date: form.date.value,
      note: form.note.value,
    };

    try {
      const res = await api.post("/transactions/", newData);
      setTransactions([res.data, ...transactions]);
      setShowAddModal(false);
    } catch (err) {
      console.error("ADD ERROR:", err);
    }
  }

  // EDIT TRANSACTION
  async function handleEdit(e) {
    e.preventDefault();
    const form = e.target;

    const updated = {
      category: Number(form.category.value),
      type: form.type.value,
      amount: Number(form.amount.value),
      date: form.date.value,
      note: form.note.value,
    };

    try {
      const res = await api.put(`/transactions/${showEditModal}/`, updated);

      setTransactions((prev) =>
        prev.map((t) => (t.id === showEditModal ? res.data : t))
      );

      setShowEditModal(null);
    } catch (err) {
      console.error("EDIT ERROR:", err);
    }
  }

  // DELETE TRANSACTION
  async function handleDelete() {
    try {
      await api.delete(`/transactions/${deleteId}/`);
      setTransactions((prev) => prev.filter((t) => t.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  }

  return (
    <Layout>

      {/* ⭐⭐⭐ CENTER WRAPPER — kao Budgets ⭐⭐⭐ */}
      <div className="max-w-6xl mx-auto mt-20">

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
          placeholder="Search by category..."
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

        {/* TRANSACTIONS TABLE */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="py-3">Category</th>
                <th className="py-3">Date</th>
                <th className="py-3 text-right">Amount</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-slate-500">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                displayed.map((t) => (
                  <tr key={t.id} className="border-b last:border-none">
                    <td className="py-4 text-slate-600">{t.category_name}</td>
                    <td className="py-4 text-slate-500">{t.date}</td>

                    <td
                      className={`py-4 text-right font-semibold ${
                        t.type === "expense"
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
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
                ))
              )}
            </tbody>
          </table>
        </div>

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

      {/* MODALS */}
      {showAddModal && (
        <TransactionModal
          title="Add Transaction"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAdd}
          categories={categories}
        />
      )}

      {showEditModal && (
        <TransactionModal
          title="Edit Transaction"
          onClose={() => setShowEditModal(null)}
          onSubmit={handleEdit}
          defaultData={transactions.find((t) => t.id === showEditModal)}
          categories={categories}
        />
      )}

      {deleteId && (
        <ConfirmDeleteModal
          onCancel={() => setDeleteId(null)}
          onConfirm={handleDelete}
        />
      )}
    </Layout>
  );
}

/* ---------------------------------- */
/*               MODALS               */
/* ---------------------------------- */

function TransactionModal({
  title,
  onClose,
  onSubmit,
  categories,
  defaultData = {},
}) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <form
        onSubmit={onSubmit}
        className="bg-white rounded-2xl shadow-xl p-8 w-[480px] animate-fadeIn space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">{title}</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <select
              name="category"
              defaultValue={defaultData.category || ""}
              className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">Type</label>
            <select
              name="type"
              defaultValue={defaultData.type || "expense"}
              className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-600">Amount</label>
          <input
            type="number"
            step="0.01"
            name="amount"
            defaultValue={defaultData.amount || ""}
            placeholder="0.00"
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300"
            required
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Date</label>
          <input
            type="date"
            name="date"
            defaultValue={defaultData.date || ""}
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300"
            required
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Note</label>
          <textarea
            name="note"
            defaultValue={defaultData.note || ""}
            placeholder="Optional note..."
            className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-300"
          />
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button type="button" onClick={onClose} className="px-5 py-2.5 bg-gray-200 rounded-xl">
            Cancel
          </button>

          <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl">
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