import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import api from "../api/api";

function HistoryForm({ setActiveCard }) {
  const [history, setHistory] = useState([]);
  const[totalDeposit,setTotalDeposit] = useState("")
  const[totalWithdraw,setTotalWithdraw] = useState("")
  const[totalTransfer,setTotalTransfer] = useState("")
  const fetchHistory = async () => {
    const token = localStorage.getItem("token");
    const response = await api.get("/customer/full_trans_hist", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setHistory(response.data.history);
  };
  useEffect(() => {
    fetchHistory();
  }, []);
  // console.log(history["amount"]);
  // console.log(Array.isArray(history));

  return (
    <motion.div
      layoutId="history"
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 22,
      }}
      className="
        w-full
        max-w-2xl
        rounded-3xl
        bg-white
        p-8
        mt-25
        shadow-[0_25px_80px_rgba(15,23,42,.18)]
      "
    >
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">📜</div>

        <h2 className="text-3xl font-bold">Transaction History</h2>

        <p className="text-slate-500 mt-2">Your recent banking activities.</p>
      </div>

      <div className="space-y-4 max-h-[400px] overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-slate-200
              p-4
              hover:bg-slate-50
              transition
            "
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">{item.transaction_type ==="deposit"?"🟢":item.transaction_type === "withdraw"?"🔴":"🔵"}</div>

              <div>
                <h3 className="font-semibold">{item.transaction_type}</h3>

                <p className="text-sm text-slate-500">{item.date}</p>
              </div>
            </div>

            <div className={`font-bold ${item.color}`}>{item.amount}</div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setActiveCard(null)}
        className="
          mt-8
          w-full
          rounded-2xl
          border
          border-slate-300
          py-3
          font-semibold
          hover:bg-slate-100
        "
      >
        Close
      </button>
    </motion.div>
  );
}

export default HistoryForm;
