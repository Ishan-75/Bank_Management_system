import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import api from "../api/api"

function RecentTransactions({ setActiveCard }) {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const fetchTransactions = async () => {
    const token = localStorage.getItem("token");
    const response = await api.get("/customer/mini_statement", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setTransactions(response.data.transactions);

  };
  useEffect(() => {
    fetchTransactions();
  }, []);
  
  // console.log(transactions);
  // console.log(Array.isArray(transactions));

 const getIcon = (type) => {
  if (!type) return "⚪";

  switch (type.toLowerCase()) {
    case "deposit":
      return "🟢";

    case "withdraw":
      return "🔴";

    case "transfer out":
      return "🔵";

    case "transfer in":
      return "🟣";

    default:
      return "⚪";
  }
};

  const getAmountColor = (type) => {
  if (!type) return "text-slate-700";

  switch (type.toLowerCase()) {
    case "deposit":
    case "transfer in":
      return "text-green-600";

    default:
      return "text-red-600";
  }
};

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="
        rounded-3xl
        bg-white
        border
        border-slate-200
        shadow-sm
        p-6
      "
    >
      {/* Header */}

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Recent Transactions
          </h2>

          <p className="text-sm text-slate-500">Your latest banking activity</p>
        </div>

        <button
          onClick={() => setActiveCard("history")}
          className="
            rounded-xl
            bg-blue-50
            px-4
            py-2
            text-sm
            font-medium
            text-blue-700
            transition
            hover:bg-blue-100
          "
        >
          View All →
        </button>
      </div>

      {/* Empty */}

      {transactions.length === 0 ? (
        <div className="py-12 text-center">
          <div className="text-6xl">📭</div>

          <h3 className="mt-4 text-lg font-semibold">No Transactions Yet</h3>

          <p className="mt-2 text-slate-500">
            Start using your account to see activity.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((item) => (
            <motion.div
              whileHover={{
                scale: 1.01,
              }}
              key={item.id}
              className="
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-slate-100
                p-4
                transition
                hover:bg-slate-50
              "
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{getIcon(item.transaction_type)}</div>

                <div>
                  <h3 className="font-semibold text-slate-700">
                    {item.transaction_type}
                  </h3>

                  <p className="text-sm text-slate-500">{item.date}</p>
                </div>
              </div>

              <p
                className={`font-bold ${getAmountColor(item.transaction_type)}`}
              >
                ₹ {item.amount}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}

export default RecentTransactions;
