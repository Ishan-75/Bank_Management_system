import { motion } from "framer-motion";

function BalanceCard({ profile }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        bg-gradient-to-r
        from-blue-600
        via-blue-700
        to-indigo-700
        p-8
        mb-11
        text-white
        shadow-2xl
      "
    >
      {/* Decorative Circles */}
      <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/10"></div>
      <div className="absolute right-20 bottom-0 h-28 w-28 rounded-full bg-white/5"></div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

        {/* Left */}
        <div>
          <p className="text-blue-100 text-sm">
            Welcome back 👋
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {profile?.name || "Customer"}
          </h2>

          <p className="mt-1 text-blue-100">
            Account No •••• {profile?.account_no}
          </p>

          <div className="mt-8">
            <p className="text-blue-200 text-sm">
              Available Balance
            </p>

            <h1 className="mt-1 text-5xl font-extrabold tracking-tight">
              ₹ {profile?.balance?.toLocaleString() ?? "0"}
            </h1>
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-4">

          <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
            <p className="text-sm text-blue-100">
              Account Type
            </p>

            <p className="mt-1 font-semibold">
              Savings Account
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
            <p className="text-sm text-blue-100">
              Status
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-green-400"></span>

              <span className="font-medium">
                Active
              </span>
            </div>
          </div>

        </div>

      </div>
    </motion.section>
  );
}

export default BalanceCard;