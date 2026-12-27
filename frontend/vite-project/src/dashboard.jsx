import { useNavigate } from "react-router-dom";

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  function handleLogout() {
    onLogout();
    navigate("/");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-bold text-emerald-300">
              Y
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Yuvaraj
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Sign out
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="overflow-hidden rounded-3xl bg-linear-to-b from-blue-950 via-blue-800 to-blue-600 px-7 py-10 text-white sm:px-12 sm:py-14">
          <p className="text-sm font-medium text-emerald-300">Your workspace</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-slate-300">
            You’re signed in and ready to continue where you left off.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-slate-500">Signed in as</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{user?.email}</p>
        </div>
      </section>
    </main>
  );
}
