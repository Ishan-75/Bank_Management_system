import { motion } from "framer-motion";
import { useState } from "react";
import api from "../api/api";
function WithdrawForm({ setActiveCard, fetchProfile, refreshAccountData }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (loading) {
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await api.post(
        "/customer/withdraw",
        {
          amount: amount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (response.data.success) {
        await (refreshAccountData ? refreshAccountData() : fetchProfile());
        setAmount("");
        setActiveCard(null);
        setMessage("Withdraw Successful");
      }
    } catch (error) {
      console.log(error);
      setMessage("Withdraw Failed");
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <motion.div
      layoutId="Withdraw"
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
      }}
      className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        shadow-2xl
        p-8
      "
    >
      <form onSubmit={handleWithdraw}>
        <h2 className="text-3xl font-bold text-slate-800">Withdraw</h2>

        <p className="mt-2 text-slate-500">Withdraw money into your account.</p>

        <div className="mt-8">
          <label className="text-sm font-medium text-slate-600">Amount</label>

          <input
            type="number"
            placeholder="₹ 0.00"
            value={amount}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setAmount(e.target.value)}
            className="
            mt-2
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            outline-none
            focus:border-blue-500
          "
          />
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400 }}
            onClick={() => setActiveCard(null)}
            type="button"
            className="
            rounded-xl
            border
            border-slate-300
            px-5
            py-3
          "
          >
            Cancel
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring,stiffness:400" }}
            type="submit"
            className="
            rounded-xl
            bg-blue-600
            px-5
            py-3
            text-white
          "
            disabled={loading}
          >
            {loading ? "wait.." : "Withdraw"}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}

export default WithdrawForm;
