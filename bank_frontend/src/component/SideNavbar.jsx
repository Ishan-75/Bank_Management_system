import { useNavigate } from "react-router-dom";

function SideNavbar() {
  const navigate = useNavigate()
  const logOut = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <aside
      className="
        hidden
        lg:flex
        fixed
        top-[72px]
        left-0
        h-[calc(100vh-72px)]
        w-72
        flex-col
        justify-between
        bg-white
        border-r
        border-slate-200
      "
    >
      {/* Top */}
      <div className="px-5 py-6">

        {/* Workspace */}

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Workspace
          </p>
        </div>

        <nav className="space-y-2">

          {/* Dashboard */}

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              bg-blue-600
              px-5
              py-3.5
              font-medium
              text-white
              shadow-sm
            "
          >
            <span className="text-xl">🏠</span>
            Dashboard
          </button>

          {/* Customers */}

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-5
              py-3.5
              text-slate-700
              transition
              hover:bg-slate-100
            "
          >
            <span className="text-xl">👥</span>
            Customers
          </button>

          {/* Transactions */}

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-5
              py-3.5
              text-slate-700
              transition
              hover:bg-slate-100
            "
          >
            <span className="text-xl">📜</span>
            Transactions
          </button>

          {/* Reports */}

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-5
              py-3.5
              text-slate-700
              transition
              hover:bg-slate-100
            "
          >
            <span className="text-xl">📊</span>
            Reports
          </button>

        </nav>

        {/* Administration */}

        <div className="mt-10 mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Administration
          </p>
        </div>

        <nav className="space-y-2">

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-5
              py-3.5
              text-slate-700
              transition
              hover:bg-slate-100
            "
          >
            <span className="text-xl">⚙️</span>
            Settings
          </button>

          <button
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-5
              py-3.5
              text-slate-700
              transition
              hover:bg-slate-100
            "
          >
            <span className="text-xl">🔔</span>
            Notifications
          </button>

        </nav>

      </div>

      {/* Bottom */}

      <div className="border-t border-slate-200 p-5">

        <button
          className="
            flex
            w-full
            items-center
            gap-4
            rounded-2xl
            px-5
            py-3.5
            text-red-600
            transition
            hover:bg-red-50
          "
          type="button"
          onClick={()=>logOut()}
        >
          <span className="text-xl">🚪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default SideNavbar;