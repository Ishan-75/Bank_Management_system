import { useState } from "react";
import { useLocation } from "react-router-dom";
import TopNavbar from "../component/TopNavbar";
import SideNavbar from "../component/SideNavbar";
import AdminActionOverlay from "../component/AdminActionOverlay";
import AdminPages from "../component/AdminPages";

function AdminDashboard({ role }) {
  const [adminActiveCard, setAdminActiveCard] = useState(null);
  const location = useLocation();
  const section = location.pathname.split("/").filter(Boolean).pop() || "dashboard";

  return (
    <>
      <TopNavbar role={role} />
      <SideNavbar />

      {/* Main Content */}
      <main
        className="
          pt-[72px]
          lg:ml-[260px]
          min-h-screen
          bg-slate-50
          
        "
      >
        <div
          className="
            mx-10
            max-w-7xl
            p-4
            sm:p-6
            lg:p-8
            space-y-8
          "
        >
          <AdminPages section={section} setAdminActiveCard={setAdminActiveCard} />
        </div>
      </main>
      <AdminActionOverlay adminActiveCard={adminActiveCard} setAdminActiveCard={setAdminActiveCard} />
    </>
  );
}

export default AdminDashboard;
