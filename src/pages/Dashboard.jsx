import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Trophy,
  Radio,
  LogOut,
  Activity,
  Gamepad2,
} from "lucide-react";

const menuItems = [
  { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Teams", icon: Users, path: "/teams" },
  { label: "Matches", icon: Trophy, path: "/matches" },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const organizer = JSON.parse(sessionStorage.getItem("organizerInfo") || "{}");

  const handleLogout = () => {
    sessionStorage.removeItem("organizerToken");
    sessionStorage.removeItem("organizerInfo");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] text-white">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-800 bg-[#111113]">
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-zinc-800 p-6">
          <ShieldCheck className="text-amber-400" size={28} />
          <div>
            <h1 className="font-bold">Battle Arena</h1>
            <p className="text-xs text-zinc-500">Organizer Portal</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                  item.path === "/dashboard"
                    ? "bg-amber-500/10 text-amber-400"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-zinc-800 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-8 py-5">
          <div>
            <h2 className="text-xl font-bold">Dashboard Overview</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Manage your RCPIT Battle Arena event.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-[#111113] px-4 py-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm text-zinc-300">
              {organizer.username || "Organizer"}
            </span>
          </div>
        </header>

        <div className="space-y-8 p-8">
          {/* Welcome */}
          <section>
            <p className="text-sm text-amber-400">ORGANIZER CONTROL CENTER</p>

            <h1 className="mt-2 text-3xl font-bold">
              Welcome back, Organizer!
            </h1>

            <p className="mt-2 text-zinc-500">
              Your event management dashboard is ready.
            </p>
          </section>

          {/* Statistics */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Total Teams", icon: Users },
              { label: "Total Players", icon: Activity },
              { label: "Active Matches", icon: Radio },
              { label: "Completed Matches", icon: Trophy },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800 bg-[#111113] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-zinc-500">{item.label}</p>
                    <Icon size={20} className="text-amber-400" />
                  </div>

                  <p className="mt-5 text-3xl font-bold text-zinc-400">--</p>

                  <p className="mt-2 text-xs text-zinc-600">
                    Awaiting backend integration
                  </p>
                </div>
              );
            })}
          </section>

          {/* Match Management */}
          <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
            <div className="flex items-center gap-3">
              <Gamepad2 size={23} className="text-amber-400" />
              <h2 className="text-lg font-semibold">Match Management</h2>
            </div>

            <p className="mt-3 text-sm text-zinc-500">
              Create matches, register teams, assign random bases, and control
              the live event from this section.
            </p>

            <button
              onClick={() => navigate("/matches")}
              className="mt-6 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-400"
            >
              Open Match Management
            </button>
          </section>

          {/* System Status */}
          <section className="rounded-xl border border-zinc-800 bg-[#111113] p-5">
            <div className="flex items-center gap-3">
              <Activity className="text-green-400" size={20} />

              <div>
                <h3 className="font-semibold">Organizer Session</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  Logged in successfully. Session verification is active.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
