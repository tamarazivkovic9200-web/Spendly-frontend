import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login/", form);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-white/40">

        <h1 className="text-4xl font-extrabold text-center text-slate-900 mb-10">
          Welcome Back
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* USERNAME */}
          <div>
            <label className="text-slate-700 font-medium">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl border border-slate-300 bg-white shadow-sm focus:border-indigo-500 outline-none"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <label className="text-slate-700 font-medium">Password</label>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl border border-slate-300 bg-white shadow-sm focus:border-indigo-500 outline-none"
              required
            />

            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-11 text-slate-500"
            >
              {showPass ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-semibold shadow-lg 
                     bg-gradient-to-r from-indigo-600 to-purple-600
                     hover:scale-[1.02] transition"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-slate-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600 font-semibold">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}