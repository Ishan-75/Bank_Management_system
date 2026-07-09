import { motion } from "framer-motion";

function BankingSummary() {
  const summary = [
    {
      title: "Today's Deposits",
      amount: "₹ 1,25,000",
      icon: "💰",
      bg: "bg-green-100",
      text: "text-green-700",
      subtitle: "+12% from yesterday",
    },
    {
      title: "Today's Withdrawals",
      amount: "₹ 82,000",
      icon: "💸",
      bg: "bg-red-100",
      text: "text-red-700",
      subtitle: "+5% from yesterday",
    },
    {
      title: "Today's Transfers",
      amount: "₹ 2,10,000",
      icon: "🔄",
      bg: "bg-blue-100",
      text: "text-blue-700",
      subtitle: "68 successful",
    },
  ];

  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >
      {/* Header */}

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-bold text-slate-800">
            Banking Summary
          </h2>

          <p className="text-sm text-slate-500">
            Financial activity for today
          </p>

        </div>

        <button
          className="
            rounded-xl
            px-3
            py-2
            text-sm
            font-medium
            text-blue-600
            transition
            hover:bg-blue-50
          "
        >
          Export →
        </button>

      </div>

      {/* Cards */}

      <div className="space-y-4">

        {summary.map((item, index) => (

          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.08,
            }}
            whileHover={{
              scale: 1.01,
            }}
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

              <div
                className={`
                  ${item.bg}
                  ${item.text}
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  text-3xl
                `}
              >
                {item.icon}
              </div>

              <div>

                <h3 className="font-semibold text-slate-800">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500">
                  {item.subtitle}
                </p>

              </div>

            </div>

            <div className="text-right">

              <h2 className="text-2xl font-bold text-slate-800">
                {item.amount}
              </h2>

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
}

export default BankingSummary;