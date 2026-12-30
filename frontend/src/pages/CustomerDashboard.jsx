import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import TopNavbar from "../component/TopNavbar";
import QuickActions from "../component/QuickActions";
import ActionOverlay from "../component/ActionOverlay";
import BalanceCard from "../component/BalanceCard";
import RecentTransactions from "../component/RecentTransactions";
import StatisticsCards from "../component/StatisticsCards";

function CustomerDashboard({ role }) {
  const navigate = useNavigate();
  const Custrole = role;
  const [profile, setProfile] = useState({});
  const [activeCard, setActiveCard] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({});
      const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      const response = await api.get("/customer/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProfile(response.data);
    };

    const fetchStats = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/customer/full_trans_hist", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const history = response.data.history;

  const totalDeposits = history.reduce(
    (sum, transaction) =>
      transaction.transaction_type === "deposit"
        ? sum + transaction.amount
        : sum,
    0
  );

  const totalWithdrawals = history.reduce(
    (sum, transaction) =>
      transaction.transaction_type === "withdraw"
        ? sum + transaction.amount
        : sum,
    0
  );

  const totalTransfers = history.reduce(
    (sum, transaction) =>
      transaction.transaction_type === "Transfer Out" ||
      transaction.transaction_type === "Transfer In"
        ? sum + transaction.amount
        : sum,
    0
  );

  setStats({
    totalDeposits,
    totalWithdrawals,
    totalTransfers,
  });
};

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);
  const refreshAccountData = async () => {
    await Promise.all([fetchProfile(), fetchStats()]);
  };
  
  return (
    <>
      <TopNavbar role={Custrole} username={profile.name} setActiveCard={setActiveCard}/>

      <div
        className={`
    mt-20 p-5
    transition-all duration-300
    ${activeCard ? "blur-sm scale-95 opacity-40 pointer-events-none" : ""}
  `}
      >
      <BalanceCard profile ={profile}/>
        <QuickActions activeCard={activeCard} setActiveCard={setActiveCard} />
        <RecentTransactions setActiveCard={setActiveCard} refreshKey={activeCard}/>
        <StatisticsCards stats={stats}/>
      </div>
      <ActionOverlay
        activeCard={activeCard}
        setActiveCard={setActiveCard}
        fetchProfile={fetchProfile}
        refreshAccountData={refreshAccountData}
      />
    </>
  );
}
export default CustomerDashboard;
