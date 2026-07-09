import { motion } from "framer-motion";
import { useState } from "react";
import api from "../api/api";
function ChangepinForm({ setActiveCard,fetchProfile }) {
  const [oldpin, setOldpin] = useState("");
  const [newpin, setNewpin] = useState("");
  const [confirmpin, setConfirmpin] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChangepin = async (e) => {
    e.preventDefault();
    if (loading) {
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await api.put(
        "/customer/change-pin",
        {
          old_pin: oldpin,
          new_pin: newpin,
          confirm_pin: confirmpin,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(response.data)
      if (response.data.success) {
        await fetchProfile();
        setOldpin("");
        setNewpin("");
        setConfirmpin("");
        setActiveCard(null);
        setMessage("Pin changed Successful");
      } else {
        setError(response.data["message"]);
        setOldpin("");
        setNewpin("");
        setConfirmpin("");
      }
    } catch (error) {
      setOldpin("");
      setNewpin("");
      setConfirmpin("");
    //   setError(response.data["message"]);
      console.log(error);
      setMessage("Pin change Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <motion.div
      layoutId="change pin"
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
      <form onSubmit={handleChangepin}>
        <h2 className="text-3xl font-bold text-slate-800">Change Pin</h2>

        <p className="mt-2 text-slate-500">
          Change your pin for account number.
        </p>

        <div className="mt-8">
          <label className="text-sm font-medium text-slate-600">
            Current pin
          </label>

          <input
            type="password"
            placeholder="Current Pin"
            value={oldpin}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setOldpin(e.target.value)}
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
          <label className="text-sm font-medium text-slate-600">New pin</label>

          <input
            type="password"
            placeholder="New Pin"
            value={newpin}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setNewpin(e.target.value)}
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
            Confirm pin
          </label>

          <input
            type="password"
            placeholder="Confirm Pin"
            value={confirmpin}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-", "."].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={(e) => setConfirmpin(e.target.value)}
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

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 mt-5 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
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
            {loading ? "wait.." : "Change"}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}

export default ChangepinForm;
