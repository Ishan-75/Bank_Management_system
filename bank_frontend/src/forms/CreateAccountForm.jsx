import { motion } from "framer-motion";
import { useState } from "react";
import api from "../api/api";
function CreateAccountForm({ setAdminActiveCard, fetchProfile }) {
  const [account_no, setAccount_no] = useState("");
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [balance, setBalance] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    if (loading) {
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await api.post(
        "/admin/accounts",
        {
          account_no: account_no,
          name: name,
          pin: pin,
          balance: balance,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (response.data.success) {
        setAccount_no("");
        setName("");
        setPin("");
        setBalance("");
        setAdminActiveCard(null);
        setMessage("Account Created Successful");
      }
    } catch (error) {
      console.log(error);
      setMessage("Account creation Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      layoutId="Create account"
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
      <form onSubmit={handleCreate}>
        <h2 className="text-3xl font-bold text-slate-800">Create Account</h2>

        <p className="mt-2 text-slate-500">Create Account for Customer.</p>

        <div className="mt-8">
          <label className="text-sm font-medium text-slate-600">
            Account Number
          </label>

          <input
            type="number"
            placeholder="**1001"
            maxLength={4}
            inputMode="numeric"
            value={account_no}
            required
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
          <label className="text-sm font-medium text-slate-600">Name</label>

          <input
            type="text"
            placeholder="Name"
            value={name}
            required
            onKeyDown={(e) => {
              if (["+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setName(e.target.value)}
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
          <label className="text-sm font-medium text-slate-600">Pin</label>

          <input
            type="text"
            maxLength={4}
            inputMode="numeric"
            placeholder="****"
            value={pin}
            required
            onKeyDown={(e) => {
              if (["+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setPin(value);
            }}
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
          <label className="text-sm font-medium text-slate-600">
            Opening balance
          </label>

          <input
            type="number"
            placeholder="$0.0"
            value={balance}
            required
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setBalance(e.target.value)}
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
            {loading ? "wait.." : "Create"}
          </motion.button>
        </div>
      </form>
      {message && (
        <div>
          <p>{message}</p>
        </div>
      )}
    </motion.div>
  );
}

export default CreateAccountForm;
