import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const apiUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${apiUrl}/api/login`, { email, password });
      setUser(response.data.user);
      navigate("/dashboard");
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        setError("Those details don't match an account. Check them and try again.");
      } else {
        setError("We couldn't reach the sign-in service. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-b from-blue-950 via-blue-800 to-blue-600 p-4 sm:p-8 md:bg-slate-50">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/70 md:min-h-147.5 md:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-b from-blue-950 via-blue-800 to-blue-600 p-10 text-white md:flex lg:p-14">
          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full " />
          <div className="relative flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 font-bold text-slate-950">
              Y
            </span>
            <span className="text-lg font-semibold tracking-wide">Yuvaraj</span>
          </div>
          <div className="relative max-w-sm">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">
              Your workspace
            </p>
            <h2 className="text-4xl font-semibold leading-tight lg:text-5xl">
              A clearer way to get things done.
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Sign in to pick up where you left off and keep your day moving.
            </p>
          </div>
          <p className="relative text-sm text-slate-400">
            Simple, focused, and ready when you are.
          </p>
        </div>

        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <form onSubmit={handleSubmit} className="w-full max-w-sm">
            <div className="mb-9">
              <div className="mb-7 flex items-center gap-3 md:hidden">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-bold text-emerald-300">
                  Y
                </span>
                <span className="text-lg font-semibold text-slate-900">Yuvaraj</span>
              </div>
              <p className="mb-2 text-sm font-semibold text-emerald-700">Welcome back</p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Sign in to your account
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your details below to continue.
              </p>
            </div>

            <div className="space-y-5">
              <label className="block text-sm font-medium text-slate-700">
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50"
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/15 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                />
              )}
              {loading ? "Signing you in..." : "Sign in"}
            </button>

            <p className="mt-6 text-center text-xs text-slate-400">
              Secure access to your Yuvaraj workspace
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
