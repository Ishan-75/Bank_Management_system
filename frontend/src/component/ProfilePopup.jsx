import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function ProfilePopup({ profile ,setActiveCard, setActive,role}) {

  const navigate = useNavigate()
  const logOut = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{
        duration: 0.2,
      }}
      className="
        absolute
        right-0
        top-16
        w-72
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-2xl
        overflow-hidden
        z-50
      "
    >
      {/* Header */}

      <div className="flex items-center gap-4 p-5 bg-slate-50">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
          {profile?.name?.charAt(0).toUpperCase() || "A"}
        </div>

        <div>

          <h3 className="font-semibold text-slate-800">
            {profile?.name || role}
          </h3>

          <p className="text-sm text-slate-500">
            {role==="customer"?"Savings Account":"Administration"}
          </p>

        </div>

      </div>

      {/* Menu */}

      <div className="p-2">

        <button
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-slate-700
            transition
            hover:bg-slate-100
          "
        >
          ⚙️
          Settings
        </button>
        {role?.toLowerCase() === "customer" &&
        <button
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-slate-700
            transition
            hover:bg-slate-100
          "
          onClick={()=>{setActiveCard("change pin");
            setActive(false)
          }}
        >
          🔐
          Change PIN
        </button>}

        <button
          onClick={()=>logOut()}
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-red-600
            transition
            hover:bg-red-50
          "
        >
          🚪
          Logout
        </button>

      </div>
    </motion.div>
  );
}

export default ProfilePopup;