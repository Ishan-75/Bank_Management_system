import { useEffect, useState } from "react";
import api from "../api/api";

const headers = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(`${value}T00:00:00`))
    : "-";

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-7 flex items-start justify-between gap-5">
      <div>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#3159d8]">{eyebrow}</p>
        <h1 className="text-[34px] font-bold leading-tight text-[#172033]">{title}</h1>
        <p className="mt-2 text-[15px] text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

function MetricCards({ cards }) {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.title} className="flex min-h-[126px] items-start justify-between rounded-xl border border-slate-200 bg-white px-5 py-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">{card.title}</p>
            <p className="mt-4 text-[31px] font-bold leading-none text-[#172033]">{card.value}</p>
            {card.note && <p className="mt-3 text-xs font-semibold text-slate-500">{card.note}</p>}
          </div>
          <div className={`flex h-9 w-9 items-center justify-center rounded-full ${card.iconBg || "bg-blue-50"} ${card.iconColor || "text-[#3159d8]"}`}>{card.icon}</div>
        </div>
      ))}
    </div>
  );
}

function Status({ value }) {
  const normalized = value === "lock" ? "Locked" : value === "unlock" || !value ? "Active" : value;
  const styles = {
    Active: "bg-emerald-50 text-emerald-700",
    Locked: "bg-amber-50 text-amber-700",
    Completed: "bg-emerald-50 text-emerald-700",
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[normalized] || "bg-slate-100 text-slate-600"}`}>{normalized}</span>;
}

function useAdminData() {
  const [report, setReport] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [locked, setLocked] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const requests = await Promise.allSettled([
      api.get("/admin/reports", { headers: headers() }),
      api.get("/admin/view_all_accounts", { headers: headers() }),
      api.get("/admin/transactions", { headers: headers() }),
      api.get("/admin/view_locked_account", { headers: headers() }),
    ]);
    const [reportRes, customersRes, transactionsRes, lockedRes] = requests;
    if (reportRes.status === "fulfilled") setReport(reportRes.value.data);
    if (customersRes.status === "fulfilled") setCustomers(customersRes.value.data.accounts || []);
    if (transactionsRes.status === "fulfilled") setTransactions(transactionsRes.value.data.transactions || []);
    if (lockedRes.status === "fulfilled") setLocked(lockedRes.value.data.lockedAccount || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return { report, customers, transactions, locked, loading, reload: load };
}

function Dashboard({ setAdminActiveCard }) {
  const { report, transactions, locked, loading, reload } = useAdminData();
  const accounts = report?.accounts;
  const tx = report?.transactions;
  const today = new Date();
  const activePercent = accounts?.total ? ((accounts.active / accounts.total) * 100).toFixed(1) : "0.0";
  const chartData = report?.daily_activity || [];

  return (
    <>
      <section className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#29489e] to-[#3159d8] px-7 py-8 text-white shadow-sm">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.16em] text-blue-100">Operations overview</p>
            <h1 className="mt-3 text-[38px] font-bold leading-none">Admin Dashboard</h1>
            <p className="mt-4 text-[14px] text-blue-100">Monitor customer accounts, banking activity, and operational health.</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-blue-100">{today.toLocaleDateString("en-IN", { weekday: "long" })}</p>
            <p className="mt-2 text-[18px] font-bold">{today.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
            <button type="button" onClick={reload} className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#3159d8]">↻ &nbsp; Refresh</button>
          </div>
        </div>
      </section>
      <h2 className="text-[21px] font-bold text-[#172033]">Overview</h2>
      <p className="mb-5 mt-1 text-sm text-slate-500">A live snapshot of your banking operations</p>
      {loading ? <p className="mb-6 text-sm text-slate-500">Loading live data...</p> : (
        <MetricCards cards={[
          { title: "Total customers", value: accounts?.total?.toLocaleString("en-IN") || "0", note: `${accounts?.today || 0} created today`, icon: "♧" },
          { title: "Active accounts", value: accounts?.active?.toLocaleString("en-IN") || "0", note: `${activePercent}% of all accounts`, icon: "✓", iconBg: "bg-emerald-50", iconColor: "text-emerald-600" },
          { title: "Locked accounts", value: accounts?.locked?.toLocaleString("en-IN") || "0", note: "Requires review", icon: "▢", iconBg: "bg-amber-50", iconColor: "text-amber-600" },
          { title: "Today's transactions", value: tx?.today?.toLocaleString("en-IN") || "0", note: "Recorded today", icon: "⇄", iconBg: "bg-violet-50", iconColor: "text-violet-600" },
        ]} />
      )}

      <h2 className="mt-7 text-[21px] font-bold text-[#172033]">Quick actions</h2>
      <p className="mb-5 mt-1 text-sm text-slate-500">Manage the most common account requests</p>
      <div className="grid gap-4 md:grid-cols-3">
        {[["create account","＋","Create account","Register a new customer","bg-blue-50 text-[#3159d8]"],["search account","⌕","Search customer","Find an existing account","bg-emerald-50 text-emerald-600"],["unlock account","▣","Unlock account","Review restricted access","bg-amber-50 text-amber-700"]].map(([id,icon,title,subtitle,colors]) => (
          <button key={id} type="button" onClick={() => setAdminActiveCard(id)} className="flex items-center rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200 hover:shadow-md">
            <div className={`mr-4 flex h-11 w-11 items-center justify-center rounded-full text-xl ${colors}`}>{icon}</div>
            <div><p className="font-bold text-[#172033]">{title}</p><p className="mt-1 text-xs text-slate-500">{subtitle}</p></div><span className="ml-auto text-[#3159d8]">↗</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex justify-between"><div><h3 className="font-bold">Daily transaction activity</h3><p className="mt-1 text-xs text-slate-500">Last 7 days recorded in the database</p></div></div>
          <div className="mt-6 flex h-[210px] items-end justify-between gap-3 px-3">
            {chartData.length ? chartData.map((item) => {
              const height = Math.max(12, Math.min(190, item.count * 14));
              return <div key={item.date} className="flex flex-1 flex-col items-center justify-end"><span className="mb-2 text-xs text-slate-500">{item.count}</span><div className="w-full max-w-[52px] rounded-t-md bg-[#cbd8ff]" style={{ height }} /><span className="mt-2 text-xs text-slate-500">{formatDate(item.date).slice(0, 6)}</span></div>;
            }) : <p className="m-auto text-sm text-slate-400">No transaction activity</p>}
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">Action queue</p>
          <h3 className="mt-1 text-lg font-bold">Needs attention</h3>
          <div className="mt-5 flex justify-between border-t border-slate-100 pt-4"><div><p className="text-sm font-bold">{locked.length} locked accounts</p><p className="mt-1 text-xs text-slate-500">Review access restrictions</p></div><span className="text-[#3159d8]">→</span></div>
          <div className="mt-5 flex justify-between border-t border-slate-100 pt-4"><div><p className="text-sm font-bold">{transactions.length} recorded transactions</p><p className="mt-1 text-xs text-slate-500">Latest banking activity</p></div><span className="text-[#3159d8]">→</span></div>
        </section>
      </div>
    </>
  );
}

function Customers({ setAdminActiveCard }) {
  const { report, customers, loading, reload } = useAdminData();
  const [tab, setTab] = useState("All accounts");
  const shown = tab === "All accounts" ? customers : customers.filter((item) => tab === "Locked" ? item.status === "lock" : item.status !== "lock");
  const accounts = report?.accounts;
  return (
    <>
      <PageHeading eyebrow="Customer operations" title="Customers" description="Find customers, review account status, and manage access." action={<div className="flex gap-3"><button type="button" onClick={() => setAdminActiveCard("search account")} className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3159d8]">Search customers</button><button type="button" onClick={() => setAdminActiveCard("create account")} className="rounded-lg bg-[#3159d8] px-4 py-2.5 text-sm font-semibold text-white">＋ &nbsp; Create account</button></div>} />
      <div className="mb-5 grid grid-cols-3 gap-4">
        {[["Total customers", accounts?.total || 0, "All account types"],["Active accounts", accounts?.active || 0, "Not currently locked"],["Locked accounts", accounts?.locked || 0, "Awaiting access review"]].map(([title,value,note]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">{title}</p><p className="mt-3 text-3xl font-bold">{value}</p><p className="mt-2 text-xs text-slate-500">{note}</p></div>)}
      </div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5"><div><h2 className="text-lg font-bold">Customer directory</h2><p className="mt-1 text-xs text-slate-500">{loading ? "Loading database records..." : `${shown.length} records in the workspace`}</p></div><div className="flex rounded-lg bg-slate-100 p-1">{["All accounts","Active","Locked"].map((item) => <button type="button" key={item} onClick={() => setTab(item)} className={`rounded-md px-4 py-2 text-xs font-semibold ${tab === item ? "bg-[#3159d8] text-white" : "text-slate-600"}`}>{item}</button>)}</div></div>
        <div className="overflow-x-auto"><table className="w-full text-left"><thead className="text-[10px] uppercase tracking-[.1em] text-slate-500"><tr>{["Customer","Account ID","Balance","Status","Created",""].map((h) => <th key={h} className="px-5 py-4">{h}</th>)}</tr></thead><tbody>{shown.map((row) => <tr key={row.account_no} className="border-t border-slate-100 text-sm"><td className="px-5 py-4 font-semibold">{row.name}</td><td className="px-5 py-4 text-slate-600">{row.account_no}</td><td className="px-5 py-4 text-slate-600">{money(row.balance)}</td><td className="px-5 py-4"><Status value={row.status} /></td><td className="px-5 py-4 text-slate-600">{formatDate(row.created)}</td><td className="px-5 py-4 text-right text-[#3159d8]">↗</td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}

function Transactions() {
  const { report, transactions, loading } = useAdminData();
  const [tab,setTab] = useState("All transactions");
  const deposits = transactions.filter((item) => item.transaction_type === "deposit");
  const volume = transactions.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const shown = tab === "All transactions" ? transactions : transactions.filter((item) => item.status === "Pending");
  return (
    <>
      <PageHeading eyebrow="Banking activity" title="Transactions" description="Review deposits, withdrawals, and transfers across the bank." />
      <div className="mb-5 grid grid-cols-3 gap-4">
        {[["Transactions today",report?.transactions?.today || 0,"Recorded today"],["Total volume",money(volume),"Gross movement across loaded records"],["Deposits",deposits.length,"Deposit transactions"]].map(([title,value,note]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">{title}</p><p className="mt-3 text-3xl font-bold">{value}</p><p className="mt-2 text-xs text-slate-500">{note}</p></div>)}
      </div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between px-5 py-5"><div><h2 className="text-lg font-bold">Transaction ledger</h2><p className="mt-1 text-xs text-slate-500">{loading ? "Loading..." : `${transactions.length} database records`}</p></div><div className="flex rounded-lg bg-slate-100 p-1">{["All transactions","Pending"].map((item) => <button type="button" key={item} onClick={() => setTab(item)} className={`rounded-md px-4 py-2 text-xs font-semibold ${tab === item ? "bg-[#3159d8] text-white" : "text-slate-600"}`}>{item}</button>)}</div></div>
        <div className="overflow-x-auto"><table className="w-full text-left"><thead className="text-[10px] uppercase tracking-[.1em] text-slate-500"><tr>{["Reference","Customer","Type","Amount","Date",""].map((h) => <th key={h} className="px-5 py-4">{h}</th>)}</tr></thead><tbody>{shown.map((row) => <tr key={row.id} className="border-t border-slate-100 text-sm"><td className="px-5 py-4 font-semibold">TX-{row.id}</td><td className="px-5 py-4 text-slate-600">{row.name}<br/><span className="text-xs">{row.account_no}</span></td><td className="px-5 py-4 text-slate-600">{row.transaction_type}</td><td className="px-5 py-4 font-semibold">{money(row.amount)}</td><td className="px-5 py-4 text-slate-600">{formatDate(row.date)}<br/><span className="text-xs">{row.time}</span></td><td className="px-5 py-4 text-right text-[#3159d8]">↗</td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}

function Reports() {
  const { report, transactions, loading } = useAdminData();
  const bars = report?.daily_activity || [];
  const totalVolume = report?.transactions?.volume || 0;
  return (
    <>
      <PageHeading eyebrow="Performance & analytics" title="Reports" description="Track banking activity using live database records." />
      <MetricCards cards={[
        { title:"Transaction volume", value:money(totalVolume), note:"All recorded transactions" },
        { title:"Transactions", value:(report?.transactions?.total || 0).toLocaleString("en-IN"), note:"Across all transaction types" },
        { title:"New customers", value:(report?.accounts?.today || 0).toLocaleString("en-IN"), note:"Created today" },
      ]} />
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex justify-between"><div><h2 className="text-lg font-bold">Transaction activity</h2><p className="mt-1 text-xs text-slate-500">Daily transaction counts · live database</p></div></div>
        {loading ? <p className="py-16 text-center text-sm text-slate-500">Loading report data...</p> : <div className="mt-7 flex h-[260px] items-end justify-around border-b border-slate-100 px-6">{bars.length ? bars.map((item,index) => <div key={item.date} className="flex h-full flex-1 flex-col items-center justify-end"><span className="mb-2 text-xs text-slate-500">{item.count}</span><div className={`w-[58px] rounded-t-md ${index === bars.length-1 ? "bg-[#3159d8]" : "bg-[#ccd8ff]"}`} style={{height:`${Math.max(12, Math.min(220,item.count*8))}px`}} /><span className="mt-3 text-xs text-slate-600">{formatDate(item.date).slice(0,6)}</span></div>) : <p className="m-auto text-sm text-slate-400">No transaction activity</p>}</div>}
        <p className="mt-5 text-xs text-slate-500">{transactions.length} transaction records loaded</p>
      </section>
    </>
  );
}

function Settings() {
  const [prefs,setPrefs] = useState([false,true,false]);
  return (
    <>
      <PageHeading eyebrow="Workspace administration" title="Settings" description="Manage your admin profile and notification preferences." />
      <section className="mb-5 rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-bold">Administrator profile</h2><p className="mt-1 text-xs text-slate-500">Signed-in database administrator</p><div className="mt-5 grid grid-cols-3 border-t border-slate-100 pt-5 text-sm"><div><p className="text-[10px] font-bold uppercase tracking-[.1em] text-slate-500">Full name</p><p className="mt-2 font-semibold">Admin</p></div><div><p className="text-[10px] font-bold uppercase tracking-[.1em] text-slate-500">Role</p><p className="mt-2 font-semibold">Operations administrator</p></div><div><p className="text-[10px] font-bold uppercase tracking-[.1em] text-slate-500">Workspace</p><p className="mt-2 font-semibold">Arise Bank</p></div></div></section>
      <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-bold">Notification preferences</h2>{["Account alerts","Transaction review","Weekly digest"].map((title,index) => <div key={title} className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5"><div><p className="font-bold">{title}</p><p className="mt-1 text-xs text-slate-500">{["Receive alerts for locked or restored accounts.","Receive alerts for transactions requiring review.","Receive a weekly activity summary."][index]}</p></div><button type="button" onClick={() => setPrefs((old) => old.map((value,i) => i === index ? !value : value))} className={`rounded-md px-3 py-1 text-xs font-semibold ${prefs[index] ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{prefs[index] ? "On" : "Off"}</button></div>)}</section>
    </>
  );
}

