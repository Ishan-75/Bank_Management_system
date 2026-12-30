function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section
      className="
        mb-8
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
      "
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div>

          <p className="text-sm font-medium text-blue-600">
            Welcome Back 👋
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-800">
            Admin Dashboard
          </h1>

          <p className="mt-3 max-w-xl text-slate-500">
            Monitor customer accounts, review banking activity,
            manage reports, and keep the Arise banking system running
            smoothly.
          </p>

        </div>

        {/* Right */}

        <div
          className="
            flex
            flex-col
            items-start
            gap-4
            lg:items-end
          "
        >

          <div className="rounded-2xl bg-slate-100 px-5 py-3">

            <p className="text-xs uppercase tracking-widest text-slate-400">
              Today
            </p>

            <p className="mt-1 font-semibold text-slate-700">
              {today}
            </p>

          </div>

          <div className="flex gap-3">

            <button
              className="
                rounded-xl
                border
                border-slate-200
                px-5
                py-3
                text-slate-700
                transition
                hover:bg-slate-100
              "
              onClick={()=>window.location.reload()}
            >
              🔄 Refresh
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default DashboardHeader;