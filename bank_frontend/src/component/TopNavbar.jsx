import { useState, useRef, useEffect }from "react";
import ProfilePopup from "./ProfilePopup";

function TopNavbar({ role, username,setActiveCard}) {
  const custrole = role;
  const userName = username;
  const [active, setActive] = useState(false);
  const profileRef = useRef(null);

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
    <header className="fixed top-0 left-0 right-0 h-[72px] bg-white border-b border-slate-200 shadow-sm z-50">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* Mobile Menu */}
          <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            ☰
          </button>

          {/* Logo */}
          <div className="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl font-bold shrink-0">
            🏦
          </div>

          {/* Hide on mobile */}
          <div className="hidden sm:block">
            <h1 className="font-bold text-slate-800">Arise Bank</h1>

            <p className="text-xs text-slate-500">Banking Management System</p>
          </div>
        </div>

        {/* Hide on mobile */}
        <h2 className="hidden md:block text-lg lg:text-xl font-semibold text-slate-700">
          {custrole} Dashboard
        </h2>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="relative p-2 rounded-xl hover:bg-slate-100 transition">
            🔔
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* Hide text on small screens */}
          <div onClick={()=>setActive(!active)} ref={profileRef} className="relative flex items-center gap-3 cursor-pointer rounded-xl px-2 sm:px-3 py-2 hover:bg-slate-100 transition">
             {active && <ProfilePopup profile={{name:username}} role={role} setActiveCard={setActiveCard} setActive={setActive}/>}
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold shrink-0">
              A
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
