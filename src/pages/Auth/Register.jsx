import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setUsernameError("");
    setPasswordError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    try {
      const res = await api.post("/auth/register/", {
        username: form.username,
        password: form.password,
      });

      if (res.data.access) {
        navigate("/login");
      }
    } catch (err) {
      setUsernameError("This username is already taken");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-4">
      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-md border border-white/40">

        <h1 className="text-4xl font-bold text-center text-slate-900 mb-10">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* USERNAME */}
          <div>
            <label className="text-slate-700 font-medium">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className={`w-full mt-1 p-3 rounded-xl border ${
                usernameError ? "border-red-500" : "border-slate-300"
              } bg-white shadow-sm focus:border-indigo-500 outline-none`}
              required
            />
            {usernameError && (
              <p className="text-red-500 text-sm mt-1">{usernameError}</p>
            )}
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

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <label className="text-slate-700 font-medium">
              Confirm Password
            </label>
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl border border-slate-300 bg-white shadow-sm focus:border-indigo-500 outline-none"
              required
            />

            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-11 text-slate-500"
            >
              {showConfirm ? <EyeOff /> : <Eye />}
            </button>

            {passwordError && (
              <p className="text-red-500 text-sm mt-1">{passwordError}</p>
            )}
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg hover:bg-indigo-700 hover:scale-[1.02] transition"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}