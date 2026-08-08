import { useState } from "react";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar, { MobileMenuButton } from "./Sidebar";

interface Props {
    children: ReactNode;
}

export default function Layout({ children }: Props) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-slate-100 text-slate-900">

            <Sidebar
                mobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
            />

            <div className="flex min-h-screen min-w-0 flex-1 flex-col">

                <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl shadow-sm sm:px-6 lg:px-8">
                    <MobileMenuButton onClick={() => setMobileOpen(true)} />
                    <div className="min-w-0 flex-1">
                        <Navbar />
                    </div>
                </header>

                <main className="min-w-0 flex-1 overflow-auto p-5 sm:p-7 lg:p-10">

                    {children}

                </main>

            </div>

        </div>
    );
}