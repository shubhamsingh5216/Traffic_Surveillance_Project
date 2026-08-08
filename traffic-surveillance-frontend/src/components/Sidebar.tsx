import { useState } from "react";

import {
    Activity,
    ChevronLeft,
    ChevronRight,
    FileClock,
    Menu,
    ShieldCheck,
    X,
    LayoutDashboard,
    Image,
    Video,
    Search,
    Server,
} from "lucide-react";

import {
    NavLink,
} from "react-router-dom";

const menu = [

    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/",
    },

    {
        name: "Image Detection",
        icon: Image,
        path: "/image",
    },

    {
        name: "Video Detection",
        icon: Video,
        path: "/video",
    },

    {
        name: "Detection History",
        icon: FileClock,
        path: "/history",
    },
    {
        name: "Vehicle Lookup",
        icon: Search,
        path: "/vehicle-lookup",
    },
];

interface SidebarProps {
    mobileOpen?: boolean;
    onMobileClose?: () => void;
}

export default function Sidebar({
    mobileOpen = false,
    onMobileClose,
}: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={onMobileClose}
                    className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
                />
            )}

            <aside
                aria-label="Primary navigation"
                className={`fixed inset-y-0 left-0 z-50 flex w-[min(19rem,calc(100vw-2rem))] shrink-0 flex-col border-r border-slate-200 bg-white shadow-2xl shadow-slate-950/10 transition-all duration-300 lg:static lg:z-auto lg:w-72 lg:shadow-none ${
                    collapsed ? "w-[88px]" : "w-72"
                } ${
                    mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                }`}
            >
                <div className={`flex h-[76px] items-center border-b border-slate-200 px-4 sm:px-5 ${collapsed ? "justify-center" : "justify-between"}`}>
                    <NavLink
                        to="/"
                        onClick={onMobileClose}
                        aria-label="Traffic AI dashboard"
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                            <ShieldCheck size={22} aria-hidden="true" />
                        </div>

                        {!collapsed && (
                            <div>
                                <p className="text-base font-bold tracking-tight text-slate-950">Traffic AI</p>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Surveillance platform</p>
                            </div>
                        )}
                    </NavLink>

                    <button
                        type="button"
                        onClick={() => setCollapsed((value) => !value)}
                        aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
                        className="hidden rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:block"
                    >
                        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>

                    <button
                        type="button"
                        onClick={onMobileClose}
                        aria-label="Close navigation"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
                    >
                        <X size={19} />
                    </button>
                </div>

                {!collapsed && (
                    <div className="mx-4 mt-5 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-3">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-emerald-800">Workspace ready</p>
                            <p className="truncate text-[10px] text-emerald-700">Detection APIs configured</p>
                        </div>
                        <Activity size={15} className="ml-auto text-emerald-600" aria-hidden="true" />
                    </div>
                )}

                <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-6">
                    {!collapsed && <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>}
                    <div className="space-y-2">
                        {menu.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    onClick={onMobileClose}
                                    title={collapsed ? item.name : undefined}
                                    className={({ isActive }) => `group relative flex min-h-12 items-center gap-3 rounded-xl px-4 text-base font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`}
                                >
                                    <Icon size={23} className="shrink-0" aria-hidden="true" />
                                    {!collapsed && <span className="truncate">{item.name}</span>}
                                    {collapsed && <span className="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg bg-slate-950 px-3 py-2 text-xs text-white shadow-xl group-hover:block">{item.name}</span>}
                                </NavLink>
                            );
                        })}
                    </div>
                </nav>

                {!collapsed && (
                    <div className="mx-4 mb-5 border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">System status</p>
                            <Server size={15} className="text-slate-400" aria-hidden="true" />
                        </div>
                        <div className="mt-3 space-y-2.5">
                            {[
                                ["Registry", "Server 1 · Django"],
                                ["Plate detection", "Server 2 · OCR"],
                                ["Video pipeline", "Server 3 · Frames"],
                            ].map(([name, detail]) => (
                                <div key={name} className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold text-slate-700">{name}</p>
                                        <p className="truncate text-[10px] text-slate-400">{detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </aside>
        </>

    );

}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Open navigation"
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
        >
            <Menu size={20} />
        </button>
    );
}
