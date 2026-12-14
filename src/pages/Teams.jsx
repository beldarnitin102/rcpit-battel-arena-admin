import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  RefreshCw,
  Trash2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Teams() {
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchTeams = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = sessionStorage.getItem("organizerToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(`${API_URL}/api/organizer/teams`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("organizerToken");
        sessionStorage.removeItem("organizerInfo");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load teams.");
      }

      setTeams(data.teams || []);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const handleDelete = async (team) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${team.name}"?`,
    );

    if (!confirmed) return;

    try {
      setDeletingId(team._id);
      setError("");

      const token = sessionStorage.getItem("organizerToken");

      const response = await fetch(
        `${API_URL}/api/organizer/teams/${team._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("organizerToken");
        sessionStorage.removeItem("organizerInfo");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete team.");
      }

      setTeams((current) => current.filter((item) => item._id !== team._id));
    } catch (err) {
      setError(err.message || "Unable to delete team.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            title="Back to dashboard"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-xl font-bold">Team Management</h1>
            <p className="text-sm text-zinc-500">
              View and manage registered teams.
            </p>
          </div>
        </div>

        <button
          onClick={fetchTeams}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      <main className="space-y-6 p-5 sm:p-8">
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-[#111113] p-5">
            <Users className="text-amber-400" size={22} />
            <p className="mt-4 text-sm text-zinc-500">Registered Teams</p>
            <p className="mt-1 text-3xl font-bold">{teams.length}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#111113] p-5">
            <ShieldCheck className="text-green-400" size={22} />
            <p className="mt-4 text-sm text-zinc-500">Waiting Teams</p>
            <p className="mt-1 text-3xl font-bold">
              {teams.filter((team) => team.status === "WAITING").length}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#111113] p-5">
            <Users className="text-blue-400" size={22} />
            <p className="mt-4 text-sm text-zinc-500">Total Players</p>
            <p className="mt-1 text-3xl font-bold">
              {teams.reduce(
                (total, team) => total + (team.members?.length || 0),
                0,
              )}
            </p>
          </div>
        </section>

        {error && (
          <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111113]">
          <div className="border-b border-zinc-800 p-5">
            <h2 className="font-semibold">Registered Teams</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Team details retrieved from the backend.
            </p>
          </div>

          {loading ? (
            <div className="p-12 text-center text-zinc-500">
              Loading teams...
            </div>
          ) : teams.length === 0 ? (
            <div className="p-12 text-center">
              <Users size={35} className="mx-auto text-zinc-600" />
              <p className="mt-4 font-medium">No teams registered yet</p>
              <p className="mt-1 text-sm text-zinc-500">
                Teams will appear here when players create them.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-zinc-900/70 text-xs uppercase text-zinc-500">
                  <tr>
                    <th className="px-5 py-4">Team</th>
                    <th className="px-5 py-4">Members</th>
                    <th className="px-5 py-4">Capacity</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-800">
                  {teams.map((team) => (
                    <tr key={team._id} className="hover:bg-zinc-900/40">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-white">{team.name}</p>
                        <p className="mt-1 text-xs text-zinc-600">
                          ID: {team._id}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-zinc-300">
                        {team.members?.length || 0} players
                        <div className="mt-1 text-xs text-zinc-500">
                          {team.members
                            ?.map((member) => member.nickname)
                            .join(", ") || "No members"}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-zinc-300">
                        {team.members?.length || 0}/{team.maxPlayers || 4}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            team.status === "IN_MATCH"
                              ? "bg-blue-500/10 text-blue-400"
                              : "bg-green-500/10 text-green-400"
                          }`}
                        >
                          {team.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => handleDelete(team)}
                          disabled={
                            deletingId === team._id ||
                            team.status === "IN_MATCH"
                          }
                          title={
                            team.status === "IN_MATCH"
                              ? "Cannot delete a team in a match"
                              : "Delete team"
                          }
                          className="rounded-lg border border-red-500/20 p-2 text-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          {deletingId === team._id ? (
                            "..."
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
