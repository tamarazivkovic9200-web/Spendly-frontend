
import { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function Settings() {
  const [form, setForm] = useState({
    name: "Tamara",
    username: "tamara123",
    email: "tamara@example.com",
  });

  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);

  const [notifications, setNotifications] = useState({
    email: true,
    app: true,
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Avatar upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatar(file);

    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <Sidebar />

      <div className="flex-1 p-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Settings</h1>
        <p className="text-slate-600 mb-10">
          Manage your personal information, preferences, and account.
        </p>

        {/* CARD WRAPPER */}
        <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-3xl mx-auto space-y-12 border border-slate-100">

          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-6">Profile</h2>

            <div className="flex items-center gap-8 mb-10">

              {/* Avatar Preview */}
              <div className="relative">
                <img
                  src={preview || "https://via.placeholder.com/120"}
                  className="w-28 h-28 rounded-full object-cover shadow-md border border-slate-200"
                />

                {/* Hidden input */}
                <input
                  id="avatarInput"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />

                {/* Upload Button */}
                <button
                  onClick={() => document.getElementById("avatarInput").click()}
                  className="mt-3 px-4 py-2 bg-indigo-600 text-white text-sm rounded-xl shadow hover:bg-indigo-700 transition"
                >
                  Choose Photo
                </button>
              </div>

              <div className="text-slate-500 text-sm">
                Upload your profile picture. PNG or JPG recommended.
              </div>
            </div>

            {/* INPUTS */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Full Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-600">Username</label>
                <input
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="mt-1 w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-600">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </section>

          {/* SECURITY */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-6">Security</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">New Password</label>
                <input
                  type="password"
                  className="mt-1 w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-600">Confirm Password</label>
                <input
                  type="password"
                  className="mt-1 w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>
          </section>


          {/* DANGER ZONE */}
          <section>
            <h2 className="text-2xl font-semibold text-red-600 mb-4">Danger Zone</h2>

            <div className="p-5 bg-red-50 border border-red-200 rounded-2xl flex justify-between items-center">
              <div>
                <p className="font-medium text-red-700">Delete Account</p>
                <p className="text-sm text-red-500">
                  This action is permanent and cannot be undone.
                </p>
              </div>

              <button
                onClick={() => setShowDeleteModal(true)}
                className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </section>

          {/* SAVE BUTTON */}
          <div className="pt-6">
            <button className="w-full py-3 rounded-xl bg-indigo-600 text-white text-lg font-medium shadow-md hover:bg-indigo-700 transition">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-3xl w-[360px] shadow-xl text-center">
            <h2 className="text-xl font-bold mb-3">Delete Account?</h2>
            <p className="text-slate-600 mb-6">This cannot be undone.</p>

            <div className="flex justify-between">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-slate-200 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={() => alert('Account deleted (dummy)')}
                className="px-4 py-2 bg-red-500 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
