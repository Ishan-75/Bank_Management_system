import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import api from "../api/api";

function CustomerLogin() {
  const [accountNo, setAccountNo] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const accounNoRef = useRef();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await api.post("/login/customer", {
        account_no: Number(accountNo),
        pin: pin
      });

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        navigate("/customer/dashboard");
      } else {
        setError(response.data["message"]);
        setAccountNo("");
        setPin("");
        accounNoRef.current.focus();
      }

      console.log(response.data);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to connect to the banking server");

      setAccountNo("");
      setPin("");

      accounNoRef.current.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
            <span className="text-3xl text-white">🏦</span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Customer Login
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to access your banking account.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Account Number */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              Account Number
            </label>

            <input
              ref={accounNoRef}
              type="text"
              value={accountNo}
              autoComplete="username"
              placeholder="Enter your account number"
              onChange={(e) => {
                setAccountNo(e.target.value);
                setError("");
              }}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition duration-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
            />
          </div>

          {/* PIN */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              PIN
            </label>

            <input
              type="password"
              value={pin}
              autoComplete="current-password"
              placeholder="Enter your PIN"
              onChange={(e) => {
                setPin(e.target.value);
                setError("");
              }}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition duration-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 active:scale-95 disabled:bg-blue-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full rounded-xl border border-slate-300 py-3 font-semibold text-slate-700 transition duration-200 hover:bg-slate-100 active:scale-95"
          >
            Back
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-slate-400">
          Arise Banking System • Secure Customer Portal
        </p>

      </div>

    </div>
  );
}

export default CustomerLogin;