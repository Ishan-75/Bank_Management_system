import { useState, useRef, useEffect }from "react";
import { useLocation } from "react-router-dom";
import ProfilePopup from "./ProfilePopup";

function TopNavbar({ role, username,setActiveCard}) {
  const custrole = role;
  const userName = username;
  const [active, setActive] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const section = location.pathname.split("/").filter(Boolean).pop() || "dashboard";
  const pageTitle = section.charAt(0).toUpperCase() + section.slice(1);

  useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target)
    ) {
      setActive(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener(
      "mousedown",
      handleClickOutside
    );
  };
}, []);
  return (
    <header className="fixed top-0 left-0 lg:left-[260px] right-0 h-[72px] bg-white border-b border-slate-200 shadow-sm z-50">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left */}
        <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
          <span>Workspace</span>
          <span>/</span>
          <span className="font-semibold text-slate-700">{pageTitle}</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-4">
          {role === "Admin" && (
            <span className="hidden rounded-md bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#3159d8] md:inline">
              Demo workspace
            </span>
          )}
          <button className="relative p-2 rounded-xl hover:bg-slate-100 transition">
            🔔
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* Hide text on small screens */}
          <div onClick={()=>setActive(!active)} ref={profileRef} className="relative flex items-center gap-3 cursor-pointer rounded-xl px-2 sm:px-3 py-2 hover:bg-slate-100 transition">
             {active && <ProfilePopup profile={{name:username}} role={role} setActiveCard={setActiveCard} setActive={setActive}/>}
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold shrink-0">
              {userName?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="hidden md:block">
              <p className="font-medium text-slate-800">{userName}</p>

              <p className="text-xs text-slate-500">{role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopNavbar;
