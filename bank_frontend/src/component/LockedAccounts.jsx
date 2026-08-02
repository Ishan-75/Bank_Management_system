import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import api from "../api/api";

function LockedAccounts() {

  
  const [lockedAccount, setLockedAccount] = useState([]);
  const fetchLockedAccount = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/admin/view_locked_account", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data)
      
      const lockedAccounts = response.data.lockedAccount.map((item) => ({
        account_no: item.account_no,
        name: item.name,
        balance:item.balance ,
        status:item.status,
        date:item.date

      }));
      
      setTransactions(lockedAccount);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLockedAccount();
  }, []);


  const lockedAccounts = [
    {
      accountNo: 1003,
      name: "Ishan",
      attempts: 3,
    },
    {
      accountNo: 1015,
      name: "Rahul",
      attempts: 4,
    },
    {
      accountNo: 1021,
      name: "Priya",
      attempts: 5,
    },
  ];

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
            Locked Accounts
          </h2>

          <p className="text-sm text-slate-500">
            Accounts locked due to failed PIN attempts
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

      {/* Locked Accounts */}

      <div className="space-y-4">

        {lockedAccounts.map((account, index) => (

          <motion.div
            key={account.accountNo}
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
              border-red-100
              bg-red-50/40
              p-4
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

              {/* Left */}

              <div className="flex items-center gap-4">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-red-100
                    text-xl
                  "
                >
                  🔒
                </div>

                <div>

                  <h3 className="font-semibold text-slate-800">
                    {account.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    A/C #{account.accountNo}
                  </p>

                </div>

              </div>

              {/* Attempts */}

              <div>

                <span
                  className="
                    inline-block
                    rounded-full
                    bg-red-100
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    text-red-700
                  "
                >
                  {account.attempts} Failed Attempts
                </span>

              </div>

              {/* Unlock Button */}

              <button
                className="
                  w-full
                  lg:w-auto
                  rounded-xl
                  bg-blue-600
                  px-5
                  py-3
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                🔓 Unlock
              </button>

            </div>

          </motion.div>

        ))}

      </div>

      {/* Empty State */}

      {lockedAccounts.length === 0 && (

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-dashed
            border-slate-200
            py-10
            text-center
          "
        >

          <div className="text-5xl">
            ✅
          </div>

          <h3 className="mt-3 text-lg font-semibold text-slate-700">
            No Locked Accounts
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            All customer accounts are currently active.
          </p>

        </div>

      )}

    </section>
  );
}

export default LockedAccounts;