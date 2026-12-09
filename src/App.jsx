
import { useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  User,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/organizer/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      sessionStorage.setItem("organizerToken", data.token);
      sessionStorage.setItem(
        "organizerInfo",
        JSON.stringify(data.organizer)
      );

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-5">
      <div className="w-full max-w-md">

        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10">
            <ShieldCheck size={34} className="text-blue-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            RCPIT <span className="text-blue-400">BATTLE ARENA</span>
          </h1>

          <p className="mt-3 text-sm text-zinc-500">
            Event Administration Portal
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-8 shadow-2xl">
          <div className="mb-7">
            <h2 className="text-xl font-semibold">Organizer Login</h2>
            <p className="mt-2 text-sm text-zinc-500">
              Sign in to manage the live event.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Username
              </label>

              <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 focus-within:border-blue-500">
                <User size={18} className="text-zinc-500" />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Organizer username"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 focus-within:border-blue-500">
                <LockKeyhole size={18} className="text-zinc-500" />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Organizer password"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-zinc-600"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg border border-red-900 bg-red-950/40 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>

        <p className="mt-7 text-center text-xs text-zinc-600">
          RCPIT Battle Arena · Organizer Access Only
        </p>
      </div>
    </div>
  );
}

export default App;
