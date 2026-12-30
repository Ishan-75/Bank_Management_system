import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import DepositForm from "../forms/DepositForm";
import WithdrawForm from "../forms/WithdrawForm";
import TransferForm from "../forms/TransferForm";
import HistoryForm from "../forms/HistoryForm";
import ChangepinForm from "../forms/ChangepinForm";

function ActionOverlay({ activeCard, setActiveCard, fetchProfile, refreshAccountData }) {
    useEffect(() => {
  const handleEscape = (e) => {
    if (e.key === "Escape") {
      setActiveCard(null);
    }
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    window.removeEventListener("keydown", handleEscape);
  };
}, [setActiveCard]);

  const renderForm = () => {
    switch (activeCard) {
      case "deposit":
        return <DepositForm setActiveCard={setActiveCard} fetchProfile={fetchProfile} refreshAccountData={refreshAccountData}/>
      case "withdraw":
        return <WithdrawForm setActiveCard={setActiveCard} fetchProfile={fetchProfile} refreshAccountData={refreshAccountData} />
      case "transfer":
        return <TransferForm setActiveCard={setActiveCard} fetchProfile={fetchProfile} refreshAccountData={refreshAccountData}/>
      case "history":
        return <HistoryForm setActiveCard={setActiveCard}/>
      case "change pin":
        return <ChangepinForm setActiveCard={setActiveCard} fetchProfile={fetchProfile}/>
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {activeCard && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            
          >
            {renderForm()}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default ActionOverlay;