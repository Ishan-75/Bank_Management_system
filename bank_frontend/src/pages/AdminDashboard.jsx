import { useNavigate } from "react-router-dom";
import { useState } from "react";
import TopNavbar from "../component/TopNavbar";
import SideNavbar from "../component/SideNavbar";
import DashboardHeader from "../component/DashboardHeader";
import OverviewCards from "../component/OverviewCards";
import AdminQuickActions from "../component/AdminQuickActions";
import RecentCustomers from "../component/RecentCustomers";
import RecentTransactionsadmin from "../component/RecentTransactionsadmin";
import LockedAccounts from "../component/LockedAccounts";
import BankingSummary from "../component/BankingSummary";
import AdminActionOverlay from "../component/AdminActionOverlay";
import api from "../api/api";

function AdminDashboard({ role }) {
// const fetchProfile = async () => {
//       const token = localStorage.getItem("token");
//       const response = await api.get("/customer/profile", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setProfile(response.data);
//     };

  const navigate = useNavigate();


  const [adminActiveCard, setAdminActiveCard] = useState(null);
  const Admrole = role;

  return (
    <>
      <TopNavbar role={Admrole} />
      <SideNavbar />

      {/* Main Content */}
      <main
        className="
          pt-[72px]
          lg:ml-64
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
          <DashboardHeader />

          <OverviewCards />

          <AdminQuickActions adminActiveCard={adminActiveCard} setAdminActiveCard={setAdminActiveCard} />

          <div className="grid gap-8 xl:grid-cols-2">
            <RecentCustomers />
            <RecentTransactionsadmin />
          </div>

          <div className="grid gap-8 xl:grid-cols-2">
            <LockedAccounts />
            <BankingSummary />
          </div>
        </div>
      </main>
      <AdminActionOverlay adminActiveCard={adminActiveCard} setAdminActiveCard={setAdminActiveCard} />
    </>
  );
}

export default AdminDashboard;
