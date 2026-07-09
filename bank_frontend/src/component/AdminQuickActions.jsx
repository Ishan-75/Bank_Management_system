import { motion } from "framer-motion";

function AdminQuickActions({adminActiveCard,setAdminActiveCard}) {
  const actions = [
    {
      id:"create account",
      icon: "➕",
      title: "Create Account",
      description: "Register a new customer",
      color: "bg-blue-100 text-blue-600",
    },
    {
      id:"search account",
      icon: "🔍",
      title: "Search Customer",
      description: "Find an existing account",
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      id:"unlock account",
      icon: "🔓",
      title: "Unlock Account",
      description: "Restore locked accounts",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <section className="">

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          Quick Actions
        </h2>

        <p className="text-sm text-slate-500">
          Frequently used administrative operations.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">

        {actions.map((action, index) => (

          <motion.button
            key={action.title}
            layoutId={action.id}
            onClick={()=>setAdminActiveCard(action.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
            }}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="
              group
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              text-left
              shadow-sm
              transition
              hover:border-blue-300
              hover:shadow-lg
            "
          >

            <div
              className={`
                ${action.color}
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                text-3xl
                transition
                group-hover:scale-110
              `}
            >
              {action.icon}
            </div>

            <h3 className="mt-6 text-lg font-semibold text-slate-800">
              {action.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {action.description}
            </p>

            <div className="mt-6 flex items-center text-sm font-medium text-blue-600">
              Open
              <span className="ml-2 transition group-hover:translate-x-1">
                →
              </span>
            </div>

          </motion.button>

        ))}

      </div>

    </section>
  );
}

export default AdminQuickActions;