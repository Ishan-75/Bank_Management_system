import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import CreateAccountForm from "../forms/CreateAccountForm";


function AdminActionOverlay({ adminActiveCard, setAdminActiveCard ,fetchProfile}) {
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
}, [setAdminActiveCard]);

  const renderForm = () => {
    switch (adminActiveCard) {
      case "create account":
        return <CreateAccountForm setAdminActiveCard={setActiveCard} fetchProfile = {fetchProfile}/>
    //   case "withdraw":
    //     return <WithdrawForm setActiveCard={setActiveCard} fetchProfile={fetchProfile} />
    //   case "transfer":
    //     return <TransferForm setActiveCard={setActiveCard} fetchProfile={fetchProfile}/>
    //   case "history":
    //     return <HistoryForm setActiveCard={setActiveCard}/>
    //   case "change pin":
    //     return <ChangepinForm setActiveCard={setActiveCard} fetchProfile={fetchProfile}/>
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {adminActiveCard && (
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

export default AdminActionOverlay;