import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import api from "../api/api";

function OverviewCards() {
    const[report,setReport] = useState({
      accounts:{
        total:0,
        today:0,
        active:0,
        locked:0,
      },
      transactions:{
        total:0,
        today:0,
      }
    })
    const activePerc =( report.accounts.active / report.accounts.total)*100;
  const cards = [
    {
      title: "Total Customers",
      value: report.accounts.total,
      icon: "👥",
      bg: "bg-blue-100",
      iconColor: "text-blue-600",
      change: `+${report.accounts.today} today`,
      changeColor: "text-green-600",
    },
    {
      title: "Active Accounts",
      value: report.accounts.active,
      icon: "🟢",
      bg: "bg-green-100",
      iconColor: "text-green-600",
      change: `${activePerc}% Active`,
      changeColor: "text-green-600",
    },
    {
      title: "Locked Accounts",
      value: report.accounts.locked,
      icon: "🔒",
      bg: "bg-red-100",
      iconColor: "text-red-600",
      change: "Needs Review",
      changeColor: "text-red-600",
    },
    {
      title: "Today's Transactions",
      value: report.transactions.total,
      icon: "📜",
      bg: "bg-purple-100",
      iconColor: "text-purple-600",
      change: `+${report.transactions.today} Today`,
      changeColor: "text-green-600",
    },
  ];
  const fetchReports = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await api.get("/admin/reports", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response.data);

    setReport(response.data);

  } catch (error) {
    console.log(error);
  }
};
  useEffect(() => {fetchReports()}, []);

  return (
    <section className="mb-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">Overview{console.log(report)}</h2>

        <p className="text-sm text-slate-500">
          Current status of the banking system
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
            }}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
              transition
              hover:shadow-xl
            "
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{card.title}</p>

                <h2 className="mt-4 text-4xl font-bold text-slate-800">
                  {card.value}
                </h2>

                <p className={`mt-3 text-sm font-medium ${card.changeColor}`}>
                  {card.change}
                </p>
              </div>

              <div
                className={`
                  ${card.bg}
                  ${card.iconColor}
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  text-3xl
                `}
              >
                {card.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default OverviewCards;
