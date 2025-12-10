import { useEffect, useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    first_name: "",
    username: "",
    email: "",
    avatar: null,
  });

  const [preview, setPreview] = useState(null);
  const [password, setPassword] = useState({
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);

  // LOAD USER SETTINGS
  useEffect(() => {
    api
      .get("/settings/")
      .then((res) => {
        setUser(res.data);
        if (res.data.avatar) setPreview(res.data.avatar);
      })
      .catch((err) => console.error("SETTINGS ERROR:", err));
  }, []);

  // HANDLE INPUTS
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // HANDLE AVATAR UPLOAD
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUser({ ...user, avatar: file });

    // preview
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  // SAVE USER INFO — WITH TOAST + REDIRECT
  const saveUser = async () => {
    const formData = new FormData();
    formData.append("username", user.username);
    formData.append("email", user.email);
    formData.append("first_name", user.first_name);
    if (user.avatar instanceof File) formData.append("avatar", user.avatar);

    try {
      setLoading(true);
      await api.put("/settings/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Profile updated!", { duration: 1500 });

      // Smooth redirect after toast
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {
      console.error(err);
      toast.error("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  // CHANGE PASSWORD
  const changePassword = async () => {
    if (password.new_password !== password.confirm_password) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      await api.put("/settings/password/", {
        new_password: password.new_password,
      });

      toast.success("Password updated!");

      setPassword({ new_password: "", confirm_password: "" });
    } catch (err) {
      toast.error("Error updating password");
      console.error(err);
    }
  };

  // DELETE ACCOUNT
  const deleteAccount = async () => {
    if (!window.confirm("Are you sure? This cannot be undone.")) return;

    try {
      await api.delete("/settings/delete/");
      localStorage.clear();

      toast.success("Account deleted");

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      toast.error("Error deleting account");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-white rounded-2xl shadow-md">

      {/* AVATAR */}
      <div className="flex flex-col items-center">
        <img
          src={preview || "https://via.placeholder.com/120"}
          className="w-28 h-28 rounded-full object-cover border"
          alt="avatar"
        />

        <label className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg cursor-pointer">
          Choose Photo
          <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
        </label>
      </div>

      {/* USER INFO */}
      <div className="mt-10">
        <label className="block text-sm font-medium">Full Name</label>
        <input
          name="first_name"
          value={user.first_name}
          onChange={handleChange}
          className="w-full mt-1 p-3 rounded-lg border"
        />

        <label className="block text-sm font-medium mt-4">Username</label>
        <input
          name="username"
          value={user.username}
          onChange={handleChange}
          className="w-full mt-1 p-3 rounded-lg border"
        />

        <label className="block text-sm font-medium mt-4">Email</label>
        <input
          name="email"
          value={user.email}
          onChange={handleChange}
          className="w-full mt-1 p-3 rounded-lg border"
        />

        <button
          onClick={saveUser}
          disabled={loading}
          className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg w-full"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* SECURITY */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Security</h3>

        <label className="block text-sm font-medium">New Password</label>
        <input
          type="password"
          value={password.new_password}
          onChange={(e) => setPassword({ ...password, new_password: e.target.value })}
          className="w-full mt-1 p-3 rounded-lg border"
        />

        <label className="block text-sm font-medium mt-4">Confirm Password</label>
        <input
          type="password"
          value={password.confirm_password}
          onChange={(e) => setPassword({ ...password, confirm_password: e.target.value })}
          className="w-full mt-1 p-3 rounded-lg border"
        />

        <button
          onClick={changePassword}
          className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg w-full"
        >
          Update Password
        </button>
      </div>

      {/* DELETE ACCOUNT */}
      <div className="mt-12 border-t pt-6">
        <h3 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h3>

        <button
          onClick={deleteAccount}
          className="bg-red-500 text-white px-6 py-3 rounded-lg w-full"
        >
          Delete Account
        </button>
      </div>

    </div>
  );
}