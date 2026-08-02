import { motion } from "framer-motion";
import { useState } from "react";
import api from "../api/api";
function SearchAccountForm({ setAdminActiveCard }) {
  const [account_no, setAccount_no] = useState("");
  const [account, setAccount] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");



const handleSearch = async (e) => {
  e.preventDefault();

  if (loading) return;

  setLoading(true);
  setMessage("");

  const token = localStorage.getItem("token");

  try {
    const response = await api.get(
      `/admin/accounts/${account_no}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setAccount(response.data);
    setMessage("Account Found");
    setAccount_no("");

  } catch (error) {
    console.log(error);
    setAccount(null);
    setMessage("Account Not Found");
  } finally {
    setLoading(false);
  }
};

  return (
    <motion.div
      layoutId="search account"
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
      <form onSubmit={handleSearch}>
        <h2 className="text-3xl font-bold text-slate-800">Search Account</h2>

        <p className="mt-2 text-slate-500">Search Account for Customer.</p>

        <div className="mt-8">
          <label className="text-sm font-medium text-slate-600">
            Account Number
          </label>

          <input
            type="number"
            placeholder="**1001"
            value={account_no}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setAccount_no(e.target.value)}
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
            onClick={() => setAdminActiveCard(null)}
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
            {loading ? "wait.." : "Search"}
          </motion.button>
        </div>
      </form>
      {account && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="mb-3 font-bold text-slate-700">Account Details</h3>

          <p>
            <strong>Account No:</strong> {account.account_no}
          </p>

          <p>
            <strong>Name:</strong> {account.name}
          </p>

          <p>
            <strong>Balance:</strong> ₹ {account.balance}
          </p>

          <p>
            <strong>Status:</strong> {account.status === null ||"unlock"?account.status:"Locked"}
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default SearchAccountForm;
