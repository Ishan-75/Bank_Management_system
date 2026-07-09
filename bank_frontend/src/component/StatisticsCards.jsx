import { motion } from "framer-motion";

function StatisticsCards({ stats }) {
  const cards = [
    {
      title: "Deposits",
      value: `₹ ${stats?.totalDeposits?.toLocaleString() ?? 0}`,
      icon: "💰",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    {
      title: "Withdrawals",
      value: `₹ ${stats?.totalWithdrawals?.toLocaleString() ?? 0}`,
      icon: "💸",
      bg: "bg-red-100",
      text: "text-red-700",
    },
    {
      title: "Transfers",
      value: `₹ ${stats?.totalTransfers?.toLocaleString() ?? 0}`,
      icon: "🔄",
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
  ];

  return (
    <section>

      <div className="mb-5 mt-5">
        <h2 className="text-xl font-bold text-slate-800">
          Account Overview
        </h2>

        <p className="text-sm text-slate-500">
          Your banking statistics
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">

        {cards.map((card, index) => (

          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
            }}
            whileHover={{
              y: -6,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
              transition
              hover:shadow-lg
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold text-slate-800">
                  {card.value}
                </h2>

              </div>

              <div
                className={`
                  ${card.bg}
                  ${card.text}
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

export default StatisticsCards;