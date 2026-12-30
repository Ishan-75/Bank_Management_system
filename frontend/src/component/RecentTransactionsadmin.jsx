import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import api from "../api/api";

function RecentTransactionsadmin() {

  const [transactions, setTransactions] = useState([]);
  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/admin/recent_transactions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      const transaction = response.data.recent_trans_history.map((item) => ({
        id:item.id,
        account_no: item.account_no,
        date:item.date,
        name: item.name,
        time:item.time ,
        amount:item.amount,
        transaction_type:item.transaction_type

      }));
      
      setTransactions(transaction);
      // console.log(transaction)
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);
  

  const getIcon = (transaction_type) => {
    switch (transaction_type) {
      case "deposit":
        return "🟢";
      case "withdraw":
        return "🔴";
      case "Transfer In":
        return "🔵";
      case "Transfer Out":
        return "🟣";
      default:
        return "📜";
    }
  };

  const getBadgeColor = (type) => {
    switch (type?.toLowerCase()) {
      case "deposit":
        return "bg-green-100 text-green-700";
      case "withdraw":
        return "bg-red-100 text-red-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-4
        sm:p-6
        shadow-sm
      "
    >
      {/* Header */}

      <div
        className="
          mb-6
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Recent Transactions
          </h2>

          <p className="text-sm text-slate-500">
            Latest banking activity
          </p>
        </div>

        <button
          className="
            w-full
            sm:w-auto
            rounded-xl
            border
            border-slate-200
            px-4
            py-2
            text-sm
            font-medium
            text-blue-600
            transition
            hover:bg-blue-50
          "
        >
          View All →
        </button>
      </div>


      <div className="space-y-4">

        {transactions.map((transaction, index) => (

          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.08,
            }}
            whileHover={{
              y: -2,
            }}
            className="
              rounded-2xl
              border
              border-slate-100
              p-4
              transition
              hover:bg-slate-50
            "
          >

            <div
              className="
                flex
                flex-col
                gap-4
                lg:flex-row
                lg:items-center
                lg:justify-between
              "
            >


              <div className="flex items-center gap-4">

                <div className="text-3xl">
                  {getIcon(transaction.transaction_type)}
                </div>

                <div>

                  <h3 className="font-semibold text-slate-800">
                    {transaction.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    A/C #{transaction.account_no}
                  </p>

                </div>

              </div>


              <div>

                <span
                  className={`
                    w-fit
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    ${getBadgeColor(transaction.transaction_type)}
                  `}
                >
                  {transaction.transaction_type}
                </span>

              </div>


              <div
                className="
                  text-left
                  lg:text-right
                "
              >

                <h3 className="text-lg font-bold text-slate-800">
                  ₹ {transaction.amount.toLocaleString()}
                </h3>

                <p className="text-xs text-slate-400">
                  {transaction.time}
                </p>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default RecentTransactionsadmin;