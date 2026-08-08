import { useState } from "react";
import { Activity, Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
    const [query, setQuery] = useState("");

    return (
        <div className="min-w-0">
            <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h1 className="truncate text-lg font-semibold text-slate-950 sm:text-xl">Traffic Surveillance System</h1>
                    <p className="mt-1 text-sm text-slate-500">AI powered vehicle monitoring</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:flex">
                        <Activity size={14} /> Live monitoring
                    </div>
                    <button type="button" aria-label="Notifications" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50">
                        <Bell size={18} />
                    </button>
                    <button type="button" aria-label="Profile" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-sm transition hover:bg-slate-800">
                        <UserCircle size={20} />
                    </button>
                </div>
            </div>

            <div className="mt-4 rounded-[2rem] border border-slate-200 bg-white/95 p-4 shadow-[0_18px_44px_rgba(15,23,42,0.06)]">
                <label className="relative block w-full">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 opacity-90">
                        <Search size={18} />
                    </span>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search license plate, owner, violation..."
                        aria-label="Search license plate, owner, or violation"
                        className="h-14 w-full rounded-full border border-slate-200 bg-white pl-14 pr-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-none outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>
        </div>
    );
}
