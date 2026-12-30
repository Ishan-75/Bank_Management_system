import { useState } from "react";
import { motion } from "framer-motion";
function QuickActions({activeCard,setActiveCard}) {
  const actions = [
  {
    id: "deposit",
    icon: "💰",
    title: "Deposit",
  },
  {
    id: "withdraw",
    icon: "💸",
    title: "Withdraw",
  },
  {
    id: "transfer",
    icon: "🔄",
    title: "Transfer",
  },
  {
    id: "history",
    icon: "📜",
    title: "History",
  },

];


  return (
    <section className="w-full">
     
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

        {actions.map((action) => (
          <motion.button
            key={action.id}
            layoutId={action.id}
            onClick={()=>setActiveCard(action.id)}
            className="
              group
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
              transition-all
              duration-200
              hover:-translate-y-1
                hover:border-blue-500
              hover:shadow-lg
              active:scale-95
            "
          >
            <div className="flex flex-col items-center">

              <div
                className="
                  mb-4
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-blue-50
                  text-3xl
                  transition
                  group-hover:bg-blue-600
                  group-hover:text-white
                "
              >
                {action.icon}
              </div>

              <h3 className="text-base font-semibold text-slate-700">
                {action.title}
              </h3>

            </div>
         </motion.button>
        ))}

      </div>
    </section>
  );
}

export default QuickActions;