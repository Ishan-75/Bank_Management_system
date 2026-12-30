import { motion } from "framer-motion";
import { useState } from "react";
import api from "../api/api";

function TransferForm({ setActiveCard, fetchProfile, refreshAccountData }) {
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleTransfer = async(e) =>  {
    e.preventDefault();
     if (loading) {
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await api.post(
        "/customer/transfer",
        {
          receiver:receiver,
          amount: amount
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
        setMessage("Transfer Successful");
      }
    } catch (error) {
      console.log(error);
      setMessage("Transfer Failed");
    } finally {
      setLoading(false);
    }
  };
   
  return (
    <motion.div
      layoutId="transfer"
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
      }}
      className="
        w-full
        max-w-lg
        rounded-3xl
        bg-white
        shadow-2xl
        p-8
        mt-15
      "
    >
      {/* Header */}

      <div className="flex flex-col items-center">

        <div
          className="
            h-20
            w-20
            rounded-2xl
            bg-blue-100
            flex
            items-center
            justify-center
            text-5xl
          "
        >
          🔄
        </div>

        <h2 className="mt-5 text-3xl font-bold text-slate-800">
          Bank Transfer
        </h2>

        <p className="mt-2 text-center text-slate-500">
          Transfer money safely to another account.
        </p>

      </div>

      <form
        onSubmit={handleTransfer}
        className="mt-10 space-y-6"
      >

        {/* Receiver */}

        <div>

          <label className="block mb-2 text-sm font-medium text-slate-600">
            Receiver Account Number
          </label>

          <input
            type="number"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            placeholder="Enter Account Number"
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
              outline-none
              transition
              focus:border-blue-600
              focus:ring-2
              focus:ring-blue-100
            "
            required
          />

        </div>

        {/* Amount */}

        <div>

          <label className="block mb-2 text-sm font-medium text-slate-600">
            Amount
          </label>

          <input
            type="number"
            value={amount}
             onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="₹ 0.00"
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
              outline-none
              transition
              focus:border-blue-600
              focus:ring-2
              focus:ring-blue-100
            "
            required
          />

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4 pt-3">

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400 }}
            onClick={() => setActiveCard(null)}
            className="
              rounded-xl
              border
              border-slate-300
              px-6
              py-3
              font-medium
              hover:bg-slate-100
            "
          >
            Cancel
          </motion.button>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400 }}
            disabled={loading}
            className="
              rounded-xl
              bg-blue-600
              px-6
              py-3
              font-medium
              text-white
              hover:bg-blue-700
            "
          >
            {loading?"Transferring...":"Transfer"}
          </motion.button>

        </div>

      </form>
    </motion.div>
  );
}

export default TransferForm;