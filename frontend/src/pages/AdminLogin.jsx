import api from "../api/api";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [userName, setUserName] = useState("");
  const [passWord, setPassWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const userNameRef = useRef(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/login/admin", {
        username: userName,
        password: passWord,
      });

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        navigate("/admin/dashboard");
      } else {
        setError("Incorrect username or password");
        setUserName("");
        setPassWord("");
        userNameRef.current.focus();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Unable to connect to the banking server");
      setUserName("");
      setPassWord("");
      userNameRef.current.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
            <span className="text-3xl text-white">🏦</span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Admin Login
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to access the administration panel.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Username */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              Username
            </label>

            <input
              ref={userNameRef}
              type="text"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                setError("");
              }}
              required
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              Password
            </label>

            <input
              type="password"
              value={passWord}
              onChange={(e) => {
                setPassWord(e.target.value);
                setError("");
              }}
              required
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full rounded-xl border border-slate-300 py-3 font-semibold text-slate-700 transition duration-200 hover:bg-slate-100 active:scale-95"
          >
            Back
          </button>

        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-slate-400">
          Arise Banking System • Secure Administrator Portal
        </p>

      </div>

    </div>
  );
}

export default AdminLogin;