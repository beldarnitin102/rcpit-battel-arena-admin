import { useEffect, useState } from "react";
import {
  Trophy,
  RefreshCw,
  Users,
  CalendarDays,
  Radio,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getStatusStyle(status) {
  switch (status) {
    case "LIVE":
      return "bg-green-500/10 text-green-400 border-green-500/20";
    case "COMPLETED":
      return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    default:
      return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  }
}

function formatDate(date) {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMatches = async () => {
    setLoading(true);
    setError("");

    try {
      const token = sessionStorage.getItem("organizerToken");

      const response = await fetch(`${API_URL}/api/organizer/matches`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load matches.");
      }

      setMatches(data.matches || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const liveMatches = matches.filter((m) => m.status === "LIVE").length;
  const waitingMatches = matches.filter((m) => m.status === "WAITING").length;
  const completedMatches = matches.filter(
    (m) => m.status === "COMPLETED",
  ).length;

  const stats = [
    {
      label: "Total Matches",
      value: matches.length,
      icon: Trophy,
      color: "text-blue-400",
    },
    {
      label: "Live Matches",
      value: liveMatches,
      icon: Radio,
      color: "text-green-400",
    },
    {
      label: "Waiting",
      value: waitingMatches,
      icon: Clock,
      color: "text-yellow-400",
    },
    {
      label: "Completed",
      value: completedMatches,
      icon: CheckCircle2,
      color: "text-zinc-400",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] p-5 text-zinc-100 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-zinc-500">Organizer / Matches</p>
            <h1 className="mt-2 text-3xl font-bold">Match Management</h1>
            <p className="mt-2 text-sm text-zinc-400">
              Monitor all RCPIT Battle Arena matches.
            </p>
          </div>

          <button
            onClick={fetchMatches}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm hover:bg-zinc-800 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-800 bg-[#121214] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-zinc-400">{stat.label}</p>
                  <Icon size={20} className={stat.color} />
                </div>

                <h2 className="mt-4 text-3xl font-bold">{stat.value}</h2>
              </div>
            );
          })}
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Match List */}
        <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#121214]">
          <div className="border-b border-zinc-800 p-5">
            <h2 className="text-lg font-semibold">All Matches</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Match history and registered team details.
            </p>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-zinc-500">
              Loading matches...
            </div>
          ) : matches.length === 0 ? (
            <div className="p-12 text-center">
              <Trophy size={36} className="mx-auto text-zinc-600" />
              <h3 className="mt-4 font-semibold">No matches yet</h3>
              <p className="mt-2 text-sm text-zinc-500">
                Matches will appear here after they are created.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {matches.map((match) => (
                <div key={match._id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {match.name || "Untitled Match"}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-xs text-zinc-500">
                        <CalendarDays size={14} />
                        Created: {formatDate(match.createdAt)}
                      </p>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        match.status,
                      )}`}
                    >
                      {match.status || "WAITING"}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-6 text-sm">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Users size={16} />
                      <span>{match.teams?.length || 0} registered teams</span>
                    </div>

                    <div className="text-zinc-500">
                      Match ID:{" "}
                      <span className="font-mono text-zinc-300">
                        {match._id}
                      </span>
                    </div>
                  </div>

                  {match.teams?.length > 0 && (
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Registered Teams
                      </p>

                      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
                        {match.teams.map((entry, index) => {
                          const team =
                            typeof entry.teamId === "object"
                              ? entry.teamId
                              : null;

                          return (
                            <div
                              key={team?._id || entry.teamId || index}
                              className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <span className="truncate text-sm font-medium">
                                  {team?.name || entry.teamName || "Team"}
                                </span>

                                <span className="shrink-0 text-xs text-zinc-500">
                                  Base {entry.baseIndex ?? "—"}
                                </span>
                              </div>

                              <p className="mt-2 text-xs text-zinc-500">
                                {team?.members?.length ?? "—"} players
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
