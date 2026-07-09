import { useNavigate } from "react-router-dom";

function RoleLogin() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-10">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
            <span className="text-3xl text-white">🏦</span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-800">
            Bank Management
          </h1>

          <p className="text-slate-500 mt-2">
            Select your role to continue
          </p>
        </div>

        {/* Customer Button */}
        <button
          onClick={() => navigate("/Login/Customer")}
          className="w-full h-14 rounded-xl bg-blue-600 text-white font-semibold text-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
        >
          Customer Login
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-slate-300"></div>

          <span className="mx-4 text-slate-400 text-sm">
            OR
          </span>

          <div className="flex-1 border-t border-slate-300"></div>
        </div>

        {/* Admin Button */}
        <button
          onClick={() => navigate("/login/admin")}
          className="w-full h-14 rounded-xl border-2 border-blue-600 text-blue-600 font-semibold text-lg transition-all duration-200 hover:bg-blue-50 active:scale-95"
        >
          Admin Login
        </button>

        {/* Footer */}
        <p className="text-center text-slate-400 text-sm mt-10">
          Secure Banking Portal
        </p>
      </div>
    </div>
  );
}

export default RoleLogin;