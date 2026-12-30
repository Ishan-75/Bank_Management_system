import { useNavigate, useLocation } from "react-router-dom";

function SideNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const section = location.pathname.split("/").filter(Boolean).pop() || "dashboard";
  const items = [
    ["dashboard", "Dashboard", "grid"],
    ["customers", "Customers", "users"],
    ["transactions", "Transactions", "arrows"],
    ["reports", "Reports", "chart"],
  ];
  const adminItems = [
    ["settings", "Settings", "settings"],
    ["notifications", "Notifications", "bell"],
  ];
  const icon = (type) => {
    const icons = { grid: "▦", users: "♧", arrows: "⇄", chart: "▥", settings: "⌘", bell: "♢" };
    return icons[type];
  };
  const navButton = ([key, label, iconType]) => (
    <button
      key={key}
      type="button"
      onClick={() => navigate(`/admin/${key}`)}
      className={`
        flex w-full items-center gap-4 rounded-xl px-5 py-3.5 text-left text-[15px] transition
        ${section === key ? "bg-[#3159d8] text-white shadow-[0_8px_24px_rgba(49,89,216,.28)]" : "text-slate-300 hover:bg-white/10 hover:text-white"}
      `}
    >
      <span className="w-5 text-center text-xl leading-none">{icon(iconType)}</span>
      {label}
    </button>
  );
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
        top-0
        left-0
        h-screen
        w-[260px]
        flex-col
        justify-between
        bg-[#18213c]
        border-r
        border-white/5
      "
    >
      {/* Top */}
      <div className="px-5 py-6">

        <div className="flex h-[72px] items-center gap-3 border-b border-white/10 px-1">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3159d8] text-xl text-white">🏦</div>
        <div>
          <p className="text-[17px] font-bold text-white">Arise Bank</p>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[.18em] text-slate-400">Operations console</p>
        </div>
        </div>

        <div className="mb-4 mt-8">
        <p className="text-[10px] font-bold uppercase tracking-[.22em] text-slate-500">Workspace</p>
        </div>
        <nav className="space-y-1.5">{items.map(navButton)}</nav>

        {/* Administration */}

        <div className="mt-10 mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Administration
          </p>
        </div>

        <nav className="space-y-1.5">{adminItems.map(navButton)}</nav>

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
            text-slate-300
            transition
            hover:bg-red-500/10 hover:text-red-300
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