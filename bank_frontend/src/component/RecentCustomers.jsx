import { motion } from "framer-motion";
import api from "../api/api";
import { useState, useEffect } from "react";

function RecentCustomers() {
  const [profile, setProfile] = useState([]);
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/admin/view_all_accounts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const customers = response.data.accounts.map((item) => ({
        account_no: item.account_no,
        name: item.name,
        balance: item.balance,
        status: item.status,
        created: item.created,
        time:item.time 
        }));

      setProfile(customers);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log(profile)

  useEffect(() => {
    fetchProfile();
  }, []);
  // const customers = [
  //   {
  //     id: 1001,
  //     name: "Ishan",
  //     status: "Active",
  //     created: "2 min ago",
  //   },
  //   {
  //     id: 1002,
  //     name: "Rahul",
  //     status: "Active",
  //     created: "15 min ago",
  //   },
  //   {
  //     id: 1003,
  //     name: "Priya",
  //     status: "Locked",
  //     created: "1 hour ago",
  //   },
  //   {
  //     id: 1004,
  //     name: "Akash",
  //     status: "Active",
  //     created: "Today",
  //   },
  //   for(let i=0;i<profile.length;i++){
  //     const eachProfile = profile[i];
  //   }
  // ];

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
          <h2 className="text-xl font-bold text-slate-800">Recent Customers</h2>

          <p className="text-sm text-slate-500">Recently created accounts</p>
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

      {/* Customers */}

      <div className="space-y-4">
        {profile.map((customer, index) => (
          <motion.div
            key={customer.account_no}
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
                sm:flex-row
                sm:items-center
                sm:justify-between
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
                    bg-blue-100
                    text-lg
                    font-bold
                    text-blue-700
                  "
                >
                  {customer.name?.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {customer.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Account #{customer.account_no}
                  </p>
                </div>
              </div>

              {/* Right */}

              <div
                className="
                  flex
                  flex-col
                  gap-2
                  text-left
                  sm:items-end
                  sm:text-right
                "
              >
                <span
                  className={`
                    w-fit
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    ${
                      customer.status === "locked"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }
                  `}
                >
                  {customer.status === "locked"?"Locked":"Active"}
                </span>

                <p className="text-xs text-slate-400">{customer.created}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default RecentCustomers;