function Notifications() {
  const { locked, transactions, loading } = useAdminData();
  const [read,setRead] = useState(false);
  const notes = [
    ...locked.slice(0, 3).map((account) => ({time: formatDate(account.date), title:"Account locked", description:`${account.name}'s account ${account.account_no} is currently locked.`})),
    ...transactions.slice(0, 3).map((item) => ({time:`${formatDate(item.date)} ${item.time || ""}`, title:"Recorded transaction", description:`${item.name} recorded ${item.transaction_type} of ${money(item.amount)}.`})),
  ];
  return (
    <>
      <PageHeading eyebrow="Workspace administration" title="Notifications" description="Review live alerts and updates from your operations workspace." action={<button type="button" onClick={() => setRead(true)} className="rounded-lg bg-[#3159d8] px-4 py-2.5 text-sm font-semibold text-white">Mark all as read</button>} />
      {read && <div className="mb-5 rounded-lg border border-emerald-100 bg-emerald-50 px-5 py-3 text-sm text-emerald-700">✓ &nbsp; You're all caught up.</div>}
      <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-bold">Inbox</h2><p className="mt-1 text-xs text-slate-500">{loading ? "Loading live updates..." : "Live updates from the bank database"}</p>{notes.length ? notes.map((note,index) => <div key={`${note.title}-${index}`} className="mt-5 border-t border-slate-100 pt-5"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.08em] text-slate-400">{note.time}</p><p className="mt-2 font-bold">{note.title}</p><p className="mt-2 text-sm text-slate-500">{note.description}</p></div><span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${read ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{read ? "Read" : "Unread"}</span></div></div>) : <p className="py-12 text-center text-sm text-slate-400">No new database alerts</p>}</section>
    </>
  );
}

export default function AdminPages({ section, setAdminActiveCard }) {
  if (section === "customers") return <Customers setAdminActiveCard={setAdminActiveCard} />;
  if (section === "transactions") return <Transactions />;
  if (section === "reports") return <Reports />;
  if (section === "settings") return <Settings />;
  if (section === "notifications") return <Notifications />;
  return <Dashboard setAdminActiveCard={setAdminActiveCard} />;
}
