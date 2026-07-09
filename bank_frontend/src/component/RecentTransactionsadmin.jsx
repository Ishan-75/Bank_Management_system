import { motion } from "framer-motion";

function RecentTransactionsadmin() {
  const transactions = [
    {
      id: 1,
      customer: "Ishan",
      account: "1001",
      type: "Deposit",
      amount: 5000,
      time: "2 min ago",
    },
    {
      id: 2,
      customer: "Rahul",
      account: "1002",
      type: "Withdraw",
      amount: 1200,
      time: "8 min ago",
    },
    {
      id: 3,
      customer: "Priya",
      account: "1003",
      type: "Transfer",
      amount: 8500,
      time: "15 min ago",
    },
    {
      id: 4,
      customer: "Akash",
      account: "1004",
      type: "Deposit",
      amount: 2500,
      time: "35 min ago",
    },
  ];

  const getIcon = (type) => {
    switch (type) {
      case "Deposit":
        return "🟢";
      case "Withdraw":
        return "🔴";
      case "Transfer":
        return "🔵";
      default:
        return "📜";
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case "Deposit":
        return "bg-green-100 text-green-700";
      case "Withdraw":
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

      {/* Transactions */}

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

              {/* Customer */}

              <div className="flex items-center gap-4">

                <div className="text-3xl">
                  {getIcon(transaction.type)}
                </div>

                <div>

                  <h3 className="font-semibold text-slate-800">
                    {transaction.customer}
                  </h3>

                  <p className="text-sm text-slate-500">
                    A/C #{transaction.account}
                  </p>

                </div>

              </div>

              {/* Badge */}

              <div>

                <span
                  className={`
                    w-fit
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    ${getBadgeColor(transaction.type)}
                  `}
                >
                  {transaction.type}
                </span>

              </div>

              {/* Amount */}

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